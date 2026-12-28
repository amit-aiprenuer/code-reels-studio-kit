"""Deterministic 8-Check Taste Gate (no LLM scoring — pure measured pass/fail, SHA-256 stamped).

Checks:
  1. duration      <= taste_gate.max_sec (default 45s)
  2. layouts       >= min_distinct_layouts (default 3)
  3. cuts          >= min_cuts_per_10s (default 1.0, ROI ink-change at beat boundaries)
  4. voice         audio_meta.engine starts with one of voice_engine_prefix (gemini TTS or the user's recording; demo only with allow_demo_voice)
  5. real_element  job.yaml real_element.path exists on disk
  6. numbers       every claim number (>10 or with unit/currency) backed by sources: or derived:
  7. fresh_subject subject keys not covered in the last 180 days (topic_registry)
  8. year          nothing a viewer sees or hears uses a year listed in config year.never (year_rule)

Usage: python engine/taste_gate.py reels/DAY15_BRANDING
"""
from __future__ import annotations

import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

import numpy as np
import yaml

ENGINE = Path(__file__).resolve().parent
KIT_ROOT = ENGINE.parent
if str(ENGINE) not in sys.path:
    sys.path.insert(0, str(ENGINE))
import topic_registry
import year_rule

CFG = yaml.safe_load((KIT_ROOT / "config.yaml").read_text(encoding="utf-8"))["taste_gate"]
NUM_RE = re.compile(r"(?<![A-Za-z0-9.])([₹$])?\s?(\d[\d,]*(?:\.\d+)?)\s?(%|x|×|k|cr|crore|lakh|km|sec|second|minute)?(?![\w])", re.I)


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def _norm(v: str) -> str:
    return v.replace(",", "").rstrip("0").rstrip(".") if "." in v else v.replace(",", "")


def claim_numbers(text: str, plain_max: float) -> set[str]:
    out = set()
    for cur, val, unit in NUM_RE.findall(text):
        n = _norm(val)
        try:
            f = float(n)
        except ValueError:
            continue
        if 1900 <= f <= 2100 and not unit and not cur:
            continue
        if cur or unit or f > plain_max:
            out.add(n)
    return out


def _strings(obj: Any) -> list[str]:
    if isinstance(obj, str):
        return [obj]
    if isinstance(obj, dict):
        skip = {"plate", "dir", "path", "accent", "cam", "coord", "color", "bg", "hex", "src", "url"}
        return [s for k, v in obj.items() if k not in skip for s in _strings(v)]
    if isinstance(obj, list):
        return [s for v in obj for s in _strings(v)]
    return []


def _beat_say(b: Any) -> str:
    return b[0] if isinstance(b, list) else (b.get("say", "") if isinstance(b, dict) else str(b))


def _frame(mp4: Path, t: float) -> np.ndarray:
    raw = subprocess.run(
        [
            "ffmpeg", "-v", "error", "-ss", f"{t:.2f}", "-i", str(mp4), "-frames:v", "1",
            "-vf", "scale=108:192", "-f", "rawvideo", "-pix_fmt", "rgb24", "-",
        ],
        capture_output=True,
        check=True,
    ).stdout
    return np.frombuffer(raw, np.uint8).reshape(192, 108, 3).astype(np.int16)


