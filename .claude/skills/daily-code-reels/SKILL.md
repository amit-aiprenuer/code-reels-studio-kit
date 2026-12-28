---
name: daily-code-reels
description: Create daily end-to-end code-generated vertical reels (1080x1920 @ 30fps) with voiceover, animated scenes, broadcast -14 LUFS mastering, and deterministic QA gates, using either the Original engine or the Remotion engine. Use whenever the user asks to "make a reel", "daily reels", "create an explainer video", or "build a fresh reel".
---

# /daily-code-reels — End-to-End Code-Generated Video Studio

One `job.yaml` per reel drives voiceover, scenes, rendering, audio mastering, and the deterministic 8-check Taste Gate. Nothing is posted until the user inspects `final/contact_sheet.jpg` and watches the final MP4.

## 0. Ask Which Engine (Always First)
Before anything else, ask the user exactly one question:

> **Original or Remotion?**

| Engine | What it is | Build command |
|---|---|---|
| **Original** | The kit's own HTML/CSS renderer (Playwright + FFmpeg). Faster to build; uses the ready-made scenes in `engine/render_editorial.py`. | `python engine/build_reel.py reels/<ID>` |
| **Remotion** | React scenes in `remotion/` (DM Sans, transitions, cursors, 3D cards, progress bar). More motion; takes longer to build. | `python engine/build_reel_remotion.py reels/<ID>` |

- Skip the question only if the user already named the engine in the request (for example "make a Remotion reel about X").
- Never pick the engine yourself, and do not carry one reel's choice over to the next.
- Name the reel folder after the engine: `reels/DAY<N>_<TOPIC>_ORIGINAL/` or `reels/DAY<N>_<TOPIC>_REMOTION/` (N = the next day number after the highest existing `reels/DAY*` folder).

Steps 1, 2, 3c and 5 are the same for both engines. Step 3a/3b differs.

## 1. Read Brand DNA & Check Subject Freshness (Never Skip)
Read `brand.md` and `config.yaml` first so tone, language, handle, colours, audience and CTA match the user's channel.

Then verify the subject has NOT been covered in the last 180 days:
```bash
python engine/topic_registry.py recent my_brand 40
python engine/topic_registry.py check my_brand "canonical-subject-key"
```
Exit code 1 = repeat inside 180 days → pick a fresh subject! Use specific subject keys (e.g. `visual branding`, `immich`, `position sizing`), never broad umbrella words (`ai`, `marketing`, `design`). A deliberate remake of an existing reel in the other engine will fail `fresh_subject`; say so rather than changing the subject key.

## 2. Collect Real Visual Proof + Sources BEFORE Writing
- **Website / GitHub / App Proof:** capture a real screenshot with:
  ```bash
  node engine/capture_screen.mjs https://example.com reels/<ID>/work/real/site_top.jpg 0
  ```
  Open the image and crop out adverts or cookie banners before using it.
- **Geographic / Map Stories (Original `template: doc_map`):** fetch a real satellite map tile with:
  ```bash
  python engine/geo_map.py <slug> <W> <S> <E> <N> <zoom>
  ```
- **Number Sourcing Rule:** Any number > 10, or any number with a unit/currency (`%`, `x`, `k`, `$`, `₹`, `cr`, `km`), spoken or shown on screen MUST be listed in `sources:` or `derived:` in `job.yaml`, otherwise `taste_gate.py` will fail. Read the claim on the source page itself; do not rely on secondary sites.

## 2b. Year Rule: 2027, Never 2026 (Never Skip)
The user's standing rule from DAY40 on: **a reel never shows or says 2026. When a year is needed, use 2027.** It covers the voice, captions, headings, source lines, calendars and sample dates, the title, the post caption and hashtags. It also applies when an older reel is updated or remade.
- Most lines need no year at all. Use 2027 for the present ("Marketing in 2027", dates on an example calendar).
- **Never put 2027 on research that was published earlier: that would be a false claim.** Say "a recent survey", and show the source by name only ("Source: Gartner survey, US consumers"). Prefer research published in 2027 when a good one exists.
- Keep the real publication date in `sources:` in `job.yaml`. That record is private, and the check ignores it.
- Crop or replace a screenshot that shows 2026; the check cannot read images.
- Both builds stop before rendering if they find 2026 (`engine/year_rule.py`, settings under `year:` in `config.yaml`), and the Taste Gate checks it again. Fix the wording; do not change the setting.

