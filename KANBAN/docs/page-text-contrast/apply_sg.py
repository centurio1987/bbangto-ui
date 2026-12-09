#!/usr/bin/env python3
"""KAN-093 S6 — values.json 의 스타일 가이드 칸 가운데 파일에서 덮어쓸 칸을 색 스킴 소스(makeSemantic 입력)에 옮긴다.
한 번 쓰고 마는 스크립트다.

    python3 KANBAN/docs/page-text-contrast/apply_sg.py

옮기는 칸은 셋이다. 나머지(어두운 화면용 subtle 기본값, 상태색 text 기본값)는 `_foundation.ts` 의 기본값이 채운다.
- primary text → `primaryFg: …,` 뒤에 `primaryText: '#…',` 를 넣는다.
- primary subtle → `primarySubtle: …,` 값을 바꾼다. 문자열이면 표의 「앞」 값과 같아야 바꾼다.
- 상태색(error · success · warning)의 subtle · text → 블록 안 `<색>: { … }` 에 키를 넣거나 바꾼다. 없으면 primary 줄 뒤에
  `<색>: { … },` 한 줄을 새로 넣는다. 「base 그대로」 칸은 쓰지 않는다(subtle 을 덮어쓰면 기본값 text 가 빠져 base 를 쓴다).

색 스킴 id 와 foundation 이름의 짝은 KAN-092 의 sg-names.json(실행 중인 카탈로그에서 뽑음)을 그대로 쓴다.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).parent
SRC = HERE.parents[2] / "packages/style-guide-catalog/src"
VALUES = json.loads((HERE / "values.json").read_text())
NAMES = json.loads((HERE.parent / "solid-fill-contrast" / "sg-names.json").read_text())
FILE_WHY = {"칸마다", "기본값에서 뺀 칸", "기본값을 바탕에서 뗌", "그 화면 바탕에 base 15%"}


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


def put_after_entry(body, key, line_text):
    """`<key>: …,` 항목 뒤에 line_text 를 넣는다. 항목이 줄 하나를 차지하면 다음 줄에 같은 들여쓰기로, 아니면 같은 줄 뒤에."""
    m = re.search(rf"(^[ \t]*)?\b{key}: [^,\n]+,", body, re.M)
    if not m:
        raise SystemExit(f"{key} 항목을 못 찾았다")
    line_start = body.rfind("\n", 0, m.start()) + 1
    indent = re.match(r"[ \t]*", body[line_start:]).group(0)
    whole_line = body[line_start:m.start()].strip() == "" and body[m.end():body.find("\n", m.end())].strip() in ("", "//")
    if whole_line:
        return body[: m.end()] + "\n" + indent + line_text + body[m.end():]
    return body[: m.end()] + " " + line_text + body[m.end():]


def set_status(body, color, keys):
    """블록 안 `<color>: { … }` 에 keys 를 넣거나 바꾼다. 없으면 primary 줄 뒤에 새로 넣는다."""
    m = re.search(rf"\b{color}: \{{([^{{}}]*)\}}", body)
    if not m:
        entry = f"{color}: {{ " + ", ".join(f"{k}: '{v}'" for k, v in keys.items()) + " },"
        anchor = "primaryText" if re.search(r"\bprimaryText: ", body) else "primaryFg"
        return put_after_entry(body, anchor, entry), f"{color} 새로 {keys}"
    inner = m.group(1)
    for k, v in keys.items():
        hit = re.search(rf"\b{k}: ([^,}}]+)", inner)
        if hit:
            inner = inner[: hit.start(1)] + f"'{v}'" + inner[hit.end(1):]
        else:
            inner = inner.rstrip()
            sep = "" if inner.endswith(",") else ","
            inner = f"{inner}{sep} {k}: '{v}' "
    return body[: m.start(1)] + inner + body[m.end(1):], f"{color} {keys}"


def main():
    files = {p: p.read_text() for p in sorted(SRC.glob("*.tsx"))}
    log = []
    for r in VALUES["results"]:
        if not r["id"].startswith("sg:"):
            continue
        cells = [c for c in r["cells"] if c["why"] in FILE_WHY]
        if not cells:
            continue
        name = NAMES[r["id"]]
        found = [(p, semantic_block(t, name)) for p, t in files.items()]
        found = [(p, span) for p, span in found if span]
        if len(found) != 1:
            raise SystemExit(f"{r['id']}: makeSemantic 블록 {len(found)}곳")
        path, (a, b) = found[0]
        body = files[path][a:b]
        status = {}
        for c in cells:
            if c["color"] == "primary" and c["key"] == "text":
                if re.search(r"\bprimaryText: ", body):
                    raise SystemExit(f"{r['id']}: primaryText 가 이미 있다")
                body = put_after_entry(body, "primaryFg", f"primaryText: '{c['after']}',")
                log.append(f"{path.name} {r['id']} primaryText + {c['after']}")
            elif c["color"] == "primary" and c["key"] == "subtle":
                hit = re.search(r"\bprimarySubtle: ([^,\n]+),", body)
                expr = hit.group(1).strip()
                lit = re.fullmatch(r"'([^']*)'", expr)
                if lit and lit.group(1).lower() != (c["before"] or "").lower():
                    raise SystemExit(f"{r['id']} primarySubtle: 소스 {expr} · 표의 앞 값 {c['before']}")
                body = body[: hit.start(1)] + f"'{c['after']}'" + body[hit.end(1):]
                log.append(f"{path.name} {r['id']} primarySubtle {expr} → '{c['after']}'")
            else:
                status.setdefault(c["color"], {})[c["key"]] = c["after"]
        # 새 줄은 primary 줄 바로 뒤에 들어가므로 거꾸로 넣어야 error · success · warning 차례가 된다.
        for color in ("warning", "success", "error"):
            if color in status:
                keys = {k: status[color][k] for k in ("subtle", "text") if k in status[color]}
                body, msg = set_status(body, color, keys)
                log.append(f"{path.name} {r['id']} {msg}")
        files[path] = files[path][:a] + body + files[path][b:]
    for p, t in files.items():
        if t != p.read_text():
            p.write_text(t)
    print("\n".join(log))
    print(f"— {len(log)}개 변경")


if __name__ == "__main__":
    main()
