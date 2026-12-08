---
'@centurio1987/bbangto-ui-visualization': minor
---

시퀀스 메시지 이름과 연결선 위 라벨 다섯 곳이 스타일 가이드의 EdgeLabel wrapper 를 거친다(KAN-090).

- `EdgeLabel` 에 `anchor`(`'center'` · `'top'` · `'right'` · `'bottom'` · `'left'`, 기본 `'center'`)를 더했다. (x, y) 에 상자의 어느 가장자리 가운데를 맞출지 정한다. `'bottom'` 이면 상자 아래 끝 가운데가 (x, y) 에 온다. 기본값으로 그리면 예전과 같은 마크업이 나온다. 타입 `EdgeLabelAnchor` 도 내보낸다.
- SequenceDiagram · UMLSequenceDiagram · CommunicationDiagram 의 메시지 이름, UMLPackageDiagram 의존의 스테레오타입(`data-bbangto-viz-package-dep-stereotype`), BPMNCollaborationDiagram 메시지 흐름의 라벨(`data-bbangto-viz-message-flow-stereotype`)은 `<text>` 를 직접 그려 가이드 wrapper 를 거치지 않았다. 다섯 곳 모두 원형 EdgeLabel 의 대리 부품으로 그린다. 두 표시는 라벨을 감싼 `<g>` 에 단다.
- 놓는 자리 — 시퀀스 둘은 상자 아래 끝을 화살표 위 1px 에, 커뮤니케이션 가로 링크는 상자 아래 끝을 작은 화살표 위 2px 에, 세로 링크는 상자 오른쪽 끝을 화살표 왼쪽 5px 에 둔다. 가이드가 글자 크기 · 여백을 키워도 상자가 화살표 쪽으로 자라지 않는다. 패키지 의존 · 메시지 흐름은 연결선 중점에서 글자 크기의 4분의 1 위에 상자 가운데를 둔다.
- 가이드가 없거나 가이드에 EdgeLabel wrapper 가 없으면 라벨 글자 · 크기 · 색 · 서체는 예전과 같고 바탕을 칠하지 않는다. UMLSequenceDiagram 메시지 이름은 예전처럼 페이지 서체를 물려받는다(`fontFamily="inherit"`).

**바뀌는 그림**: 라벨마다 바탕 없는 `<rect>` 하나가 붙은 `<g data-bbangto-viz-edge-label>` 이 생긴다. 가이드 없이 그린 글자 가운데는 Storybook 에서 잰 값으로 UMLSequenceDiagram 메시지 이름이 1.9px, SequenceDiagram 이 0.5px, BPMN 메시지 흐름이 0.2px 올라가고 나머지는 같다. 가이드를 고르면 그 가이드의 라벨 장식이 붙는다. 카탈로그 30종 가운데 25종은 라벨 밑에 바탕 상자를 깔고(캔버스 색 · 격자 색 등), 패키지 의존 · 메시지 흐름에서는 그 바탕이 점선을 끊는다. 글자 대비는 30종 × 다섯 템플릿 모두 4.5:1 이상이다(가장 낮은 곳 blueprint-technical-01 의 시퀀스 메시지 5.77, 예전 7.02). Provider 없이 · 기본 가이드 · 카탈로그 30종으로 그린 다섯 템플릿의 마크업을 바꾸기 전과 견주면 라벨 밖은 모두 같다.

시험: `src/atoms/edgeLabelAnchor.test.tsx`(기준점마다 상자 · 글자 자리) · `src/templates/edgeLabels.test.tsx`(연결선 라벨 칸 글자가 EdgeLabel 원형 안에 있는지, 가이드 없는 글자 모양) · 카탈로그 `src/messageLabelClearance.test.ts`(30종에서 메시지 이름 상자가 화살표와 겹치지 않음) · Storybook `VISUALIZATION/Templates/Message Label Wrapper Gate`(EdgeLabel wrapper 만 등록한 시험 가이드로 다섯 템플릿의 라벨마다 장식이 하나씩 붙는지, 가이드 없는 글자 높이 차이 2px 안).
