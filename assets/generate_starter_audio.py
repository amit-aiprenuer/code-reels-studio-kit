"""Generate clean, 100% royalty-free starter SFX and ambient BGM locally using FFmpeg.

Zero copyrighted downloads needed — every sound is synthesized mathematically at 48kHz stereo.
Usage: python assets/generate_starter_audio.py
"""
from __future__ import annotations

import subprocess
from pathlib import Path

ASSETS = Path(__file__).resolve().parent
SFX_DIR = ASSETS / "sfx"
BGM_DIR = ASSETS / "bgm"


def run_ff(expr: str, dur: float, out: Path, af: str = "") -> None:
    out.parent.mkdir(parents=True, exist_ok=True)
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", f"aevalsrc='{expr}':s=48000:d={dur}"]
    if af:
        cmd.extend(["-af", af])
    if out.suffix.lower() == ".mp3":
        cmd.extend(["-c:a", "libmp3lame", "-q:a", "3"])
    else:
        cmd.extend(["-c:a", "pcm_s16le", "-ar", "48000", "-ac", "2"])
    cmd.append(str(out))
    subprocess.run(cmd, check=True)


def main() -> None:
    # Tactile editorial SFX palette (subtle, non-harsh, broadcast-clean)
    sfx_specs = {
        "impact.mp3": ("0.65*sin(2*PI*(140*exp(-12*t)+42)*t)*exp(-7*t)", 0.45, "lowpass=f=320"),
        "whoosh.mp3": ("0.32*(random(0)-0.5)*sin(PI*t/0.35)^2", 0.35, "bandpass=f=900:w=1100"),
        "ping.mp3": ("0.35*(sin(2*PI*1046.5*t)+0.4*sin(2*PI*1568*t))*exp(-8*t)", 0.42, "highpass=f=300"),
        "pop.mp3": ("0.48*sin(2*PI*(240+460*exp(-28*t))*t)*exp(-18*t)", 0.18, ""),
        "sparkle.mp3": ("0.25*(sin(2*PI*1318.5*t)*exp(-7*t)+sin(2*PI*1760*max(0,t-0.06))*exp(-7*max(0,t-0.06))+sin(2*PI*2093*max(0,t-0.12))*exp(-6*max(0,t-0.12)))", 0.55, ""),
        "typing.mp3": ("0.35*(random(0)-0.5)*(lt(mod(t,0.065),0.014))*exp(-3*t)", 0.36, "bandpass=f=2400:w=1800"),
        "error.mp3": ("0.42*(sin(2*PI*220*t)+0.5*sin(2*PI*207*t))*exp(-6*t)", 0.38, "lowpass=f=800"),
        "chime.mp3": ("0.32*(sin(2*PI*880*t)+0.5*sin(2*PI*1318.5*t))*exp(-5*t)", 0.60, ""),
    }
    for fname, (expr, dur, af) in sfx_specs.items():
        run_ff(expr, dur, SFX_DIR / fname, af)

    # Warm minimal editorial ambient bed (16-second seamless loop, soft pad + subtle pulse)
    bgm_expr = (
        "0.14*sin(2*PI*110*t)"
        "+0.09*sin(2*PI*164.81*t)*(0.7+0.3*sin(2*PI*t/4))"
        "+0.07*sin(2*PI*220*t)*(0.6+0.4*cos(2*PI*t/8))"
        "+0.05*sin(2*PI*277.18*t)*(0.5+0.5*sin(2*PI*t/2))"
        "+0.04*sin(2*PI*329.63*t)*(0.5+0.5*sin(2*PI*t/4))"
    )
    run_ff(bgm_expr, 16.0, BGM_DIR / "warm_editorial_loop.wav", "lowpass=f=900,afade=t=in:d=0.4,afade=t=out:st=15.6:d=0.4")
    print(f"[OK] Generated {len(sfx_specs)} SFX files in {SFX_DIR} and BGM loop in {BGM_DIR}")


if __name__ == "__main__":
    main()
