"""Standalone Expressive Voice Engine — Gemini TTS + Silence Tightening + Chunked Whisper Alignment.

Zero paid third-party TTS APIs required:
  - Primary: Google AI Studio free-tier Gemini TTS (Puck / Aoede / Orus / Kore / Fenrir)
  - Optional: --demo-voice generates a clean timed placeholder track so users can test full video renders
              before adding a GEMINI_API_KEY.
"""
from __future__ import annotations

import base64
import difflib
import os
import re
from pathlib import Path
from typing import Any

import numpy as np
import requests
import subprocess
import soundfile as sf

KIT_ROOT = Path(__file__).resolve().parent.parent
SR = 24000


def load_env() -> None:
    if os.environ.get("GEMINI_API_KEY"):
        return
    env_path = KIT_ROOT / ".env"
    if env_path.exists():
        for line in env_path.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if "=" in line and not line.startswith("#"):
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


def find_pauses(audio: np.ndarray, sr: int = SR, min_sec: float = 0.12) -> list[float]:
    """Return midpoints (seconds) of quiet runs >= min_sec for clean chunk boundaries."""
    frame = int(0.02 * sr)
    if len(audio) < frame * 4:
        return []
    rms = np.array([np.sqrt(np.mean(audio[i : i + frame] ** 2)) for i in range(0, len(audio) - frame, frame)])
    thr = np.percentile(rms, 95) * 0.04
    quiet = rms < thr
    out: list[float] = []
    i, n = 0, len(quiet)
    min_q = int(min_sec / 0.02)
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]:
                j += 1
            if (j - i) >= min_q:
                out.append(((i + j) / 2.0) * 0.02)
            i = j
        else:
            i += 1
    return out


def tighten_silences(
    audio: np.ndarray,
    sr: int = SR,
    max_silence_sec: float = 0.24,
    keep_sec: float = 0.14,
) -> np.ndarray:
    """Trim dead-air pauses > max_silence_sec down to crisp creator breaths."""
    frame = int(0.02 * sr)
    if len(audio) < frame * 4:
        return audio
    rms = np.array([np.sqrt(np.mean(audio[i : i + frame] ** 2)) for i in range(0, len(audio) - frame, frame)])
    thr = np.percentile(rms, 95) * 0.035
    quiet = rms < thr

    out_chunks = []
    i, n = 0, len(quiet)
    max_q = int(max_silence_sec / 0.02)
    keep_q = int(keep_sec / 0.02)
    while i < n:
        if not quiet[i]:
            j = i
            while j < n and not quiet[j]:
                j += 1
            out_chunks.append(audio[i * frame : j * frame])
            i = j
        else:
            j = i
            while j < n and quiet[j]:
                j += 1
            run = j - i
            if i == 0:
                keep = min(run, 3)
                out_chunks.append(audio[(j - keep) * frame : j * frame])
            elif j == n:
                keep = min(run, 9)
                out_chunks.append(audio[i * frame : (i + keep) * frame])
            elif run > max_q:
                out_chunks.append(audio[i * frame : (i + keep_q) * frame])
            else:
                out_chunks.append(audio[i * frame : j * frame])
            i = j
    return np.concatenate(out_chunks) if out_chunks else audio


_DEV = dict(
    zip(
        "अआइईउऊएऐओऔकखगघचछजझटठडढणतथदधनपफबभमयरलवशषसहािीुूेैोौंँृऑॉ०१२३४५६७८९",
        "a a i i u u e e o o k k g g c c j j t t d d n t t d d n p f b b m y r l v s s s h a i i u u e e o o n n r o o 0 1 2 3 4 5 6 7 8 9".split(),
    )
)


def _roman(s: str) -> str:
    if re.match(r"[\d,.]+$", s):
        return "#" * 6
    s = "".join(_DEV.get(ch, ch) for ch in s.lower().replace("ज़", "ज").replace("ड़", "र").replace("फ़", "फ"))
    for x, y in (("sh", "s"), ("ch", "c"), ("th", "t"), ("dh", "d"), ("kh", "k"), ("gh", "g"), ("bh", "b"), ("ph", "f"), ("w", "v"), ("z", "j"), ("q", "k"), ("v", "b"), ("a", "")):
        s = s.replace(x, y)
    return re.sub(r"(.)\1+", r"\1", re.sub(r"[^a-z0-9]", "", s))


