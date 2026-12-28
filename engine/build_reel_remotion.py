"""Remotion Reel Builder: same voice, mastering and checks as build_reel.py, with scenes drawn in Remotion.

Usage:
  python engine/build_reel_remotion.py reels/DAY18_TOPIC_REMOTION
  python engine/build_reel_remotion.py reels/DAY18_TOPIC_REMOTION --demo-voice

Needs in job.yaml:   remotion: {composition: <Id>}
Needs in remotion/:  src/reels/<Id>/index.tsx (one scene per beat), listed in src/reels/index.ts.
Optional in job.yaml:  remotion: {hold_sec: 2.5, poster_sec: 2} (extra end-card time; poster frame).
This script writes src/reels/<Id>/voice.json, final/captions.srt and final/poster.jpg, and copies the reel's work/real/ files to public/<Id>/.
"""
from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

import yaml

ENGINE = Path(__file__).resolve().parent
KIT_ROOT = ENGINE.parent
RM = KIT_ROOT / "remotion"
if str(ENGINE) not in sys.path:
    sys.path.insert(0, str(ENGINE))

import audio_master  # noqa: E402
import calm_music  # noqa: E402
import taste_gate  # noqa: E402
import year_rule  # noqa: E402
from build_reel import contact_sheet, ensure_voice, post_caption  # noqa: E402


def _npx(*args: str) -> None:
    subprocess.run([shutil.which("npx") or "npx", *args], cwd=RM, check=True)


def write_srt(beats: list[dict], out: Path, max_chars: int = 42) -> None:
    """Subtitles timed to the spoken words: one or two short lines per cue, never crossing a beat."""
    def ts(t: float) -> str:
        ms = round(t * 1000)
        return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"

    cues: list[list[dict]] = []
    for b in beats:
        cur: list[dict] = []
        for w in b["words"]:
            if cur and (len(" ".join(x["w"] for x in cur + [w])) > max_chars or cur[-1]["w"][-1] in ".?!"):
                cues.append(cur)
                cur = []
            cur.append(w)
        if cur:
            cues.append(cur)
    out.write_text("\n".join(f"{i}\n{ts(c[0]['s'])} --> {ts(c[-1]['e'])}\n{' '.join(w['w'] for w in c)}\n" for i, c in enumerate(cues, 1)), encoding="utf-8")


