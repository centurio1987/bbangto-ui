#!/usr/bin/env python3
"""KAN-092 S6 — values.json 의 스타일 가이드 primary 「뒤」 값을 색 스킴 소스(makeSemantic 입력)에 옮긴다. 한 번 쓰고 마는 스크립트다.

    python3 KANBAN/docs/solid-fill-contrast/apply_sg.py

색 스킴은 `makeFoundations({ name: '<foundation 이름>', … semantic: makeSemantic({ … primaryHover: …, primaryFg: … }) })` 이거나
같은 모양의 `makeColorway(<기본>, { name: …, semantic: makeSemantic({ … }) })` 이다.
색 스킴 id 와 foundation 이름의 짝은 sg-names.json(실행 중인 카탈로그에서 뽑음)에 있다. primary 는 바탕을 고치지 않으므로
primaryHover · primaryFg 만 바꾼다. 소스 값이 문자열이면 표의 「앞」 값과 같아야 바꾸고, 상수(예: NEO.cream)면 그 자리를 문자열로 바꾼다.
상태색(기본값 두 벌 · 파일에서 덮어쓴 7칸)은 모양이 제각각이라 이 스크립트로 옮기지 않는다.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).parent
SRC = HERE.parents[2] / "packages/style-guide-catalog/src"
VALUES = json.loads((HERE / "values.json").read_text())
NAMES = json.loads((HERE / "sg-names.json").read_text())
KEY = {"hover": "primaryHover", "foreground": "primaryFg"}


def semantic_block(text, name):
    """`makeFoundations({ name: '<name>'` 뒤 첫 `makeSemantic({` 의 (시작, 끝) — 끝은 짝이 맞는 `})`."""
    anchors = [m for m in re.finditer(r"(?:makeFoundations\(\{|makeColorway\(\w+, \{)\s*name: '" + re.escape(name) + "',", text)]
    if len(anchors) != 1:
        return None
    s = text.index("makeSemantic({", anchors[0].end())
    depth, i = 0, s + len("makeSemantic(")
    while True:
        c = text[i]
        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return s, i
        i += 1


def main():
    files = {p: p.read_text() for p in sorted(SRC.glob("*.tsx"))}
    log = []
    for r in VALUES["results"]:
        if r["kind"] != "sg":
            continue
        row = next(x for x in r["rows"] if x["color"] == "primary")
        if row["before"] == row["after"]:
            continue
        assert row["before"]["base"] == row["after"]["base"], r["id"]
        name = NAMES[r["id"]]
        found = [(p, semantic_block(t, name)) for p, t in files.items()]
        found = [(p, span) for p, span in found if span]
        if len(found) != 1:
            raise SystemExit(f"{r['id']}: makeSemantic 블록 {len(found)}곳")
        path, (a, b) = found[0]
        body = files[path][a:b]
        for k, src_key in KEY.items():
            old, new = row["before"][k], row["after"][k]
            if old == new:
                continue
            hits = list(re.finditer(rf"\b{src_key}: ([^,\n]+),", body))
            if len(hits) != 1:
                raise SystemExit(f"{r['id']} {src_key}: 블록 안에 {len(hits)}곳")
            expr = hits[0].group(1).strip()
            lit = re.fullmatch(r"'(#[0-9A-Fa-f]{3,8})'", expr)
            if lit and lit.group(1).lower() != old.lower():
                raise SystemExit(f"{r['id']} {src_key}: 소스 {expr} · 표의 앞 값 {old}")
            body = body[: hits[0].start(1)] + f"'{new}'" + body[hits[0].end(1):]
            log.append(f"{path.name} {r['id']} {src_key} {expr} → '{new}'")
        files[path] = files[path][:a] + body + files[path][b:]
    for p, t in files.items():
        if t != p.read_text():
            p.write_text(t)
    print("\n".join(log))
    print(f"— {len(log)}개 값")


if __name__ == "__main__":
    main()
