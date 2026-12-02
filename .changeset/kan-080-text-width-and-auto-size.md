---
'@centurio1987/bbangto-ui-visualization': minor
---

한글 · 한자 · 가나 글자 폭을 1em 으로 세고, 내용으로 크기를 정하는 노드를 더한다(KAN-080 묶음 1, 상류 이슈 P10).

- 글자 폭 — 폭을 세는 곳을 `geometry/text.ts` 하나로 모았다. `textWidth` 는 U+1100 이상(한글 · 한자 · 가나 · 기호)을 1em, 그 밖을 비례 0.55em · 고정폭 0.6em 으로 센다. `estimateWidth` · `wrapText` · `truncateText` 가 이를 부르고, `EdgeLabel` 의 `labelTextWidth` · `MilestoneMarker` 배지 · `GeoMap` 핀 칩도 이 함수를 쓴다. 예전에는 모든 글자를 0.55em 으로 세어 한글 노드 글자가 상자를 넘었다. `wrapText` 는 폭을 넘는 어절에 전각 글자가 있으면(공백 없는 한글 어절) 글자 단위로 나눈다. 라틴 어절은 예전처럼 나누지 않는다.
- 측정기 주입 — `VisualizationStyleGuideProvider` 가 `measureText`(타입 `TextMeasurer`)를 받는다. 주면 `NodeLabel` 의 줄바꿈 · 말줄임, `EdgeLabel` 바탕 폭, `Edge` 끝 라벨 자리가 그 값을 쓴다. 측정기는 잴 글 · 글자 크기 · 고정폭 여부 · 굵기를 받는다. 안 주면 위 어림이다. 훅 `useTextMeasurer` 와 폭 함수를 받는 `wrapTextBy` · `truncateTextBy` 를 함께 낸다.
- 내용 기반 크기 — `autoNodeSize({ title, subtitle, shape, width?, maxWidth?, padding?, … })` 가 도형의 안쪽 상자(`contentBox`)가 글 덩어리를 사방 같은 여백으로 담는 겉 크기를 낸다. 폭을 주면 높이만 정한다. 분자 `AutoSizeNode` 는 width · height 를 받지 않고 이 함수로 크기를 정한다.
- Canvas registry — 직접 자식의 타입에 정적 함수 `vizBoxes(props, ctx)`(타입 `VizBoxesFn`)가 붙어 있으면 그 상자를 registry 에 올린다. `data` 를 준 Canvas 도 이 상자를 더한다. 그래서 `AutoSizeNode` 를 `Edge` 로 이을 수 있다. 정적 함수가 없는 자식은 예전 그대로다.
- `NodeLabel` — 높이를 주었을 때 「뒤쪽 글자가 빠졌다」를 빈칸을 빼고 견준다. 글자 단위로 나눈 한글 어절에 말줄임이 잘못 붙던 것을 막는다.

**바뀌는 그림**: 한글 · 한자 · 가나가 든 노드 글자는 줄이 더 일찍 나뉘고, 공백 없는 긴 한글 어절도 줄을 바꾼다. 한글 이름의 배포 노드(UML · C4)는 최소 폭이 1em 남짓 넓어진다. 타임라인 기간 배지는 라틴 기간에서 좁아진다(예: 4글자 52→45). 라틴 글을 말줄임할 때 말줄임표를 1em 으로 세어 한 글자 일찍 자른다(Storybook `Atoms/Node Label Modes`: `This is a very …` → `This is a very…`). visualization README 「원하는 것이 없을 때」 예제(`DecisionSketch`)의 「예산이 1억을 넘는가」는 두 줄로 나뉜다. 연결선 라벨 바탕 폭은 그대로다.

시험: `src/geometry/text.test.ts`(폭 · 줄바꿈 · 정적 검사 — text.ts 밖의 「글자 수 × 상수」) · `src/atoms/textMeasure.test.tsx` · `src/atoms/NodeLabel.test.tsx` · `src/geometry/nodeSize.test.ts`(도형 14종) · `src/molecules/AutoSizeNode.test.tsx` · Storybook `VISUALIZATION/TextWidth`(브라우저가 잰 실제 폭 ≤ 어림) · `VISUALIZATION/Molecules` AutoSizeNodeFitsContent.