## 3. Write `reels/<ID>/job.yaml` (+ scenes for Remotion)
Both engines share these fields (see `reels/DAY17_STOP_MANUAL_TASKS/job.yaml`):
- `brand`, `title`, `caption` (≤5 hashtags), `subject: [1-3 canonical keys]`
- `beats`: list of `[display_caption_line, tts_spoken_line, sfx_name]` — for Hinglish, write Roman script in slot 0 and Devanagari Hindi + Latin English nouns in slot 1. Keep total runtime 25–40s (hard max 45s).
- `sources`, `derived`, `real_element.path` (relative to the reel folder, must exist on disk)
- `render.beats_ui`: one entry per beat with **≥3 distinct `layout` values** (the Taste Gate reads these for both engines).

### 3a. Original engine
- `template`: `editorial` (default) or `doc_map`
- In `render.beats_ui`, pick a `scene` per beat. Available `editorial` scenes:
  `paper_tear_intro`, `instagram_profile`, `chaos_stamp`, `brand_guidelines`, `real_screen`, `workflow_pipeline`, `terminal_card`, `metric_compare`, `part_outro`, `cta_comment`,
  `missed_leads`, `manual_report`, `follow_up`, `task_hook`, `booking_calendar`, `followup_sequence`, `ai_chat`, `auto_dashboard`, `email_drafts`, `social_planner`,
  `odometer_stat` (value, label, sub, prefix, suffix, decimals), `strike_list` (rows, label), `flow_tree` (goal, groups: two of {title, items}).
- Example: `reels/DAY17_STOP_MANUAL_TASKS/job.yaml`.

