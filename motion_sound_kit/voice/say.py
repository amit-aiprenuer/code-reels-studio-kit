"""Turn a script into a voiceover plus the time of every word.

  python voice/say.py script.txt out_folder              one spoken line per text line
  python voice/say.py script.txt out_folder --voice Kore
  python voice/say.py script.txt out_folder --test-tone  no key needed: a hum of the right length

Needs GEMINI_API_KEY in motion_sound_kit/.env (see .env.example).
Writes voice.wav and voice.json: {duration, beats: [{say, start, end, words: [{w, s, e}]}]} in seconds.
"""
import argparse, json, shutil, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import voice_engine as V
STYLE = """# AUDIO PROFILE: A 25-year-old sharp creator explaining a practical concept to a friend.
Warm, confident, snappy short-form video pace (~165 words/min). Zero TV-anchor shouting.
### DIRECTOR'S NOTES
Read ONLY the transcript below verbatim. Do not improvise, add greetings, or read instructions.
Keep crisp, tight breaths between lines."""
p = argparse.ArgumentParser(); p.add_argument("script"); p.add_argument("out"); p.add_argument("--voice", default="Puck"); p.add_argument("--lang", default="en"); p.add_argument("--test-tone", action="store_true")
a = p.parse_args(); out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
beats = [{"say": x.strip()} for x in Path(a.script).read_text(encoding="utf-8").splitlines() if x.strip()]
m = V.synthesize_and_align(beats, {"voice": {"gemini_voice": a.voice, "style_prompt": STYLE}, "whisper_lang": a.lang}, {"gemini_models": ["gemini-2.5-flash-preview-tts", "gemini-3.1-flash-tts-preview"]}, out / "work", demo_voice=a.test_tone)
shutil.copy(m["voice_wav"], out / "voice.wav")
(out / "voice.json").write_text(json.dumps({"duration": m["duration"], "beats": [{k: b[k] for k in ("say", "start", "end", "words")} for b in m["beats"]]}, indent=1, ensure_ascii=False), encoding="utf-8")
print(m["engine"], m["duration"], "seconds ->", out / "voice.wav")
