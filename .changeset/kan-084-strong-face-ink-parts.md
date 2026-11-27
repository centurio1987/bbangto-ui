---
'@centurio1987/bbangto-ui-visualization': patch
---

번호 배지 · 이정표 표시 · VS 구분선의 진한 면 글자가 `--bbangto-viz-on-shape-stroke` 를 읽는다(KAN-084).

- `IndexBadge` · `MilestoneMarker` · `VsDivider` 는 도형 선 색(`shape.stroke`)으로 칠한 면 위 글자색을 그 자리에서 따로 계산했다. 그래서 가이드가 `on.shape.stroke` 에 진한 면 글자색을 적어도 세 부품만 다른 색이었다. 이제 다른 부품과 같은 `vvar('on', 'shape', 'stroke')` 를 쓴다.
- 색을 넘긴 경우(`fill` · `textFill`)는 그대로다.

**바뀌는 그림**: 가이드가 `on.shape.stroke` 를 적지 않으면 그대로다 — 변수는 같은 규칙(`on.ink` → 가이드 글자색 넷 → 검정 · 흰색, 4.5:1)으로 계산한 값이다. 적은 가이드에서는 세 부품 글자가 그 색이 된다.

시험: `src/atoms/onShapeStrokeInk.test.tsx` · Storybook `VISUALIZATION/Atoms` 의 「Strong Face Ink Follows Guide」.
