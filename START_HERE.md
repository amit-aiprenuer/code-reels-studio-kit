# Code Reels Studio Kit (Claude Code & Antigravity Edition)

**End-to-end code-generated vertical video engine (1080×1920 @ 30fps) — zero video-model API spend, zero manual timeline editing.**

You give Claude Code or Antigravity a topic → it checks you haven't repeated it → captures real proof (website screenshots, data, or satellite maps) → writes one `job.yaml` → generates expressive voiceover + word-level timing → renders deterministic 30fps HTML/CSS/SVG motion graphics via Playwright + FFmpeg → mixes sidechain-ducked music & SFX to broadcast `-14 LUFS` → runs a deterministic 8-check Quality & Taste Gate → outputs a finished MP4 + 3×2 QA contact sheet.

---

## What Kind of Videos This Makes

1. **Editorial Motion Graphics & UI Explainers** (`template: editorial`, default)
   - Warm tactile editorial paper (`#F4EFE6`), paper-tear intro cards with paperclip, mixed serif + sans kinetic typography, animated Instagram/app UI mockups building live on screen, brand-guidelines scrolling sheets with animated checklist pills, high-contrast "wrong way vs right way" stamp animations, real website/GitHub zoom-pan captures, terminal/workflow animations, series Part end-cards, and comment-keyword CTAs.
   - Works in **English**, **Hinglish** (Devanagari TTS for native Hindi pronunciation + crisp Roman captions), or **Hindi**.
2. **Documentary & Live Satellite Map Briefings** (`template: doc_map`)
   - Full-bleed documentary visuals + real NASA Blue Marble / Sentinel-2 satellite maps (`engine/geo_map.py`) with animated shipping/flight/corridor routes, tactical telemetry HUD, and gold-highlight karaoke captions.

---

## Prerequisites (All Free)

| Tool | Version | Why |
|---|---|---|
| **Python** | 3.11 or 3.12 | Voiceover, audio mastering, beat grid, render orchestration, QA gate |
| **Node.js** | 20 or newer | Deterministic 30fps Playwright frame renderer & website screenshot capture |
| **FFmpeg** | Latest (`ffmpeg` + `ffprobe` on PATH) | Video encoding (H.264 CRF 14), 2-pass `-14 LUFS` loudnorm, contact sheets |
| **Google Chrome** (or Playwright Chromium) | Any recent version | Headless 1080×1920 frame rendering |
| **Google AI Studio API Key** | Free tier | Expressive Gemini TTS (`Puck`, `Aoede`, `Orus`). Get one free at https://aistudio.google.com/apikey |
| **AI Assistant** | **Claude Code** or **Google Antigravity** | Reads the included skill and builds new reels from a single prompt |

---

## Quick Setup (5–10 Minutes)

### Option A — Let Claude Code or Antigravity Set It Up Automatically (Recommended)
1. Unzip this folder somewhere outside OneDrive / Desktop (for example `C:\Projects\code-reels-studio` on Windows, or `~/code-reels-studio` on Mac).
2. Open that folder in **Claude Code** or **Antigravity**.
3. Open `SETUP_PROMPT_FOR_AI.md`, copy the prompt inside, and paste it into your AI chat.
4. When it asks for your free Gemini API key, paste it into `.env` (never into chat history).

### Option B — One-Click Script Setup

**Windows (PowerShell):**
```powershell
cd C:\Projects\code-reels-studio
powershell -ExecutionPolicy Bypass -File .\setup.ps1
```

**macOS / Linux (Terminal):**
```bash
cd ~/code-reels-studio
chmod +x setup.sh
./setup.sh
```

