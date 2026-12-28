"""Topic Registry: append-only subject ledger preventing topic repeats within 180 days.

Usage:
  python engine/topic_registry.py recent <brand> [n]
  python engine/topic_registry.py check <brand> "subject1; subject2"
  python engine/topic_registry.py --selftest
"""
from __future__ import annotations

import json
import re
import sys
from datetime import date, timedelta
from pathlib import Path

import yaml

ENGINE = Path(__file__).resolve().parent
KIT_ROOT = ENGINE.parent
CFG = yaml.safe_load((KIT_ROOT / "config.yaml").read_text(encoding="utf-8"))
LEDGER = KIT_ROOT / "reels" / "topic_registry.jsonl"
WINDOW = int(CFG.get("history", {}).get("repeat_window_days", 180))
BROAD = {b.lower() for b in CFG.get("history", {}).get("broad_subjects", [])}
STOP = {"the", "and", "for", "of", "in", "vs", "to", "a", "an", "on", "with", "how", "free", "tool"}


def base_id(rid: str) -> str:
    return re.split(r"_(?:v\d|V\d)", rid)[0]


def _toks(s: str) -> set[str]:
    return {w for w in re.findall(r"[a-z0-9]+", s.lower()) if w not in STOP}


def same_subject(a: str, b: str) -> bool:
    ta, tb = _toks(a), _toks(b)
    return bool(ta and tb) and (ta <= tb or tb <= ta)


def entries(brand: str) -> dict[str, dict]:
    out: dict[str, dict] = {}
    if LEDGER.exists():
        for ln in LEDGER.read_text(encoding="utf-8").splitlines():
            if ln.strip():
                e = json.loads(ln)
                if e.get("brand") == brand:
                    out[e["id"]] = e
    return out


def add(brand: str, rid: str, subjects: list[str], title: str, day: str | None = None) -> None:
    LEDGER.parent.mkdir(parents=True, exist_ok=True)
    rec = {
        "brand": brand,
        "id": rid,
        "date": day or date.today().isoformat(),
        "subjects": [s.strip().lower() for s in subjects if s.strip()],
        "title": title,
    }
    with LEDGER.open("a", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")


def check(brand: str, subjects: list[str], exclude_id: str | None = None, today: date | None = None) -> list[dict]:
    today = today or date.today()
    cutoff = (today - timedelta(days=WINDOW)).isoformat()
    skip = base_id(exclude_id) if exclude_id else None
    hits = []
    for rid, e in entries(brand).items():
        if base_id(rid) == skip or e["date"] < cutoff:
            continue
        shared = [
            s
            for s in subjects
            for p in e["subjects"]
            if s.strip().lower() not in BROAD and p not in BROAD and same_subject(s, p)
        ]
        if shared:
            hits.append({"id": rid, "date": e["date"], "title": e["title"], "shared": sorted(set(shared))})
    return sorted(hits, key=lambda h: h["date"], reverse=True)


def _selftest() -> None:
    assert same_subject("visual branding", "visual branding guide")
    assert not same_subject("visual branding", "email copywriting")
    assert base_id("DAY15_V2") == "DAY15"
    print("topic_registry selftest OK")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a or a[0] == "--selftest":
        _selftest()
    elif a[0] == "recent":
        es = sorted(entries(a[1]).values(), key=lambda e: e["date"], reverse=True)[: int(a[2]) if len(a) > 2 else 40]
        for e in es:
            print(f"{e['date']} {e['id']:16} {', '.join(e['subjects'])}")
    elif a[0] == "check":
        hits = check(a[1], [s for s in a[2].split(";")])
        for h in hits:
            print(f"REPEAT {h['date']} {h['id']} {h['shared']} | {h['title'][:70]}")
        raise SystemExit(1 if hits else 0)
