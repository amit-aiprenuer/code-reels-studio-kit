"""Original music and sound effects for a Remotion reel, composed here in code (no downloads, no licences).

The build runs it when job.yaml has a `sound:` block:
  sound:
    bpm: 100
    energy: [1, 2, ...]          one number per beat, 0 to 4: how full the music is while that line is spoken
    design:                      one entry per animation
      - [beat, "word", "pop"]                  sound when that word is spoken ("word#2" = its second use)
      - [beat, "word", "pop", 0.2, 0.8]        optional: seconds after the word, and loudness
Scene changes get a soft "air" sweep on their own. Preview only: python engine/sound_design.py reels/<ID>
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
import yaml
from scipy.signal import butter, fftconvolve, sosfilt

SR = 48000
LEAD = 8 / 30  # a scene starts this long before its line (remotion/src/kit/ReelFrame.tsx)
rng = np.random.default_rng(11)


def hz(m: float) -> float:
    return 440.0 * 2 ** ((m - 69) / 12)


def tt(d: float) -> np.ndarray:
    return np.arange(int(d * SR)) / SR


def filt(x: np.ndarray, kind: str, f) -> np.ndarray:
    return sosfilt(butter(2, f, kind, fs=SR, output="sos"), x, axis=-1)


def pan(x: np.ndarray, p: float = 0.0) -> np.ndarray:
    a = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)]) * 1.2


def fade(x: np.ndarray, a: float = 0.004, r: float = 0.02) -> np.ndarray:
    n, m = max(1, int(a * SR)), max(1, int(r * SR))
    x = x.copy()
    x[..., :n] *= np.linspace(0, 1, n)
    x[..., -m:] *= np.linspace(1, 0, m)
    return x


def room(x: np.ndarray, sec: float = 1.2, wet: float = 0.25) -> np.ndarray:
    n = int(sec * SR)
    ir = rng.standard_normal((2, n)) * np.exp(-np.arange(n) / (sec * SR / 5))
    ir = filt(filt(ir, "lowpass", 6500), "highpass", 250)
    ir /= np.sqrt((ir ** 2).sum(1, keepdims=True))
    out = np.zeros((2, x.shape[1] + n))
    out[:, : x.shape[1]] = x
    w = np.stack([fftconvolve(x[c], ir[c]) for c in (0, 1)])
    out[:, : w.shape[1]] += w * wet
    return out


# ---------------------------------------------------------------- effects

def bell(m: float, d: float = 0.6, p: float = 0.0, bright: float = 0.35) -> np.ndarray:
    t = tt(d)
    x = np.sin(2 * np.pi * hz(m) * t) * np.exp(-t * 7) + bright * np.sin(2 * np.pi * hz(m) * 2.756 * t) * np.exp(-t * 16) + bright * 0.5 * np.sin(2 * np.pi * hz(m) * 2 * t) * np.exp(-t * 10)
    return pan(fade(x, 0.002), p)


def sweep(d: float, f0: float, f1: float, peak: float = 0.5, p0: float = 0.0, p1: float = 0.0) -> np.ndarray:
    """Noise whose colour glides from f0 to f1: whooshes, slides, risers."""
    t = tt(d)
    u = t / d
    out = np.zeros((2, len(t)))
    k = 14
    for i in range(k):
        c = i / (k - 1)
        f = f0 * (f1 / f0) ** c
        band = filt(rng.standard_normal(len(t)), "bandpass", [f / 1.35, min(f * 1.35, SR * 0.45)])
        out += pan(band * np.exp(-((u - c) / 0.13) ** 2), p0 + (p1 - p0) * c)
    env = np.where(u < peak, (u / peak) ** 2, ((1 - u) / (1 - peak)) ** 1.6)
    return fade(out * env, 0.01, 0.03)


def pop_(i: int) -> np.ndarray:
    t = tt(0.16)
    f = hz([72, 76, 79, 74, 81][i % 5])
    ph = 2 * np.pi * np.cumsum(f * (0.55 + 0.45 * (1 - np.exp(-t * 90)))) / SR
    return pan(fade(np.sin(ph) * np.exp(-t * 28) + 0.12 * rng.standard_normal(len(t)) * np.exp(-t * 300), 0.002), [-0.3, 0.3, 0][i % 3])


def click(f: float = 2400, d: float = 0.04) -> np.ndarray:
    t = tt(d)
    return filt(rng.standard_normal(len(t)), "bandpass", [f * 0.6, f * 1.6]) * np.exp(-t * 160) + 0.5 * np.sin(2 * np.pi * f * 0.35 * t) * np.exp(-t * 120)


def stack(parts: list[tuple[float, np.ndarray]]) -> np.ndarray:
    n = max(int(a * SR) + x.shape[1] for a, x in parts)
    out = np.zeros((2, n))
    for a, x in parts:
        i = int(a * SR)
        out[:, i : i + x.shape[1]] += x
    return out


def thump(f: float = 60, d: float = 0.4) -> np.ndarray:
    t = tt(d)
    return pan(fade(np.sin(2 * np.pi * np.cumsum(f * (1 + 2.2 * np.exp(-t * 40))) / SR) * np.exp(-t * 11), 0.002))


def effect(name: str, i: int) -> np.ndarray:
    side = -0.5 if i % 2 else 0.5
    make = {
        "air": lambda: sweep(0.7, 350, 2600, 0.45, -side, side) * 0.55,
        "whoosh": lambda: sweep(0.45, 500, 4200, 0.5, -side, side),
        "fly": lambda: sweep(1.1, 220, 3200, 0.55, -side, side),
        "slide": lambda: sweep(0.3, 1800, 700, 0.35, side, 0) * 0.8,
        "riser": lambda: sweep(1.4, 300, 7000, 0.93),
        "pop": lambda: pop_(i),
        "drop": lambda: stack([(0, sweep(0.16, 2600, 700, 0.6) * 0.5), (0.13, thump(120, 0.22) * 0.8), (0.13, bell([72, 76, 79, 84][i % 4], 0.5) * 0.35)]),
        "tap": lambda: stack([(0, pan(click(1700))), (0.05, pan(click(2600)) * 0.5)]),
        "tick": lambda: pan(click(3200), side * 0.4),
        "type": lambda: stack([(k * 0.1 + rng.uniform(0, 0.02), pan(click(rng.uniform(1800, 3000)) * rng.uniform(0.6, 1), rng.uniform(-0.3, 0.3))) for k in range(7)]),
        "typelong": lambda: stack([(k * 0.075 + rng.uniform(0, 0.02), pan(click(rng.uniform(1800, 3000)) * rng.uniform(0.5, 1), rng.uniform(-0.3, 0.3))) for k in range(22)]),
        "count": lambda: stack([(1.0 * (1 - (1 - k / 22) ** 0.45), pan(click(2300 + k * 60) * (0.5 + 0.5 * k / 22))) for k in range(22)] + [(1.02, bell(84, 0.8) * 0.8)]),
        "draw": lambda: stack([(0, sweep(0.6, 900, 5200, 0.7, -0.6, 0.6) * 0.45), (0.5, bell(81, 0.5, 0.4) * 0.35)]),
        "ding": lambda: bell(84, 0.9, side * 0.4),
        "reply": lambda: stack([(0, bell(79, 0.5, -0.2)), (0.1, bell(84, 0.7, 0.2))]),
        "clash": lambda: stack([(0, thump(80, 0.3)), (0, pan(click(900, 0.09)) * 0.8), (0.01, bell(66, 0.35, -0.3) * 0.4), (0.01, bell(67, 0.35, 0.3) * 0.4)]),
        "error": lambda: stack([(0, bell(64, 0.3, 0, 0.1) * 0.8), (0.13, bell(60, 0.45, 0, 0.1) * 0.9)]),
        "thud": lambda: thump(55, 0.5),
        "shimmer": lambda: stack([(k * 0.055, bell(m, 0.8, -0.6 + k * 0.24) * 0.45) for k, m in enumerate((72, 76, 79, 84, 88, 91))]),
        "success": lambda: stack([(k * 0.09, bell(m, 1.0, -0.3 + k * 0.2) * 0.6) for k, m in enumerate((72, 79, 84, 88))] + [(0, thump(70, 0.3) * 0.5)]),
        "camera": lambda: stack([(0, pan(click(2800))), (0.07, pan(click(1500, 0.06)) * 0.9)]),
        "doorbell": lambda: stack([(0, bell(88, 0.9, 0.2)), (0.16, bell(84, 1.1, -0.2))]),
    }
    if name not in make:
        raise SystemExit(f"sound: unknown effect {name!r}. Use one of: {', '.join(make)}")
    x = room(make[name](), 0.7, 0.16)
    return x / np.abs(x).max()


LEVEL = {"air": 0.30, "whoosh": 0.42, "fly": 0.45, "slide": 0.34, "riser": 0.36, "thud": 0.8, "tick": 0.35, "type": 0.42, "typelong": 0.38, "count": 0.4, "draw": 0.4, "shimmer": 0.42, "clash": 0.6, "error": 0.5}


# ---------------------------------------------------------------- music

def music(total: float, marks: list[float], energy: list[float], bpm: float, mood: str = "warm") -> np.ndarray:
    """Warm, light electronic bed in C. Layers fade in and out with `energy`, and it ends on a held chord."""
    n = int(total * SR)
    beat = 60 / bpm
    bar = 4 * beat
    chords = [(45, (57, 60, 64, 67)), (41, (57, 60, 64, 65)), (48, (55, 60, 64, 67)), (43, (55, 59, 62, 69))]
    if mood == "bright":  # F, G, C, Am: lifts instead of circling. Keep C third: the ending uses it
        chords = [(41, (57, 60, 65, 69)), (43, (55, 59, 62, 67)), (48, (55, 60, 64, 67)), (45, (57, 60, 64, 69))]
    layers = {k: np.zeros((2, n + SR * 4)) for k in ("pad", "bass", "pluck", "kick", "hat")}

    def put(k: str, x: np.ndarray, at: float, g: float = 1.0) -> None:
        i = int(at * SR)
        if 0 <= i < n:
            layers[k][:, i : i + x.shape[1]] += x[:, : layers[k].shape[1] - i] * g

    end_bar = max(0, int((total - 2.6) / bar))
    pads = {}
    for ci, (root, notes) in enumerate(chords):
        d = bar + 0.9
        t = tt(d)
        x = np.zeros((2, len(t)))
        for j, m in enumerate(notes):
            for det, p in ((-0.0035, -0.7), (0.0035, 0.7)):
                ph = 2 * np.pi * hz(m) * (1 + det) * t + j
                x += pan(sum(np.sin(ph * h) / h ** 1.6 for h in (1, 2, 3, 4, 5)), p)
        e = np.minimum(1, t / 0.7) * np.minimum(1, (d - t) / 0.9)
        pads[ci] = filt(x * e, "lowpass", 1500) * 0.10
    hat = filt(rng.standard_normal((2, int(0.05 * SR))), "highpass", 7000) * np.exp(-tt(0.05) * 90) * 0.12
    kick = thump(52, 0.32) * 0.55
    arp = [0, 2, 1, 3, 2, 1, 3, 2]
    for b in range(int(total / bar) + 1):
        ci = 2 if b >= end_bar else b % 4
        root, notes = chords[ci]
        at = b * bar
        put("pad", pads[ci], at)
        if b > end_bar:
            continue
        for q in (0, 1.5, 2.5):
            t = tt(beat * 1.3)
            put("bass", pan(fade((np.sin(2 * np.pi * hz(root - 12 + 12 * (root < 43)) * t) + 0.25 * np.sin(4 * np.pi * hz(root - 12 + 12 * (root < 43)) * t)) * np.exp(-t * 3.2), 0.006, 0.05)) * 0.34, at + q * beat)
        if b == end_bar:
            continue
        for s in range(8):
            t = tt(0.7)
            m = notes[arp[(s + b) % 8]] + 12
            x = sum(np.sin(2 * np.pi * hz(m) * h * t) * np.exp(-t * (5 + 4 * h)) / h ** 1.3 for h in (1, 2, 3))
            put("pluck", pan(fade(x, 0.003), 0.55 * (-1) ** s) * (0.16 if s % 2 else 0.2), at + s * beat / 2)
            put("hat", hat, at + (s + 0.5) * beat / 2 if s % 2 else at + s * beat / 2, 1.0 if s % 2 else 0.45)
        for q in range(4):
            put("kick", kick, at + q * beat, 1.0 if q % 2 == 0 else 0.7)
    d = int(beat * 0.75 * SR)
    echo = np.zeros_like(layers["pluck"])
    echo[0, d:] += layers["pluck"][1, :-d] * 0.35
    echo[1, 2 * d :] += layers["pluck"][0, : -2 * d] * 0.22
    layers["pluck"] += echo

    grid = np.arange(n + SR * 4) / SR
    pts = [0.0] + [m for m in marks[1:]]
    e = np.zeros_like(grid)
    for i, at in enumerate(pts):  # step to each line's energy with a smooth 0.9 s ramp
        prev = energy[i - 1] if i else energy[0]
        u = np.clip((grid - at + 0.45) / 0.9, 0, 1)
        e += (energy[i] - prev) * u * u * (3 - 2 * u) if i else energy[0]
    gate = lambda lo, hi: np.clip((e - lo) / (hi - lo), 0, 1)
    mix = layers["pad"] * (0.75 + 0.25 * gate(0, 1)) + layers["pluck"] * gate(0.2, 1.4) + layers["bass"] * gate(0.8, 2) + layers["hat"] * gate(1.8, 3) + layers["kick"] * gate(1.6, 2.6)
    mix = room(filt(mix, "highpass", 45), 1.8, 0.2)[:, :n]
    mix *= np.minimum(1, np.arange(n) / (0.25 * SR)) * np.minimum(1, (n - np.arange(n)) / (1.6 * SR))
    return np.tanh(mix / np.abs(mix).max() * 1.3)


# ---------------------------------------------------------------- build

# Levels for the final mix: music stays clearly audible, dips gently under the voice and comes back in the pauses.
MIX = {"bgm_volume": 0.17, "sfx_volume": 0.36, "bgm_duck": "threshold=0.03:ratio=2:attack=40:release=500", "sfx_duck": "threshold=0.04:ratio=2.2:attack=8:release=220"}

def build(reel: Path, job: dict, meta: dict) -> tuple[Path, Path, list[tuple[float, str]]]:
    cfg = job["sound"]
    beats = meta["beats"]
    total = meta["duration"] + float((job.get("remotion") or {}).get("hold_sec") or 0.35)
    energy = [float(x) for x in cfg["energy"]]
    if len(energy) != len(beats):
        raise SystemExit(f"sound.energy needs one number per beat: {len(energy)} given, {len(beats)} beats")
    out = reel / "work" / "assets"
    bed = music(total, [b["start"] for b in beats], energy, float(cfg.get("bpm", 100)), cfg.get("mood", "warm")) * float(cfg.get("music", 1))  # music: 0.8 = a little quieter for this reel
    sf.write(out / "music.wav", bed.T, SR)

    events = [(b["start"] - LEAD - 0.12, "air", 1.0) for b in beats[1:]]
    for row in cfg.get("design", []):
        bi, word, name = row[:3]
        after, gain = (list(row[3:]) + [0.0, 1.0][len(row) - 3 :])[:2]
        word, _, nth = str(word).partition("#")
        hits = [w["s"] for w in beats[bi]["words"] if w["w"].lower().startswith(word.lower())]
        if len(hits) < int(nth or 1):
            raise SystemExit(f"sound.design: beat {bi} has no word {word!r} (use {nth or 1})")
        events.append((hits[int(nth or 1) - 1] + after, name, gain))
    stem = np.zeros((2, int(total * SR) + SR * 3))
    for i, (at, name, gain) in enumerate(sorted(events)):
        x = effect(name, i) * LEVEL.get(name, 0.5) * gain
        k = max(0, int(at * SR))
        stem[:, k : k + x.shape[1]] += x[:, : stem.shape[1] - k]
    stem = stem[:, : int(total * SR)]
    sf.write(out / "sfx.wav", np.clip(stem * float(cfg.get("effects", 1)), -1, 1).T, SR)
    return out / "music.wav", out / "sfx.wav", [(round(a, 2), n) for a, n, _ in sorted(events)]


if __name__ == "__main__":
    r = Path(sys.argv[1]).resolve()
    j = yaml.safe_load((r / "job.yaml").read_text(encoding="utf-8"))
    m = json.loads((r / "work" / "audio_meta.json").read_text(encoding="utf-8"))
    mu, fx, ev = build(r, j, m)
    print(f"[sound] {mu.name}, {fx.name}: {len(ev)} effects of {len({n for _, n in ev})} kinds")