Then:
1. Open `.env` and set your free `GEMINI_API_KEY=...` (from https://aistudio.google.com/apikey).
2. Run the environment check:
   ```bash
   # Windows
   .\.venv\Scripts\python.exe doctor.py
   # macOS / Linux
   ./.venv/bin/python doctor.py
   ```
3. Customize `brand.md` and `config.yaml` with your handle, accent color, language, and CTA.

---

## Render Your First Sample Reel (2 Minutes)

This kit includes a complete sample project (`reels/DAY15_BRANDING/job.yaml`) inspired by high-retention editorial explainer reels:

```bash
# Windows (with your GEMINI_API_KEY in .env)
.\.venv\Scripts\python.exe engine\build_reel.py reels\DAY15_BRANDING

# Want to test the full visual render right now WITHOUT an API key? Add --demo-voice:
.\.venv\Scripts\python.exe engine\build_reel.py reels\DAY15_BRANDING --demo-voice
```

```bash
# macOS / Linux
./.venv/bin/python engine/build_reel.py reels/DAY15_BRANDING
# Or without an API key yet:
./.venv/bin/python engine/build_reel.py reels/DAY15_BRANDING --demo-voice
```

Outputs land in `reels/DAY15_BRANDING/final/`:
- `DAY15_BRANDING_final.mp4` — 1080×1920 @ 30fps, H.264, `-14 LUFS` mastered audio
- `contact_sheet.jpg` — 3×2 visual QA grid across beats
- `qa.json` — measured integrated LUFS + voice-to-music SNR
- `taste_gate.json` — 7 deterministic pass/fail checks stamped with the MP4 SHA-256

---

## Daily Workflow With Claude Code or Antigravity

This kit already ships with the `/daily-code-reels` skill installed in **both**:
- `.claude/skills/daily-code-reels/SKILL.md` (Claude Code)
- `.agents/skills/daily-code-reels/SKILL.md` (Antigravity)

Open this folder in your assistant and just say:
> *"Make a daily reel about [your topic] using the editorial template."*

The assistant will automatically:
1. Check `engine/topic_registry.py` so you never repeat a subject inside 180 days.
2. Capture a real screenshot (`engine/capture_screen.mjs`) or satellite map (`engine/geo_map.py`) for proof.
3. Write `reels/<NEXT_ID>/job.yaml` with sourced numbers and ≥3 distinct visual layouts.
4. Run `engine/build_reel.py reels/<NEXT_ID>` to voice, render, master, and run `taste_gate.py`.
5. Show you `final/contact_sheet.jpg` and the MP4 path for your human approval before posting.

---

**Want soft, soothing background music?** Copy a prompt from `CALM_MUSIC_PROMPT.md`.

## Available Visual Scenes (`template: editorial`)

Every beat in `job.yaml` picks a `layout` (`paper_intro`, `type`, `ui_card`, `contrast`, `full`, `real`, `card`) and a `scene`:

| Scene | Best For |
|---|---|
| `paper_tear_intro` | Torn paper note + paperclip opener ("This is DAY 15 of...") |
| `instagram_profile` | Live animated Instagram profile filling avatar → bio → highlights → 6-post grid |
| `brand_guidelines` | Scrolling brand-guide sheet (palette swatches, typography, logo rules) + animated checklist pills |
| `chaos_stamp` | Fast chaotic "RANDOM COLOURS" grid slamming into an "UNPROFESSIONAL" stamp |
| `real_screen` | Real captured website/GitHub screenshot with smooth spotlight zoom-pan |
| `workflow_pipeline` | Multi-input nodes flowing cleanly into a structured output card |
| `terminal_card` | Crisp dark macOS terminal typing real commands + green success check |
| `metric_compare` | Two-column before/after or big stat reveal |
| `part_outro` | Minimalist bold series end-card ("PART 16 — actual Instagram reels") |
| `odometer_stat` | Big sourced number whose digits roll and brake on a rising colour panel |
| `strike_list` | The slow old way, struck out with a tilted label |
| `flow_tree` | One goal branching into two checked lists |
| `cta_comment` | Comment-keyword DM card with animated heart/comment badge |

For the Remotion engine, the moves and when to use each are in `remotion/MOTION_PLAYBOOK.md`; `brand_preview/motion_lab.mp4` shows them all with their names on screen.

---

## Troubleshooting

| Issue | Fix |
|---|---|
| `GEMINI_API_KEY not set` | Add your free key from https://aistudio.google.com/apikey to `.env`, or pass `--demo-voice` for a dry-run visual render. |
| `ffmpeg is not installed` | Windows: `winget install Gyan.FFmpeg` then restart terminal. Mac: `brew install ffmpeg`. |
| Playwright browser not found | Run `npx playwright-core install chromium` inside the kit folder, or install Google Chrome. |
| `taste_gate` fails on `numbers` | Every claim number (>10, or with `%`, `₹`, `$`, `k`, `x`) spoken or shown must be listed in `sources:` or `derived:` in `job.yaml`. |
| `taste_gate` fails on `fresh_subject` | You covered that subject within 180 days. Pick a fresh subject key in `job.yaml`. |
