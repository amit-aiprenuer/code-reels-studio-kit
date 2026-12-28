# One-Paste Setup Prompt for Claude Code or Antigravity

Open this kit folder in **Claude Code** or **Antigravity**, then paste the prompt below. The assistant will verify every dependency, install what's missing, generate the starter SFX/BGM pack, and render a test reel for you.

---

```text
Set up this Code Reels Studio Kit for me step by step:

1. Read START_HERE.md and check what OS I am on (Windows or macOS/Linux).
2. Verify prerequisites: Python 3.11+, Node.js 20+, FFmpeg/FFprobe, and Google Chrome. If any are missing, install them or give me the exact one-line command.
3. Run setup.ps1 (Windows) or setup.sh (macOS/Linux) to create the Python .venv, install requirements.txt, install Node dependencies (playwright-core), generate starter SFX/BGM via assets/generate_starter_audio.py, and create .env from .env.example.
4. Run doctor.py using the .venv Python and show me the checklist.
5. Do NOT ask me to paste my GEMINI_API_KEY into chat. Instead tell me how to paste it into .env myself.
6. Run a quick dry-run render of the included sample reel using:
   python engine/build_reel.py reels/DAY15_BRANDING --demo-voice
7. Once it finishes, show me reels/DAY15_BRANDING/final/contact_sheet.jpg and confirm the path to DAY15_BRANDING_final.mp4.
```