def _ink(f: np.ndarray) -> np.ndarray:
    q = (f // 16).reshape(-1, 3)
    vals, cnt = np.unique(q, axis=0, return_counts=True)
    return np.abs(f - (vals[cnt.argmax()] * 16 + 8)).max(-1) > 40


def content_change(a: np.ndarray, b: np.ndarray) -> float:
    ink = _ink(a) | _ink(b)
    return float(((np.abs(a - b).max(-1) >= 10) & ink).sum() / max(1, ink.sum()))


def declared_layouts(render: dict) -> list[str]:
    if render.get("beats_ui"):
        return [b.get("layout", "card") for b in render["beats_ui"]]
    if render.get("scenes"):
        return [sc.get("layout") or sc.get("map_mode") or "plate" for sc in render["scenes"]]
    return []


def scene_cuts(mp4: Path, beats: list[dict]) -> int:
    cuts = 0
    for b in beats[1:]:
        a = _frame(mp4, max(0.0, float(b["start"]) - 0.35))
        c = _frame(mp4, float(b["start"]) + 0.55)
        top, bot = (int(a.shape[0] * f) for f in CFG["cut_roi"])
        if content_change(a[top:bot], c[top:bot]) > CFG["cut_content_change"]:
            cuts += 1
    return cuts


def check(reel_dir: Path, allow_demo_voice: bool = False) -> dict[str, Any]:
    rid = reel_dir.name
    mp4 = reel_dir / "final" / f"{rid}_final.mp4"
    job = yaml.safe_load((reel_dir / "job.yaml").read_text(encoding="utf-8"))
    meta = json.loads((reel_dir / "work" / "audio_meta.json").read_text(encoding="utf-8"))
    beats = meta["beats"]
    dur = float(
        subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)],
            capture_output=True,
            text=True,
            check=True,
        ).stdout.strip()
    )

    res: dict[str, Any] = {}
    max_sec = float(job.get("max_sec") or CFG["max_sec"])  # a job may ask for a longer format, e.g. one-minute service videos
    res["duration"] = {"pass": dur <= max_sec, "value": round(dur, 1), "max": max_sec}

    declared = declared_layouts(job.get("render") or {})
    n_lay = len(set(declared)) if declared else 1
    res["layouts"] = {"pass": n_lay >= CFG["min_distinct_layouts"], "value": n_lay, "min": CFG["min_distinct_layouts"]}

    cuts = scene_cuts(mp4, beats)
    cp10 = round(cuts / max(dur, 0.1) * 10, 2)
    res["cuts"] = {"pass": cp10 >= CFG["min_cuts_per_10s"], "value": cp10, "cuts": cuts, "min": CFG["min_cuts_per_10s"]}

    eng = str(meta.get("engine", ""))
    prefixes = CFG["voice_engine_prefix"]
    voice_ok = eng.startswith(tuple(prefixes) if isinstance(prefixes, list) else prefixes) or (allow_demo_voice and eng.startswith("demo_"))
    res["voice"] = {"pass": voice_ok, "value": eng}

    re_ = job.get("real_element") or {}
    re_path = reel_dir / re_["path"] if re_.get("path") else None
    res["real_element"] = {"pass": bool(re_path and re_path.exists()) or not CFG["require_real_element"], "value": re_}

    text = " ".join([_beat_say(b) for b in job.get("beats", [])] + _strings(job.get("render") or {}))
    found = claim_numbers(text, CFG["plain_number_max"])
    covered = set()
    for k in list((job.get("sources") or {}).keys()) + list(job.get("derived") or []):
        covered |= claim_numbers(str(k), 0)
    missing = sorted(found - covered, key=lambda s: float(s))
    res["numbers"] = {"pass": not missing or not CFG["numbers_need_source"], "unsourced": missing}

    brand = job.get("brand", "my_brand")
    subj = [str(x) for x in (job.get("subject") or [])]
    hits = topic_registry.check(brand, subj, exclude_id=rid) if subj else []
    res["fresh_subject"] = {
        "pass": bool(subj) and not hits,
        "subject": subj,
        "repeats": [f"{h['id']} {h['date']} {h['shared']}" for h in hits[:3]],
    }

    old_year = year_rule.find(reel_dir, job)
    res["year"] = {"pass": not old_year, "found": old_year}

    failures = [k for k, v in res.items() if not v["pass"]]
    if not failures and not allow_demo_voice:
        topic_registry.add(brand, rid, subj, str(job.get("title", "")))

    report = {
        "pass": not failures,
        "failures": failures,
        "checks": res,
        "artifact_sha256": sha256_file(mp4),
    }
    (reel_dir / "final" / "taste_gate.json").write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    return report


def _selftest() -> None:
    assert claim_numbers("Day 15, 6 posts, 1.2k followers, 41% growth, 2026", 10) == {"15", "1.2", "41"}
    bg = np.zeros((192, 108, 3), np.int16)
    x = bg.copy(); x[40:100, 20:80] = 220
    y = bg.copy(); y[90:150, 30:90] = 220
    assert content_change(x, x) == 0.0 and content_change(x, y) > 0.7
    print("taste_gate selftest OK")


if __name__ == "__main__":
    if len(sys.argv) < 2 or sys.argv[1] == "--selftest":
        _selftest()
    else:
        r = check(Path(sys.argv[1]), allow_demo_voice="--demo-voice" in sys.argv)
        print(json.dumps(r, indent=2, ensure_ascii=False))
