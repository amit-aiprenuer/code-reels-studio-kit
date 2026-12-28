"""Documentary & Animated Satellite Map Renderer (template: doc_map).

Renders 1080x1920 @ 30fps geopolitical/documentary briefings combining:
  - Real NASA Blue Marble / Sentinel-2 satellite maps (from engine/geo_map.py)
  - Animated shipping/corridor routes + glowing waypoints + tactical reticle HUD
  - Full-bleed documentary image plates with smooth Ken Burns camera motion
  - Bold gold-highlight karaoke captions in the Instagram/Shorts safe zone
"""
from __future__ import annotations

import json
import shutil
import subprocess
from pathlib import Path
from typing import Any

from theme import add_follow, apply_theme

ENGINE = Path(__file__).resolve().parent
RENDER_MJS = ENGINE / "render_video.mjs"

DOC_HTML = r"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1080px; height: 1920px; overflow: hidden; background: #070A0F; color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif; }
  #stage { position: relative; width: 1080px; height: 1920px; overflow: hidden; }
  #bg-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform-origin: center center; }
  #map-wrap { position: absolute; inset: 0; overflow: hidden; display: none; }
  #map-canvas { position: absolute; inset: 0; width: 1080px; height: 1920px; }
  .vignette { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(7,10,15,0.72) 0%, rgba(7,10,15,0.12) 28%, rgba(7,10,15,0.18) 65%, rgba(7,10,15,0.88) 100%); pointer-events: none; }
  .hud-top { position: absolute; top: 96px; left: 56px; right: 56px; display: flex; justify-content: space-between; align-items: center; }
  .pill { background: rgba(12,18,28,0.82); border: 1px solid rgba(255,255,255,0.18); border-radius: 999px; padding: 12px 24px; font-size: 22px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; }
  .coord { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 21px; color: #94A3B8; letter-spacing: 0.08em; }
  .stat-block { position: absolute; top: 230px; left: 60px; right: 60px; }
  .loc { font-size: 26px; font-weight: 700; letter-spacing: 0.18em; color: #CBD5E1; margin-bottom: 12px; }
  .stat-big { font-size: 74px; font-weight: 900; line-height: 1.03; letter-spacing: -0.02em; text-shadow: 0 10px 30px rgba(0,0,0,0.65); }
  .stat-sub { margin-top: 14px; font-size: 26px; font-weight: 600; color: #E2E8F0; opacity: 0.9; }
  .caption-box { position: absolute; bottom: 260px; left: 64px; right: 64px; text-align: center; font-size: 54px; font-weight: 900; line-height: 1.24; text-shadow: 0 4px 18px rgba(0,0,0,0.92), 0 0 2px #000; }
  .caption-box .hi { color: #FFD21A; transform: scale(1.06); display: inline-block; }
  .credit { position: absolute; bottom: 130px; left: 64px; right: 64px; text-align: center; font-size: 20px; color: rgba(255,255,255,0.55); letter-spacing: 0.06em; }
</style>
</head>
<body>
<div id="stage">
  <img id="bg-img" src="" alt=""/>
  <div id="map-wrap"><canvas id="map-canvas" width="1080" height="1920"></canvas></div>
  <div class="vignette"></div>
  <div class="hud-top">
    <div class="pill" id="series-pill">BRIEFING</div>
    <div class="coord" id="coord-txt">00.0000 N</div>
  </div>
  <div class="stat-block" id="stat-block">
    <div class="loc" id="loc-txt"></div>
    <div class="stat-big" id="stat-big"></div>
    <div class="stat-sub" id="stat-sub"></div>
  </div>
  <div class="caption-box" id="caption-box"></div>
  <div class="credit" id="credit-txt"></div>
</div>
<script>
const CFG = __CONFIG_JSON__;
const AUDIO = __AUDIO_JSON__;
const GEO_META = __GEO_META_JSON__;
window.DUR = Number(AUDIO.duration || 20) + 0.35;

const bgImg = document.getElementById('bg-img');
const mapWrap = document.getElementById('map-wrap');
const canvas = document.getElementById('map-canvas');
const ctx = canvas.getContext('2d');
let geoImg = null;

function lonLatToImg(lon, lat) {
  if (!GEO_META) return [0, 0];
  const z = GEO_META.z, n = Math.pow(2, z) * 256;
  const x = (lon + 180) / 360 * n;
  const y = (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * n;
  const [x0, y0] = GEO_META.merc;
  return [x - x0, y - y0];
}

function captionAt(t) {
  const words = AUDIO.words || [];
  let active = -1;
  for (let i = 0; i < words.length; i++) {
    if (t >= words[i].s && t <= words[i].e + 0.08) { active = i; break; }
  }
  if (active < 0) return '';
  const start = Math.floor(active / 4) * 4;
  return words.slice(start, start + 4).map((w, k) =>
    (start + k === active) ? `<span class="hi">${w.w}</span>` : w.w
  ).join(' ');
}

function drawSatellite(sc, p) {
  if (!geoImg || !GEO_META) return;
  const cf = sc.cam_from || { lonlat: [77, 15], s: 1.0 };
  const ct = sc.cam_to || cf;
  const lon = cf.lonlat[0] + (ct.lonlat[0] - cf.lonlat[0]) * p;
  const lat = cf.lonlat[1] + (ct.lonlat[1] - cf.lonlat[1]) * p;
  const s = (cf.s || 1.0) + ((ct.s || 1.0) - (cf.s || 1.0)) * p;
  const [cx, cy] = lonLatToImg(lon, lat);
  const scale = (1080 / Math.max(1, GEO_META.IW)) * 1.6 * s;

  ctx.clearRect(0, 0, 1080, 1920);
  ctx.save();
  ctx.translate(540 - cx * scale, 960 - cy * scale);
  ctx.scale(scale, scale);
  ctx.drawImage(geoImg, 0, 0);

  const routes = (CFG.geo && CFG.geo.routes) || {};
  for (const rname of (sc.draw || [])) {
    const r = routes[rname];
    if (!r || !r.lonlat) continue;
    const pts = r.lonlat.map(([lo, la]) => lonLatToImg(lo, la));
    ctx.strokeStyle = r.color || '#38BDF8';
    ctx.lineWidth = 6 / scale;
    ctx.setLineDash([16 / scale, 10 / scale]);
    ctx.beginPath();
    const maxSeg = Math.max(1, Math.floor((pts.length - 1) * Math.min(1, p * 1.35)) + 1);
    pts.slice(0, maxSeg + 1).forEach(([px, py], i) => i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py));
    ctx.stroke();
    ctx.setLineDash([]);
  }

  const labels = (CFG.geo && CFG.geo.labels) || [];
  for (const lb of labels) {
    const [lx, ly] = lonLatToImg(lb.lonlat[0], lb.lonlat[1]);
    ctx.fillStyle = lb.color || '#FFFFFF';
    ctx.beginPath();
    ctx.arc(lx, ly, 9 / scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = `800 ${26 / scale}px sans-serif`;
    ctx.fillText(lb.name, lx + 16 / scale, ly + 8 / scale);
  }
  ctx.restore();
}

window.render = function(t) {
  const beats = AUDIO.beats || [];
  let bi = beats.length - 1;
  for (let i = 0; i < beats.length; i++) {
    if (t < beats[i].end) { bi = i; break; }
  }
  const beat = beats[bi] || { start: 0, end: window.DUR };
  const sc = (CFG.scenes || [])[bi] || (CFG.scenes || [])[0] || {};
  const dur = Math.max(0.2, beat.end - beat.start);
  const p = Math.max(0, Math.min(1, (t - beat.start) / dur));

  document.getElementById('series-pill').textContent = CFG.series || 'BRIEFING';
  document.getElementById('coord-txt').textContent = sc.coord || '';
  document.getElementById('loc-txt').textContent = sc.loc || '';
  const sb = document.getElementById('stat-big');
  sb.textContent = sc.stat_big || '';
  sb.style.color = sc.accent || '#FFD21A';
  document.getElementById('stat-sub').textContent = sc.stat_sub || '';
  document.getElementById('credit-txt').textContent = (CFG.geo && CFG.geo.credit) || CFG.handle || '';
  document.getElementById('caption-box').innerHTML = captionAt(t);

  if (sc.map_mode === 'satellite' && geoImg) {
    bgImg.style.display = 'none';
    mapWrap.style.display = 'block';
    drawSatellite(sc, p);
  } else if (sc.plate) {
    mapWrap.style.display = 'none';
    bgImg.style.display = 'block';
    if (!bgImg.src.endsWith(sc.plate)) bgImg.src = sc.plate;
    const z = sc.cam === 'zoom_out' ? (1.14 - 0.12 * p) : (1.02 + 0.12 * p);
    bgImg.style.transform = `scale(${z.toFixed(4)})`;
  } else {
    mapWrap.style.display = 'none';
    bgImg.style.display = 'none';
  }
};

const loads = [];
if (GEO_META) {
  loads.push(new Promise((res) => {
    const im = new Image();
    im.onload = () => { geoImg = im; res(); };
    im.onerror = res;
    im.src = 'geo.jpg';
  }));
}
Promise.all(loads).then(() => { window.render(0); window.READY = true; });
</script>
</body>
</html>
"""


def render_doc_map(reel_dir: Path, job: dict[str, Any], audio_meta: dict[str, Any], render_cfg: dict[str, Any], brand_cfg: dict[str, Any] | None = None) -> Path:
    brand_cfg = brand_cfg or {}
    work = reel_dir / "work" / "doc_map_stage"
    work.mkdir(parents=True, exist_ok=True)
    rcfg = dict(job.get("render") or {})
    rcfg.setdefault("handle", job.get("handle") or brand_cfg.get("handle", "@my_brand"))

    plates_src = reel_dir / "work" / "plates"
    if plates_src.exists():
        shutil.copytree(plates_src, work / "plates", dirs_exist_ok=True)

    geo_meta = None
    geo_name = (rcfg.get("geo") or {}).get("name")
    if geo_name:
        geo_dir = ENGINE / "geo" / geo_name
        if (geo_dir / "albedo.jpg").exists() and (geo_dir / "meta.json").exists():
            shutil.copy2(geo_dir / "albedo.jpg", work / "geo.jpg")
            geo_meta = json.loads((geo_dir / "meta.json").read_text(encoding="utf-8"))

    html = (
        add_follow(apply_theme(DOC_HTML, brand_cfg.get("theme")), brand_cfg, dark=True, top=1340)
        .replace("__CONFIG_JSON__", json.dumps(rcfg, ensure_ascii=False))
        .replace("__AUDIO_JSON__", json.dumps(audio_meta, ensure_ascii=False))
        .replace("__GEO_META_JSON__", json.dumps(geo_meta, ensure_ascii=False))
    )
    (work / "index.html").write_text(html, encoding="utf-8")

    silent_mp4 = work / "video_silent.mp4"
    node_bin = shutil.which("node") or "node"
    subprocess.run(
        [
            node_bin, str(RENDER_MJS), str(work),
            "--size", f"{render_cfg.get('width', 1080)}x{render_cfg.get('height', 1920)}",
            "--fps", str(render_cfg.get("fps", 30)),
            "--workers", str(render_cfg.get("workers", 2)),
            "--out", str(silent_mp4),
        ],
        check=True,
    )
    return silent_mp4