### 3b. Remotion engine
- Add `remotion: {composition: <PascalCaseId>}` to `job.yaml`. `render.beats_ui` still needs one `layout` per beat for the Taste Gate; `scene` is not used.
- Create `remotion/src/reels/<Id>/` with an `index.tsx` exporting a `ReelDef`: one scene component per beat, in beat order. Then add the reel to `remotion/src/reels/index.ts`.
- Reuse the shared kit in `remotion/src/kit/`: `theme.tsx` (brand colours `C`, DM Sans `fontFamily`, `Shell` numbered title frame, `Backdrop`, `Cursor`, `Toast`, `card`, `tw`/`lin`/`pop` timing helpers) and `ReelFrame.tsx` (transitions, word-by-word captions, progress bar, handle). Captions, transitions and the progress bar are added automatically.
- **Read `remotion/MOTION_PLAYBOOK.md` before writing scenes.** Pick 3-5 moves from `remotion/src/kit/motion.tsx` that fit the script (the playbook says which move suits which kind of line), and copy a starting point from `remotion/src/lab/MotionLab.tsx`. Use its timing (`snap`: about 5 frames of travel, settled by about 15) for things that arrive. Do not use the same set of moves two reels in a row.
- **Highlight boxes are always rounded (the user's design rule).** A coloured box behind a word uses `HeadlinePair mark` or `MarkBox` from `remotion/src/kit/motion.tsx`: same cyan with dark text, corners about a third of the letter size, and clear room on every side so no letter touches an edge. Never draw a plain square-cornered rectangle behind text, in either engine.
- **Standing rule: text only at the top.** Set `captionStyle: 'none'` in the `ReelDef`: no word-by-word captions at the bottom. The headline carries the key words, and the frame makes the picture slightly bigger and moves it down into that space. Put full-screen backgrounds inside a scene in `<Full>` or `<Fill bg=... />` (`kit/lift.tsx`), or a gap shows at the top. Because the headline is the only text, change it on every key phrase so the story is clear with the sound off. (`captionStyle: 'box'`, three words with a box on the spoken word, is only for when the user asks for bottom captions.)
- Each scene starts 8 frames before its spoken line; time animations from frame 0 of the scene. Use `useCurrentFrame()` + `interpolate`/`spring` only (no CSS animations). Put images in the reel's `work/real/` and load them with `staticFile('<Id>/<file>')`: the build copies them to `remotion/public/<Id>/`.
- Follow the Remotion skills (`remotion:remotion-best-practices`, `remotion:remotion-markup`) for API details.
- Example: `remotion/src/reels/StopManualTasks/` with `reels/DAY17_STOP_MANUAL_TASKS_REMOTION/job.yaml`.

## 3c. Voiceover: AI Voice (Default)
The brand default is `voice.mode: gemini` in `config.yaml`: every reel uses the AI voice (Puck). Build straight away; don't ask for a recording.

**Only when the user asks for their own voice on a reel**, add `voice: recorded` to that `job.yaml`, then:
1. After `job.yaml` is final, run the engine's build command once. With no recording it stops and writes `reels/<ID>/record_script.txt`: one line per beat, the exact words the captions will show.
2. Give the user that script (paste the numbered lines in chat) and ask them to record it and save it in `reels/<ID>/` (any filename, e.g. `recording.m4a`, as long as it is the only audio file there; any audio or video format). Then wait.
3. Run the build again. It cleans the audio (rumble, noise, harshness), trims long pauses, times captions to their words with Whisper, and prints a WARNING if the recording matches the script under 80%. If it warns, ask whether they ad-libbed: update the beats to what they said, or ask for a new take.
- Remind them to read only the numbered lines, not the title or tips, at a steady pace.
- A new recording (different file contents) is picked up automatically; the voice cache is keyed to the file.
- Keep slot 1 of each beat (`tts_spoken_line`) equal to slot 0 for recorded reels; it is only used by the AI voice.

## 3d. Background Music: Calm (User-Approved, On Request)
When the user asks for calm, soothing, soft or relaxing music, or for "the approved music", add this to `job.yaml`:
```yaml
render:
  music: calm
```
- Soft piano over warm pads, no drums, composed to the reel's length by `engine/calm_music.py`. Works with both engines, and with a `sound:` block (its effects stay; only the music is swapped).
- The volume the user approved is built in: about 25 dB under the voice while speaking, 20 dB in pauses. Do not re-tune it. Set `render.bgm_volume` only when they ask for a change on that reel: "20% lower" means multiply the current value by 0.8 (the built-in value is `calm_music.VOLUME`).
- Changing music on a finished reel does not need a new render: back up the final MP4 to `work/backup/`, remix with `audio_master.master_audio_and_mux` using that video's picture (`-c:v copy`), then refresh `qa.json` and `taste_gate.json` with the engine's own functions.
- Without this setting a reel keeps its usual music. Ready-to-paste prompts for the user: `CALM_MUSIC_PROMPT.md`.

## 4. Preview, Then Build (One Reel at a Time)
Preview stills before the full render and fix anything clipped, overlapping or empty:
- **Original:** render a few frames from `reels/<ID>/work/editorial_stage/index.html` (written on the first build) or run the build and inspect the contact sheet.
- **Remotion:** after writing `voice.json` once (run the build, or the voice step alone), use
  `npx remotion render <Id> out/frames --frames=30,120,240 --image-format=jpeg` inside `remotion/`.

Then build with the engine's command from step 0. Both commands:
1. Prepare the voice: Gemini TTS, or the user's recording when `voice: recorded` (both with Whisper word alignment); cached
2. Render the silent 1080×1920 @ 30fps video (Original: Playwright; Remotion: `npx remotion render`)
3. Master audio to `-14 LUFS` (sidechain-ducked BGM + SFX)
4. Run `qa.json` and the 8-check `taste_gate.py`
5. Write the 3×2 `final/contact_sheet.jpg`

If `taste_gate.json` reports a failure, fix `job.yaml` (or the scenes) and rebuild. Never hand-edit QA JSON files.

## 5. Present for Human Approval
Say which engine made the reel. Show `reels/<ID>/final/contact_sheet.jpg`, report the `qa.json` & `taste_gate.json` summary, and give the path to `reels/<ID>/final/<ID>_final.mp4`. Wait for the user to watch and approve before posting.
