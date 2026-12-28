"""Single-Command Reel Builder: voice -> beat grid -> render -> audio master -> QA -> taste gate -> contact sheet.

Usage:
  python engine/build_reel.py reels/DAY15_BRANDING
  python engine/build_reel.py reels/DAY15_BRANDING --demo-voice   # dry-run visual render without GEMINI_API_KEY
"""
from __future__ import annotations

import hashlib
import json
import subprocess
import sys
from pathlib import Path

import yaml

ENGINE = Path(__file__).resolve().parent
KIT_ROOT = ENGINE.parent
if str(ENGINE) not in sys.path:
    sys.path.insert(0, str(ENGINE))

import audio_master
import beat_grid
import calm_music
import render_doc_map
import render_editorial
import taste_gate
import voice_engine
import year_rule


def _script_sha(job: dict) -> str:
    return hashlib.sha256(json.dumps(job["beats"], ensure_ascii=False).encode("utf-8")).hexdigest()[:16]


def ensure_voice(reel_dir: Path, job: dict, cfg: dict, brand_cfg: dict, demo_voice: bool = False) -> dict:
    """Voice synthesis + word alignment, cached in work/audio_meta.json by script hash. Shared with build_reel_remotion."""
    rid = reel_dir.name
    work = reel_dir / "work"
    meta_path = work / "audio_meta.json"
    mode = "demo" if demo_voice else str(job.get("voice") or brand_cfg.get("voice", {}).get("mode", "gemini"))
    mode = "gemini" if mode in ("ai", "gemini", "tts") else mode
    recording = None
    if mode == "recorded":
        write_record_script(reel_dir, job)
        recording = voice_engine.find_recording(reel_dir)
        if recording is None:
            raise SystemExit(
                f"[voice] {rid}: waiting for your voiceover. Read {reel_dir / 'record_script.txt'} aloud and save it in this folder (any filename, e.g. "
                f"{reel_dir / 'recording.m4a'}; any audio format). Or add `voice: ai` to job.yaml for the AI voice."
            )
    sha = _script_sha(job)
    if recording is not None:
        sha += "-" + hashlib.sha256(recording.read_bytes()).hexdigest()[:12]
    prefix = {"demo": "demo_", "recorded": "recorded/"}.get(mode, "gemini")
    need_voice = True
    if meta_path.exists():
        old = json.loads(meta_path.read_text(encoding="utf-8"))
        same_mode = old.get("engine", "").startswith(prefix)
        if old.get("script_sha") == sha and same_mode and Path(old.get("voice_wav", "")).exists():
            audio_meta = old
            need_voice = False
            print(f"[voice] {rid}: cached ({old['engine']}, {old['duration']}s)")

    if need_voice:
        beats = [{"say": b[0], "tts": b[1] if len(b) > 1 else b[0], "sfx": b[2] if len(b) > 2 else ""} for b in job["beats"]]
        audio_meta = voice_engine.synthesize_and_align(beats, brand_cfg, cfg["tts"], work, demo_voice=demo_voice, recording=recording)
        audio_meta["script_sha"] = sha
        meta_path.write_text(json.dumps(audio_meta, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"[voice] {rid}: {audio_meta['engine']} ({audio_meta['duration']}s)")

    return audio_meta


def post_caption(job: dict, brand_cfg: dict) -> str:
    """The job's caption plus the brand's follow line, placed just above the hashtags."""
    text = str(job.get("caption") or "")
    if not brand_cfg.get("follow_line") or not text.strip() or "follow @" in text.lower():
        return text
    line = f"Follow {brand_cfg.get('handle', '')} {brand_cfg['follow_line']}."
    paras = text.rstrip().split("\n\n")
    paras.insert(len(paras) - 1 if paras[-1].lstrip().startswith("#") else len(paras), line)
    return "\n\n".join(paras) + "\n"


def write_record_script(reel_dir: Path, job: dict) -> Path:
    """Plain script for the user to read aloud: one line per beat, the exact words the captions will show."""
    lines = [b[0] for b in job["beats"]]
    words = sum(len(t.split()) for t in lines)
    body = [
        f"VOICEOVER SCRIPT: {job.get('title', reel_dir.name)}",
        f"About {words} words, roughly {round(words / 2.8)} seconds at a natural, energetic pace.",
        "",
        "How to record:",
        "- Quiet room, phone 15-20 cm from your mouth, voice memo app is fine.",
        "- Read only the numbered lines, exactly as written (the captions show these words). Not the title or these tips.\n- Keep a steady, conversational pace; pause briefly between lines, not between words.",
        "- Fluffed a line? Pause, then say the whole line again. Tell Claude so the extra take can be cut.",
        f"- Save it in this folder (any name, e.g. recording.m4a; only one audio file per folder): {reel_dir}",
        "",
    ] + [f"{i + 1}. {t}" for i, t in enumerate(lines)]
    out = reel_dir / "record_script.txt"
    out.write_text("\n".join(body) + "\n", encoding="utf-8")
    return out


def contact_sheet(final_mp4: Path, audio_meta: dict, sheet: Path) -> None:
    """3x2 grid of frames from the middle of the first six beats."""
    mids = [round((b["start"] + b["end"]) / 2.0, 2) for b in audio_meta["beats"][:6]]
    while len(mids) < 6:
        mids.append(round(float(audio_meta["duration"]) * 0.92, 2))
    sel = "+".join([f"lt(prev_pts*TB,{x})*gte(pts*TB,{x})" for x in mids])
    subprocess.run(
        [
            "ffmpeg", "-y", "-loglevel", "error", "-i", str(final_mp4),
            "-vf", f"select='{sel}',scale=360:640,tile=3x2:padding=8:margin=8:color=black",
            "-frames:v", "1", "-q:v", "3", str(sheet),
        ],
        check=True,
    )


def build(reel_dir: Path, demo_voice: bool = False) -> dict:
    cfg = yaml.safe_load((KIT_ROOT / "config.yaml").read_text(encoding="utf-8"))
    job = yaml.safe_load((reel_dir / "job.yaml").read_text(encoding="utf-8"))
    rid = reel_dir.name
    brand = job.get("brand", "my_brand")
    brand_cfg = cfg["brands"][brand]
    year_rule.require(reel_dir, job)
    render_cfg = cfg["render"]

    work = reel_dir / "work"
    final_dir = reel_dir / "final"
    work.mkdir(parents=True, exist_ok=True)
    final_dir.mkdir(parents=True, exist_ok=True)

    (reel_dir / "caption.txt").write_text(post_caption(job, brand_cfg), encoding="utf-8")
    (reel_dir / "title.txt").write_text(job.get("title", rid), encoding="utf-8")

    # 1. Voice synthesis + word alignment (cached by script hash)
    audio_meta = ensure_voice(reel_dir, job, cfg, brand_cfg, demo_voice)

    voice_wav = Path(audio_meta["voice_wav"])

    # 2. 30fps Audio Beat Grid
    bg_path = work / "beat_grid.json"
    bg = beat_grid.extract_beat_grid(voice_wav, bg_path, fps=int(render_cfg.get("fps", 30)))

    # 3. Render silent 1080x1920 @ 30fps video
    template = job.get("template", "editorial")
    if template == "doc_map":
        silent_mp4 = render_doc_map.render_doc_map(reel_dir, job, audio_meta, render_cfg, brand_cfg)
    else:
        silent_mp4 = render_editorial.render_editorial(reel_dir, job, audio_meta, bg, brand_cfg, render_cfg)

    # 4. Broadcast Audio Mastering (-14 LUFS + sidechain-ducked BGM + 0.2s pre-roll SFX)
    final_mp4 = final_dir / f"{rid}_final.mp4"
    bgm_rel = brand_cfg.get("bgm")
    bgm_path = (KIT_ROOT / bgm_rel) if bgm_rel else None
    print(f"[audio] Mastering -> {final_mp4.name} (-14 LUFS)...")
    render_cfg, bgm_path = calm_music.choose(job, render_cfg, audio_meta["duration"] + 0.35, reel_dir, bgm_path)  # render: {music: calm}
    audio_master.master_audio_and_mux(silent_mp4, audio_meta, voice_wav, final_mp4, render_cfg, bgm_path=bgm_path)

    # 5. Audio QA + Taste Gate (SHA-256 stamped)
    qa = audio_master.measure_audio_qa(final_mp4, voice_wav, cfg["qa"])
    qa["artifact_sha256"] = taste_gate.sha256_file(final_mp4)
    (final_dir / "qa.json").write_text(json.dumps(qa, indent=2), encoding="utf-8")

    tg = taste_gate.check(reel_dir, allow_demo_voice=demo_voice)

    # 6. 3x2 Visual QA Contact Sheet
    sheet = final_dir / "contact_sheet.jpg"
    contact_sheet(final_mp4, audio_meta, sheet)

    print("=" * 64)
    print(f"  DONE: {final_mp4}")
    print(f"  Contact Sheet: {sheet}")
    print(f"  Audio QA: pass={qa['pass']} | {qa['integrated_lufs']} LUFS | SNR={qa['voice_snr']['median_db']} dB")
    print(f"  Taste Gate: {'PASS' if tg['pass'] else 'FAIL -> ' + str(tg['failures'])}")
    print("=" * 64)
    return {"mp4": str(final_mp4), "sheet": str(sheet), "qa": qa, "taste_gate": tg}


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not args:
        raise SystemExit("Usage: python engine/build_reel.py <reel_dir> [--demo-voice]")
    build(Path(args[0]).resolve(), demo_voice="--demo-voice" in sys.argv)
