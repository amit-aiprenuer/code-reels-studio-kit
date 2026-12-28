"""Rebuild the 22 sound effects and the calm music: python make/make_effects.py [music seconds, default 75]"""
import subprocess, sys, tempfile
from pathlib import Path
HERE = Path(__file__).resolve().parent; sys.path.insert(0, str(HERE))
import soundfile as sf
import calm_music, sound_design as S
NAMES = "air whoosh fly slide riser pop drop tap tick type typelong count draw ding reply clash error thud shimmer success camera doorbell".split()
PUB = HERE.parent / "public"
def mp3(x, out: Path):
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as d:
        w = Path(d) / "a.wav"; sf.write(w, x.T, S.SR)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(w), "-b:a", "192k", str(out)], check=True)
for i, n in enumerate(NAMES):
    mp3(S.effect(n, i) * 0.9, PUB / "sfx" / f"{n}.mp3")
mp3(calm_music.compose(float(sys.argv[1]) if len(sys.argv) > 1 else 75), PUB / "music" / "calm_piano.mp3")
print(len(NAMES), "effects and calm_piano.mp3 written to", PUB)
