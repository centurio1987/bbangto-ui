---
'@centurio1987/bbangto-ui-visualization': minor
---

템플릿을 남의 그림 안에 끼워 넣고, 바깥 Edge 로 그 안 노드를 잇는다(KAN-080 묶음 3, 상류 이슈 P6).

- `Canvas` 의 `as` — `as="group"` 이면 자기 `<svg>` 대신 바깥 Canvas 안의 `<g data-bbangto-viz-group="<id>" transform="translate(…)">` 를 그린다. viewBox 의 왼쪽 위가 `x` · `y` 에 오도록 옮기기만 하고 크기는 바꾸지 않는다(`width` · `height` · viewBox 크기 · 화살촉 props 는 쓰지 않는다). 안의 Edge 는 바깥 Canvas 의 화살촉 정의를 쓴다. 템플릿 69개가 남은 props 를 Canvas 로 넘기므로 어느 템플릿에나 `as="group"` 을 줄 수 있다. 바깥 Canvas 가 없으면 svg 로 그리고 경고한다. 기본은 `'svg'` 다.
- 템플릿의 정적 함수 `vizBoxes` — 노드와 선을 그리는 템플릿 36개(층별 ArchiMate 셋 · ZenUMLDiagram 도)가 끼워 넣은 그룹 상자(`id`)와 안 노드 상자(`id/노드id`)를 바깥 registry 에 올린다. 그래서 바깥 `<Edge to="flow/pay">` 가 그 노드 테두리에 닿는다. 상자는 템플릿이 Canvas 에 넘기는 노드 목록에서 Canvas 와 같은 함수로 얻는다. 그룹 상자는 viewBox 가 아니라 그린 것(노드 · 경계 · 범례)을 감싸는 상자라, 그룹으로 가는 선이 여백이 아니라 그린 것의 가장자리에서 끝난다. `as` 를 안 주면 올리지 않고, `id` 가 없으면 올리지 않고 경고한다.
- SequenceDiagram · UMLSequenceDiagram 은 참여자 머리 상자를 노드 목록에 올린다(`그룹id/참여자id`). 메시지는 예전처럼 점으로 그린다.
- ArchiMateDiagram 은 층 면 위 글자색을 고르는 훅을 안쪽 부품으로 내렸다. `vizBoxes` 가 템플릿 함수를 렌더 밖에서 부르므로 본체가 훅을 부르지 않아야 한다.
- 노드를 `Edge` 로 잇지 않는 템플릿 32개(차트 · SitemapTree · WorkBreakdownStructure · KanbanBoard · GitGraph · SankeyDiagram · Fishbone · 메타 프레임 셋 등)는 끼워 넣을 수 있지만 상자를 올리지 않는다. 바깥 Edge 로 이으려면 좌표(`{ x, y }`)를 준다.

- `Boundary` 의 선 위 라벨(`labelPlacement="on-line"`, 기본) — 글자 둘레에만 배경색을 두르던 것을, 글자 폭만큼 선을 통째로 끊는 사각형(`data-bbangto-viz-boundary-label-knockout`)으로 바꿨다. 예전에는 글자 사이 빈틈에 대시 조각이 남아 밑줄이 군데군데 그어진 것처럼 보였다. 글자와 경계의 자리는 그대로다. `labelHaloWidth` 는 이제 글자 양옆으로 선을 더 끊는 폭이다.

**바뀌는 그림**: 이름표가 붙은 경계를 그리는 템플릿(C4 다섯 · ArchitectureDiagram · UMLDeploymentDiagram · DataFlowDiagram · UseCaseDiagram · SequenceDiagram 의 조각 · ViewpointFrame)에서 이름표 밑의 선이 끊긴다. 그 밖에는 없다.

시험: `src/templates/embedGroup.test.tsx`(템플릿 69개 끼워 넣기 · 36개의 상자와 바깥 Edge · 다른 템플릿을 돌려줄 때 · id 없음 · as 없음) · Storybook `VISUALIZATION/Embedding` TwoTemplatesLinked(머리 · 템플릿 둘 · 크기 노드 · 바깥 Edge 양 끝이 보이는 테두리에 닿는지 · 한글 라벨) · `VISUALIZATION/Atoms` BoundaryLabelClearance(이름표 폭만큼 선이 끊기는지).