def build(reel_dir: Path, demo_voice: bool = False) -> dict:
    cfg = yaml.safe_load((KIT_ROOT / "config.yaml").read_text(encoding="utf-8"))
    job = yaml.safe_load((reel_dir / "job.yaml").read_text(encoding="utf-8"))
    rid = reel_dir.name
    comp = (job.get("remotion") or {}).get("composition")
    if not comp:
        raise SystemExit("job.yaml needs `remotion: {composition: <Id>}`")
    comp_dir = RM / "src" / "reels" / comp
    if not (comp_dir / "index.tsx").exists():
        raise SystemExit(f"Missing {comp_dir / 'index.tsx'}: write the scenes first")
    year_rule.require(reel_dir, job)
    brand_cfg = cfg["brands"][job.get("brand", "my_brand")]
    final_dir = reel_dir / "final"
    (reel_dir / "work").mkdir(parents=True, exist_ok=True)
    final_dir.mkdir(exist_ok=True)
    (reel_dir / "caption.txt").write_text(post_caption(job, brand_cfg), encoding="utf-8")
    (reel_dir / "title.txt").write_text(job.get("title", rid), encoding="utf-8")

    # 1. Voice (shared with the Original engine, cached by script hash)
    audio_meta = ensure_voice(reel_dir, job, cfg, brand_cfg, demo_voice)
    voice_wav = Path(audio_meta["voice_wav"])
    hold = float(job["remotion"].get("hold_sec") or 0)
    mix_voice = voice_wav
    if hold:  # keep music running under a held end card
        mix_voice = voice_wav.with_name("voice_padded.wav")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(voice_wav), "-af", f"apad=pad_dur={hold}", str(mix_voice)], check=True)
    voice = {"duration": audio_meta["duration"], "hold": hold or 0.35, "follow": brand_cfg.get("follow_line") or "", "beats": [{k: b[k] for k in ("start", "end", "words")} for b in audio_meta["beats"]]}
    (comp_dir / "voice.json").write_text(json.dumps(voice, ensure_ascii=False), encoding="utf-8")
    real = reel_dir / "work" / "real"
    if real.exists():
        shutil.copytree(real, RM / "public" / comp, dirs_exist_ok=True)

    # 2. Type-check, then render the silent video with Remotion
    _npx("tsc")
    silent = RM / "out" / f"{comp}_silent.mp4"
    print(f"[remotion] Rendering {comp}...")
    _npx("remotion", "render", comp, str(silent), "--muted", "--crf=14", "--log=warn")

    # 3. Master audio, then the same QA, Taste Gate and contact sheet as the Original engine
    final_mp4 = final_dir / f"{rid}_final.mp4"
    bgm = KIT_ROOT / brand_cfg["bgm"] if brand_cfg.get("bgm") else None
    print(f"[audio] Mastering -> {final_mp4.name} (-14 LUFS)...")
    total = audio_meta["duration"] + (hold or 0.35)
    if job.get("sound"):  # composed music and one effect per animation
        import sound_design
        music, sfx, events = sound_design.build(reel_dir, job, audio_meta)
        print(f"[sound] original music plus {len(events)} effects")
        mix_cfg, music = calm_music.choose(job, {**cfg["render"], **sound_design.MIX}, total, reel_dir, music)
        audio_master.master_audio_and_mux(silent, {}, mix_voice, final_mp4, mix_cfg, bgm_path=music, sfx_stem=sfx)
    else:
        mix_cfg = {**cfg["render"], **{k: v for k, v in (job.get("render") or {}).items() if k in ("bgm_volume", "sfx_volume")}}  # a reel can set its own levels
        mix_cfg, bgm = calm_music.choose(job, mix_cfg, total, reel_dir, bgm)
        audio_master.master_audio_and_mux(silent, audio_meta, mix_voice, final_mp4, mix_cfg, bgm_path=bgm)
    qa = audio_master.measure_audio_qa(final_mp4, voice_wav, cfg["qa"])
    qa["artifact_sha256"] = taste_gate.sha256_file(final_mp4)
    (final_dir / "qa.json").write_text(json.dumps(qa, indent=2), encoding="utf-8")
    tg = taste_gate.check(reel_dir, allow_demo_voice=demo_voice)
    sheet = final_dir / "contact_sheet.jpg"
    contact_sheet(final_mp4, audio_meta, sheet)
    write_srt(audio_meta["beats"], final_dir / "captions.srt")
    poster_at = str(job["remotion"].get("poster_sec", 2))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", poster_at, "-i", str(final_mp4), "-frames:v", "1", "-q:v", "2", str(final_dir / "poster.jpg")], check=True)

    print("=" * 64)
    print(f"  DONE (Remotion): {final_mp4}")
    print(f"  Contact Sheet: {sheet}")
    print(f"  Audio QA: pass={qa['pass']} | {qa['integrated_lufs']} LUFS | SNR={qa['voice_snr']['median_db']} dB")
    print(f"  Taste Gate: {'PASS' if tg['pass'] else 'FAIL -> ' + str(tg['failures'])}")
    print("=" * 64)
    return {"mp4": str(final_mp4), "sheet": str(sheet), "qa": qa, "taste_gate": tg}


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not args:
        raise SystemExit("Usage: python engine/build_reel_remotion.py <reel_dir> [--demo-voice]")
    build(Path(args[0]).resolve(), demo_voice="--demo-voice" in sys.argv)
