"""Broadcast Audio Mastering (-14 LUFS 2-pass linear) + Sidechain-Ducked BGM & 0.2s Pre-Roll SFX + Voice SNR QA."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path
from typing import Any

import numpy as np
import soundfile as sf

KIT_ROOT = Path(__file__).resolve().parent.parent


def master_audio_and_mux(
    video_mp4: Path,
    audio_meta: dict[str, Any],
    voice_wav: Path,
    out_mp4: Path,
    render_cfg: dict[str, Any],
    bgm_path: Path | None = None,
    sfx_stem: Path | None = None,
) -> None:
    sfx_dir = KIT_ROOT / "assets" / "sfx"
    sfx_map = {
        "impact": sfx_dir / "impact.mp3",
        "whoosh": sfx_dir / "whoosh.mp3",
        "ping": sfx_dir / "ping.mp3",
        "pop": sfx_dir / "pop.mp3",
        "sparkle": sfx_dir / "sparkle.mp3",
        "typing": sfx_dir / "typing.mp3",
        "error": sfx_dir / "error.mp3",
        "chime": sfx_dir / "chime.mp3",
    }

    inputs = ["-i", str(video_mp4), "-i", str(voice_wav)]
    filter_parts = [
        "[1:a]aresample=48000,acompressor=threshold=0.125:ratio=3:attack=5:release=80:makeup=1.5,volume=1.18,asplit=3[v][vsc][vsc2]",
    ]
    mix_labels = ["[v]"]
    idx = 2

    if bgm_path and bgm_path.exists():
        inputs.extend(["-stream_loop", "-1", "-i", str(bgm_path)])
        filter_parts.append(f"[{idx}:a]aresample=48000,volume={render_cfg.get('bgm_volume', 0.06)}[bgmraw]")
        filter_parts.append(f"[bgmraw][vsc]sidechaincompress={render_cfg.get('bgm_duck', 'threshold=0.02:ratio=8:attack=15:release=350')}[bgm]")
        mix_labels.append("[bgm]")
        idx += 1
    else:
        filter_parts.append("[vsc]anullsink")

    sfx_labels = []
    for b in audio_meta.get("beats", []) + audio_meta.get("cues", []):  # cues: optional extra sounds inside a beat
        sfx_name = (b.get("sfx") or "").lower().strip()
        sfx_path = sfx_map.get(sfx_name)
        if sfx_path and sfx_path.exists():
            delay_ms = max(0, int(round((float(b.get("start", 0.0)) - 0.2) * 1000)))
            inputs.extend(["-i", str(sfx_path)])
            filter_parts.append(
                f"[{idx}:a]aresample=48000,adelay={delay_ms}|{delay_ms},volume={render_cfg.get('sfx_volume', 0.24)}[s{idx}]"
            )
            sfx_labels.append(f"[s{idx}]")
            idx += 1

    if sfx_stem:  # one finished effects track from engine/sound_design.py
        inputs.extend(["-i", str(sfx_stem)])
        filter_parts.append(f"[{idx}:a]aresample=48000,volume={render_cfg.get('sfx_volume', 0.24)}[s{idx}]")
        sfx_labels.append(f"[s{idx}]")

    if sfx_labels:
        filter_parts.append(f"{''.join(sfx_labels)}amix=inputs={len(sfx_labels)}:duration=longest:normalize=0[sfxraw]")
        filter_parts.append(f"[sfxraw][vsc2]sidechaincompress={render_cfg.get('sfx_duck', 'threshold=0.02:ratio=6:attack=5:release=250')}[sfx]")
        mix_labels.append("[sfx]")
    else:
        filter_parts.append("[vsc2]anullsink")

    mix = f"{''.join(mix_labels)}amix=inputs={len(mix_labels)}:duration=first:dropout_transition=0:normalize=0"
    lufs = float(render_cfg.get("target_lufs", -14.0))
    tp = float(render_cfg.get("target_tp", -1.5))

    probe = subprocess.run(
        [
            "ffmpeg", "-hide_banner", *inputs,
            "-filter_complex", ";".join(filter_parts + [f"{mix},loudnorm=I={lufs}:TP={tp}:LRA=11:print_format=json[aout]"]),
            "-map", "[aout]", "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
    )
    js_str = probe.stderr[probe.stderr.rfind("{") : probe.stderr.rfind("}") + 1]
    m = json.loads(js_str)
    filter_parts.append(
        f"{mix},loudnorm=I={lufs}:TP={tp}:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
        f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true[aout]"
    )

    out_mp4.parent.mkdir(parents=True, exist_ok=True)
    proc = subprocess.run(
        [
            "ffmpeg", "-y", "-loglevel", "error",
            *inputs,
            "-filter_complex", ";".join(filter_parts),
            "-map", "0:v:0", "-map", "[aout]",
            "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
            "-shortest", str(out_mp4),
        ],
        capture_output=True,
        text=True,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"FFmpeg audio master failed: {proc.stderr}")


def measure_audio_qa(mp4: Path, voice_wav: Path, qa_cfg: dict[str, Any]) -> dict[str, Any]:
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(mp4), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True)
    tail = r.stderr[r.stderr.rfind("Summary:") :]
    lufs = float(tail.split("I:")[1].split("LUFS")[0].strip())

    # Compare voice RMS against residual bed energy during speech frames
    tmp_wav = mp4.with_suffix(".qa_tmp.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(mp4), "-ac", "1", "-ar", "24000", str(tmp_wav)], check=True)
    try:
        mix_a, sr = sf.read(tmp_wav, dtype="float32")
        vox_a, _ = sf.read(voice_wav, dtype="float32")
        if vox_a.ndim > 1:
            vox_a = vox_a.mean(axis=1)
        n = min(len(mix_a), len(vox_a))
        frame = int(0.05 * sr)
        n_frames = n // frame
        v_rms = np.array([np.sqrt(np.mean(vox_a[i * frame : (i + 1) * frame] ** 2)) + 1e-8 for i in range(n_frames)])
        m_rms = np.array([np.sqrt(np.mean(mix_a[i * frame : (i + 1) * frame] ** 2)) + 1e-8 for i in range(n_frames)])
        speech = v_rms > np.percentile(v_rms, 60) * 0.25
        scale = np.median(m_rms[speech] / v_rms[speech]) if speech.any() else 1.0
        bed = np.maximum(m_rms - v_rms * scale * 0.92, 1e-6)
        snr_db = 20.0 * np.log10(np.maximum(v_rms * scale, 1e-6) / bed)
        med_snr = float(np.median(snr_db[speech])) if speech.any() else 20.0
        masked = float(np.mean(snr_db[speech] < 6.0)) if speech.any() else 0.0
    finally:
        tmp_wav.unlink(missing_ok=True)

    ok = (
        abs(lufs - (-14.0)) <= 1.8
        and med_snr >= float(qa_cfg.get("min_voice_snr_db", 12.0))
        and masked <= float(qa_cfg.get("max_masked_share", 0.12))
    )
    return {
        "pass": ok,
        "integrated_lufs": round(lufs, 2),
        "voice_snr": {"median_db": round(med_snr, 2), "masked_share": round(masked, 3)},
    }