def _tts_gemini(lines: list[str], voice_cfg: dict, models: list[str]) -> tuple[np.ndarray, str]:
    load_env()
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not key:
        raise RuntimeError("GEMINI_API_KEY not set in .env (get a free key at https://aistudio.google.com/apikey)")
    transcript = "\n".join(lines)
    word_count = sum(len(t.split()) for t in lines)
    max_sec = max(24.0, word_count / 2.0 + 10.0)
    sp = (voice_cfg.get("style_prompt") or "").strip()
    prompt = (sp + "\n\n#### TRANSCRIPT\n" + transcript) if sp else transcript
    errs = []
    for model in models:
        for _ in range(2):
            r = requests.post(
                f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                params={"key": key},
                timeout=300,
                json={
                    "contents": [{"parts": [{"text": prompt}]}],
                    "generationConfig": {
                        "responseModalities": ["AUDIO"],
                        "speechConfig": {
                            "voiceConfig": {
                                "prebuiltVoiceConfig": {"voiceName": voice_cfg.get("gemini_voice", "Puck")}
                            }
                        },
                    },
                },
            )
            if r.status_code == 429 or r.status_code >= 500:
                errs.append(f"{model} HTTP {r.status_code}")
                break
            r.raise_for_status()
            c = (r.json().get("candidates") or [{}])[0]
            if "content" in c:
                pcm16 = base64.b64decode(c["content"]["parts"][0]["inlineData"]["data"])
                audio = np.frombuffer(pcm16, dtype="<i2").astype(np.float32) / 32768.0
                dur_s = len(audio) / SR
                if dur_s > max_sec:
                    errs.append(f"{model} bloat({dur_s:.1f}s>{max_sec:.1f}s)")
                    break
                return audio, f"{model}/{voice_cfg.get('gemini_voice', 'Puck')}"
            errs.append(f"{model} empty({c.get('finishReason')})")
    raise RuntimeError(f"Gemini TTS exhausted: {errs}")


def _tts_demo(lines: list[str]) -> tuple[np.ndarray, str]:
    """Generate a clean speech-band tone bed sized to script word count (~2.8 words/sec) for API-free visual testing."""
    parts = []
    for idx, line in enumerate(lines):
        words = max(4, len(line.split()))
        dur = max(2.2, min(6.0, words / 2.7))
        t = np.linspace(0, dur, int(dur * SR), endpoint=False, dtype=np.float32)
        base_f = 185.0 + (idx % 3) * 18.0
        syllables = 0.55 + 0.45 * np.sin(2 * np.pi * 4.2 * t)
        sig = 0.14 * syllables * (np.sin(2 * np.pi * base_f * t) + 0.4 * np.sin(2 * np.pi * base_f * 2 * t))
        fade = int(0.05 * SR)
        sig[:fade] *= np.linspace(0, 1, fade)
        sig[-fade:] *= np.linspace(1, 0, fade)
        parts.append(sig.astype(np.float32))
        parts.append(np.zeros(int(0.16 * SR), dtype=np.float32))
    return np.concatenate(parts), "demo_synthetic/test_tone"


def hear_whisper(wav: Path, lang: str, model_name: str = "small") -> list[dict]:
    """Transcribe in <=8s pause-cut chunks so Hinglish/long clips never drop middle words."""
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        return []
    audio, sr = sf.read(wav, dtype="float32")
    if audio.ndim > 1:
        audio = audio.mean(axis=1)
    total = len(audio) / sr
    gaps = find_pauses(audio, sr=sr, min_sec=0.10)
    cuts = [0.0]
    while total - cuts[-1] > 8.0:
        c = [g for g in gaps if cuts[-1] + 3.0 < g < cuts[-1] + 8.0]
        cuts.append(c[-1] if c else cuts[-1] + 7.0)
    cuts.append(total)
    model = WhisperModel(model_name, device="cpu", compute_type="int8", cpu_threads=2, num_workers=1)
    out: list[dict] = []
    for a, b in zip(cuts, cuts[1:]):
        n16 = max(1, int((b - a) * 16000))
        x = np.interp(np.arange(n16) / 16000.0 + a, np.arange(len(audio)) / sr, audio).astype(np.float32)
        segs, _ = model.transcribe(
            x,
            word_timestamps=True,
            language=lang,
            condition_on_previous_text=False,
            beam_size=2,
        )
        for seg in segs:
            for w in (seg.words or []):
                wt = w.word.strip()
                if wt:
                    out.append({"w": wt, "s": round(a + w.start, 3), "e": round(a + w.end, 3)})
    return out


