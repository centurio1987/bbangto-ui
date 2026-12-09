---
card: KAN-092-NMGTAK
batch: 1
created: 2026-12-09
branch: KAN-092-NMGTAK
status: 계획
steps: S1, S2, S3
stages: S1 > S2 > S3
---

# KAN-092-NMGTAK 배치1 — 대비를 재는 함수 · 게이트 셋 · neutral 바탕

카드: [KAN-092-NMGTAK.md](../cards/KAN-092-NMGTAK.md) · 범위 `S1` · `S2` · `S3`
선행: 없음

> **이 문서는 시작 전 계획이다.** 수행 내역은 카드 실행 문서의 「수행 내역」에 있다.

## 1. 작업 패키지
<!-- work 하나에 WP 하나. 각 WP 는 완료 기준으로 끝난다. 글은 평서로, 이 스킬 안에서만 통하는 낱말과 잘 쓰이지 않는 한자어 없이 쓴다 — 목록은 manage-kanban 의 assets/writing/words.md(SKILL.md 5.10). 여러 낱말로 된 약속된 용어는 「」로 감싼다. -->
### WP1 · `S1` 대비를 재는 함수

**완료 기준**: tokens 에서 `SOLID_FILL_CONTRAST_MIN` · `SOLID_FILL_TOKENS` · `solidFillContrast` 를 내보낸다. `packages/style-guide-catalog/src/accessibility.test.ts` 의 함수 시험(흰 바탕 흰 글자 1.00 · 측정 불가 · 통과 사례)이 더하기 전에 빨갛고 더한 뒤 초록이다. `pnpm typecheck` 초록

### WP2 · `S2` 게이트 셋을 먼저 쓴다

**완료 기준**: 세 게이트가 고치기 전 값에서 빨갛게 실패한다 — foundations 게이트는 확장 76개 모두, 스타일 가이드 게이트는 high-contrast error 와 색 스킴 153개 모두, Button 스토리 「Solid Text Contrast」는 세 테마의 neutral 과 high-contrast error. 실패 줄 수를 수행 내역에 적는다

### WP3 · `S3` Button 의 solid 처리와 neutral 바탕

**완료 기준**: solid 처리가 `SOLID_FILL_TOKENS` 를 읽고 neutral 이 글자색 바탕(`foreground.base` · `foreground.inverse` · 마우스 올림 `foreground.muted`)이다. 「Solid Text Contrast」에서 neutral 이 세 테마 모두 통과하고, 「Solid Hover Keeps Foreground」 세 테마와 Button 스토리 나머지가 초록이다


## 2. 의존과 순서
<!-- 이 배치 안에서 무엇이 무엇을 기다리는가. 배치 밖 의존이 있으면 여기 적는다. -->
S2 의 게이트 셋은 S1 의 함수와 토큰 이름 표를 읽는다. S3 은 S2 의 스토리가 빨간 것을 본 뒤에 고친다(시험 먼저). 이 묶음은 토큰 값을 하나도 고치지 않는다 — foundations 게이트와 스타일 가이드 게이트는 묶음 2 까지 빨간 채로 남는다.

## 3. 리스크
<!-- 이 배치가 예산을 넘길 지점, 되돌리기 어려운 지점. -->
- 묶음 1 이 끝나도 `pnpm test:unit` 은 빨갛다(게이트 둘이 묶음 2 를 기다린다). 묶음 경계에서 커밋과 태그는 달되, 품질 게이트 다섯은 S7 에서 처음으로 모두 초록이 된다.
- Storybook 은 core 의 dist 를 읽는다. Button 을 고친 뒤 미리 묶은 캐시(`apps/storybook/node_modules/.cache/storybook`)가 옛 dist 를 쓰면 한 번 지우고 돌린다(KAN-091 S2 에서 겪었다).
- `pnpm test` 는 이 머신에서 `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8` 를 붙여야 Calendar 스토리 7건이 초록이다(HANDOFF.md).

## 4. 착수 시점 판단
<!-- 이 묶음을 시작할 때 채운다 — 마지막 work 를 다음 배치로 미룰지 여기서 정한다. -->
2026-12-09 — S3 을 이 묶음에 그대로 둔다. S1 · S2 · S3 은 tokens 함수 하나, 시험 파일 셋, Button 의 solid 처리 한 곳을 고치는 일이라 묶음 크기가 작다. S3 은 S2 의 「Solid Text Contrast」가 neutral 을 빨갛게 잡은 것을 본 바로 뒤에 고쳐야 시험 먼저라는 순서가 한 묶음 안에서 닫힌다. 미루면 묶음 2 가 그리기 쪽(Button)과 값 쪽(토큰)을 함께 맡게 된다.
