"""Flagship Editorial Code-Video Renderer (1080x1920 @ 30fps, zero video-model spend).

Produces crisp editorial motion graphics inspired by high-retention creator explainer reels:
  - paper_tear_intro   : Torn cream paper note + metallic paperclip opener ("This is DAY 15...")
  - instagram_profile  : Live animated Instagram profile card building avatar -> bio -> highlights -> 6-post grid
  - chaos_stamp        : Rapid clashing neon grid + slamming tilted "UNPROFESSIONAL" stamp
  - brand_guidelines   : Scrolling brand-guide sheet (palette swatches, typography, logo rules) + animated checklist pills
  - real_screen        : Real captured website/GitHub screenshot with smooth spotlight zoom-pan
  - workflow_pipeline  : Multi-input nodes flowing cleanly into an output summary card
  - terminal_card      : Dark macOS terminal typing real commands line-by-line
  - metric_compare     : Bold editorial before/after or stat comparison
  - part_outro         : Bold minimalist series end-card ("PART 16 — actual Instagram reels")
  - odometer_stat      : Rolling-digit counter on a rising colour panel (value, label, sub, prefix, suffix)
  - strike_list        : Slow old way scrolling past, struck out with a tilted label (rows, label)
  - flow_tree          : One goal branching into two checked lists (goal, groups: [{title, items}])
  - cta_comment        : Comment-keyword DM card with animated heart counter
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

EDITORIAL_HTML = r"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1080px; height: 1920px; overflow: hidden;
    background: #F1E9DC; color: #1E1915;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  }
  #stage {
    position: relative; width: 1080px; height: 1920px; overflow: hidden;
    background: radial-gradient(circle at 50% 42%, #F6F0E6 0%, #E7DCCB 100%);
  }
  .series-kicker {
    position: absolute; top: 96px; left: 0; right: 0; text-align: center;
    font-size: 23px; font-weight: 700; letter-spacing: 0.24em; text-transform: uppercase;
    color: rgba(45, 36, 28, 0.56); z-index: 20;
  }
  .headline-wrap {
    position: absolute; top: 185px; left: 72px; right: 72px; text-align: center; z-index: 20;
  }
  .hl-sub {
    font-size: 27px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
    color: rgba(45, 36, 28, 0.62); margin-bottom: 10px;
  }
  .hl-main {
    font-size: 78px; font-weight: 900; line-height: 1.06; letter-spacing: -0.03em; color: #1E1915;
  }
  .hl-main .italic-accent {
    font-family: Georgia, "Times New Roman", serif; font-style: italic; font-weight: 600; color: var(--accent, #C85A24);
  }
  #hero {
    position: absolute; inset: 0; z-index: 10;
  }
  .caption-bar {
    position: absolute; bottom: 180px; left: 72px; right: 72px; z-index: 30;
    display: flex; flex-direction: column; align-items: center; gap: 16px;
  }
  .caption-pill {
    background: rgba(24, 20, 17, 0.88); color: #F9F5EE;
    padding: 18px 34px; border-radius: 24px;
    font-size: 38px; font-weight: 700; line-height: 1.3; text-align: center;
    box-shadow: 0 14px 36px rgba(24, 18, 12, 0.22); max-width: 920px;
  }
  .caption-pill .hi { color: #F7B267; }
  .wave { display: flex; align-items: center; gap: 6px; height: 28px; }
  .wbar { width: 5px; border-radius: 4px; background: var(--accent, #C85A24); opacity: 0.72; }
  .handle-tag {
    position: absolute; bottom: 92px; left: 0; right: 0; text-align: center; z-index: 25;
    font-size: 22px; font-weight: 700; letter-spacing: 0.1em; color: rgba(30, 25, 21, 0.45);
  }

  /* Torn paper intro */
  .desk-bg {
    position: absolute; inset: 0;
    background: radial-gradient(circle at 30% 25%, #8CA8C4 0%, #6D8CAA 100%);
    display: flex; align-items: center; justify-content: center;
  }
  .torn-sheet {
    position: relative; width: 880px; height: 1460px; background: #EDE7DC;
    box-shadow: 0 28px 64px rgba(15, 24, 38, 0.34);
    border-radius: 6px; padding: 120px 80px;
    display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
  }
  .paper-clip {
    position: absolute; top: -44px; right: 120px; width: 82px; height: 240px;
    border: 9px solid #6F767E; border-radius: 44px;
    box-shadow: 2px 6px 12px rgba(0,0,0,0.22);
  }
  .paper-clip::after {
    content: ""; position: absolute; top: 32px; left: 16px; right: 16px; bottom: 26px;
    border: 8px solid #8A9199; border-radius: 30px;
  }

  /* IG Profile Card */
  .ig-card {
    position: absolute; top: 410px; left: 115px; width: 850px;
    background: #FFFFFF; border-radius: 42px; padding: 42px 40px 44px;
    box-shadow: 0 28px 70px rgba(34, 24, 15, 0.14); border: 2px solid rgba(180, 145, 110, 0.25);
  }
  .ig-top { display: flex; align-items: center; gap: 36px; margin-bottom: 24px; }
  .ig-avatar {
    width: 148px; height: 148px; border-radius: 50%;
    background: #2C1A11; display: flex; align-items: center; justify-content: center;
    font-size: 62px; color: #F5E6D3; font-weight: 900; border: 5px solid #D9B89C;
  }
  .ig-stats { display: flex; gap: 52px; flex: 1; justify-content: center; }
  .ig-stat { text-align: center; }
  .ig-stat b { display: block; font-size: 38px; color: #1E1915; }
  .ig-stat span { font-size: 22px; color: #6B625A; }
  .ig-bio { margin-bottom: 22px; }
  .ig-bio b { display: block; font-size: 32px; margin-bottom: 4px; }
  .ig-bio p { font-size: 24px; color: #5C534B; line-height: 1.35; }
  .ig-btns { display: flex; gap: 14px; margin-bottom: 28px; }
  .ig-btn { flex: 1; text-align: center; padding: 14px 0; border-radius: 14px; font-size: 24px; font-weight: 700; background: #EFECE7; color: #1E1915; }
  .ig-btn.primary { background: #1E1915; color: #FFF; }
  .ig-highlights { display: flex; justify-content: space-between; margin-bottom: 28px; padding: 0 10px; }
  .ig-hl { display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .ig-hl-ring { width: 92px; height: 92px; border-radius: 50%; border: 3px solid #D8C7B6; display: flex; align-items: center; justify-content: center; font-size: 30px; font-weight: 800; color: #FFF; }
  .ig-hl span { font-size: 19px; color: #5C534B; font-weight: 600; }
  .ig-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .ig-tile {
    height: 220px; border-radius: 16px; padding: 18px;
    display: flex; flex-direction: column; justify-content: flex-end;
    font-weight: 800; font-size: 25px; line-height: 1.18;
  }
  .palette-row { display: flex; justify-content: center; gap: 14px; margin-top: 26px; }
  .swatch-dot { width: 68px; height: 68px; border-radius: 50%; border: 4px solid #FFF; box-shadow: 0 6px 16px rgba(0,0,0,0.14); }

  /* Chaos Stamp */
  .chaos-grid {
    position: absolute; inset: 0; display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(5, 1fr);
  }
  .chaos-cell { display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 62px; }
  .chaos-badge {
    position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
    background: #141414; color: #FFF; padding: 26px 46px; border-radius: 22px;
    font-size: 66px; font-weight: 900; letter-spacing: 0.04em; border: 5px solid #FFF;
    box-shadow: 0 20px 50px rgba(0,0,0,0.45);
  }
  .stamp-box {
    position: absolute; top: 50%; left: 50%;
    background: #141210; color: #F06A2F; padding: 30px 58px;
    border: 8px solid #F06A2F; outline: 4px solid #141210; border-radius: 30px;
    font-size: 76px; font-weight: 900; letter-spacing: 0.09em;
    box-shadow: 0 28px 70px rgba(0,0,0,0.65);
  }

  /* Brand Guidelines Sheet */
  .guide-frame {
    position: absolute; top: 380px; left: 76px; width: 928px; height: 780px;
    background: #FBF7F0; border-radius: 34px; border: 5px solid var(--accent, #C85A24);
    overflow: hidden; box-shadow: 0 26px 65px rgba(45, 30, 15, 0.16);
  }
  .guide-inner { padding: 40px; }
  .guide-swatches { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin: 24px 0 32px; }
  .g-swatch { height: 210px; border-radius: 20px; padding: 20px; display: flex; flex-direction: column; justify-content: flex-end; font-weight: 800; font-size: 26px; }
  .guide-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 24px; }
  .guide-box { background: #EFE6D8; border-radius: 20px; padding: 26px; }
  .pills-wrap {
    position: absolute; top: 1205px; left: 76px; right: 76px;
    display: flex; flex-wrap: wrap; justify-content: center; gap: 18px;
  }
  .chk-pill {
    padding: 18px 30px; border-radius: 999px; font-size: 29px; font-weight: 700;
    background: #1F1B18; color: #FAF6EE; border: 2px solid transparent;
    box-shadow: 0 10px 24px rgba(0,0,0,0.12);
  }
  .chk-pill.active { background: var(--accent, #C85A24); color: #FFF; transform: scale(1.06); }

  /* Terminal / Pipeline / Real Screen / Part Outro / CTA */
  .card-panel {
    position: absolute; top: 430px; left: 84px; width: 912px;
    background: #FFFFFF; border-radius: 36px; padding: 48px;
    box-shadow: 0 28px 70px rgba(32, 22, 12, 0.13); border: 2px solid rgba(30,25,21,0.08);
  }
  .term-panel {
    position: absolute; top: 470px; left: 84px; width: 912px;
    background: #17191E; color: #E2E8F0; border-radius: 32px; padding: 42px;
    box-shadow: 0 28px 70px rgba(10, 14, 22, 0.3); font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  }
  .term-dots { display: flex; gap: 12px; margin-bottom: 28px; }
  .term-dots span { width: 18px; height: 18px; border-radius: 50%; }
  .browser-frame {
    position: absolute; top: 390px; left: 76px; width: 928px; height: 920px;
    background: #14171D; border-radius: 30px; overflow: hidden;
    box-shadow: 0 28px 70px rgba(18, 22, 30, 0.25); border: 3px solid rgba(255,255,255,0.15);
  }
  .browser-bar { height: 64px; background: #1E222B; display: flex; align-items: center; padding: 0 24px; gap: 14px; color: #94A3B8; font-size: 22px; font-family: ui-monospace, monospace; }
</style>
</head>
<body>
<div id="stage">
  <div class="series-kicker" id="series-kicker"></div>
  <div class="headline-wrap" id="headline-wrap">
    <div class="hl-sub" id="hl-sub"></div>
    <div class="hl-main" id="hl-main"></div>
  </div>
  <div id="hero"></div>
  <div class="caption-bar" id="caption-bar">
    <div class="caption-pill" id="caption-pill"></div>
    <div class="wave" id="wave"></div>
  </div>
  <div class="handle-tag" id="handle-tag"></div>
</div>

<script>
const CFG = __CONFIG_JSON__;
const AUDIO = __AUDIO_JSON__;
const GRID = __BEAT_GRID_JSON__;
window.DUR = Number(AUDIO.duration || 22) + 0.35;

const accent = CFG.accent || '#C85A24';
document.documentElement.style.setProperty('--accent', accent);
document.getElementById('handle-tag').textContent = CFG.handle || '@my_brand';

const waveEl = document.getElementById('wave');
for (let i = 0; i < 18; i++) {
  const b = document.createElement('div');
  b.className = 'wbar';
  b.style.height = '10px';
  waveEl.appendChild(b);
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

function captionHTML(t) {
  // Chunk inside the current beat so a caption never shows words from the next scene.
  const beat = (AUDIO.beats || []).find((b) => t < b.end);
  const words = (beat && beat.words) || AUDIO.words || [];
  let active = -1;
  for (let i = 0; i < words.length; i++) {
    if (t >= words[i].s && t <= words[i].e + 0.08) { active = i; break; }
  }
  if (active < 0) return '';
  const start = Math.floor(active / 5) * 5;
  return words.slice(start, start + 5).map((w, k) =>
    (start + k === active) ? `<span class="hi">${w.w}</span>` : w.w
  ).join(' ');
}

function renderTitle(ui) {
  const wrap = document.getElementById('headline-wrap');
  const kickerEl = document.getElementById('series-kicker');
  kickerEl.textContent = CFG.series_kicker || '';
  if (ui.hide_header) {
    wrap.style.display = 'none';
    kickerEl.style.display = ui.scene === 'paper_tear_intro' || ui.scene === 'task_hook' || ui.scene === 'chaos_stamp' ? 'none' : 'block';
    return;
  }
  wrap.style.display = 'block';
  kickerEl.style.display = 'block';
  document.getElementById('hl-sub').textContent = ui.kicker || '';
  const words = ui.title_words || [];
  const italicIdx = ui.italic_index ?? 0;
  document.getElementById('hl-main').innerHTML = words.map((w, i) =>
    i === italicIdx ? `<span class="italic-accent">${w}</span>` : w
  ).join(' ');
}

function noteHTML(ui, p, top) {
  if (!ui.note) return '';
  const o = easeOut((p - 0.35) * 4);
  return `<div style="position:absolute;top:${top}px;left:84px;right:84px;text-align:center;opacity:${o.toFixed(2)}">
    <span style="display:inline-block;padding:20px 34px;border-radius:22px;background:#EFE6D8;color:#1E1915;font-size:34px;font-weight:700">${ui.note}</span></div>`;
}

function renderScene(ui, p, t, energy) {
  const scene = ui.scene || 'brand_guidelines';

  if (scene === 'paper_tear_intro') {
    const sc = 0.94 + 0.06 * easeOut(p * 2.2);
    const rot = -1.6 + 1.6 * easeOut(p * 1.8);
    const barW = Math.round(440 * easeOut((p - 0.18) * 2.5));
    return `
      <div class="desk-bg">
        <div class="torn-sheet" style="transform:scale(${sc.toFixed(4)}) rotate(${rot.toFixed(2)}deg)">
          <div class="paper-clip"></div>
          <div style="font-size:44px;font-family:Georgia,serif;font-style:italic;color:#4A423A;margin-bottom:22px;opacity:${easeOut(p * 3).toFixed(2)}">
            ${ui.top_line || 'This is'}
          </div>
          <div style="font-size:128px;font-weight:900;letter-spacing:-0.03em;color:#1A1613;line-height:1">
            ${ui.big_line || 'DAY 15'}
          </div>
          <div style="width:${barW}px;height:12px;background:${accent};border-radius:6px;margin:28px auto 34px"></div>
          <div style="font-size:52px;font-weight:700;color:#2E2722;opacity:${easeOut((p - 0.25) * 2.5).toFixed(2)}">
            ${ui.bottom_prefix || 'of'} <span style="font-family:Georgia,serif;font-style:italic;color:${accent}">${ui.bottom_accent || 'visual branding'}</span>
          </div>
        </div>
      </div>`;
  }

  if (scene === 'instagram_profile') {
    const brandName = ui.profile_name || 'Bean Theory';
    const bio = ui.profile_bio || 'Specialty cafe · Consistent look, every post.';
    const initials = ui.avatar_text || 'BT';
    const hls = ui.highlights || ['Menu', 'Brews', 'Story', 'Visit', 'Merch'];
    const hlColors = ['#2C1A11', '#C85A24', '#5B3A29', '#D6B898', '#1F1B18'];
    const tiles = ui.tiles || [
      { bg: '#C68B59', fg: '#FFF', txt: 'Morning Pour' },
      { bg: '#2C1A11', fg: '#F5E6D3', txt: 'Espresso Bar' },
      { bg: '#1A1411', fg: '#F5E6D3', txt: brandName },
      { bg: '#E5D3BE', fg: '#2C1A11', txt: 'Storefront' },
      { bg: '#7A4B2A', fg: '#FFF', txt: 'Artisan Roast' },
      { bg: '#D9B89C', fg: '#1E1915', txt: 'Daily Ritual' },
    ];
    const showBio = easeOut((p - 0.10) * 4);
    const showHl = easeOut((p - 0.26) * 4);
    const yOff = Math.round((1 - easeOut(p * 3)) * 70);
    const tilesHTML = tiles.map((tl, idx) => {
      const tp = easeOut((p - (0.36 + idx * 0.08)) * 5);
      return `<div class="ig-tile" style="background:${tl.bg};color:${tl.fg};opacity:${tp.toFixed(2)};transform:scale(${(0.86 + 0.14 * tp).toFixed(3)})">${tl.txt}</div>`;
    }).join('');
    const dots = ['#2C1A11', '#C85A24', '#D6A87C', '#F2E5D5'].map((c, idx) => {
      const dp = easeOut((p - (0.76 + idx * 0.04)) * 6);
      return `<div class="swatch-dot" style="background:${c};opacity:${dp.toFixed(2)};transform:translateY(${((1 - dp) * 20).toFixed(1)}px)"></div>`;
    }).join('');
    return `
      <div class="ig-card" style="transform:translateY(${yOff}px)">
        <div class="ig-top">
          <div class="ig-avatar" style="transform:scale(${(0.8 + 0.2 * easeOut(p * 5)).toFixed(3)})">${initials}</div>
          <div class="ig-stats">
            <div class="ig-stat"><b>${ui.posts || '6'}</b><span>Posts</span></div>
            <div class="ig-stat"><b>${ui.followers || '1.2K'}</b><span>Followers</span></div>
            <div class="ig-stat"><b>${ui.following || '180'}</b><span>Following</span></div>
          </div>
        </div>
        <div class="ig-bio" style="opacity:${showBio.toFixed(2)}">
          <b>${brandName}</b>
          <p>${bio}</p>
        </div>
        <div class="ig-btns">
          <div class="ig-btn primary">Follow</div>
          <div class="ig-btn">Message</div>
          <div class="ig-btn">Email</div>
        </div>
        <div class="ig-highlights" style="opacity:${showHl.toFixed(2)}">
          ${hls.map((h, i) => `<div class="ig-hl"><div class="ig-hl-ring" style="background:${hlColors[i % hlColors.length]}">${h[0]}</div><span>${h}</span></div>`).join('')}
        </div>
        <div class="ig-grid">${tilesHTML}</div>
        <div class="palette-row">${dots}</div>
      </div>`;
  }

  if (scene === 'chaos_stamp') {
    const cols = ['#FF007F', '#00FF66', '#FFE600', '#00C8FF', '#FF3B00', '#9D00FF', '#FF00A8', '#B6FF00', '#FF6B00'];
    const words = ['HOT!', 'SALE', 'WOW', 'BUY', 'MENU', 'POST', '50%', 'Aa', 'NEW', 'SIP', 'OFFER', 'NOW', 'DEAL', 'CAFE', 'LOGO'];
    const tick = Math.floor(t * 7);
    const cells = Array.from({ length: 15 }, (_, i) => {
      const bg = cols[(i + tick * 2) % cols.length];
      const fg = cols[(i + tick * 3 + 4) % cols.length];
      const w = words[(i + tick) % words.length];
      const rot = ((i % 3) - 1) * 9;
      return `<div class="chaos-cell" style="background:${bg};color:${fg};transform:rotate(${rot}deg)">${w}</div>`;
    }).join('');
    const stamped = p > 0.52;
    const sp = easeOut((p - 0.52) * 5);
    const dim = stamped ? (0.72 * sp).toFixed(2) : '0';
    return `
      <div class="chaos-grid">${cells}</div>
      <div style="position:absolute;inset:0;background:rgba(10,10,12,${dim})"></div>
      ${!stamped
        ? `<div class="chaos-badge">${ui.chaos_label || 'RANDOM COLOURS'}</div>`
        : `<div class="stamp-box" style="transform:translate(-50%,-50%) rotate(-7deg) scale(${(1.6 - 0.6 * sp).toFixed(3)})">${ui.stamp_text || 'UNPROFESSIONAL'}</div>`
      }`;
  }

  if (scene === 'brand_guidelines') {
    const scrollY = Math.round(p * 170);
    const pills = ui.checklist || ['Colour palette', 'Typography', 'Logo placement', 'Image style', 'Design templates'];
    const activeCount = Math.floor(p * (pills.length + 1));
    const swatches = ui.swatches || [
      { name: 'Cream', hex: '#F4EDE2', bg: '#F4EDE2', fg: '#2C1A11' },
      { name: 'Roast', hex: '#3B2314', bg: '#3B2314', fg: '#F4EDE2' },
      { name: 'Leaf', hex: '#1F4D36', bg: '#1F4D36', fg: '#F4EDE2' },
      { name: 'Crema', hex: '#C87838', bg: '#C87838', fg: '#FFF' },
    ];
    return `
      <div class="guide-frame">
        <div class="guide-inner" style="transform:translateY(-${scrollY}px)">
          <div style="font-size:20px;font-weight:800;letter-spacing:0.18em;color:#8A7E72">01 · COLOUR SYSTEM</div>
          <div class="guide-swatches">
            ${swatches.map(s => `<div class="g-swatch" style="background:${s.bg};color:${s.fg}"><div>${s.name}</div><div style="font-size:19px;opacity:0.78;font-family:monospace">${s.hex}</div></div>`).join('')}
          </div>
          <div class="guide-row">
            <div class="guide-box" style="background:#1E422E;color:#F5EFE6">
              <div style="font-size:18px;letter-spacing:0.16em;opacity:0.7">02 · TYPOGRAPHY</div>
              <div style="font-size:108px;font-weight:900;line-height:1.05;margin:10px 0">Aa</div>
              <div style="font-size:24px;opacity:0.88">Headline 96 / Body 28</div>
            </div>
            <div class="guide-box">
              <div style="font-size:18px;letter-spacing:0.16em;color:#7A6F64">03 · VOICE &amp; TONE</div>
              <div style="font-size:38px;font-weight:900;margin:18px 0 10px;color:#1E1915">Warm. Witty. Brief.</div>
              <div style="font-size:22px;color:#5A5047;line-height:1.4">Consistent grid, clean margins, zero visual clutter.</div>
            </div>
          </div>
          <div class="guide-box">
            <div style="font-size:18px;letter-spacing:0.16em;color:#7A6F64;margin-bottom:12px">04 · APPLICATIONS</div>
            <div style="display:flex;gap:18px">
              <div style="flex:1;height:140px;border-radius:16px;background:#1E422E;color:#F4EDE2;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900">Packaging</div>
              <div style="flex:1;height:140px;border-radius:16px;background:#C87838;color:#FFF;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900">Social Grid</div>
            </div>
          </div>
        </div>
      </div>
      <div class="pills-wrap">
        ${pills.map((lbl, i) => `<div class="chk-pill ${i < activeCount ? 'active' : ''}">✓ ${lbl}</div>`).join('')}
      </div>`;
  }

  if (scene === 'real_screen') {
    const r = ui.real || {};
    const zoom = 1.0 + (r.zoom ?? 0.25) * easeOut(p);
    const tx = (r.pan ?? -40) * easeOut(p);
    return `
      <div class="browser-frame">
        <div class="browser-bar"><span>● ● ●</span><span style="margin-left:14px">${r.url || 'live-proof.example.com'}</span></div>
        <div style="position:relative;width:100%;height:856px;overflow:hidden;background:#0F1116">
          <img src="${r.src || ''}" style="width:100%;height:100%;object-fit:cover;transform-origin:center 28%;transform:scale(${zoom.toFixed(4)}) translateX(${tx.toFixed(1)}px)"/>
        </div>
      </div>${noteHTML(ui, p, 1350)}`;
  }

  if (scene === 'workflow_pipeline') {
    const inputs = ui.inputs || ['Brand Palette', 'Fonts', 'Templates', 'Photography'];
    const lines = ui.out_lines || ['Instant recognition', 'Faster production', 'Higher trust'];
    return `
      <div class="card-panel">
        <div style="font-size:22px;font-weight:800;letter-spacing:0.16em;color:#7A6E63;margin-bottom:22px">INPUT SYSTEM</div>
        <div style="display:flex;flex-wrap:wrap;gap:14px;margin-bottom:36px">
          ${inputs.map((x, i) => {
            const ip = easeOut((p - i * 0.1) * 4);
            return `<div style="padding:18px 28px;border-radius:18px;background:#F3ECE0;font-size:28px;font-weight:800;border:2px solid #DFD3C3;opacity:${ip.toFixed(2)};transform:translateY(${((1-ip)*24).toFixed(1)}px)">${x}</div>`;
          }).join('')}
        </div>
        <div style="text-align:center;font-size:48px;color:${accent};margin-bottom:28px">↓</div>
        <div style="background:#1D1916;color:#FAF5EC;border-radius:26px;padding:34px">
          <div style="font-size:34px;font-weight:900;color:#F7B267;margin-bottom:18px">${ui.out_title || 'Consistent Brand Output'}</div>
          ${lines.map((ln, i) => {
            const lp = easeOut((p - 0.35 - i * 0.14) * 4);
            return `<div style="font-size:30px;font-weight:600;margin:12px 0;opacity:${lp.toFixed(2)}">✓ &nbsp;${ln}</div>`;
          }).join('')}
        </div>
      </div>`;
  }

  if (scene === 'terminal_card') {
    const cmds = ui.cmds || ['python engine/build_reel.py reels/DAY15_BRANDING'];
    return `
      <div class="term-panel">
        <div class="term-dots"><span style="background:#FF5F56"></span><span style="background:#FFBD2E"></span><span style="background:#27C93F"></span></div>
        ${cmds.map((c, i) => {
          const cp = clamp((p - i * 0.25) * 2.2, 0, 1);
          const vis = c.slice(0, Math.max(1, Math.round(c.length * cp)));
          return `<div style="font-size:32px;line-height:1.55;margin-bottom:16px"><span style="color:#4ADE80">$</span> ${vis}</div>`;
        }).join('')}
        <div style="margin-top:28px;padding:18px 24px;border-radius:16px;background:rgba(74,222,128,0.14);color:#4ADE80;font-size:28px;font-weight:700;opacity:${easeOut((p - 0.6) * 4).toFixed(2)}">
          ✓ ${ui.done_line || 'Rendered 1080x1920 @ 30fps · -14 LUFS'}
        </div>
      </div>`;
  }

  if (scene === 'metric_compare') {
    return `
      <div class="card-panel" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px">
        <div style="background:#F7EFE7;border-radius:26px;padding:36px;text-align:center">
          <div style="font-size:24px;font-weight:800;color:#8A7E72;margin-bottom:16px">${ui.left_label || 'BEFORE'}</div>
          <div style="font-size:88px;font-weight:900;color:#B91C1C">${ui.left_value || 'Random'}</div>
          <div style="font-size:26px;color:#574E46;margin-top:14px">${ui.left_sub || 'Zero recall'}</div>
        </div>
        <div style="background:#1E1915;border-radius:26px;padding:36px;text-align:center;color:#FAF5EC;transform:scale(${(0.95 + 0.05 * easeOut(p * 3)).toFixed(3)})">
          <div style="font-size:24px;font-weight:800;color:#F7B267;margin-bottom:16px">${ui.right_label || 'AFTER'}</div>
          <div style="font-size:88px;font-weight:900;color:${ui.right_color || '#4ADE80'}">${ui.right_value || 'System'}</div>
          <div style="font-size:26px;color:#D6CEC4;margin-top:14px">${ui.right_sub || 'Instant identity'}</div>
        </div>
      </div>${(ui.items || []).map((x, i) => {
        const o = easeOut((p - 0.45 - i * 0.1) * 6);
        return `<div style="position:absolute;top:${850 + i * 136}px;left:84px;width:912px;padding:32px 40px;border-radius:26px;background:#EFE6D8;color:#1E1915;font-size:38px;font-weight:800;opacity:${o.toFixed(2)};transform:translateX(${((1 - o) * 80).toFixed(1)}px)"><span style="color:${accent}">↻</span> &nbsp;${x}</div>`;
      }).join('')}${noteHTML(ui, p, 880 + (ui.items || []).length * 136)}`;
  }

  if (scene === 'part_outro') {
    const sc = 0.85 + 0.15 * easeOut(p * 3);
    const barW = Math.round(620 * easeOut((p - 0.12) * 3));
    return `
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:80px">
        <div style="font-size:44px;font-weight:700;letter-spacing:0.24em;color:#4A423A;margin-bottom:12px">${ui.part_label || 'PART'}</div>
        <div style="font-size:320px;font-weight:900;line-height:0.92;letter-spacing:-0.05em;color:#141210;transform:scale(${sc.toFixed(4)})">${ui.part_number || '16'}</div>
        <div style="width:${barW}px;height:14px;background:${accent};border-radius:7px;margin:24px 0 42px"></div>
        <div style="font-size:66px;font-weight:800;color:#1E1915;opacity:${easeOut((p - 0.25) * 3).toFixed(2)}">
          <span style="font-family:Georgia,serif;font-style:italic;color:${accent}">${ui.sub_accent || 'actual'}</span> ${ui.sub_bold || 'Instagram'}
        </div>
        <div style="display:flex;align-items:center;gap:22px;margin-top:12px;opacity:${easeOut((p - 0.35) * 3).toFixed(2)}">
          <span style="font-family:Georgia,serif;font-style:italic;font-size:96px;font-weight:700;color:${accent}">${ui.bottom_word || 'reels'}</span>
          <span style="display:inline-flex;align-items:center;justify-content:center;width:96px;height:96px;border-radius:24px;background:#1A1613;color:${accent};font-size:48px;transform:rotate(-8deg)">▶</span>
        </div>
      </div>`;
  }

  if (scene === 'task_hook') {
    const tasks = ui.tasks || [];
    const n = easeOut(p * 5);
    return `<div style="position:absolute;inset:0;background:linear-gradient(160deg,#C85A24 0%,#F7B267 100%)"></div>
      <div style="position:absolute;top:130px;left:0;right:0;text-align:center;color:#1A1613">
        <div style="font-size:72px;font-weight:900;letter-spacing:-0.02em">${ui.top_line || ''}</div>
        <div style="font-size:360px;font-weight:900;line-height:0.95;transform:scale(${(1.5 - 0.5 * n).toFixed(3)})">${ui.big_line || ''}</div>
        <div style="font-size:72px;font-weight:900;letter-spacing:-0.02em">${ui.bottom_line || ''}</div></div>
      <div style="position:absolute;top:760px;left:110px;right:110px">${tasks.map((x, i) => {
        const o = easeOut((p - i * 0.05) * 7), k = easeOut((p - 0.42 - i * 0.07) * 8);
        return `<div style="margin-top:16px;padding:26px 36px;border-radius:24px;background:#FFFFFF;color:#1E1915;font-size:40px;font-weight:800;opacity:${o.toFixed(2)};transform:translateY(${((1 - o) * 50).toFixed(1)}px)"><span style="position:relative">${x}<span style="position:absolute;left:-6px;top:52%;height:7px;border-radius:4px;background:#B91C1C;width:${(k * 104).toFixed(1)}%"></span></span></div>`;
      }).join('')}</div>`;
  }

  if (scene === 'booking_calendar') {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], hrs = ['9 am', '10 am', '11 am', '2 pm', '3 pm'];
    const booked = [[1, 0], [3, 1], [0, 2], [4, 3], [2, 4], [2, 1], [0, 4]];
    return `<div class="card-panel" style="top:410px;padding:40px">
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:36px;font-weight:900;margin-bottom:28px"><span>Pick a time</span><span style="font-size:26px;padding:12px 24px;border-radius:999px;background:${accent};color:#1A1613">Booking link</span></div>
      <div style="display:grid;grid-template-columns:110px repeat(5,1fr);gap:12px">
        <div></div>${days.map(d => `<div style="text-align:center;font-size:28px;font-weight:800;color:#5C534B">${d}</div>`).join('')}
        ${hrs.map((h, y) => `<div style="font-size:25px;font-weight:700;color:#5C534B;display:flex;align-items:center">${h}</div>` + days.map((_, x) => {
          const k = booked.findIndex(b => b[0] === x && b[1] === y), o = k < 0 ? 0 : easeOut((p - 0.22 - k * 0.09) * 8);
          return `<div style="position:relative;height:122px;border-radius:18px;background:#F3ECE0"><div style="position:absolute;inset:0;border-radius:18px;background:${accent};color:#1A1613;display:flex;align-items:center;justify-content:center;font-size:25px;font-weight:800;opacity:${o.toFixed(2)};transform:scale(${(0.6 + 0.4 * o).toFixed(3)})">Booked</div></div>`;
        }).join('')).join('')}
      </div></div>`;
  }

  if (scene === 'followup_sequence') {
    const steps = ui.steps || [['Day 1', 'Thanks for your enquiry'], ['Day 3', 'Here is a quick example'], ['Day 7', 'Shall we book a call?']];
    const line = clamp((p - 0.12) / 0.6, 0, 1), done = easeOut((p - 0.74) * 6);
    return `<div style="position:absolute;top:430px;left:84px;width:912px">
      <div style="position:absolute;left:38px;top:60px;width:8px;height:690px;border-radius:4px;background:#DFD3C3"><div style="width:8px;border-radius:4px;background:${accent};height:${(line * 100).toFixed(1)}%"></div></div>
      ${steps.map(([d, m], i) => {
        const o = easeOut((line - i * 0.3) * 7);
        return `<div style="display:flex;align-items:center;gap:36px;margin-bottom:36px"><div style="position:relative;width:84px;height:84px;flex:none;border-radius:50%;background:${o > 0.4 ? accent : '#DFD3C3'};color:#1A1613;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900">${o > 0.4 ? '✓' : ''}</div>
          <div style="flex:1;background:#FFFFFF;border:2px solid #DFD3C3;border-radius:28px;padding:34px 36px;opacity:${(0.25 + 0.75 * o).toFixed(2)}"><div style="font-size:28px;font-weight:800;color:#5C534B">${d} · sent automatically</div><div style="font-size:39px;font-weight:800;margin-top:8px">${m}</div></div></div>`;
      }).join('')}
      <div style="display:flex;align-items:center;gap:36px;opacity:${done.toFixed(2)};transform:scale(${(0.9 + 0.1 * done).toFixed(3)})"><div style="position:relative;width:84px;height:84px;flex:none;border-radius:50%;background:#1D1916;color:#F7B267;display:flex;align-items:center;justify-content:center;font-size:42px">★</div><div style="flex:1;background:#1D1916;color:#FAF5EC;border-radius:28px;padding:40px 36px;font-size:42px;font-weight:900">Lead replied</div></div></div>`;
  }

  if (scene === 'ai_chat') {
    const say = (txt, mine, at, tag) => {
      const o = easeOut((p - at) * 7);
      return `<div style="display:flex;justify-content:${mine ? 'flex-end' : 'flex-start'};margin-top:30px;opacity:${o.toFixed(2)};transform:translateY(${((1 - o) * 40).toFixed(1)}px)"><div style="max-width:640px;padding:28px 34px;border-radius:30px;background:${mine ? accent : '#F3ECE0'};color:#1A1613;font-size:38px;font-weight:700;line-height:1.3">${tag ? `<div style="font-size:24px;font-weight:800;margin-bottom:6px">${tag}</div>` : ''}${txt}</div></div>`;
    };
    const h = easeOut((p - 0.74) * 6);
    return `<div class="card-panel" style="top:410px;min-height:880px">
      <div style="font-size:34px;font-weight:900;padding-bottom:22px;border-bottom:2px solid #DFD3C3">Customer chat</div>
      ${say('Are you open on Saturday?', false, 0.08)}${say('Yes, we are. Want to book a visit?', true, 0.26, 'AI assistant')}${say('I need a custom package', false, 0.52)}
      <div style="margin-top:44px;padding:32px 36px;border-radius:26px;background:#1D1916;color:#FAF5EC;font-size:38px;font-weight:800;text-align:center;opacity:${h.toFixed(2)};transform:scale(${(0.9 + 0.1 * h).toFixed(3)})">Passed to <span style="color:#F7B267">you</span></div></div>`;
  }

  if (scene === 'auto_dashboard') {
    const bars = [42, 58, 50, 72, 66, 88], g = easeOut((p - 0.1) * 1.7), b = easeOut((p - 0.62) * 5);
    const pts = [70, 60, 64, 40, 34, 12].map((y, i) => `${i * 156 + 18},${y * 1.8 + 10}`).join(' ');
    return `<div class="card-panel" style="top:410px;padding:42px">
      <div style="font-size:36px;font-weight:900;margin-bottom:28px">Weekly dashboard</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:28px">${['Leads', 'Sales', 'Ad spend'].map((l, i) => `<div style="background:#F3ECE0;border-radius:22px;padding:26px"><div style="font-size:28px;font-weight:800;color:#5C534B">${l}</div><div style="height:22px;border-radius:11px;background:${accent};margin-top:22px;width:${(g * [86, 64, 48][i]).toFixed(0)}%"></div></div>`).join('')}</div>
      <div style="height:330px;display:flex;align-items:flex-end;gap:22px;border-bottom:4px solid #DFD3C3">${bars.map((v, i) => `<div style="flex:1;border-radius:14px 14px 0 0;background:${i === 5 ? accent : '#1D1916'};height:${(v * easeOut((p - 0.1 - i * 0.05) * 3)).toFixed(1)}%"></div>`).join('')}</div>
      <svg width="820" height="170" viewBox="0 0 820 170" style="margin-top:24px;display:block"><polyline points="${pts}" fill="none" stroke="${accent}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - g).toFixed(3)}"/></svg>
    </div><div style="position:absolute;top:1330px;left:0;right:0;text-align:center;opacity:${b.toFixed(2)}"><span style="display:inline-block;padding:24px 40px;border-radius:999px;background:#1D1916;color:#FAF5EC;font-size:36px;font-weight:800">✓ Ready every Monday</span></div>`;
  }

  if (scene === 'email_drafts') {
    const rows = ui.rows || [['Quote request', 'Thanks for reaching out...'], ['Change my booking', 'No problem, here are...'], ['Invoice question', 'Your invoice is attached...'], ['Partnership idea', 'Thanks for the idea...']];
    return `<div class="card-panel" style="top:410px;padding:40px">
      <div style="display:flex;justify-content:space-between;font-size:36px;font-weight:900;margin-bottom:14px"><span>Inbox</span><span style="color:#5C534B;font-size:28px">You only approve</span></div>
      ${rows.map(([a, d], i) => {
        const k = easeOut((p - 0.08 - i * 0.09) * 6), ok = easeOut((p - 0.52 - i * 0.09) * 8);
        const shown = d.slice(0, Math.round(d.length * clamp((p - 0.12 - i * 0.09) * 3.5, 0, 1)));
        return `<div style="display:flex;align-items:center;gap:22px;margin-top:20px;padding:30px;border-radius:24px;background:#F3ECE0;opacity:${k.toFixed(2)}"><div style="flex:1"><div style="font-size:36px;font-weight:800">${a}</div><div style="font-size:29px;font-weight:600;color:#5C534B;margin-top:8px;min-height:40px">${shown ? 'AI draft: ' + shown : ''}</div></div>
          <div style="width:170px;text-align:center;padding:18px 0;border-radius:16px;font-size:28px;font-weight:800;background:${ok > 0.5 ? accent : '#FFFFFF'};color:#1A1613;transform:scale(${(1 + 0.12 * Math.sin(Math.PI * ok)).toFixed(3)})">${ok > 0.5 ? '✓ Sent' : 'Approve'}</div></div>`;
      }).join('')}</div>`;
  }

  if (scene === 'social_planner') {
    const kinds = [['Reel', accent, '#1A1613'], ['Post', '#1D1916', '#FAF5EC'], ['Story', '#F7B267', '#1A1613']];
    const b = easeOut((p - 0.74) * 6);
    return `<div class="card-panel" style="top:410px;padding:40px">
      <div style="font-size:36px;font-weight:900;margin-bottom:26px">This month</div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:12px">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<div style="text-align:center;font-size:26px;font-weight:800;color:#5C534B">${d}</div>`).join('')}
      ${Array.from({ length: 28 }, (_, i) => {
        const on = [0, 2, 4, 5].includes(i % 7), [l, bg, fg] = kinds[(i + Math.floor(i / 7)) % 3], o = on ? easeOut((p - 0.1 - i * 0.02) * 9) : 0;
        return `<div style="position:relative;height:148px;border-radius:16px;background:#F3ECE0"><div style="position:absolute;inset:0;border-radius:16px;background:${bg};color:${fg};display:flex;align-items:center;justify-content:center;font-size:27px;font-weight:800;opacity:${o.toFixed(2)};transform:scale(${(0.5 + 0.5 * o).toFixed(3)})">${l}</div></div>`;
      }).join('')}</div></div>
      <div style="position:absolute;top:1360px;left:0;right:0;text-align:center;opacity:${b.toFixed(2)}"><span style="display:inline-block;padding:22px 40px;border-radius:999px;background:#1D1916;color:#FAF5EC;font-size:36px;font-weight:800">✓ Month scheduled</span></div>`;
  }

  if (scene === 'missed_leads') {
    const rows = ui.rows || [['Email', 'Can I get a quote?'], ['Instagram DM', 'Is this still available?'], ['Website form', 'Please call me back'], ['WhatsApp', 'What are your prices?']];
    return `<div class="card-panel" style="top:410px">
      <div style="display:flex;justify-content:space-between;font-size:34px;font-weight:900;margin-bottom:30px"><span>New enquiries</span><span style="color:#B91C1C">Nobody assigned</span></div>
      ${rows.map(([from, msg], i) => {
        const ip = easeOut((p - 0.06 - i * 0.12) * 5), mp = easeOut((p - 0.58 - i * 0.05) * 6);
        return `<div style="display:flex;align-items:center;gap:24px;padding:32px 28px;margin-top:20px;border-radius:24px;background:#F3ECE0;opacity:${ip.toFixed(2)};transform:translateX(${((1 - ip) * 80).toFixed(1)}px)">
          <div style="width:20px;height:20px;border-radius:50%;background:${accent}"></div>
          <div style="flex:1"><div style="font-size:26px;font-weight:700;color:#5C534B">${from}</div><div style="font-size:36px;font-weight:800;margin-top:4px">${msg}</div></div>
          <div style="font-size:26px;font-weight:800;color:#FFF;background:#B91C1C;border-radius:999px;padding:12px 22px;opacity:${mp.toFixed(2)};transform:scale(${(1.4 - 0.4 * mp).toFixed(3)})">Missed</div></div>`;
      }).join('')}</div>`;
  }

  if (scene === 'manual_report') {
    const cols = ui.cols || ['Channel', 'Leads', 'Spend', 'Sales'];
    const rows = ui.rows || ['Google Ads', 'Instagram', 'Email', 'Website', 'WhatsApp', 'Referrals'];
    const at = clamp(p * 1.15, 0, 1) * rows.length * 3;
    const cell = 'height:108px;display:flex;align-items:center;padding:0 22px;border-right:2px solid #DFD3C3;border-bottom:2px solid #DFD3C3;';
    return `<div class="card-panel" style="top:410px;padding:0;overflow:hidden">
      <div style="padding:30px 36px;background:#1D1916;color:#FAF5EC;font-size:34px;font-weight:800">Weekly report, typed by hand</div>
      <div style="display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr">
        ${cols.map(c => `<div style="${cell}background:#F3ECE0;font-size:30px;font-weight:800">${c}</div>`).join('')}
        ${rows.map((r, y) => `<div style="${cell}font-size:30px;font-weight:700">${r}</div>` + [0, 1, 2].map(x => {
          const k = y * 3 + x, f = clamp(at - k, 0, 1), on = at >= k && at < k + 1;
          return `<div style="${cell}${on ? `box-shadow:inset 0 0 0 5px ${accent};` : ''}"><div style="height:24px;border-radius:8px;background:#5C534B;width:${(f * (58 + (k * 17) % 38)).toFixed(0)}%"></div></div>`;
        }).join('')).join('')}
      </div></div>`;
  }

  if (scene === 'follow_up') {
    const m = easeOut((p - 0.05) * 5), q = easeOut((p - 0.62) * 5);
    const days = ui.days || ['Monday', 'Wednesday', 'Friday'];
    return `<div class="card-panel" style="top:410px;min-height:860px">
      <div style="font-size:34px;font-weight:900;padding-bottom:26px;border-bottom:2px solid #DFD3C3">New lead</div>
      <div style="margin:40px 0 0 auto;max-width:640px;padding:30px 34px;border-radius:30px 30px 8px 30px;background:${accent};color:#1A1613;font-size:38px;font-weight:700;line-height:1.3;opacity:${m.toFixed(2)};transform:scale(${(0.9 + 0.1 * m).toFixed(3)});transform-origin:right bottom">${ui.message || 'Thanks for your enquiry! Any questions?'}</div>
      ${days.map((d, i) => `<div style="display:flex;align-items:center;gap:22px;margin-top:46px;font-size:30px;font-weight:700;color:#5C534B;opacity:${easeOut((p - 0.28 - i * 0.1) * 6).toFixed(2)}"><div style="flex:1;height:3px;background:#DFD3C3"></div>${d}: no follow-up<div style="flex:1;height:3px;background:#DFD3C3"></div></div>`).join('')}
      <div style="margin-top:60px;text-align:center;opacity:${q.toFixed(2)};transform:scale(${(1.3 - 0.3 * q).toFixed(3)})"><span style="display:inline-block;padding:22px 40px;border-radius:22px;background:#B91C1C;color:#FFF;font-size:44px;font-weight:900">Lead gone cold</span></div></div>`;
  }

  // --- moves learned from the reference clips (see remotion/MOTION_PLAYBOOK.md) ---
  // sec = seconds since this beat started; snap = about 5 frames of travel, small overshoot, settled by about 15
  const b0 = (AUDIO.beats || []).find(b => t < b.end) || (AUDIO.beats || []).slice(-1)[0] || { start: 0, end: window.DUR };
  const sec = Math.max(0, t - b0.start), len = Math.max(0.6, b0.end - b0.start);
  const snap = (at) => { const x = sec - at; return x <= 0 ? 0 : 1 - Math.exp(-13.3 * x) * (Math.cos(18.9 * x) + 0.704 * Math.sin(18.9 * x)); };
  const fade = (at, d = 0.14) => clamp((sec - at) / d, 0, 1);

  if (scene === 'odometer_stat') {
    // value: number to count to (needs a source), prefix / suffix, label, sub
    const dec = ui.decimals || 0, goal = Math.round((ui.value || 0) * Math.pow(10, dec));
    const val = (s) => goal * (1 - Math.pow(1 - clamp((s - 0.35) / 1.0, 0, 1), 4));
    const v = val(sec), before = val(sec - 1 / 30);
    let roll = v % 1, cells = '';
    for (let k = 0; k < Math.max(dec + 1, String(goal).length); k++) {
      const place = Math.pow(10, k), d = Math.floor(v / place) % 10, on = k <= dec || v >= place;
      const blur = Math.min(5, 3 * (v - before) / place);
      if (k === dec && dec) cells = '<span>.</span>' + cells;
      if (k > dec && (k - dec) % 3 === 0 && on) cells = '<span>,</span>' + cells;
      if (on) cells = `<span style="display:inline-block;position:relative;width:.62em;height:1.1em;overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 14%,#000 86%,transparent)"><span style="position:absolute;inset:0;text-align:center;transform:translateY(${(-roll * 1.1).toFixed(3)}em);${blur > 0.75 ? `filter:blur(${blur.toFixed(1)}px)` : ''}"><span style="display:block;height:1.1em">${d}</span><span style="display:block;height:1.1em">${(d + 1) % 10}</span></span></span>` + cells;
      roll = d === 9 ? roll : 0;
    }
    const chars = String(goal).length * 1.15 + String((ui.prefix || '') + (ui.suffix || '')).length;
    return `<div class="card-panel" style="top:430px;height:820px;padding:0;overflow:hidden">
      <div style="padding:52px 54px;font-size:62px;font-weight:900;letter-spacing:-0.03em;color:#1A1613;opacity:${fade(0.05)}">${ui.label || ''}</div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:${(600 * snap(0.28)).toFixed(1)}px;background:${accent};color:#1A1613;padding:150px 0 0 50px">
        <div style="display:flex;align-items:center;line-height:1.1;font-weight:900;letter-spacing:-0.02em;font-size:${Math.min(250, Math.floor(1250 / Math.max(1, chars)))}px">${ui.prefix || ''}${cells}${ui.suffix || ''}</div>
        <div style="margin-top:16px;font-size:44px;font-weight:700;opacity:${fade(1.3)}">${ui.sub || ''}</div>
      </div></div>`;
  }

  if (scene === 'strike_list') {
    // rows: the slow old way, label: what is wrong with it
    const rows = ui.rows || [], cut = Math.min(len * 0.5, 1.6), s = snap(cut + 0.16);
    return `<div class="card-panel" style="top:430px;height:800px;padding:0;overflow:hidden">
      <div style="padding:34px 54px;transform:translateY(${(-sec * 26).toFixed(1)}px)">
        ${rows.map((r, i) => `<div style="display:flex;gap:30px;padding:26px 0;font-size:48px;font-weight:700;color:#1E1915;opacity:${fade(0.08 + i * 0.1)}"><span style="color:#6B625A">${i + 1}</span>${r}</div>`).join('')}
      </div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;opacity:${sec > cut ? 1 : 0}"><path d="M5 88 L95 12" stroke="#D92D20" stroke-width="10" vector-effect="non-scaling-stroke" stroke-linecap="round" style="clip-path:inset(0 ${(100 - 100 * easeOut((sec - cut) / 0.3)).toFixed(1)}% 0 0)"/></svg>
      <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:${fade(cut + 0.16, 0.07)}"><span style="padding:18px 42px;border-radius:18px;background:#D92D20;color:#FFF;font-size:54px;font-weight:800;white-space:nowrap;transform:rotate(-7deg) scale(${(1.5 - 0.5 * s).toFixed(3)})">${ui.label || ''}</span></div></div>`;
  }

  if (scene === 'flow_tree') {
    // goal: one line; groups: two of {title, items}
    const groups = (ui.groups || []).slice(0, 2);
    const line = (d, at) => `<path d="${d}" pathLength="1" fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="${(1 - easeOut((sec - at) / 0.3)).toFixed(3)}" opacity="${sec > at ? 1 : 0}"/>`;
    return `<svg width="1080" height="1920" style="position:absolute;inset:0">${line('M540 590 L540 690', 0.25)}${line('M540 810 C540 900 290 860 290 950', 0.75)}${line('M540 810 C540 900 790 860 790 950', 0.95)}</svg>
      <div style="position:absolute;left:110px;top:430px;width:860px;height:160px;border-radius:36px;background:#FFF;border:2px solid #DFD3C3;box-shadow:0 28px 70px rgba(34,24,15,0.14);display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;letter-spacing:-0.03em;color:#1A1613;transform:scale(${(0.9 + 0.1 * snap(0)).toFixed(3)})">${ui.goal || ''}</div>
      <div style="position:absolute;left:470px;top:680px;width:140px;height:140px;border-radius:42px;background:#1A1613;display:flex;align-items:center;justify-content:center;transform:scale(${Math.max(0, snap(0.45)).toFixed(3)})"><svg width="80" height="80" viewBox="0 0 100 100"><path d="M56 8 L20 56 L48 56 L42 92 L80 42 L52 42 Z" fill="#F7B267"/></svg></div>
      ${groups.map((g, i) => { const at = 1.0 + i * 0.2; return `<div style="position:absolute;left:${80 + i * 500}px;top:950px;width:420px;min-height:400px;padding:34px;border-radius:36px;background:#FFF;border:2px solid #DFD3C3;box-shadow:0 28px 70px rgba(34,24,15,0.14);opacity:${fade(at)};transform:translateY(${((1 - snap(at)) * 60).toFixed(1)}px)">
        <div style="font-size:32px;font-weight:700;color:#6B625A;margin-bottom:20px">${g.title || ''}</div>
        ${(g.items || []).map((x, k) => `<div style="font-size:38px;font-weight:800;color:#1E1915;padding:14px 0;opacity:${fade(at + 0.2 + k * 0.13)};transform:scale(${(0.85 + 0.15 * snap(at + 0.2 + k * 0.13)).toFixed(3)});transform-origin:0 50%"><span style="color:${accent}">✓</span> ${x}</div>`).join('')}</div>`; }).join('')}`;
  }

  // cta_comment (a like count shows only when the job supplies a real `likes` number)
  return `
    <div class="card-panel" style="top:520px;text-align:center">
      <div style="font-size:28px;font-weight:700;color:#6E6257;margin-bottom:16px">${ui.cta_prompt || 'Comment below'}</div>
      <div style="font-size:128px;font-weight:900;letter-spacing:-0.03em;color:${accent};line-height:1">${ui.cta_keyword || 'KIT'}</div>
      <div style="margin:36px auto 0;max-width:680px;background:#F6F1E9;border-radius:999px;padding:22px 34px;display:flex;justify-content:space-between;align-items:center;font-size:30px;font-weight:800">
        <span>💬 &nbsp;${ui.cta_keyword || 'KIT'}</span>
        <span style="color:#E11D48">❤${ui.likes ? ' ' + ui.likes : ''}</span>
      </div>
      <div style="margin-top:26px;font-size:28px;color:#4B423A;font-weight:600">${ui.cta_sub || 'Full setup kit sent to your DM'}</div>
    </div>
    <div class="pills-wrap" style="top:1110px">${(ui.recap || []).map((x, i) => {
      const o = easeOut((p - 0.08 - i * 0.07) * 6);
      return `<div class="chk-pill" style="opacity:${o.toFixed(2)};transform:translateY(${((1 - o) * 24).toFixed(1)}px)">✓ ${x}</div>`;
    }).join('')}</div>`;
}

window.render = function(t) {
  const beats = AUDIO.beats || [];
  let bi = beats.length - 1;
  for (let i = 0; i < beats.length; i++) {
    if (t < beats[i].end) { bi = i; break; }
  }
  const beat = beats[bi] || { start: 0, end: window.DUR };
  const ui = (CFG.beats_ui || [])[bi] || (CFG.beats_ui || [])[0] || {};
  const dur = Math.max(0.25, beat.end - beat.start);
  const p = clamp((t - beat.start) / dur, 0, 1);

  const curve = GRID.energy_curve_30fps || [];
  const fi = Math.min(curve.length - 1, Math.max(0, Math.floor(t * 30)));
  const energy = curve[fi] || 0.35;

  renderTitle(ui);
  document.getElementById('hero').innerHTML = renderScene(ui, p, t, energy);

  const capBar = document.getElementById('caption-bar');
  const showCap = CFG.show_captions !== false && ui.scene !== 'paper_tear_intro' && ui.scene !== 'task_hook' && ui.scene !== 'part_outro';
  capBar.style.display = showCap ? 'flex' : 'none';
  if (showCap) {
    const html = captionHTML(t);
    document.getElementById('caption-pill').innerHTML = html || (beat.say || '');
    const bars = document.querySelectorAll('.wbar');
    bars.forEach((b, i) => {
      const h = Math.round(7 + (8 + energy * 22) * (0.35 + 0.65 * Math.abs(Math.sin(t * 8 + i * 0.7))));
      b.style.height = h + 'px';
    });
  }
};

window.render(0);
Promise.race([
  document.fonts ? document.fonts.ready : Promise.resolve(),
  new Promise(r => setTimeout(r, 2000)),
]).then(() => { window.READY = true; });
</script>
</body>
</html>
"""


