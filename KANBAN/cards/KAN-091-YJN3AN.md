---
card: KAN-091-YJN3AN
title: 색을 채운 Button 에 마우스를 올리면 글자색이 기본 글자색으로 바뀌는 결함을 고친다 — solid 변형
created: 2026-12-09
scope: packages/core/src/components/Button.tsx, apps/storybook/src/stories/Button.stories.tsx, .changeset/**
---

# KAN-091-YJN3AN — 색을 채운 Button 에 마우스를 올리면 글자색이 기본 글자색으로 바뀌는 결함을 고친다 — solid 변형

## 전략
지시 원문은 `KANBAN.md` 카드의 `원문:` 블록에 있다(중복 보관하지 않음).

카드 메모: 재현(2026-12-08): solid · primary 버튼의 글자색이 올리기 전 rgb(255,255,255), 올린 뒤 rgb(28,27,24). neutral 은 원래 기본 글자색이라 차이가 안 보인다. 비공개 앱 저장소의 검토에서 찾은 결함이라 그쪽 이름과 원문은 옮기지 않는다. 고친 판이 나오면 그 앱이 묶음을 올리고 앞뒤 화면을 비교한다

### 무엇이 문제인가

`packages/core/src/components/Button.tsx:51` 이 마우스를 올렸을 때의 글자색 `hoverFg` 를 기본 글자색(`foreground.base`)일 때 복사해 둔다. solid 처리(`:69`)는 `fg` 만 그 색의 foreground 토큰으로 바꾸고 `hoverFg` 는 그대로 둔다. 그래서 마우스를 올리면(`:175`) 글자색이 기본 글자색으로 바뀐다. outline · ghost · soft · link · neon 은 `hoverFg` 를 따로 적고, gradient 는 `hoverFg = fg` 를 다시 적어서 이 결함이 없다. 같은 모양(바꾸기 전 글자색을 복사해 두는 `let hoverFg = fg`)은 저장소에서 이 한 곳뿐이다. Link 의 solid 는 마우스를 올렸을 때의 글자색을 따로 정한다(`Link.tsx:99`).

### 어떻게 고치는가

solid 처리에서 gradient 와 같이 `hoverFg = fg` 를 적는다. 마우스를 올려도 글자색이 쉴 때와 같다. disabled 는 마우스 처리 자체를 건너뛰므로(`:172`) 영향이 없다.

### 진행 방식

일이 세 단계이고 되돌릴 코드 파일이 둘이라, SKILL.md 4.7 「인스턴트 예외」로 묶음 문서와 계획 리포트를 만들지 않는다. 2026-12-09 유저가 「예외로 바로 진행」을 골랐다.

## 실행 계획
- [x] `S1` 시험을 먼저 쓴다 — Button 스토리에 solid 의 primary · error · success · warning · neutral 버튼 다섯을 그리고, 마우스를 올려 색 전환(`transition: all`, `Button.tsx:156`)이 끝난 뒤의 글자색이 올리기 전과 같은지 보는 `play` 함수. 완료 기준: 지금 코드에서 primary · error · success · warning 넷이 실패하고 neutral 은 통과한다
- [x] `S2` `Button.tsx` solid 처리에 `hoverFg = fg` 를 적는다. 완료 기준: S1 시험과 Button 스토리 전체가 초록이다
- [x] `S3` 품질 게이트 다섯을 돌리고 core 패키지 patch 변경 기록을 쓴다. 완료 기준: 다섯 모두 초록이고 `.changeset/` 에 이 결함을 적은 기록이 있다

## 검증
- 품질 게이트 다섯이 초록이다: `pnpm typecheck` · `pnpm build` · `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pnpm test`(이 머신은 한국어 언어 설정이라 Calendar 스토리 7건이 글자를 못 찾는다 — HANDOFF.md) · `pnpm --filter storybook build` · `pnpm test:unit`.
- Button 스토리의 마우스 올림 시험에서 solid 다섯 색 모두 글자색이 올리기 전과 같다. 같은 시험이 고치기 전 코드에서는 primary · error · success · warning 넷으로 실패한다.

## 수행 내역
<!-- KANBAN:LOG append-only — 아래로만 덧붙인다. 위를 고치지 않는다. -->
- 2026-12-09T09:14 · s:2eeb1621 — 「전략」 고침
- 2026-12-09T09:14 · s:2eeb1621 — 「실행 계획」 고침
- 2026-12-09T09:14 · s:2eeb1621 — 「검증」 고침
- 2026-12-09T09:14 · s:2eeb1621 — 실행 표시 켬 — 승인받은 계획대로 이 세션이 이어 간다
- 2026-12-09T09:14 · s:2eeb1621 · S1 doing — 시작
- 2026-12-09T09:16 · s:2eeb1621 · S1 done — Button 스토리 「Solid Hover Keeps Foreground」 — solid 다섯 색에 마우스를 올려 전환이 끝난 뒤 글자색을 견준다. 지금 코드에서 primary · error · success 가 rgb(255,255,255) → rgb(28,27,24) 로 실패. warning 은 기본 테마에서 warning 글자색 토큰이 기본 글자색과 같은 값(rgb(28,27,24))이라 고치기 전에도 통과 — 완료 기준의 「넷」은 셋이 맞다
- 2026-12-09T09:16 · s:2eeb1621 · S2 doing — 시작
- 2026-12-09T09:17 · s:2eeb1621 · S2 done — Button.tsx solid 처리에 hoverFg = fg — Button 스토리 12건 초록(새 시험 포함). Storybook 이 미리 묶은 캐시(apps/storybook/node_modules/.cache/storybook)가 옛 dist 를 써서 한 번 지우고 돌림
- 2026-12-09T09:17 · s:2eeb1621 · S3 doing — 시작
- 2026-12-09T09:20 · s:2eeb1621 — 마우스를 올린 solid 버튼 글자 대비를 foundation 79개(core 셋 · 확장 76) × primary · error · success · warning 316 조합에서 잼(tokens contrastRatio, 글자 <색>.foreground · 바탕 <색>.hover, 고치기 전 글자는 foreground.base). 4.5 아래 → 위 203 조합(light primary 2.25 → 7.67), 위 → 아래 33 조합(primary 32 · success 1 — 33 모두 쉴 때 <색>.foreground on <색>.base 부터 4.5 아래, 예: cosmonaut primary base · foreground 모두 #FFFFFF 라 1.00). 쉴 때 4.5 아래는 111 조합(success 76 · primary 32 · error 3). 이와 따로 확장 프리셋 74종의 warning 은 hover 바탕 #B45309 위 #111111 이 3.76 으로 고치기 전과 같다. 기존 대비 게이트는 foreground.base on background.base 만 본다(packages/foundations/src/meta/manifest.ts:93)
- 2026-12-09T09:20 · s:2eeb1621 · S3 done — 품질 게이트 다섯 초록 — typecheck · build(번들 게이트 23) · pnpm test 1339/203 파일(새 시험 1 더함) · storybook build · test:unit(hooks 115 · foundations 143 · visualization 788 · style-guide-catalog 116 · viz-catalog 152). core patch 변경 기록 .changeset/kan-091-solid-button-hover-foreground.md
- 2026-12-09T09:25 · s:2eeb1621 — 시험을 dark · high-contrast 로도 돌게 함(스토리 둘 더함, globals.foundation). 고치기 전 코드(6799b18)에서 세 시험 모두 실패 — light 3색 · dark 4색(warning 포함) · high-contrast 3색(primary · success · warning) — 고친 코드에서 Button 스토리 14건 초록. 기본 테마 셋으로 찍은 전후 그림에서 따로 본 것: neutral solid 은 쉴 때 바탕 border.strong 위 글자 foreground.base 라 dark 1.22 · high-contrast 1.00(둘 다 #ffffff), light 4.69 — 이 수정과 상관없이 전부터 그렇다
- 2026-12-09T09:29 · s:2eeb1621 — 실행 표시 풀림 — 검토로 옮김
