"""Code Reels Studio Kit — Environment Doctor.

Checks every prerequisite required to generate, render, master, and QA reels locally.
Usage: python doctor.py
"""
from __future__ import annotations

import importlib.util
import os
import platform
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def load_env() -> None:
    env_p = ROOT / ".env"
    if not env_p.exists():
        return
    for line in env_p.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if "=" in line and not line.startswith("#"):
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


def find_chrome() -> str | None:
    env_c = os.environ.get("PLAYWRIGHT_CHROME")
    if env_c and Path(env_c).exists():
        return env_c
    sys_name = platform.system().lower()
    candidates = []
    if sys_name == "windows":
        local = Path(os.environ.get("LOCALAPPDATA", ""))
        candidates = [
            r"C:\Program Files\Google\Chrome\Application\chrome.exe",
            r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
            str(local / "Google" / "Chrome" / "Application" / "chrome.exe"),
        ]
        ms_pw = local / "ms-playwright"
        if ms_pw.exists():
            candidates.extend(str(p) for p in sorted(ms_pw.glob("chromium-*/chrome-win*/chrome.exe"), reverse=True))
    elif sys_name == "darwin":
        candidates = [
            "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
            "/Applications/Chromium.app/Contents/MacOS/Chromium",
        ]
    else:
        for b in ("google-chrome", "chromium", "chromium-browser"):
            found = shutil.which(b)
            if found:
                candidates.append(found)
    for c in candidates:
        if c and Path(c).exists():
            return c
    return None


def cmd_ver(cmd: list[str]) -> str | None:
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=10)
        if r.returncode == 0:
            return (r.stdout or r.stderr).splitlines()[0].strip()
    except Exception:
        pass
    return None


def main() -> int:
    load_env()
    print("=" * 64)
    print("  CODE REELS STUDIO KIT — ENVIRONMENT DOCTOR")
    print("=" * 64)
    issues = 0

    def check(label: str, ok: bool, detail: str, required: bool = True) -> None:
        nonlocal issues
        tag = "[ OK ]" if ok else ("[FAIL]" if required else "[WARN]")
        print(f"  {tag} {label:<24} {detail}")
        if not ok and required:
            issues += 1

    py_ok = sys.version_info >= (3, 11)
    check("Python >= 3.11", py_ok, f"{sys.version.split()[0]} ({sys.executable})")

    node_v = cmd_ver(["node", "--version"])
    check("Node.js >= 20", bool(node_v), node_v or "Missing — install Node.js LTS")

    ff_v = cmd_ver(["ffmpeg", "-version"])
    check("FFmpeg", bool(ff_v), (ff_v or "Missing — install FFmpeg")[:52])

    fp_v = cmd_ver(["ffprobe", "-version"])
    check("FFprobe", bool(fp_v), (fp_v or "Missing — ships with FFmpeg")[:52])

    chrome = find_chrome()
    check("Chrome / Chromium", bool(chrome), chrome or "Missing — install Chrome or run npx playwright-core install chromium")

    pw_mod = (ROOT / "node_modules" / "playwright-core").exists()
    check("playwright-core (npm)", pw_mod, "Installed" if pw_mod else "Missing — run `npm install`")

    for pkg, req in [
        ("yaml", True),
        ("numpy", True),
        ("requests", True),
        ("soundfile", True),
        ("PIL", True),
        ("faster_whisper", False),
        ("librosa", False),
    ]:
        ok = importlib.util.find_spec(pkg) is not None
        check(f"Python: {pkg}", ok, "Installed" if ok else ("Missing — pip install -r requirements.txt" if req else "Optional — proportional fallback active"), required=req)

    key = os.environ.get("GEMINI_API_KEY", "").strip()
    check("GEMINI_API_KEY (.env)", bool(key), "Configured" if key else "Not set — add free key in .env (or use --demo-voice)", required=False)

    sfx_dir = ROOT / "assets" / "sfx"
    sfx_ok = (sfx_dir / "impact.mp3").exists() and (ROOT / "assets" / "bgm" / "warm_editorial_loop.wav").exists()
    check("Starter SFX & BGM", sfx_ok, "Ready" if sfx_ok else "Run `python assets/generate_starter_audio.py`", required=False)

    print("=" * 64)
    if issues == 0:
        print("  ALL CORE CHECKS PASSED. Ready to render!")
    else:
        print(f"  {issues} required item(s) missing. Fix [FAIL] lines above and re-run doctor.py.")
    print("=" * 64)
    return 1 if issues else 0


if __name__ == "__main__":
    raise SystemExit(main())
