---
'@centurio1987/bbangto-ui-visualization': patch
---

템플릿의 가지 선 · 입체 연결선 · 생명선도 스타일 가이드의 Edge · Lifeline wrapper 를 거친다(KAN-086).

- SitemapTree · WorkBreakdownStructure 의 가지 선과 IsometricScene 의 입체 연결선은 원형 Edge 와 같은 표시를 단 path 를 직접 그렸고, UMLSequenceDiagram 의 생명선은 파일 안의 제 함수로 그렸다. 원형이 아니라서 가이드 wrapper 를 거치지 않았다. 넷 모두 원형 Edge · Lifeline 의 대리 부품으로 그린다.
- 가지 선 · 입체 연결선 — 끝점은 좌표, 꺾는 점은 경유점으로 넘긴다. 가이드에 Edge wrapper 가 없으면 그림은 예전과 같다. 자식이 부모 바로 밑에 있으면 경로 `d` 에서 꺾는 점이 한 번만 나온다(`M 70 180 L 70 225 L 70 270`, 예전에는 `L 70 225` 가 두 번). 선 모양은 같다.
- UMLSequenceDiagram 생명선 — 머리 상자 위치 · 크기, 점선 끝, 이름 글자, 세 색(머리 면 · 테두리 · 이름)은 예전과 같고 `data-bbangto-viz-lifeline-id` 도 그대로 단다. 머리 모양은 SequenceDiagram 생명선과 같아졌다. 모서리가 각지고(예전 rx 4), 이름이 제목 글꼴(`typography.titleFont`)로 머리 가운데에 놓인다(`dominant-baseline="central"`). 가이드와 상관없이 바뀐다.
- 원형 밖에서 연결선 표시(`data-viz-part="connector"`)나 생명선 표시(`data-bbangto-viz-lifeline`)를 다는 곳이 없다. 템플릿이 다시 달면 정적 검사가 실패한다.
- SitemapTree · WorkBreakdownStructure · IsometricScene 은 `as="group"` 으로 끼워 넣을 때 안 노드 상자를 바깥 registry 에 올리지 않는다. 예전과 같다.

**바뀌는 그림**: 카탈로그 가이드 30종은 Edge · Lifeline wrapper 를 등록하지 않아, 가이드를 골라도 네 템플릿에 새 장식은 붙지 않는다. Provider 없이 · 기본 가이드 · 카탈로그 30종으로 그린 그림을 바꾸기 전과 견주면 가지 선 · 입체 연결선은 같고, UMLSequenceDiagram 의 생명선 머리만 위처럼 바뀐다.

시험: `src/templates/wrapperRouting.test.tsx`(경유 시험의 예외 목록 LOOKALIKE 를 지움 · 원형 밖 표시 정적 검사 · 바꾸기 전 연결선 마크업과 비교 · UML 생명선의 지키는 것과 바뀌는 셋) · `src/templates/edgeLabels.test.tsx` · `src/templates/embedGroup.test.tsx`(Edge 를 쓰게 된 세 템플릿을 덮개에 적음) · Storybook `VISUALIZATION/Templates/Edge Lifeline Wrapper Gate`(Edge · Lifeline wrapper 만 등록한 시험 가이드로 네 템플릿의 선마다 장식이 하나씩 붙는지).
