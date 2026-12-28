"""Add thinking pauses and extra sound cues to a finished AI voice, and write the Remotion voice.json.

Usage: python engine/pace_voice.py reels/<ID>      (run once after the voice is made; again after the script changes)
In job.yaml:
  pauses: [[beat, "word.", seconds], ...]   silence added after that word (as written in the display text; "wait.#2" = its 2nd use)
  cues:   [[beat, "word", "sfx"], ...]      extra sound when a word starting like this is spoken
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
import yaml

ENGINE = Path(__file__).resolve().parent
sys.path.insert(0, str(ENGINE))
import voice_engine as V  # noqa: E402
from build_reel import ensure_voice  # noqa: E402


def silences(a: np.ndarray, sr: int) -> list[tuple[float, float]]:
    n = sr // 100
    e = np.array([np.sqrt((a[i:i + n] ** 2).mean()) for i in range(0, len(a) - n, n)])
    quiet, out, i = e < e.max() * 0.03, [], 0
    while i < len(quiet):
        j = i
        while j < len(quiet) and quiet[j]:
            j += 1
        if j - i >= 6:
            out.append((i / 100, j / 100))
        i = max(j, i + 1)
    return out


def level(wav: Path) -> None:
    """Bring a quiet recording up to the usual voice level (some voice models record about 8 dB lower). Timing does not change."""
    a, sr = sf.read(wav)
    db = 10 * np.log10(np.mean(a ** 2) + 1e-12)
    if db > -18.5:
        return
    tmp = wav.with_name("voice_levelled.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(wav), "-af",
                    f"volume={-16.9 - db:.2f}dB,alimiter=limit=0.89:attack=4:release=60:level=disabled:latency=1", "-ar", str(sr), str(tmp)], check=True)
    n = len(sf.read(tmp)[0])
    if abs(n - len(a)) > sr // 100:
        raise SystemExit(f"[level] length changed ({len(a)} -> {n} samples)")
    tmp.replace(wav)
    print(f"[level] quiet voice raised by {-16.9 - db:.1f} dB")


def main(reel: Path) -> None:
    cfg = yaml.safe_load((ENGINE.parent / "config.yaml").read_text(encoding="utf-8"))
    job = yaml.safe_load((reel / "job.yaml").read_text(encoding="utf-8"))
    brand = cfg["brands"][job.get("brand", "my_brand")]
    m = ensure_voice(reel, job, cfg, brand)
    mp = reel / "work" / "audio_meta.json"
    raw = Path(m.get("raw_wav") or m["voice_wav"])
    a, sr = sf.read(raw)
    hp = reel / "work" / f"heard_{m['script_sha']}.json"
    if not hp.exists():
        hp.write_text(json.dumps(V.hear_whisper(raw, "en", "small")), encoding="utf-8")
    beats = V.align_script([b["say"] for b in m["beats"]], json.loads(hp.read_text(encoding="utf-8")), len(a) / sr)
    sil, flat, cuts = silences(a, sr), [w for b in beats for w in b], []
    for bi, word, sec in job.get("pauses", []):
        word, _, nth = word.partition("#")
        hits = [x for x in beats[bi] if x["w"] == word]
        w = hits[int(nth or 1) - 1] if len(hits) >= int(nth or 1) else None
        if w is None:
            raise SystemExit(f"pauses: beat {bi} has no word {word!r}: {[x['w'] for x in beats[bi]]}")
        k = next(i for i, x in enumerate(flat) if x is w)
        if k == len(flat) - 1:
            raise SystemExit("pauses: use remotion.hold_sec for a pause after the last word")
        t = flat[k + 1]["s"]
        gap = lambda s: max(s[0] - t, t - s[1], 0)
        s = min(sil, key=gap)
        if gap(s) > 0.2:
            print(f"[pace] skipped: no silence after {word!r} in beat {bi} (next word at {t:.2f}s)")
            continue
        cuts.append(((s[0] + s[1]) / 2, float(sec)))
        w["e"] = min(w["e"], s[0] + 0.05)
        flat[k + 1]["s"] = max(t, s[1] - 0.03)
    cuts.sort()
    out, p = [], 0
    for c, sec in cuts:
        k = int(c * sr)
        out += [a[p:k], np.zeros(int(sec * sr))]
        p = k
    paced = np.concatenate(out + [a[p:]])
    shift = lambda t: round(t + sum(s for c, s in cuts if c <= t), 3)
    for w in flat:
        w["s"], w["e"] = shift(w["s"]), shift(w["e"])
    new = raw.with_name("voice_paced.wav")
    sf.write(new, paced, sr)
    level(new)
    dur = round(len(paced) / sr, 3)
    for i, b in enumerate(m["beats"]):
        b["words"] = beats[i]
        b["start"] = beats[i][0]["s"] if i else 0.0
        b["end"] = beats[i + 1][0]["s"] if i < len(beats) - 1 else dur
    at = lambda bi, word: next(x["s"] for x in beats[bi] if x["w"].lower().startswith(word.lower()))
    m["cues"] = [{"start": at(b, w), "sfx": s} for b, w, s in job.get("cues", [])]
    m.update(duration=dur, raw_wav=str(raw), voice_wav=str(new), words=flat)
    mp.write_text(json.dumps(m, indent=2, ensure_ascii=False), encoding="utf-8")

    rm = job.get("remotion", {})
    comp = ENGINE.parent / "remotion" / "src" / "reels" / rm["composition"]
    comp.mkdir(parents=True, exist_ok=True)
    voice = {"duration": dur, "hold": rm.get("hold_sec") or 0.35, "follow": brand.get("follow_line") or "",
             "beats": [{k: b[k] for k in ("start", "end", "words")} for b in m["beats"]]}
    (comp / "voice.json").write_text(json.dumps(voice, ensure_ascii=False), encoding="utf-8")
    print(f"[pace] {dur}s with {len(cuts)} pauses")
    for i, b in enumerate(m["beats"]):
        print(i, b["start"], " ".join(f"{w['w']}@{w['s'] - b['start']:.2f}" for w in b["words"]))


if __name__ == "__main__":
    main(Path(sys.argv[1]).resolve())
