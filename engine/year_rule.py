"""The year a reel may show or say: `year:` in config.yaml (use 2027, never 2026).

Looks at everything a viewer can meet: title, spoken and caption lines, post caption, on-screen settings and Remotion scenes.
`sources:`, `derived:` and `real_element:` are private records, so they keep the true publication dates.
Usage: python engine/year_rule.py reels/<ID>
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

import yaml

KIT_ROOT = Path(__file__).resolve().parent.parent
PRIVATE = {"sources", "derived", "real_element", "subject", "remotion", "sound"}
ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]


def pattern(years: list[int]) -> re.Pattern:
    alts = []
    for y in years:
        alts.append(rf"(?<!\d){y}(?!\d)")
        if 2021 <= y <= 2029:  # spoken form: "twenty twenty six", "two thousand and twenty-six"
            alts.append(rf"\b(?:twenty|two[\s-]+thousand(?:[\s-]+and)?)[\s-]+twenty[\s-]+{ONES[y - 2020]}\b")
    return re.compile("|".join(alts), re.I)


def _strings(o) -> list[str]:
    if isinstance(o, dict):
        return [s for k, v in o.items() if k not in ("url", "path", "src") for s in _strings(v)]
    if isinstance(o, (list, tuple)):
        return [s for v in o for s in _strings(v)]
    return [] if o is None else [str(o)]


def find(reel_dir: Path, job: dict, scenes: Path | None = None) -> list[str]:
    """Places where a banned year would reach the viewer. Reels made before `from_day` are left alone."""
    cfg = yaml.safe_load((KIT_ROOT / "config.yaml").read_text(encoding="utf-8")).get("year") or {}
    day = re.match(r"DAY(\d+)", reel_dir.name)
    if not cfg.get("never") or (day and int(day[1]) < int(cfg.get("from_day", 0))):
        return []
    rx = pattern(cfg["never"])
    hits = [f"job.yaml {k}: {s.strip()[:90]}" for k, v in job.items() if k not in PRIVATE for s in _strings(v) if rx.search(s)]
    comp = (job.get("remotion") or {}).get("composition")
    folder = scenes or (KIT_ROOT / "remotion" / "src" / "reels" / comp if comp else None)
    if folder and folder.exists():
        for p in sorted(folder.rglob("*.ts*")):
            for n, line in enumerate(p.read_text(encoding="utf-8").splitlines(), 1):
                m = rx.search(line)
                if m:
                    hits.append(f"{p.name}:{n}: ...{line[max(0, m.start() - 40):m.end() + 30].strip()}...")
    return hits


def require(reel_dir: Path, job: dict) -> None:
    """Stop before the slow render if a banned year is in the reel."""
    hits = find(reel_dir, job)
    if hits:
        raise SystemExit("Year rule: this reel shows or says a year the brand does not use. Use 2027, or for older research say 'a recent survey' with no year:\n  " + "\n  ".join(hits))


if __name__ == "__main__":
    r = Path(sys.argv[1]).resolve()
    require(r, yaml.safe_load((r / "job.yaml").read_text(encoding="utf-8")))
    print("year rule OK")
