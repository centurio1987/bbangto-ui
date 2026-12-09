---
card: KAN-092-NMGTAK
title: solid 버튼의 쉴 때 글자 대비 — 대비 게이트와 테마 토큰 · neutral 바탕
created: 2026-12-09
scope: packages/tokens/src/contrast.ts, packages/tokens/src/index.ts, packages/core/src/components/Button.tsx, packages/core/src/foundations/**, packages/foundations/src/amber.ts, packages/foundations/src/themes/**, packages/foundations/src/solidFillContrast.test.ts, packages/style-guide-catalog/src/**, apps/storybook/src/stories/Button.stories.tsx, README.md, KANBAN/docs/solid-fill-contrast/**, .changeset/**
---

# KAN-092-NMGTAK — solid 버튼의 쉴 때 글자 대비 — 대비 게이트와 테마 토큰 · neutral 바탕

## 전략
카드 메모: 수치와 원문은 KANBAN/reviews/KAN-091-YJN3AN.review.md 의 2번 · 3번 배경에 있다

지시 원문은 `KANBAN.md` 카드의 `원문:` 블록에 있다(중복 보관하지 않음).

### 무엇이 문제인가

solid 버튼은 그 색의 바탕(`<색>.base`, 마우스를 올리면 `<색>.hover`) 위에 그 색의 글자(`<색>.foreground`)를 쓴다(`packages/core/src/components/Button.tsx:67-72`). neutral 만 다르다. 바탕은 테두리 토큰(`border.strong`, 마우스를 올리면 `border.focus`)이고 글자는 기본 글자색(`foreground.base`)이다(`Button.tsx:61-63` · `:69`). 지금 대비 게이트는 기본 글자와 화면 바탕(`foreground.base` 대 `background.base`)만 잰다(`packages/foundations/src/meta/manifest.ts:93`). 버튼 글자와 버튼 바탕은 아무도 재지 않는다.

2026-12-09 에 다시 쟀다. 글자 대비 기준은 4.5(WCAG AA 본문 글자)이고, 쉴 때와 마우스를 올렸을 때 가운데 하나라도 4.5 아래면 걸린 것으로 셌다.

| 색 묶음 | 벌 수 | 조합(벌 × 다섯 색) | 걸린 조합 | 색마다 |
|---|---|---|---|---|
| foundation(기본 셋 · amber 2 · 브랜드 프리셋 74) | 79 | 395 | 231 | success 76 · warning 74 · neutral 46 · primary 32 · error 3 |
| 스타일 가이드 색 스킴(가이드 51종) | 153 | 765 | 484 | success 153 · warning 152 · neutral 145 · primary 33 · error 1 |

카드의 이유 줄에 적은 111개는 KAN-091 이 neutral 을 빼고 쉴 때만 잰 값이다. 마우스를 올렸을 때와 neutral 을 더하면 위처럼 늘어난다.

걸린 조합이 많은 것은 같은 값을 여러 벌이 함께 쓰기 때문이다.

- 브랜드 프리셋 74종은 success 를 모두 `#16A34A` 바탕 · 흰 글자로 둔다. 쉴 때 3.30 이다. 원문: packages/foundations/src/themes/acid-mint.ts
- 같은 74종의 warning 은 `#D97706` 바탕 · `#111111` 글자다. 쉴 때 5.93 이지만 마우스를 올린 바탕 `#B45309` 위에서 3.76 이다.
- 스타일 가이드는 상태색 기본값 하나를 함께 쓴다. success `#079455` · 흰 글자가 3.91, warning `#DC6803` · 흰 글자가 3.49 다. 원문: packages/style-guide-catalog/src/_foundation.ts:78-82
- primary 는 벌마다 브랜드 색이 달라 걸린 값이 65가지다. 예: aurora-yellow `#EFDF00` 위 흰 글자 1.38, cosmonaut 는 바탕과 글자가 모두 `#FFFFFF` 라 1.00.
- neutral 은 테두리 색 위에 기본 글자를 쓰는 방식 자체가 맞지 않는다. 232벌 가운데 191벌이 걸린다.

### 어떻게 고치는가

**대비를 재는 함수.** tokens 에 포커스 테두리 대비(`focusContrast`, KAN-060)와 같은 모양으로 둔다. `SOLID_FILL_CONTRAST_MIN`(4.5), 다섯 색이 쓰는 토큰 이름 표 `SOLID_FILL_TOKENS`(바탕 · 마우스 올림 바탕 · 글자), 그리고 그 표대로 쉴 때와 마우스를 올렸을 때의 대비를 내는 `solidFillContrast(semantic)` 이다. Button 의 solid 처리도 이 표를 읽게 해서 게이트가 재는 짝과 버튼이 그리는 짝이 어긋날 수 없게 한다. 크기(sm · md · lg)와 테마의 대비 선언(`contrastIntent`)과 상관없이 기준은 4.5 하나다. lg 글자는 20px 굵게라 3:1 이 허용되는 큰 글자에 들지만, sm · md 가 12px 이라 한 기준이 단순하고 안전하다.

**게이트 셋.**

- `packages/foundations/src/solidFillContrast.test.ts` — 확장 foundation 76개(포커스 대비 게이트 `focusContrast.test.ts` 와 같은 방식)
- `packages/style-guide-catalog/src/accessibility.test.ts` — 기본 셋과 스타일 가이드 색 스킴 153개(`auditSolidFillContrast`)
- Button 스토리 「Solid Text Contrast」 — 기본 셋에서 실제로 그린 글자색과 바탕색을 쉴 때와 마우스를 올린 뒤 잰다. 표만 재는 게이트가 놓치는 그리기 쪽 어긋남을 잡는다

**neutral 바탕.** 글자색 바탕으로 바꾼다 — 바탕 `foreground.base`, 글자 `foreground.inverse`, 마우스를 올리면 바탕 `foreground.muted`. 232벌 모두 반전 글자와 기본 글자 사이가 4.5 이상이고, 반전 글자와 흐린 글자(`foreground.muted`) 사이도 4.5 이상이다. 토큰을 하나도 고치지 않는다. 밝은 테마에서는 짙은 버튼, 어두운 테마에서는 밝은 버튼이 된다 — 정할 것 1.

**토큰.** 원칙은 둘로 나눈다 — 정할 것 2.

- primary 는 브랜드 색이라 바탕을 그대로 둔다. 글자를 그 테마의 기본 글자색과 반전 글자색 가운데 바탕과 대비가 큰 쪽으로 바꾸고, 둘 다 4.5 가 안 되면 검정이나 흰색으로 바꾼다. 같은 글자가 마우스를 올린 바탕에서 4.5 가 안 되면 마우스 올림 바탕을 글자에서 먼 쪽(어두운 글자면 밝게, 밝은 글자면 짙게)으로 2% 씩 옮긴다.
- 상태색(success · warning · error)은 글자를 그 테마의 반전 글자색으로 두고, 바탕과 마우스 올림 바탕이 4.5 가 안 되면 같은 방식으로 글자에서 먼 쪽으로 옮긴다. 반전 글자색은 화면 바탕이 단색인 212벌 모두 화면 바탕과 대비 1.26 안쪽으로 가깝다. 그래서 반전 글자와 4.5 이상 떨어진 바탕은 화면 바탕과도 거의 그만큼 떨어지고, 그 색을 화면 위 글자로 쓰는 outline · ghost · link 버튼과 다른 부품의 글자도 함께 읽기 쉬워진다.

같은 규칙으로 오늘 미리 계산한 결과다(실제 값은 S4 에서 같은 계산으로 다시 낸다). 「화면 위 글자로 쓸 때」 두 칸은 화면 바탕이 단색인 212벌에서 그 색과 화면 바탕의 대비를 고치기 전과 뒤로 견준 것이다.

| 색 | 고칠 칸 | 글자 밝기가 뒤집힘 | 바탕이 바뀜 | 마우스 올림 바탕이 바뀜 | 화면 위 글자로 쓸 때 4.5 아래로 내려감 | 4.5 이상으로 올라감 |
|---|---|---|---|---|---|---|
| primary | 65 | 63 | 0 | 22 | 8(마우스 올림 바탕) | 3 |
| success · warning · error | 459 | 213 | 342 | 141 | 0 | 331(바탕 220 · 마우스 올림 111) |

계산은 한 번 쓰고 마는 스크립트로 하고, 스크립트와 232벌의 새 값 표를 `KANBAN/docs/solid-fill-contrast/` 에 남긴다. 패키지에는 넣지 않는다 — 다음에 토큰을 더할 때는 게이트가 걸린 곳을 알린다.

**게이트 범위.** 기본 셋 · 확장 76 · 스타일 가이드 색 스킴 153 을 모두 잰다. 포커스 테두리 대비 게이트와 같은 범위다 — 정할 것 3.

### 하지 않는 것

- outline · ghost · soft · link · neon 버튼의 글자 대비는 재지 않는다. 마우스 올림 바탕 토큰을 이 버튼들이 마우스를 올렸을 때의 글자색으로도 쓰므로(`Button.tsx:73-127`) 위 표의 「4.5 아래로 내려감」 8곳이 여기서 생긴다.
- gradient 의 neutral(테두리 색 바탕 · 반전 글자)은 그대로 둔다.
- active 토큰은 고치지 않는다. solid 는 쓰지 않고 gradient 의 세 번째 색으로만 쓴다(`Button.tsx:103`).
- 스타일 가이드 모티프 CSS 가 `!important` 로 버튼 바탕과 글자를 덮는 경우는 재지 않는다. 예: packages/style-guide-catalog/src/aiSurrealGradient3d.tsx:156-158
- 버튼 바탕과 화면 바탕 사이의 대비(모양 대비 3:1)는 재지 않는다. cosmonaut 의 primary 는 바탕 `#FFFFFF` 그대로 글자만 어두워져서, 흰 화면 위에서는 버튼 모양이 보이지 않는 채로 남는다.
- 누를 수 없는 버튼(disabled)은 재지 않는다. WCAG 가 글자 대비 기준에서 뺀다.

### 수행안

| 수행안 | 대가 | 위험 |
| --- | --- | --- |
| **추천** 「순차 진행」 — 한 세션이 묶음 1 → 2 를 차례로 | 묶음 둘, 동시에 진행되는 단계 없음 | S5 · S6 은 계산한 값 표를 파일 수십 개에 옮기는 일이라 스크립트로 하면 길지 않다. 컨텍스트가 예산을 넘으면 압축 뒤 단계마다의 태그로 이어 간다 |
| 「병렬 진행」 — S4 뒤에 S5(브랜드 프리셋)와 S6(스타일 가이드)을 서브에이전트 둘이 나란히 | 두 결과를 합쳐야 한다 | 고칠 파일이 겹치지 않지만, 둘 다 같은 값 표를 읽으므로 나눠서 줄어드는 시간이 적다 |
| 「세션 분산」 — S5 · S6 을 따로 띄운 세션에 맡긴다 | 세션 둘을 띄우고 합친다 | 띄우고 합치는 비용이 나눠서 줄어드는 시간보다 클 수 있다 |

### 버린 대안

| 대안 | 버린 이유 |
|---|---|
| Button 이 글자색을 바탕 밝기에 따라 고른다 | 색이 CSS 변수(`var(--bbangto-…)`)로 들어와 그릴 때 실제 색을 모른다. 테마를 바꿔 끼우는 구조라 미리 고를 수도 없다 |
| 게이트만 두고 걸린 값은 예외 목록으로 둔다 | 715 조합이 예외가 되어 게이트가 아무것도 막지 못한다. 카드 목표가 「모든 색이 기준을 넘는다」이다 |
| 마우스 올림 바탕만 따로 쓰는 solid 전용 토큰을 더한다 | foundation 형식이 바뀌어 232벌과 바깥에서 만든 foundation 이 모두 값을 더해야 한다. outline 과 함께 쓰는 문제는 이번 범위 밖이다 |

### 만약

| 만약 | 그러면 | 대응 |
|---|---|---|
| 색 값이 바뀌어 다른 스토리나 패키지 시험(시각화 카탈로그 대비 시험 · 카탈로그 스토리)이 실패한다 | 게이트가 빨갛다 | 어느 시험이 어느 값 때문에 실패했는지 보고, 그 시험이 재는 대비가 내려간 것이면 그 값을 다시 계산한다. 기대값을 그대로 적어 둔 시험이면 고치고 까닭을 수행 내역에 적는다 |
| 브랜드 프리셋 74종이 같은 상태색을 함께 쓰던 것이 밝은 테마와 어두운 테마로 갈린다 | 파일마다 값이 달라진다 | 계산한 값 표대로 둔다. 표를 검토서에 붙여 어느 벌이 어느 쪽인지 보인다 |
| 스타일 가이드 상태색 기본값 하나로는 밝은 색 스킴과 어두운 색 스킴을 다 맞출 수 없다 | 기본값만 고쳐서는 게이트가 남는다 | 기본값을 밝은 화면용 · 어두운 화면용 두 벌로 나누고 `makeSemantic` 이 반전 글자색 밝기로 고르게 한다. 두 벌로도 남는 색 스킴만 그 파일에서 덮어쓴다 |
| foundation 색인 · 상세(`foundation.manifest.json` · `manifest/*.json`)나 스타일 가이드 매니페스트가 다시 만들어지며 바뀐다 | build 뒤 커밋 안 된 변경이 남는다 | 기본 글자와 화면 바탕은 고치지 않으므로 바뀌지 않을 것으로 본다(확인 안 함). 바뀌면 다시 만든 파일을 같은 단계에 커밋한다 |
| 다음 세션이 이어받는다 | 맥락 없이 다음 단계를 찾아야 한다 | `resume` 과 단계마다의 태그로 이어 간다 |

### 정할 것

| 정할 것 | 추천 | 다른 길 |
| --- | --- | --- |
| 1. neutral solid 바탕 — 무엇으로 칠할까 | **추천** 글자색 바탕으로 바꾼다(바탕 `foreground.base` · 글자 `foreground.inverse` · 마우스를 올리면 `foreground.muted`). 토큰을 하나도 안 고치고 232벌 모두 4.5 이상이다. 밝은 테마에서는 짙은 버튼, 어두운 테마에서는 밝은 버튼이 된다 | 테두리 색 바탕을 두고 그 토큰을 고친다 — 191벌의 `border.strong` · `border.focus` 를 바꿔야 하고 그 색은 입력칸 · 카드 테두리와 포커스 테두리에도 쓰인다. 또는 neutral 전용 토큰 묶음을 새로 만든다 — foundation 형식이 바뀌어 232벌과 바깥에서 만든 foundation 이 모두 값을 더해야 한다 |
| 2. 토큰 고치는 원칙 — 바탕과 글자 가운데 무엇을 옮길까 | **추천** primary 는 바탕(브랜드 색)을 두고 글자를 바꾸고, 상태색은 글자를 반전 글자색으로 두고 바탕을 옮긴다. 미리 계산하면 글자 밝기가 276곳에서 뒤집히고 상태색 바탕이 342곳에서 바뀐다. 그 색을 화면 위 글자로 쓰는 곳은 334곳이 4.5 이상으로 올라가고 8곳이 4.5 아래로 내려간다 | 모든 색에서 바탕을 두고 글자만 바꾼다 — 바탕은 하나도 안 바뀌지만 443곳 글자가 흰색에서 어두운색이 되고, 마우스 올림 바탕을 밝게 옮기면서 outline 등의 마우스 올림 글자 298곳이 4.5 아래로 내려간다. 또는 모든 색에서 반전 글자 + 바탕 이동 — 내려가는 곳이 없지만 브랜드 primary 57곳의 바탕색이 바뀐다(aurora-yellow 의 노랑 `#EFDF00` 이 짙은 올리브 `#817800` 이 된다) |
| 3. 게이트 범위 — 스타일 가이드 색 스킴 153개까지 잴까 | **추천** 잰다. 포커스 테두리 대비 게이트와 같은 범위이고, 같은 Button 이 스타일 가이드 색으로도 그려진다 | foundation 79벌만 잰다 — S6 이 빠져 일이 줄지만 스타일 가이드 484 조합이 기록 없이 남는다 |

## 실행 계획
<!-- `S<n>`은 고정 id — 이름을 바꾸지 않는다. 체크 상태는 doc-step 이 갱신한다. -->
- [x] `S1` 대비를 재는 함수 — tokens 에 `SOLID_FILL_CONTRAST_MIN`(4.5) · `SOLID_FILL_TOKENS`(다섯 색의 바탕 · 마우스 올림 바탕 · 글자 토큰 이름, neutral 은 정할 것 1 의 짝) · `solidFillContrast(semantic)` 를 더한다. 함수 시험은 포커스 대비 함수 시험이 있는 `packages/style-guide-catalog/src/accessibility.test.ts` 에 둔다(흰 바탕 흰 글자가 1.00 으로 잡힌다 · 색을 못 읽으면 통과가 아니라 측정 불가 · 충분히 짙은 짝은 통과). 완료 기준: 함수 시험이 먼저 빨갛고 더한 뒤 초록이다, typecheck 초록
- [x] `S2` 게이트 셋을 먼저 쓴다 — ① `packages/foundations/src/solidFillContrast.test.ts`(확장 76개, 넣은 실패 fixture 포함) ② `auditSolidFillContrast` 와 기본 셋 · 스타일 가이드 색 스킴 153개 시험 ③ Button 스토리 「Solid Text Contrast」(기본 셋에서 그린 글자색 · 바탕색을 쉴 때와 마우스를 올린 뒤 잰다). 완료 기준: ① 은 76개 모두, ② 는 high-contrast error 와 153개 모두, ③ 은 세 테마의 neutral 과 high-contrast error 로 빨갛게 실패한다
- [x] `S3` Button 의 solid 처리가 `SOLID_FILL_TOKENS` 를 읽게 하고 neutral 을 글자색 바탕으로 바꾼다. 완료 기준: ③ 에서 neutral 이 세 테마 모두 통과한다(high-contrast error 는 S4 까지 빨강), 「Solid Hover Keeps Foreground」 등 Button 스토리 나머지가 초록이다
- [x] `S4` 고칠 값을 계산한다 — 정할 것 2 의 원칙을 스크립트로 옮겨 232벌의 새 값 표를 `KANBAN/docs/solid-fill-contrast/` 에 만들고, 기본 셋(high-contrast error)과 amber 2 를 고친다. 완료 기준: 표의 모든 줄이 쉴 때 · 마우스 올림 모두 4.5 이상이다, ③ 초록, ② 에서 기본 셋 줄이 없고 ① 에서 amber 줄이 없다
- [x] `S5` 브랜드 프리셋 74종을 표대로 고친다(`packages/foundations/src/themes/*.ts` 의 primary · success · warning · error). 완료 기준: ① 초록, foundations 패키지 시험 전체 초록
- [x] `S6` 스타일 가이드 색 스킴 153개를 표대로 고친다 — 상태색 기본값(`_foundation.ts`), 색 스킴마다의 primary 와 상태색 덮어쓰기. 완료 기준: ② 초록, style-guide-catalog 패키지 시험 전체 초록
- [x] `S7` 마무리 — 루트 README 사례 6 의 대비 게이트 설명에 이 게이트를 더하고, 변경 기록(tokens minor · core · foundations · style-guide-catalog patch)을 쓰고, 기본 셋과 대표 색 스킴의 전후 그림을 찍고, 품질 게이트 다섯을 돌린다. 완료 기준: 다섯 모두 초록이고 전후 그림과 잰 값이 수행 내역에 있다

## 검증
- 품질 게이트 다섯이 초록이다: `pnpm typecheck` · `pnpm build` · `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pnpm test`(이 머신은 한국어 언어 설정이라 Calendar 스토리 7건이 글자를 못 찾는다 — HANDOFF.md) · `pnpm --filter storybook build` · `pnpm test:unit`.
- `pnpm --filter @centurio1987/bbangto-ui-foundations exec vitest --run src/solidFillContrast.test.ts` 가 초록이다 — 확장 foundation 76개의 solid 다섯 색이 쉴 때와 마우스를 올렸을 때 모두 4.5 이상이다.
- `pnpm --filter @centurio1987/bbangto-ui-style-guide-catalog exec vitest --run src/accessibility.test.ts` 가 초록이다 — 기본 셋과 스타일 가이드 색 스킴 153개가 같은 기준을 넘는다.
- Button 스토리 「Solid Text Contrast」 세 테마와 「Solid Hover Keeps Foreground」 세 테마가 초록이다.
- `KANBAN/docs/solid-fill-contrast/` 의 새 값 표 232벌이 쉴 때 · 마우스 올림 모두 4.5 이상이고, 고친 소스 값이 표와 같다.
- S2 의 세 게이트가 고치기 전 코드에서 빨갛게 실패한 기록이 수행 내역에 있다.

## 수행 내역
<!-- KANBAN:LOG append-only — 아래로만 덧붙인다. 위를 고치지 않는다. -->
- 2026-12-09T13:54 · s:93f5df4c — 「전략」 고침
- 2026-12-09T13:54 · s:93f5df4c — 「실행 계획」 고침
- 2026-12-09T13:54 · s:93f5df4c — 「검증」 고침
- 2026-12-09T13:55 · s:93f5df4c — 「전략」 고침
- 2026-12-09T14:07 · s:93f5df4c — 「전략」 고침
- 2026-12-09T14:22 · s:93f5df4c — 실행 표시 켬 — 승인받은 계획대로 이 세션이 이어 간다
- 2026-12-09T14:23 · s:93f5df4c — 계획 승인 — 정할 것 1 글자색 바탕 · 2 색마다 다르게(primary 는 글자, 상태색은 바탕) · 3 스타일 가이드 색 스킴 153개까지 · 수행안 「순차 진행」, 모두 추천안
- 2026-12-09T14:23 · s:93f5df4c · S1 doing — 시작
- 2026-12-09T14:25 · s:93f5df4c · S1 done — tokens 에 SOLID_FILL_CONTRAST_MIN · SOLID_FILL_TOKENS · SOLID_FILL_COLORS · solidFillContrast 를 더함. 함수 시험 7개(accessibility.test.ts)가 더하기 전 7개 모두 빨강 → 더한 뒤 56/56 초록, typecheck 초록
- 2026-12-09T14:25 · s:93f5df4c · S2 doing — 시작
- 2026-12-09T14:28 · s:93f5df4c · S2 done — 게이트 셋이 고치기 전 값에서 빨강 — ① foundations solidFillContrast.test.ts: 확장 76개 모두, 218줄(색마다 success 76 · warning 74 · primary 32 · error 2, neutral 0) · fixture 5 초록 ② auditSolidFillContrast: 색 스킴 153개 모두 354줄(success 153 · warning 152 · primary 33 · error 1), 기본 셋은 high-contrast error 쉴 때 · 마우스 올림 4.00:1 두 줄 · fixture 5 초록 ③ Solid Text Contrast: light neutral hover 3.31, dark neutral rest 1.22 · hover 2.07, high-contrast error 4.00 두 줄 · neutral 1.00 · 1.25. Button 나머지 14 초록
- 2026-12-09T14:28 · s:93f5df4c · S3 doing — 시작
- 2026-12-09T14:30 · s:93f5df4c · S3 done — Button 의 solid 처리가 SOLID_FILL_TOKENS 를 읽음 — neutral 은 바탕 foreground.base · 글자 foreground.inverse · 마우스 올림 foreground.muted. Solid Text Contrast 에서 neutral 이 세 테마 모두 통과, 남은 실패는 high-contrast error 4.00:1 두 줄(S4). Button 스토리 나머지 16 초록, typecheck · build 초록
- 2026-12-09T14:30 · s:93f5df4c · S4 doing — 시작
- 2026-12-09T14:38 · s:93f5df4c — S4 계산이 계획과 다른 점 둘 — ① 스타일 가이드 success · warning 기본값을 반전 글자 밝기로 두 벌로 나누면서(카드 「만약」 3번째 줄) 같은 쪽 색 스킴이 모두 새 기본값을 받아 바탕이 바뀐 칸이 342 → 453. 반전 글자가 짙은 파랑(#0B3D91)인 blueprint-technical-01/default 하나가 어두운 쪽 기본값을 #83BBA3 같은 흐린 색까지 끌고 가서, 반전 글자가 검정 · 흰색과 1.5 넘게 떨어진 색 스킴은 기본값 계산에서 빼고 그 파일에서 덮어쓰게 함(success · warning 두 칸) ② 둘 다 4.5 를 막 넘는 곳까지만 옮기면 309칸에서 바탕과 마우스 올림 바탕의 대비가 1.05 아래로 붙어 마우스를 올려도 바뀌는 것이 안 보였음. 고치기 전 두 색의 대비(1.2 까지)를 지키도록 마우스 올림 바탕을 글자에서 더 먼 쪽으로 옮기는 조건을 더해 마우스 올림 바탕이 바뀐 칸이 163 → 480. 붙은 칸 0, 화면 위 글자로 쓸 때 4.5 아래로 내려간 값은 그대로 8, 올라간 값 434. 원칙(어느 쪽을 어느 방향으로 옮기는가)은 승인 그대로 — 검토서에서 판단받는다
- 2026-12-09T14:38 · s:93f5df4c · S4 done — compute.mts · apply.py · values.json · table.md 를 KANBAN/docs/solid-fill-contrast/ 에 둠. 232벌 524칸을 고치는 표 — 고친 뒤 4.5 아래 0칸, neutral 0벌. high-contrast error 글자 #000000, amber 2 의 error · success 8개 값을 표대로 고침(--check 같음). Solid Text Contrast 세 테마 초록(Button 17/17), 스타일 가이드 게이트의 기본 셋 시험 초록, foundations 게이트에서 amber 줄 0 — 남은 빨강은 브랜드 프리셋 74(S5)와 색 스킴 153(S6)
- 2026-12-09T14:38 · s:93f5df4c · S5 doing — 시작
- 2026-12-09T14:38 · s:93f5df4c · S5 done — apply.py themes 로 브랜드 프리셋 74개 파일의 값 402개를 표대로 고침. compute.mts --check(core · foundations 79벌) 표와 같음 · 4.5 이상. foundations 게이트 초록, foundations 패키지 시험 149/149 초록, foundations build 뒤 다시 만들어진 파일 변경 없음
- 2026-12-09T14:39 · s:93f5df4c · S6 doing — 시작
- 2026-12-09T14:42 · s:93f5df4c · S6 done — _foundation.ts: success · warning 기본값을 반전 글자 밝기로 두 벌(STATUS_UNDER_LIGHT_TEXT · STATUS_UNDER_DARK_TEXT), 글자는 그 색 스킴의 fgInverse, error 기본값은 그대로. apply_sg.py 로 primary 33칸(23개 파일 · 값 53개, scandi-warm 의 상수 WOOD_HOVER 자리는 문자열로), 손으로 덮어쓴 상태색 7칸(neobrutalism-editorial default success · warning, terminal-mono error · success · warning 마우스 올림, blueprint-technical default success · warning). compute.mts --check 232벌 전부 표와 같음 · 4.5 이상. style-guide-catalog 시험 130/130, typecheck · build 초록, 다시 만들어진 파일 변경 없음. scandi-warm 모티프 CSS 는 버튼 글자 #fff · 바탕을 !important 고정값으로 칠해 토큰 변경과 무관(범위 밖)
- 2026-12-09T14:42 · s:93f5df4c · S7 doing — 시작
- 2026-12-09T14:50 · s:93f5df4c · S7 done — README 사례 6 의 대비 게이트 절에 solid 버튼 글자 문단 · 코드 조각. 변경 기록 넷(tokens minor, core · foundations · style-guide-catalog patch). 전후 그림 KANBAN/docs/solid-fill-contrast/before-after.png(render.mts, 기본 셋 · 확장 4 · 스타일 가이드 4). 품질 게이트 다섯 종료코드 0 — pnpm test 203파일 · 1344건, test:unit hooks 115 · foundations 149 · visualization 788 · style-guide-catalog 130 · visualization-style-guide-catalog 152. Button 스토리 17/17(Solid Text Contrast · Solid Hover Keeps Foreground 세 테마씩). compute.mts --check 232벌 표와 같음 · 4.5 이상. 검토 근거로 motif-probe.mts — 모티프 CSS 가 모든 Button 에 글자 · 바탕을 !important 로 칠하는 스타일 가이드 45개 가운데 19개(색 스킴 39개)에서 어림값 4.5 아래 302칸, 이번 게이트는 토큰만 재서 이 자리를 안 잰다(검토서 판단 항목)
- 2026-12-09T14:54 · s:93f5df4c — 실행 표시 풀림 — 검토로 옮김
