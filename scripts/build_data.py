#!/usr/bin/env python3
"""Generate web/data/study.json for cardboard-corrugated-box-void-air-tax."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "box-void-v1",
  "regimes": [
    {
      "id": "flatpack",
      "label": "Tight flat-pack (12% void)",
      "void_pct": 12,
      "note": "Optimized factory carton"
    },
    {
      "id": "rightsize",
      "label": "Auto-cut box-on-demand (20%)",
      "void_pct": 20,
      "note": "Laser-sized mailer"
    },
    {
      "id": "retail_avg",
      "label": "Standard e-commerce (45% void)",
      "void_pct": 45,
      "note": "Fixed-box library avg"
    },
    {
      "id": "fragile",
      "label": "Unoptimized / fragile (60%)",
      "void_pct": 60,
      "note": "Small item in big box"
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
