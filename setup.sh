#!/usr/bin/env bash
set -euo pipefail
echo "=== Code Reels Studio Kit: macOS / Linux Setup ==="

# 1. Python 3.11+
PY=""
for cand in python3.12 python3.11 python3; do
  if command -v "$cand" >/dev/null 2>&1; then
    if "$cand" -c 'import sys; assert sys.version_info >= (3, 11)' 2>/dev/null; then
      PY="$cand"
      break
    fi
  fi
done
if [ -z "$PY" ]; then
  echo "ERROR: Python 3.11+ required. Mac: brew install python@3.12"
  exit 1
fi
echo "[OK] Using $PY"

# 2. Check Node & FFmpeg
command -v node >/dev/null 2>&1 || echo "WARNING: Node.js not found. Mac: brew install node"
command -v ffmpeg >/dev/null 2>&1 || echo "WARNING: FFmpeg not found. Mac: brew install ffmpeg"

# 3. Create .venv & install Python deps
if [ ! -d ".venv" ]; then
  "$PY" -m venv .venv
fi
./.venv/bin/python -m pip install --upgrade pip
./.venv/bin/python -m pip install -r requirements.txt

# 4. Install Node deps
if command -v npm >/dev/null 2>&1; then
  npm install
fi

# 5. Create .env
if [ ! -f ".env" ]; then
  cp .env.example .env
  echo "[NEW] Created .env — add your free GEMINI_API_KEY from https://aistudio.google.com/apikey"
fi

# 6. Generate starter SFX & BGM
if command -v ffmpeg >/dev/null 2>&1; then
  ./.venv/bin/python assets/generate_starter_audio.py
fi

# 7. Run doctor
./.venv/bin/python doctor.py
echo ""
echo "Setup complete! Test render now with:"
echo "  ./.venv/bin/python engine/build_reel.py reels/DAY15_BRANDING --demo-voice"