def _tokens(text: str) -> list[str]:
    """Caption words. Keeps "Brew & Bean" together so the ampersand is not lost."""
    return [w.replace("\x00", " & ") for w in text.replace(" & ", "\x00").split() if any(c.isalnum() for c in w)]


def align_script(texts: list[str], heard: list[dict], total: float) -> list[list[dict]]:
    if not heard:
        return proportional_timing(texts, total)
    hs, ht = "", []
    for h in heard:
        k = _roman(h["w"]) or "_"
        ht += [h["s"] + (h["e"] - h["s"]) * i / len(k) for i in range(len(k))]
        hs += k
    words = [(b, w, _roman(w) or "_") for b, t in enumerate(texts) for w in _tokens(t)]
    ref = "".join(k for *_, k in words)
    xs, ys = [0], [heard[0]["s"]]
    for m in difflib.SequenceMatcher(None, ref, hs, autojunk=False).get_matching_blocks():
        if m.size >= 2:
            for j in range(m.size):  # pin every matched letter, so long matches do not drift
                if m.a + j > xs[-1] and ht[m.b + j] > ys[-1]:
                    xs.append(m.a + j)
                    ys.append(ht[m.b + j])
    xs.append(len(ref))
    ys.append(max(heard[-1]["e"], ys[-1] + 0.05))
    out: list[list[dict]] = [[] for _ in texts]
    pos = 0
    for b, w, k in words:
        st, en = np.interp([pos, pos + len(k)], xs, ys)
        out[b].append({"w": w, "s": round(float(st), 3), "e": round(min(total, max(float(en), float(st) + 0.05)), 3)})
        pos += len(k)
    return out


def proportional_timing(texts: list[str], total: float) -> list[list[dict]]:
    """Clean fallback word timing proportional to word count per beat."""
    wcs = [max(1, len([w for w in _tokens(t)])) for t in texts]
    tot_w = sum(wcs)
    out: list[list[dict]] = []
    cur = 0.0
    for t, wc in zip(texts, wcs):
        span = total * (wc / tot_w)
        ws = [w for w in _tokens(t)] or [t]
        step = span / len(ws)
        beat_words = []
        for i, w in enumerate(ws):
            s = round(cur + i * step, 3)
            e = round(min(total, cur + (i + 1) * step), 3)
            beat_words.append({"w": w, "s": s, "e": max(s + 0.05, e)})
        out.append(beat_words)
        cur += span
    return out


RECORDING_EXTS = (".wav", ".m4a", ".mp3", ".aac", ".ogg", ".opus", ".flac", ".webm", ".mp4", ".mov", ".3gp", ".amr")


def find_recording(reel_dir: Path) -> Path | None:
    """The user's own voiceover: reels/<ID>/recording.<any audio or video extension>."""
    for p in sorted(reel_dir.glob("recording.*")):
        if p.suffix.lower() in RECORDING_EXTS:
            return p
    # Any name works if it is the only audio file in the folder (e.g. "Recording (7).m4a" from a recorder app).
    others = [p for p in reel_dir.iterdir() if p.is_file() and p.suffix.lower() in RECORDING_EXTS]
    if len(others) == 1:
        return others[0]
    if len(others) > 1:
        raise SystemExit(f"[voice] {reel_dir.name}: several audio files found; rename the one to use to recording{others[0].suffix}")
    return None


def load_recording(path: Path) -> np.ndarray:
    """Decode any phone recording to 24 kHz mono and clean it: rumble cut, gentle noise reduction, de-harsh."""
    raw = subprocess.run(
        [
            "ffmpeg", "-v", "error", "-i", str(path), "-vn", "-ac", "1", "-ar", str(SR),
            "-af", "highpass=f=80,afftdn=nr=10:nf=-40,lowpass=f=11000,deesser",
            "-f", "f32le", "-",
        ],
        capture_output=True,
        check=True,
    ).stdout
    audio = np.frombuffer(raw, dtype="<f4").astype(np.float32)
    if len(audio) < SR:
        raise RuntimeError(f"{path.name} is shorter than one second")
    audio = audio / (float(np.max(np.abs(audio))) or 1.0) * 0.9
    # Gentle voice compression + peak limit, so speech peaks don't stop mastering from reaching -14 LUFS.
    out = subprocess.run(
        ["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
         "-af", "acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=2,alimiter=limit=-1dB:level=false",
         "-f", "f32le", "-"],
        input=audio.astype("<f4").tobytes(), capture_output=True, check=True,
    ).stdout
    audio = np.frombuffer(out, dtype="<f4").astype(np.float32)
    return audio / (float(np.max(np.abs(audio))) or 1.0) * 0.9


