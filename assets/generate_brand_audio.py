"""Compose royalty-free brand music beds and sound logos locally (pure numpy, no downloads).

Every sound is synthesised here, so there are no licensing questions.
Usage: python assets/generate_brand_audio.py [out_dir]   (default: assets/bgm and assets/sfx)
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import soundfile as sf

SR = 48000
ASSETS = Path(__file__).resolve().parent
rng = np.random.default_rng(7)


def hz(midi: float) -> float:
    return 440.0 * 2 ** ((midi - 69) / 12)


def env(n: int, attack: float, decay: float) -> np.ndarray:
    t = np.arange(n) / SR
    return np.minimum(1.0, t / max(attack, 1e-4)) * np.exp(-t / decay)


def tone(freq: float, dur: float, kind: str = "sine", attack=0.005, decay=0.3, detune=0.0) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for d in ([0.0] if not detune else [-detune, detune]):
        ph = 2 * np.pi * freq * (1 + d) * t
        if kind == "sine":
            out += np.sin(ph)
        elif kind == "tri":
            out += 2 / np.pi * np.arcsin(np.sin(ph))
        elif kind == "pluck":  # bright then mellow: a few decaying harmonics
            out += sum(np.sin(ph * h) * np.exp(-t * (3 + 5 * h)) / h for h in (1, 2, 3, 4))
        elif kind == "saw":
            out += sum(np.sin(ph * h) / h for h in range(1, 9)) * 0.6
    return out * env(n, attack, decay) / (2 if detune else 1)


def lowpass(x: np.ndarray, cutoff: float) -> np.ndarray:
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):  # one-pole filter; small files, fine in pure python
        acc = (1 - a) * v + a * acc
        y[i] = acc
    return y


def place(buf: np.ndarray, sig: np.ndarray, at: float, gain: float = 1.0) -> None:
    i = int(at * SR)
    j = min(len(buf), i + len(sig))
    if i < len(buf):
        buf[i:j] += sig[: j - i] * gain


def kick() -> np.ndarray:
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * (48 + 110 * np.exp(-t * 28)) * t) * np.exp(-t * 9)


def hat(open_: bool = False) -> np.ndarray:
    n = int((0.18 if open_ else 0.05) * SR)
    x = rng.standard_normal(n)
    x = x - lowpass(x, 6000)  # keep the top end
    return x * env(n, 0.001, 0.06 if open_ else 0.015)


def clap() -> np.ndarray:
    n = int(0.2 * SR)
    x = rng.standard_normal(n)
    x = lowpass(x - lowpass(x, 900), 5000)
    return x * env(n, 0.002, 0.05)


def master(x: np.ndarray, fade=0.02, peak=0.89) -> np.ndarray:
    n = int(fade * SR)
    x = x.copy()
    x[:n] *= np.linspace(0, 1, n)
    x[-n:] *= np.linspace(1, 0, n)
    x = np.tanh(x / np.max(np.abs(x)) * 1.4)
    return x / np.max(np.abs(x)) * peak


def stereo(left: np.ndarray, right: np.ndarray | None = None) -> np.ndarray:
    return np.stack([left, left if right is None else right], axis=1)


# Chord progressions as MIDI notes (root position triads + 7ths), one chord per bar.
PROG_BRIGHT = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 66]]  # Am7 Fmaj7 Cmaj7 G(add)
PROG_CALM = [[50, 53, 57, 60], [46, 50, 53, 57], [43, 46, 50, 53], [45, 48, 52, 55]]  # Dm7 Bbmaj7 Gm7 Am7
PROG_DRIVE = [[52, 55, 59, 62], [48, 52, 55, 59], [55, 59, 62, 66], [50, 54, 57, 61]]  # Em7 Cmaj7 Gmaj7 D


def bed(name: str, bpm: float, prog, bars: int = 16) -> np.ndarray:
    beat = 60 / bpm
    dur = bars * 4 * beat
    L = np.zeros(int(dur * SR) + SR)
    R = np.zeros_like(L)
    for b in range(bars):
        chord = prog[b % len(prog)]
        t0 = b * 4 * beat
        # soft pad: detuned triangles, slow attack, held for the bar
        for k, m in enumerate(chord):
            p = tone(hz(m), 4 * beat + 0.3, "tri", attack=0.4, decay=6, detune=0.003)
            place(L if k % 2 else R, p, t0, 0.07)
            place(R if k % 2 else L, p, t0, 0.05)
        # bass on the root
        root = hz(chord[0] - 12)
        if name == "drive":
            for e in range(8):
                place(L, tone(root, beat / 2, "saw", 0.003, 0.12), t0 + e * beat / 2, 0.12)
                place(R, tone(root, beat / 2, "saw", 0.003, 0.12), t0 + e * beat / 2, 0.12)
        else:
            for q in (0, 2.5) if name == "bright" else (0,):
                place(L, tone(root, 2 * beat, "sine", 0.01, 0.6), t0 + q * beat, 0.32)
                place(R, tone(root, 2 * beat, "sine", 0.01, 0.6), t0 + q * beat, 0.32)
        # melody / arpeggio
        if name == "bright":
            pattern = [0, 2, 1, 3, 2, 1, 3, 2]
            for e, idx in enumerate(pattern * 2):
                m = chord[idx] + 12
                pan = 0.5 + 0.35 * np.sin(e)
                s = tone(hz(m), 0.5, "pluck", 0.002, 0.25)
                place(L, s, t0 + e * beat / 4, 0.16 * (1 - pan) * 2)
                place(R, s, t0 + e * beat / 4, 0.16 * pan * 2)
        elif name == "calm":
            for e, idx in enumerate([0, 2, 3, 1]):
                s = tone(hz(chord[idx] + 12), 1.6, "pluck", 0.003, 0.9)
                place(L, s, t0 + e * beat + 0.02 * e, 0.17)
                place(R, s, t0 + e * beat + 0.03 * e, 0.15)
        else:
            for e, idx in enumerate([3, 2, 0, 2, 3, 1, 2, 0]):
                s = tone(hz(chord[idx] + 12), 0.3, "pluck", 0.002, 0.14)
                place(L, s, t0 + (e + 0.5) * beat / 2, 0.13)
                place(R, s, t0 + (e + 0.5) * beat / 2, 0.13)
        # drums
        for q in range(4):
            tq = t0 + q * beat
            if name == "calm":
                if q in (0, 2):
                    place(L, kick(), tq, 0.35)
                    place(R, kick(), tq, 0.35)
                place(R, hat(), tq + beat / 2, 0.05)
            else:
                if name == "drive" or q in (0, 2) or (q == 3 and b % 2):
                    place(L, kick(), tq, 0.55)
                    place(R, kick(), tq, 0.55)
                if q in (1, 3):
                    place(L, clap(), tq, 0.25)
                    place(R, clap(), tq, 0.25)
                for h in range(2 if name == "bright" else 4):
                    s = hat(open_=(name == "drive" and h == 2))
                    place(L if h % 2 else R, s, tq + h * beat / (2 if name == "bright" else 4), 0.07)
    n = int(dur * SR)
    return stereo(master(L[:n], 0.5), master(R[:n], 0.5))


def sting(kind: str) -> np.ndarray:
    """~1.3 s sound logo."""
    L = np.zeros(int(1.6 * SR))
    if kind == "rise":  # quick upward arpeggio landing on a bright chord
        notes = [69, 73, 76, 81]
        for i, m in enumerate(notes):
            place(L, tone(hz(m), 1.2 - i * 0.08, "pluck", 0.002, 0.5 + 0.1 * i), i * 0.07, 0.5)
        for m in (69, 76, 81, 85):
            place(L, tone(hz(m), 1.1, "tri", 0.02, 0.6, detune=0.003), 0.28, 0.12)
        sw = rng.standard_normal(int(0.32 * SR))
        sw = lowpass(sw - lowpass(sw, 700), 4000) * np.sin(np.linspace(0, np.pi, len(sw))) ** 2
        place(L, sw, 0.0, 0.25)
    else:  # "pulse": two soft synth hits and a sparkle, like a notification
        for i, (m, at) in enumerate([(64, 0.0), (71, 0.16)]):
            place(L, tone(hz(m), 0.9, "pluck", 0.002, 0.35), at, 0.55)
            place(L, tone(hz(m - 12), 0.9, "sine", 0.005, 0.25), at, 0.35)
        for i, m in enumerate([88, 91, 95]):
            place(L, tone(hz(m), 0.6, "sine", 0.002, 0.18), 0.34 + i * 0.05, 0.12)
    return stereo(master(L, 0.01, 0.8))


def main() -> None:
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    bgm_dir = out or ASSETS / "bgm"
    sfx_dir = out or ASSETS / "sfx"
    bgm_dir.mkdir(parents=True, exist_ok=True)
    sfx_dir.mkdir(parents=True, exist_ok=True)
    for name, bpm, prog in (("bright", 104, PROG_BRIGHT), ("calm", 84, PROG_CALM), ("drive", 118, PROG_DRIVE)):
        sf.write(bgm_dir / f"brand_{name}.wav", bed(name, bpm, prog), SR, subtype="PCM_16")
        print("bed", name)
    for kind in ("rise", "pulse"):
        sf.write(sfx_dir / f"logo_{kind}.wav", sting(kind), SR, subtype="PCM_16")
        print("logo", kind)


if __name__ == "__main__":
    main()
