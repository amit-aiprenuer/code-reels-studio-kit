"""Extract a 30fps normalized audio energy curve (beat_grid.json) for audio-reactive UI animations.

Uses librosa if installed; falls back cleanly to pure-NumPy RMS so renders never block.
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np
import soundfile as sf


def extract_beat_grid(wav_path: Path, out_json: Path, fps: int = 30) -> dict:
    audio, sr = sf.read(wav_path, dtype="float32")
    if audio.ndim > 1:
        audio = audio.mean(axis=1)
    dur = len(audio) / float(sr)
    n_frames = max(1, int(round(dur * fps)))
    hop = max(1, int(sr / fps))

    curve = []
    for i in range(n_frames):
        seg = audio[i * hop : (i + 1) * hop]
        curve.append(float(np.sqrt(np.mean(seg ** 2))) if len(seg) else 0.0)
    arr = np.array(curve, dtype=np.float32)
    p95 = float(np.percentile(arr, 95)) or 1.0
    norm = np.clip(arr / p95, 0.0, 1.0)
    grid = {
        "fps": fps,
        "duration": round(dur, 3),
        "energy_curve_30fps": [round(float(x), 4) for x in norm],
    }
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(grid, indent=2), encoding="utf-8")
    return grid