def fit_recording(audio: np.ndarray, fit_sec: float, max_tempo: float = 1.08) -> np.ndarray:
    """Keep a slow read under the reel length limit: shorter pauses first, then a pitch-preserving speed-up (max 8%)."""
    if not fit_sec or len(audio) / SR <= fit_sec:
        return audio
    before = len(audio) / SR
    audio = tighten_silences(audio, SR, max_silence_sec=0.24, keep_sec=0.14)
    note = f"pauses tightened {before:.1f}s -> {len(audio) / SR:.1f}s"
    if len(audio) / SR > fit_sec:
        tempo = min(max_tempo, len(audio) / SR / fit_sec)
        out = subprocess.run(
            ["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
             "-af", f"atempo={tempo:.4f}", "-f", "f32le", "-"],
            input=audio.astype("<f4").tobytes(), capture_output=True, check=True,
        ).stdout
        audio = np.frombuffer(out, dtype="<f4").astype(np.float32)
        note += f", sped up {round((tempo - 1) * 100, 1)}% -> {len(audio) / SR:.1f}s"
    print(f"[voice] fit to {fit_sec:.1f}s: {note}" + ("" if len(audio) / SR <= fit_sec else " (still long: read a little faster next time)"))
    return audio


def script_match(texts: list[str], heard: list[dict]) -> float:
    """How closely the recording follows the script (0..1), so ad-libs don't silently break the captions."""
    ref = "".join(_roman(w) for t in texts for w in t.split())
    got = "".join(_roman(h["w"]) for h in heard)
    return round(difflib.SequenceMatcher(None, ref, got, autojunk=False).ratio(), 3) if ref and got else 0.0


def synthesize_and_align(
    beats: list[dict],
    brand_cfg: dict,
    tts_cfg: dict,
    work_dir: Path,
    demo_voice: bool = False,
    recording: Path | None = None,
) -> dict[str, Any]:
    assets = work_dir / "assets"
    assets.mkdir(parents=True, exist_ok=True)
    tts_lines = [b.get("tts") or b["say"] for b in beats]
    (assets / "tts_script.txt").write_text("\n".join(tts_lines), encoding="utf-8")

    if demo_voice:
        raw_audio, engine_used = _tts_demo(tts_lines)
        audio = raw_audio
    elif recording is not None:
        # Natural human pauses: keep a little more air than for TTS.
        audio = tighten_silences(load_recording(recording), SR, max_silence_sec=0.36, keep_sec=0.22)
        audio = fit_recording(audio, float(tts_cfg.get("recorded_fit_sec") or 0))
        engine_used = f"recorded/{recording.name}"
    else:
        raw_audio, engine_used = _tts_gemini(tts_lines, brand_cfg["voice"], tts_cfg["gemini_models"])
        audio = tighten_silences(
            raw_audio,
            SR,
            max_silence_sec=float(tts_cfg.get("silence_max_sec", 0.24)),
            keep_sec=float(tts_cfg.get("silence_keep_sec", 0.14)),
        )

    total_sec = round(len(audio) / SR, 3)
    voice_wav = assets / "voice.wav"
    sf.write(voice_wav, audio, SR)

    texts = [b["say"] for b in beats]
    if demo_voice:
        per_beat = proportional_timing(texts, total_sec)
    else:
        heard = hear_whisper(voice_wav, brand_cfg.get("whisper_lang", "en"), tts_cfg.get("whisper_model", "small"))
        per_beat = align_script(texts, heard, total_sec) if heard else proportional_timing(texts, total_sec)
        match = script_match(texts, heard) if heard else 0.0
        if recording is not None and match < 0.8:
            print(f"[voice] WARNING: recording matches the script {match:.0%}. Captions show the script, so re-record or update the beats in job.yaml to what you said.")

    starts = [0.0] + [b[0]["s"] if b else 0.0 for b in per_beat[1:]]
    ends = starts[1:] + [total_sec]
    beat_meta = []
    all_words = []
    for i, b in enumerate(beats):
        s, e = round(float(starts[i]), 3), round(float(max(starts[i] + 0.3, ends[i])), 3)
        beat_meta.append({"say": b["say"], "sfx": b.get("sfx", ""), "start": s, "end": e, "words": per_beat[i]})
        all_words.extend(per_beat[i])

    return {
        "engine": engine_used,
        "script_match": match if not demo_voice else None,
        "duration": total_sec,
        "voice_wav": str(voice_wav),
        "beats": beat_meta,
        "words": all_words,
    }
