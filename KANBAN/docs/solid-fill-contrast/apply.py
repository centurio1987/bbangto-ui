#!/usr/bin/env python3
"""KAN-092 — values.json 의 「뒤」 값을 foundation 소스 파일에 옮긴다. 한 번 쓰고 마는 스크립트다.

    python3 KANBAN/docs/solid-fill-contrast/apply.py core          # core:high-contrast (S4)
    python3 KANBAN/docs/solid-fill-contrast/apply.py amber         # foundations:amber-dark · amber-light (S4)
    python3 KANBAN/docs/solid-fill-contrast/apply.py themes        # foundations 브랜드 프리셋 74종 (S5)

foundation 소스는 색마다 `<색>: { base: …, hover: …, active: …, subtle: …, foreground: … }` 블록을 둔다(여러 줄이든 한 줄이든).
바꾸기 전 값이 표의 「앞」 값과 같아야 바꾼다 — 다르면 아무 파일도 쓰지 않고 멈춘다. 원래 소문자 hex 면 소문자로 쓴다.
스타일 가이드(S6)는 makeSemantic 입력이라 모양이 달라 이 스크립트로 옮기지 않는다.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VALUES = json.loads((Path(__file__).parent / "values.json").read_text())
ROWS = {r["id"]: r["rows"] for r in VALUES["results"]}
KEYS = ("base", "hover", "foreground")


def targets(group):
    if group == "core":
        return [("core:high-contrast", ROOT / "packages/core/src/foundations/highContrast.ts", None)]
    if group == "amber":
        f = ROOT / "packages/foundations/src/amber.ts"
        return [("foundations:amber-dark", f, "export const amberDarkFoundation"),
                ("foundations:amber-light", f, "export const amberLightFoundation")]
    if group == "themes":
        out = []
        for sid in ROWS:
            if sid.startswith("foundations:") and not sid.startswith("foundations:amber"):
                slug = sid.split(":", 1)[1]
                out.append((sid, ROOT / f"packages/foundations/src/themes/{slug}.ts", None))
        return out
    sys.exit(f"모르는 묶음: {group}")


def block_span(text, start, color):
    """start 뒤 첫 `<color>: {` 블록의 (여는 중괄호 위치, 닫는 중괄호 위치)."""
    m = re.compile(rf"\n\s+{color}: \{{").search(text, start)
    if not m:
        raise SystemExit(f"{color} 블록을 못 찾았습니다(위치 {start})")
    open_at = m.end() - 1
    close_at = text.index("}", open_at)
    return open_at, close_at


def same_case(old, new):
    return new.lower() if old[1:] == old[1:].lower() and any(c.isalpha() for c in old[1:]) else new.upper()


def apply_one(text, sid, anchor):
    start = 0 if anchor is None else text.index(anchor)
    changes = []
    for row in ROWS[sid]:
        if row["before"] == row["after"]:
            continue
        a, b = block_span(text, start, row["color"])
        body = text[a:b]
        for k in KEYS:
            old, new = row["before"][k], row["after"][k]
            if old == new:
                continue
            pat = re.compile(rf"(\b{k}: )'([^']*)'")
            hits = [m for m in pat.finditer(body)]
            if len(hits) != 1:
                raise SystemExit(f"{sid} {row['color']}.{k}: 블록 안에 {len(hits)}곳")
            cur = hits[0].group(2)
            if cur.lower() != old.lower():
                raise SystemExit(f"{sid} {row['color']}.{k}: 소스 {cur} · 표의 앞 값 {old}")
            body = body[: hits[0].start(2)] + same_case(cur, new) + body[hits[0].end(2):]
            changes.append(f"{sid} {row['color']}.{k} {cur} → {same_case(cur, new)}")
        text = text[:a] + body + text[b:]
    return text, changes


def main():
    group = sys.argv[1] if len(sys.argv) > 1 else ""
    pending = {}
    log = []
    for sid, path, anchor in targets(group):
        text = pending.get(path) or path.read_text()
        text, changes = apply_one(text, sid, anchor)
        pending[path] = text
        log += changes
    for path, text in pending.items():
        path.write_text(text)
    print("\n".join(log))
    print(f"— {len(log)}개 값 · 파일 {len(pending)}개")


if __name__ == "__main__":
    main()
