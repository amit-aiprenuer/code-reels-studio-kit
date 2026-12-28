// Deterministic Playwright -> FFmpeg frame-pipe video renderer (1080x1920 @ 30fps, CRF 14).
// Contract: <demo>/index.html defines window.DUR (seconds), window.render(t), and sets window.READY = true.
// Usage: node engine/render_video.mjs <demo_dir> [--size 1080x1920] [--fps 30] [--workers 2] [--out out.mp4]

import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const args = process.argv.slice(2);
const demoDir = path.resolve(args[0] || '');
if (!demoDir || !fs.existsSync(path.join(demoDir, 'index.html'))) {
  console.error('Usage: node engine/render_video.mjs <demo_dir_with_index_html> [--size 1080x1920] [--fps 30] [--workers 2] [--out out.mp4]');
  process.exit(2);
}

const opt = (flag, fallback) => {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const sizeStr = opt('--size', '1080x1920');
const sm = /^(\d+)x(\d+)$/.exec(sizeStr);
if (!sm) { console.error(`Invalid --size ${sizeStr}`); process.exit(2); }
const W = Number(sm[1]), H = Number(sm[2]);
const FPS = Number(opt('--fps', '30'));
const WK = Math.max(1, Number(opt('--workers', '2')));
const outMp4 = path.resolve(opt('--out', path.join(demoDir, 'video_silent.mp4')));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
};

function findChrome() {
  if (process.env.PLAYWRIGHT_CHROME && fs.existsSync(process.env.PLAYWRIGHT_CHROME)) {
    return process.env.PLAYWRIGHT_CHROME;
  }
  const cands = [];
  if (process.platform === 'win32') {
    const local = process.env.LOCALAPPDATA || '';
    cands.push(
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      path.join(local, 'Google', 'Chrome', 'Application', 'chrome.exe')
    );
    const pwDir = path.join(local, 'ms-playwright');
    if (fs.existsSync(pwDir)) {
      for (const d of fs.readdirSync(pwDir).sort().reverse()) {
        if (d.startsWith('chromium')) {
          cands.push(path.join(pwDir, d, 'chrome-win64', 'chrome.exe'));
          cands.push(path.join(pwDir, d, 'chrome-win', 'chrome.exe'));
        }
      }
    }
  } else if (process.platform === 'darwin') {
    cands.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium'
    );
  } else {
    cands.push('/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser');
  }
  return cands.find((c) => c && fs.existsSync(c));
}

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const full = path.resolve(rootDir, rel);
      if (!full.startsWith(rootDir) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(full).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(full).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function openPage(port, chromePath) {
  const launchOpts = {
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
  };
  if (chromePath) launchOpts.executablePath = chromePath;
  const browser = await chromium.launch(launchOpts);
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  page.on('pageerror', (err) => {
    console.error('[pageerror]', err.message);
  });
  await page.goto(`http://127.0.0.1:${port}/index.html`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  return { browser, page };
}

const chromePath = findChrome();
const { server, port } = await startStaticServer(demoDir);
const segDir = fs.mkdtempSync(path.join(os.tmpdir(), 'code-reels-segs-'));

try {
  const probe = await openPage(port, chromePath);
  const DUR = await probe.page.evaluate(() => Number(window.DUR));
  await probe.browser.close();
  if (!(DUR > 0)) throw new Error(`window.DUR must be > 0 (got ${DUR})`);

  const totalFrames = Math.round(DUR * FPS);
  const perWorker = Math.ceil(totalFrames / WK);
  const t0 = Date.now();
  console.log(`[render_video] ${W}x${H} @ ${FPS}fps | ${DUR.toFixed(2)}s (${totalFrames} frames) | ${WK} worker(s)`);

  await Promise.all([...Array(WK)].map(async (_, w) => {
    const startF = w * perWorker;
    const endF = Math.min(totalFrames, startF + perWorker);
    if (startF >= endF) return;

    const { browser, page } = await openPage(port, chromePath);
    const segFile = `seg_${w}.mp4`;
    const ff = spawn('ffmpeg', [
      '-y', '-loglevel', 'error',
      '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '14',
      '-pix_fmt', 'yuv420p', '-color_range', 'tv',
      segFile,
    ], { cwd: segDir, stdio: ['pipe', 'inherit', 'inherit'] });

    const closed = new Promise((res, rej) => {
      ff.on('error', rej);
      ff.on('close', (code) => (code === 0 ? res() : rej(new Error(`ffmpeg worker ${w} exited ${code}`))));
    });

    for (let f = startF; f < endF; f++) {
      await page.evaluate((t) => window.render(t), f / FPS);
      const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
      if (!ff.stdin.write(buf)) {
        await new Promise((r) => ff.stdin.once('drain', r));
      }
      if ((f - startF) % 60 === 0) {
        console.log(`  w${w}: ${f - startF}/${endF - startF} frames (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      }
    }
    ff.stdin.end();
    await closed;
    await browser.close();
  }));

  const segList = [...Array(WK)]
    .filter((_, w) => w * perWorker < totalFrames)
    .map((_, w) => `file 'seg_${w}.mp4'`)
    .join('\n');
  fs.writeFileSync(path.join(segDir, 'segs.txt'), segList, 'utf-8');
  fs.mkdirSync(path.dirname(outMp4), { recursive: true });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'segs.txt', '-c', 'copy', outMp4], {
    cwd: segDir,
    stdio: 'inherit',
  });
  console.log(`[render_video] DONE -> ${outMp4} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
} finally {
  server.close();
  fs.rmSync(segDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 150 });
}
