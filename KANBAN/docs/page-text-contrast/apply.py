#!/usr/bin/env python3
"""KAN-093 — values.json 의 화면 위 글자 토큰 `text` 를 foundation 소스 파일에 더한다. 한 번 쓰고 마는 스크립트다.

    python3 KANBAN/docs/page-text-contrast/apply.py core          # core 기본 셋 (S4)
    python3 KANBAN/docs/page-text-contrast/apply.py amber         # foundations:amber-dark · amber-light (S4)
    python3 KANBAN/docs/page-text-contrast/apply.py themes        # foundations 브랜드 프리셋 74종 (S5)

foundation 소스는 색마다 `<색>: { base: …, hover: …, active: …, subtle: …, foreground: … }` 블록을 둔다(여러 줄이든 한 줄이든).
`text` 는 `foreground` 바로 뒤에 같은 모양으로 넣는다. 블록에 `text` 가 이미 있거나 `base` 가 표와 다르면 아무 파일도 쓰지
않고 멈춘다. base 가 소문자 hex 면 소문자로 쓴다. core · foundations 는 subtle 을 바꾸지 않는다(표에 subtle 칸이 있으면 멈춘다).
스타일 가이드(S6)는 makeSemantic 입력이라 모양이 달라 이 스크립트로 옮기지 않는다.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VALUES = json.loads((Path(__file__).parent / "values.json").read_text())
RESULTS = {r["id"]: r for r in VALUES["results"]}


def targets(group):
    if group == "core":
        d = ROOT / "packages/core/src/foundations"
        return [("core:light", d / "light.ts", None), ("core:dark", d / "dark.ts", None),
                ("core:high-contrast", d / "highContrast.ts", None)]
    if group == "amber":
        f = ROOT / "packages/foundations/src/amber.ts"
        return [("foundations:amber-dark", f, "export const amberDarkFoundation"),
                ("foundations:amber-light", f, "export const amberLightFoundation")]
    if group == "themes":
        out = []
        for sid in RESULTS:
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
    return open_at, text.index("}", open_at)


def same_case(ref, new):
    return new.lower() if ref[1:] == ref[1:].lower() and any(c.isalpha() for c in ref[1:]) else new.upper()


def apply_one(text, sid, anchor):
    start = 0 if anchor is None else text.index(anchor)
    changes = []
    for cell in RESULTS[sid]["cells"]:
        if cell["key"] != "text":
            raise SystemExit(f"{sid} {cell['color']}.{cell['key']}: 이 스크립트는 text 만 옮긴다")
        a, b = block_span(text, start, cell["color"])
        body = text[a:b]
        if re.search(r"\btext: ", body):
            raise SystemExit(f"{sid} {cell['color']}: 이미 text 가 있다")
        base = re.search(r"\bbase: '([^']*)'", body).group(1)
        if base.lower() != cell["base"].lower():
            raise SystemExit(f"{sid} {cell['color']}: 소스 base {base} · 표의 base {cell['base']}")
        if cell["before"] is not None:
            raise SystemExit(f"{sid} {cell['color']}: 표의 앞 값이 비어 있지 않다")
        fg = re.search(r"(\n?)([ \t]*)foreground: '[^']*',", body)
        if not fg:
            raise SystemExit(f"{sid} {cell['color']}: foreground 를 못 찾았다")
        value = same_case(base, cell["after"])
        if fg.group(1):  # 여러 줄 블록 — 같은 들여쓰기로 다음 줄에
            insert = f"\n{fg.group(2)}text: '{value}',"
        else:  # 한 줄 블록 — 같은 줄 뒤에
            insert = f" text: '{value}',"
        body = body[: fg.end()] + insert + body[fg.end():]
        text = text[:a] + body + text[b:]
        changes.append(f"{sid} {cell['color']}.text + {value} (base {base})")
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
    print(f"— {len(log)}개 값 · 파일 {len([p for p in pending])}개")


if __name__ == "__main__":
    main()
