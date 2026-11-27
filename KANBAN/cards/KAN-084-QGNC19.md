---
card: KAN-084-QGNC19
title: 가이드가 적은 진한 면 글자색을 VS 구분선 · 이정표 표시 · 번호 배지에도 닿게 한다
created: 2026-11-27
scope: packages/visualization/src/atoms/IndexBadge.tsx, packages/visualization/src/atoms/MilestoneMarker.tsx, packages/visualization/src/atoms/VsDivider.tsx, packages/visualization/src/atoms/onShapeStrokeInk.test.tsx, apps/storybook/src/stories/visualization/Atoms.stories.tsx, .changeset/kan-084-*.md
---

# KAN-084-QGNC19 — 가이드가 적은 진한 면 글자색을 VS 구분선 · 이정표 표시 · 번호 배지에도 닿게 한다

## 전략
세 부품(IndexBadge · MilestoneMarker · VsDivider)이 진한 면(shape.stroke 로 칠한 면) 위 글자색을 그 자리에서 `pickOnInk` 로 계산하던 것을 KAN-083 이 낸 `vvar('on', 'shape', 'stroke')` 로 바꾼다. 이 변수는 `deriveOnInk` 가 가이드의 `on.shape.stroke` 를 먼저 보고, 없으면 같은 규칙(on.ink → 가이드 글자색 넷 → 검정 · 흰색, 4.5:1)으로 계산한 값이다. 그래서 가이드가 진한 면 글자색을 적지 않은 경우 그림은 그대로이고, 적은 경우에만 세 부품이 그 색을 따른다.

- 인스턴트 예외로 진행한다(2026-11-27 유저 동의 「바로 진행」) — 단계 셋, 고칠 곳은 세 파일의 한 줄씩. 배치 문서 · 계획 리포트는 만들지 않는다.
- 색을 넘긴 경우(`fill` · `textFill`)는 지금처럼 둔다 — 계산할 면이 정해지지 않아 캔버스 바탕색이다.
- 버린 대안: `pickOnInk` 에 `on.shape.stroke` 후보를 더한다 — 같은 규칙이 두 곳(deriveOnInk · 부품)에 생겨 언젠가 갈라진다.

## 실행 계획
- [x] `S1` 시험을 먼저 쓴다 — 세 부품을 그려 기본(색을 안 넘김) 글자색이 `var(--bbangto-viz-on-shape-stroke)` 인지, 색을 넘기면 지금처럼 캔버스 바탕색 · `textFill` 인지 본다(vitest). Storybook 에 가이드가 `on.shape.stroke` 를 적은 예시를 더해 실제 브라우저에서 세 부품 글자색이 그 색인지 잰다. 완료 기준: 고치기 전에 빨갛다
- [x] `S2` 세 부품의 글자색을 `vvar('on', 'shape', 'stroke')` 로 바꾼다(IndexBadge.tsx · MilestoneMarker.tsx · VsDivider.tsx). 완료 기준: S1 시험이 초록이고 기존 viz 시험 · 스토리가 그대로 초록
- [x] `S3` 변경셋(visualization patch)과 품질 게이트 다섯, KAN-084 검토서. 완료 기준: 게이트 다섯이 초록이고 카드가 검토 칸에 있다

## 검증
- 세 부품의 기본 글자색이 `var(--bbangto-viz-on-shape-stroke)` 다(vitest `atoms/onShapeStrokeInk.test.tsx`).
- 가이드가 `on.shape.stroke` 를 적으면 세 부품 글자가 실제 브라우저에서 그 색이다(Storybook play).
- 가이드가 적지 않으면 그림이 그대로다 — 기존 스토리 · Paint Gate · 대비 시험이 초록.
- 품질 게이트 다섯: `pnpm typecheck` · `pnpm build` · `pnpm test` · `pnpm --filter storybook build` · `pnpm test:unit`.

## 수행 내역
<!-- KANBAN:LOG append-only — 아래로만 덧붙인다. 위를 고치지 않는다. -->
- 2026-11-27T22:32 · s:272f0026 — 「전략」 고침
- 2026-11-27T22:32 · s:272f0026 — 「실행 계획」 고침
- 2026-11-27T22:32 · s:272f0026 — 「검증」 고침
- 2026-11-27T22:32 · s:272f0026 · S1 doing — 시작
- 2026-11-27T22:34 · s:272f0026 · S1 done — 시험 먼저 — atoms/onShapeStrokeInk.test.tsx(기본 글자색 3건 빨강, 색을 넘긴 경우 1건 초록) · Atoms 스토리 StrongFaceInkFollowsGuide(가이드 #FFEE00 인데 배지 글자 rgb(249,248,246) 로 빨강)
- 2026-11-27T22:34 · s:272f0026 · S2 doing — 시작
- 2026-11-27T22:34 · s:272f0026 · S2 done — 세 부품 글자색을 vvar('on', 'shape', 'stroke') 로 — pickOnInk · surfacesFor · useVizFoundation 가져오기도 지움. viz 단위 시험 492 초록(새 4 포함)
- 2026-11-27T22:34 · s:272f0026 · S3 doing — 시작
- 2026-11-27T22:39 · s:272f0026 · S3 done — 변경셋 kan-084-strong-face-ink-parts(visualization patch). 게이트 다섯 초록(test 1332 · viz 492, LANG=en_US). Storybook 미리 묶은 캐시(node_modules/.cache/storybook)가 S1 때 옛 dist 를 잡고 있어 첫 test 에서 새 스토리가 빨갛게 남았다 — 지우고 다시 돌려 초록