def render_editorial(
    reel_dir: Path,
    job: dict[str, Any],
    audio_meta: dict[str, Any],
    beat_grid_data: dict[str, Any],
    brand_cfg: dict[str, Any],
    render_cfg: dict[str, Any],
) -> Path:
    work = reel_dir / "work" / "editorial_stage"
    work.mkdir(parents=True, exist_ok=True)

    real_src = reel_dir / "work" / "real"
    if real_src.exists():
        shutil.copytree(real_src, work / "real", dirs_exist_ok=True)

    rcfg = dict(job.get("render") or {})
    rcfg.setdefault("handle", brand_cfg.get("handle", "@my_brand"))
    rcfg.setdefault("accent", brand_cfg.get("accent", "#C85A24"))
    brand_defaults = {k: brand_cfg[k] for k in ("swatches", "cta_keyword", "cta_sub") if brand_cfg.get(k)}
    rcfg["beats_ui"] = [{**brand_defaults, **ui} for ui in rcfg.get("beats_ui") or []]

    html = (
        add_follow(apply_theme(EDITORIAL_HTML, brand_cfg.get("theme")), brand_cfg)
        .replace("__CONFIG_JSON__", json.dumps(rcfg, ensure_ascii=False))
        .replace("__AUDIO_JSON__", json.dumps(audio_meta, ensure_ascii=False))
        .replace("__BEAT_GRID_JSON__", json.dumps(beat_grid_data))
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
