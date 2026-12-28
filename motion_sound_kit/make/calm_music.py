"""Original soothing music, composed in code: soft piano over warm pads, slow, no drums.

Used when a reel's job.yaml has `render: {music: calm}` (see CALM_MUSIC_PROMPT.md). Preview: python engine/calm_music.py <seconds> <out.wav>
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import soundfile as sf

from sound_design import SR, fade, filt, hz, pan, room, tt

BPM = 66
DUCK = "threshold=0.03:ratio=2:attack=60:release=700"  # dips gently under the voice, no pumping
VOLUME = 0.091  # approved by the user 2026-12-25; a reel can override it with render.bgm_volume
# low note, pad notes, piano notes: Cmaj9, Am9, Fmaj9, G6 (one chord per bar)
CHORDS = [
    (48, (60, 64, 67, 71), (60, 67, 71, 74, 76, 74, 71, 67)),
    (45, (57, 60, 64, 71), (57, 64, 67, 72, 76, 72, 71, 64)),
    (41, (57, 60, 64, 67), (53, 60, 64, 69, 72, 69, 67, 60)),
    (43, (59, 62, 64, 67), (55, 62, 67, 71, 74, 71, 67, 62)),
]
MELODY = [(0, 79), (2.5, 76), (4, 72), (6.5, 74), (8, 76), (10, 72), (12, 74), (14.5, 71)]  # beat in a four-bar phrase, note


def piano(m: float, d: float = 3.2) -> np.ndarray:
    t = tt(d)
    x = sum(np.sin(2 * np.pi * hz(m) * h * (1 + 0.0003 * h * h) * t) * np.exp(-t * (1.1 + 0.9 * h)) / h ** 1.9 for h in (1, 2, 3, 4, 5))
    return fade(x, 0.012, 0.4)


def compose(total: float) -> np.ndarray:
    beat = 60 / BPM
    bar = 4 * beat
    n = int(total * SR)
    pad = np.zeros((2, n + SR * 12))
    keys = np.zeros_like(pad)
    r = np.random.default_rng(5)

    def put(layer: np.ndarray, x: np.ndarray, at: float) -> None:
        i = max(0, int(at * SR))
        if i < n:
            layer[:, i : i + x.shape[1]] += x[:, : layer.shape[1] - i]

    last = max(1, int((total - 4.5) / bar))  # the last chord is home (C) and rings out
    for b in range(last + 1):
        low, chord, arp = CHORDS[0 if b == last else b % 4]
        at = b * bar
        d = bar + 2.2 + (3 if b == last else 0)
        t = tt(d)
        env = np.minimum(1, t / 1.6) ** 1.5 * np.minimum(1, (d - t) / 2.2)
        x = np.zeros((2, len(t)))
        for j, m in enumerate(chord):
            for det, p in ((-0.0018, -0.6), (0.0018, 0.6)):
                x += pan(sum(np.sin(2 * np.pi * hz(m) * (1 + det) * h * t + j) / h ** 2 for h in (1, 2, 3)), p)
        put(pad, x * env * 0.075, at)
        put(pad, pan(np.sin(2 * np.pi * hz(low) * t) * env) * 0.12, at)
        if b == last:
            for k, m in enumerate((60, 67, 72, 76)):
                put(keys, pan(piano(m, 5), -0.3 + k * 0.2) * 0.2, at + k * 0.09)
            break
        for k, m in enumerate(arp):
            put(keys, pan(piano(m), -0.35 + k * 0.1) * 0.17 * r.uniform(0.75, 1.0), at + k * beat / 2 + r.uniform(0, 0.012))
    for b0 in range(4, last, 4):  # a sparse tune joins after the first phrase
        for q, m in MELODY:
            if b0 * bar + q * beat < last * bar:
                put(keys, pan(piano(m, 4), 0.15) * 0.2, b0 * bar + q * beat)
    x = room(filt(filt(pad + keys, "lowpass", 4200), "highpass", 70), 2.6, 0.32)[:, :n]
    k = np.arange(n)
    x *= np.minimum(1, k / (0.8 * SR)) * np.minimum(1, (n - k) / (2.2 * SR))
    return x / np.abs(x).max() * 0.8


def write(total: float, out: Path) -> Path:
    sf.write(out, compose(total).T, SR)
    return out


def choose(job: dict, mix_cfg: dict, total: float, reel_dir: Path, bgm: Path | None) -> tuple[dict, Path | None]:
    """Swap in the calm track and its approved level when the reel asks for it; otherwise change nothing."""
    render = job.get("render") or {}
    if render.get("music") != "calm":
        return mix_cfg, bgm
    out = reel_dir / "work" / "assets" / "calm_music.wav"
    out.parent.mkdir(parents=True, exist_ok=True)
    return {**mix_cfg, "bgm_duck": DUCK, "bgm_volume": float(render.get("bgm_volume", VOLUME))}, write(total, out)


if __name__ == "__main__":
    print(write(float(sys.argv[1]), Path(sys.argv[2])))
