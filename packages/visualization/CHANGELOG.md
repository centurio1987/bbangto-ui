# @centurio1987/bbangto-ui-visualization

## 2.2.0

### Minor Changes

- 86b3206: 템플릿을 남의 그림 안에 끼워 넣고, 바깥 Edge 로 그 안 노드를 잇는다(KAN-080 묶음 3, 상류 이슈 P6).

  - `Canvas` 의 `as` — `as="group"` 이면 자기 `<svg>` 대신 바깥 Canvas 안의 `<g data-bbangto-viz-group="<id>" transform="translate(…)">` 를 그린다. viewBox 의 왼쪽 위가 `x` · `y` 에 오도록 옮기기만 하고 크기는 바꾸지 않는다(`width` · `height` · viewBox 크기 · 화살촉 props 는 쓰지 않는다). 안의 Edge 는 바깥 Canvas 의 화살촉 정의를 쓴다. 템플릿 69개가 남은 props 를 Canvas 로 넘기므로 어느 템플릿에나 `as="group"` 을 줄 수 있다. 바깥 Canvas 가 없으면 svg 로 그리고 경고한다. 기본은 `'svg'` 다.
  - 템플릿의 정적 함수 `vizBoxes` — 노드와 선을 그리는 템플릿 36개(층별 ArchiMate 셋 · ZenUMLDiagram 도)가 끼워 넣은 그룹 상자(`id`)와 안 노드 상자(`id/노드id`)를 바깥 registry 에 올린다. 그래서 바깥 `<Edge to="flow/pay">` 가 그 노드 테두리에 닿는다. 상자는 템플릿이 Canvas 에 넘기는 노드 목록에서 Canvas 와 같은 함수로 얻는다. 그룹 상자는 viewBox 가 아니라 그린 것(노드 · 경계 · 범례)을 감싸는 상자라, 그룹으로 가는 선이 여백이 아니라 그린 것의 가장자리에서 끝난다. `as` 를 안 주면 올리지 않고, `id` 가 없으면 올리지 않고 경고한다.
  - SequenceDiagram · UMLSequenceDiagram 은 참여자 머리 상자를 노드 목록에 올린다(`그룹id/참여자id`). 메시지는 예전처럼 점으로 그린다.
  - ArchiMateDiagram 은 층 면 위 글자색을 고르는 훅을 안쪽 부품으로 내렸다. `vizBoxes` 가 템플릿 함수를 렌더 밖에서 부르므로 본체가 훅을 부르지 않아야 한다.
  - 노드를 `Edge` 로 잇지 않는 템플릿 32개(차트 · SitemapTree · WorkBreakdownStructure · KanbanBoard · GitGraph · SankeyDiagram · Fishbone · 메타 프레임 셋 등)는 끼워 넣을 수 있지만 상자를 올리지 않는다. 바깥 Edge 로 이으려면 좌표(`{ x, y }`)를 준다.

  - `Boundary` 의 선 위 라벨(`labelPlacement="on-line"`, 기본) — 글자 둘레에만 배경색을 두르던 것을, 글자 폭만큼 선을 통째로 끊는 사각형(`data-bbangto-viz-boundary-label-knockout`)으로 바꿨다. 예전에는 글자 사이 빈틈에 대시 조각이 남아 밑줄이 군데군데 그어진 것처럼 보였다. 글자와 경계의 자리는 그대로다. `labelHaloWidth` 는 이제 글자 양옆으로 선을 더 끊는 폭이다.

  **바뀌는 그림**: 이름표가 붙은 경계를 그리는 템플릿(C4 다섯 · ArchitectureDiagram · UMLDeploymentDiagram · DataFlowDiagram · UseCaseDiagram · SequenceDiagram 의 조각 · ViewpointFrame)에서 이름표 밑의 선이 끊긴다. 그 밖에는 없다.

  시험: `src/templates/embedGroup.test.tsx`(템플릿 69개 끼워 넣기 · 36개의 상자와 바깥 Edge · 다른 템플릿을 돌려줄 때 · id 없음 · as 없음) · Storybook `VISUALIZATION/Embedding` TwoTemplatesLinked(머리 · 템플릿 둘 · 크기 노드 · 바깥 Edge 양 끝이 보이는 테두리에 닿는지 · 한글 라벨) · `VISUALIZATION/Atoms` BoundaryLabelClearance(이름표 폭만큼 선이 끊기는지).

- bbb321c: 템플릿 · 패턴 · 분자 · Edge 가 그리는 원형도 스타일 가이드의 wrapper 를 거친다(KAN-080 묶음 2, 상류 이슈 P5).

  - 대리 부품 — `src/internal/parts/<원형>.tsx` 39개를 두었다. atoms · molecules 의 공개 컴포넌트에서 Canvas(그림 바탕) · Markers(화살촉 정의)를 뺀 전부다. 대리 부품은 `useVizWrapperComponent(이름, 원형)` 으로 가이드에 등록된 wrapper 를 찾아 같은 props 와 ref 로 그리고, 없으면 원형을 그린다. 원형의 정적 함수 `vizBoxes` 도 그대로 보인다. 템플릿 · 패턴 · 분자 · Edge 80개 파일이 원형을 이 대리 부품에서 가져온다. 원형 export 는 그대로라, 원형을 직접 쓰는 코드는 예전처럼 wrapper 를 거치지 않는다. 대리 부품은 원형 하나에 파일 하나다. 한 모듈에 모으면 분자 → 그 모듈 → 분자의 import 고리를 번들 분할이 한 덩어리로 묶어 BarChart 하나를 가져가도 분자 전부가 따라왔다(60357B, 상한 13824B). 지금 BarChart 는 10870B 다.
  - 가이드에 wrapper 가 없으면 그림은 글자까지 예전과 같다(재료 89건을 Provider 없이 · wrapper 없는 가이드 안에서 견줌).
  - 가지 선 · 입체 연결선 · 생명선 — SitemapTree · WorkBreakdownStructure 의 가지 선, IsometricScene 의 입체 연결선, UMLSequenceDiagram 의 생명선도 원형 Edge · Lifeline 으로 그려 가이드의 wrapper 를 거친다(KAN-086, `kan-086-edge-lifeline-in-templates.md`).
  - 메시지 · 의존 · 메시지 흐름 라벨 — SequenceDiagram · UMLSequenceDiagram · CommunicationDiagram 의 메시지 이름, UMLPackageDiagram 의존의 스테레오타입, BPMNCollaborationDiagram 메시지 흐름의 라벨도 원형 EdgeLabel 로 그려 가이드의 EdgeLabel wrapper 를 거친다(KAN-090, `kan-090-message-labels-in-templates.md`).
  - 카탈로그 Tag wrapper — 원형 Tag 는 label 을 이미 `[label]` 로 감싸 그린다. blueprint-technical-01 · ink-line-duotone-01 의 Tag wrapper 가 label 에 괄호를 한 번 더 붙여 `[[PERSON]]` 처럼 겹쳤다. 덧붙이던 괄호를 지웠다.
  - 카탈로그 Node wrapper 의 바탕 받침 — 실 노드 밑에 그림자 · 고스트 · 얼룩을 까는 가이드 11종(blueprint-technical · colorful-flat · bauhaus-geometric · riso-print · glitch-duotone · neobrutalist · memphis-pattern · dopamine-max · bento-stat · organic-blob · ukiyoe-flat)이 장식과 실 노드 사이에 같은 도형을 캔버스 바탕색으로 한 번 더 깐다(`data-viz-wrapper-underlay`, aria-hidden). C4Box(c4 bgTint 알파 0.02~0.05) · ArchiMate(fill-opacity)처럼 면이 반투명한 노드에서 장식이 면을 뚫고 비쳐, colorful-flat · bauhaus-geometric · neobrutalist · memphis-pattern 의 C4 상자 글자 대비가 12.7~15.6 에서 1.0~1.4 로 떨어졌다. 받침이 있으면 장식은 노드 밖으로 비어져 나온 곳만 보인다. 받침은 `isolation: isolate` 로 따로 섞어 riso-print 의 `mix-blend-mode: multiply` 가 받침을 장식과 섞지 못하게 한다.

  **바뀌는 그림**: 가이드를 고른 그림에서 템플릿 · 분자의 노드 · 태그 · 연결선 라벨에 그 가이드의 장식이 붙는다(예: blueprint 는 노드 뒤 4px 어긋난 점선 윤곽과 대문자 태그 `[CONTAINER]`). 템플릿 노드 뿌리가 여럿으로 늘 수 있다 — 고스트 · 그림자 · 받침도 원형 Node 라 `[data-bbangto-viz-node]` 로 세면 함께 잡힌다. 템플릿이 그린 노드만 세려면 `:not([data-viz-wrapper-ghost]):not([data-viz-wrapper-underlay])` 처럼 wrapper 표시를 뺀다(Storybook `_wrapperDecor.ts`). 받침이 있는 11종에서 반투명한 노드 안은 캔버스 바탕 위의 그 면이 되어, 그 밑에 있던 격자 · 경계 면이 노드 안에서는 보이지 않는다. neon-gradient-dark-01 은 Node wrapper 가 면을 그라데이션으로 바꿔 Flowchart · Architecture 노드 글자 대비가 7.05 에서 4.28 로 내려간다(가이드가 고른 색이라 그대로 두었다).

  시험: `src/templates/wrapperRouting.test.tsx`(재료 89건 — 그려진 원형 수와 wrapper 를 거친 수 · 덮개 · 정적 검사) · `src/internal/parts/parts.test.tsx` · 카탈로그 `src/wrapperText.test.ts`(Tag 괄호 한 겹) · `src/wrapperUnderlay.test.ts`(밑에 까는 장식이 있으면 받침이 하나, 장식 뒤 · 실 노드 앞, 같은 도형, 불투명).

- ebf1b59: 한글 · 한자 · 가나 글자 폭을 1em 으로 세고, 내용으로 크기를 정하는 노드를 더한다(KAN-080 묶음 1, 상류 이슈 P10).

  - 글자 폭 — 폭을 세는 곳을 `geometry/text.ts` 하나로 모았다. `textWidth` 는 U+1100 이상(한글 · 한자 · 가나 · 기호)을 1em, 그 밖을 비례 0.55em · 고정폭 0.6em 으로 센다. `estimateWidth` · `wrapText` · `truncateText` 가 이를 부르고, `EdgeLabel` 의 `labelTextWidth` · `MilestoneMarker` 배지 · `GeoMap` 핀 칩도 이 함수를 쓴다. 예전에는 모든 글자를 0.55em 으로 세어 한글 노드 글자가 상자를 넘었다. `wrapText` 는 폭을 넘는 어절에 전각 글자가 있으면(공백 없는 한글 어절) 글자 단위로 나눈다. 라틴 어절은 예전처럼 나누지 않는다.
  - 측정기 주입 — `VisualizationStyleGuideProvider` 가 `measureText`(타입 `TextMeasurer`)를 받는다. 주면 `NodeLabel` 의 줄바꿈 · 말줄임, `EdgeLabel` 바탕 폭, `Edge` 끝 라벨 자리가 그 값을 쓴다. 측정기는 잴 글 · 글자 크기 · 고정폭 여부 · 굵기를 받는다. 안 주면 위 어림이다. 훅 `useTextMeasurer` 와 폭 함수를 받는 `wrapTextBy` · `truncateTextBy` 를 함께 낸다.
  - 내용 기반 크기 — `autoNodeSize({ title, subtitle, shape, width?, maxWidth?, padding?, … })` 가 도형의 안쪽 상자(`contentBox`)가 글 덩어리를 사방 같은 여백으로 담는 겉 크기를 낸다. 폭을 주면 높이만 정한다. 분자 `AutoSizeNode` 는 width · height 를 받지 않고 이 함수로 크기를 정한다.
  - Canvas registry — 직접 자식의 타입에 정적 함수 `vizBoxes(props, ctx)`(타입 `VizBoxesFn`)가 붙어 있으면 그 상자를 registry 에 올린다. `data` 를 준 Canvas 도 이 상자를 더한다. 그래서 `AutoSizeNode` 를 `Edge` 로 이을 수 있다. 정적 함수가 없는 자식은 예전 그대로다.
  - `NodeLabel` — 높이를 주었을 때 「뒤쪽 글자가 빠졌다」를 빈칸을 빼고 견준다. 글자 단위로 나눈 한글 어절에 말줄임이 잘못 붙던 것을 막는다.

  **바뀌는 그림**: 한글 · 한자 · 가나가 든 노드 글자는 줄이 더 일찍 나뉘고, 공백 없는 긴 한글 어절도 줄을 바꾼다. 한글 이름의 배포 노드(UML · C4)는 최소 폭이 1em 남짓 넓어진다. 타임라인 기간 배지는 라틴 기간에서 좁아진다(예: 4글자 52→45). 라틴 글을 말줄임할 때 말줄임표를 1em 으로 세어 한 글자 일찍 자른다(Storybook `Atoms/Node Label Modes`: `This is a very …` → `This is a very…`). visualization README 「원하는 것이 없을 때」 예제(`DecisionSketch`)의 「예산이 1억을 넘는가」는 두 줄로 나뉜다. 연결선 라벨 바탕 폭은 그대로다.

  시험: `src/geometry/text.test.ts`(폭 · 줄바꿈 · 정적 검사 — text.ts 밖의 「글자 수 × 상수」) · `src/atoms/textMeasure.test.tsx` · `src/atoms/NodeLabel.test.tsx` · `src/geometry/nodeSize.test.ts`(도형 14종) · `src/molecules/AutoSizeNode.test.tsx` · Storybook `VISUALIZATION/TextWidth`(브라우저가 잰 실제 폭 ≤ 어림) · `VISUALIZATION/Molecules` AutoSizeNodeFitsContent.

- a1e7c80: 배치 도식 보강 — 노드 중첩 · 종류 · artifact, C4 Deployment, C4 컨테이너 모양, 토폴로지 링크 라벨(KAN-082.3).

  - `UMLDeploymentDiagram` — 노드가 `parent`(품는 노드 id) · `kind`(`device` · `executionEnvironment` → «device» · «executionEnvironment») · `stereotype` · `artifacts`(노드 위 파일 이름, 문서 모양 칩)를 받는다. 부모를 자식보다 먼저 그리고 자식이 있는 노드의 이름은 위쪽에 둔다. 좌표는 데이터가 준 그대로다(자동 배치 없음).
  - `C4DeploymentDiagram` — 새 템플릿. 배포 노드(`nodes` — `technology` · `parent` 중첩 · `instances` 「×N」) 위에 컨테이너 인스턴스(`containers` — 올라간 노드 `node`)를 놓고, 관계는 다른 C4 도식과 같다(「설명」 아래 「[기술]」, `kind` · 범례). 유형 축에서는 VT-104(배포 도식)의 별칭 「C4 deployment」로 찾힌다 — 유형 수는 87 그대로다.
  - C4 컨테이너 — `shape: 'database' | 'queue'` 면 DatabaseNode · QueueNode 모양으로 그린다(`C4ContainerShape`). 비우면 지금 C4 상자 그대로다.
  - `NetworkTopology` — 링크가 `label` · `labelOffset` 을 받아 선 가운데에 그린다.
  - 배포 도식 두 템플릿(`UMLDeploymentDiagram` · `C4DeploymentDiagram`)은 그리기 전에 상자를 맞춘다. 좌표는 데이터가 준 그대로이고, 자식(C4 는 올라간 컨테이너 포함)이 부모 밖으로 나가거나 부모의 이름 · 스테레오타입 · 기술 글자 띠 안으로 들어오면 부모 상자가 자식을 여백과 함께 담도록 커진다. artifact 칩은 자식 아래에 놓이고, 상자 폭은 이름 · 칩 · 인스턴스 수(×N) 글자보다 좁아지지 않으며, 긴 이름은 줄 수를 자르지 않고 다 그린다. 데이터가 이미 맞으면 상자는 그대로다. 형제 상자끼리 겹치는 것은 옮기지 않는다(KAN-082.3 검토 2번).

  **바뀌는 그림**: 새 칸을 안 쓰면 그대로다. 다만 자식이 있는 UML 배포 노드의 스테레오타입 · 이름은 큐브 윗면 모서리 선에 걸치지 않도록 7 · 6 아래로 내려 그린다.

  시험: `src/templates/deployment.test.tsx` · `src/geometry/nesting.test.ts` · `src/typeMeta/registry.test.ts`(템플릿 69 · export 88) · Storybook `Templates/Diagram Examples` 의 배포 · 런타임 짝 · `Templates/G2` 의 「좌표가 어긋난 데이터」 두 예시.

- b2836cf: 관계선 라벨을 그린다 — 템플릿이 데이터로 받고도 버리던 라벨 칸이 그림에 나온다(KAN-082.1, 상류 이슈 P7 · P8 · P11 ②).

  - `Edge` — `label` 을 그린 경로의 가운데(경로를 따라 잰 길이의 절반)에 `EdgeLabel` 바탕과 함께 그린다. 예전에는 받고 버렸다. `fromLabel` · `toLabel` 을 새로 받아 선 양 끝 근처(가로선은 위, 세로선은 왼쪽)에 그리고, `labelFontSize` 로 글자 크기를, `labelOffset: { x, y }` 로 가운데 라벨 위치를 고른다(타입 `EdgeLabelOffset`).
  - 템플릿 — 아키텍처 · 블록 · BPMN 둘 · C4 다섯 · ER · Flowchart · State · UML 컴포넌트 · 배포 · Class 가 라벨 칸을 넘긴다. C4 관계선은 「설명 [기술]」 한 줄이다. 이 템플릿들의 관계 데이터는 `labelOffset` 도 받는다(라벨을 따로 그리는 C4SystemLandscapeDiagram · BPMN 메시지 흐름도 같다).
  - ClassDiagram — 클래스 `stereotype` 을 «…» 로, 관계 이름과 양 끝 다중성(`fromLabel` · `toLabel`)을 그린다. 포함 · 집합은 전체 쪽(`from`)에 마름모만 붙고 부분 쪽 화살촉이 없어졌다.
  - Flowchart — 선 데이터가 붙을 변(`fromSide` · `toSide`)과 꺾는 점(`waypoints`)을 받는다. 돌아가는 선을 정방향 선과 겹치지 않게 그릴 수 있다(KAN-082.1 검토).
  - `EdgeLabel` — 바탕 상자 크기를 재는 `edgeLabelBox` 를 함께 낸다. 라벨 글에 줄바꿈(`\n`)이 있으면 줄마다 그린다. C4 관계선 글은 「설명」 아래 「[기술]」 두 줄이다(KAN-082.1 검토에서 고름).
  - 마커 — 모든 마커가 `orient="auto-start-reverse"` 다. 시작 끝(markerStart)의 마름모 · ER 카디널리티가 노드 안에 그려지던 것을 노드 바깥으로 고쳤다. 화살촉 기준점(refX)을 그린 끝에 맞추고, 선 끝은 노드 테두리 굵기 2.5 까지 그 바깥에 오게 했다 — 화살촉이 노드 테두리를 파고들지 않는다. ER 까마귀발(many · oneOrMany · zeroOrMany)은 갈래가 엔티티 쪽으로 벌어지게 바로잡았다(예전에는 반대로 벌어져 화살촉처럼 보였다).

  **바뀌는 그림**: 이 칸들을 채워 두었던 소비자는 새 버전에서 그 글자가 그림에 나타난다. 포함 · 집합 관계의 부분 쪽 화살촉이 사라진다. 선 끝이 노드 테두리에서 0.5 안팎 더 떨어지고 화살촉이 끝에 딱 맞는다. ER 시작 쪽 카디널리티가 엔티티 바깥으로 나오고 까마귀발 방향이 바뀐다. 이미 라벨을 따로 그리던 템플릿(DataFlowDiagram · C4DynamicDiagram · C4SystemLandscapeDiagram 등)은 자리가 그대로다.

  시험: `src/templates/edgeLabels.test.tsx`(Edge 를 쓰는 템플릿 33개 서버 렌더) · `src/geometry/routing.test.ts`(가운데 · 끝 라벨 자리) · Storybook `VISUALIZATION/Atoms` EdgeLabelAtMidpoint · `Templates/G3` ClassDiagramDeclaredFields · `Templates/Diagram Examples`.

- 69342ea: 객체 도식 · 커뮤니케이션 도식과 ClassBox 빈 칸 숨기기(KAN-082.4, 상류 이슈 P9).

  - `ClassBox` — 속성 · 연산이 빈 칸은 그리지 않고 그 높이를 이름 칸이 가진다(UML 칸 억제). 예전처럼 늘 세 칸을 그리려면 `showEmptyCompartments`. 객체 도식용으로 `nameUnderline`(이름 밑줄)을 더했다.
  - `ObjectDiagram` — 새 템플릿. 인스턴스(`objects` — `name` · `classifier` · `slots`)를 밑줄 친 「이름 : 클래스」와 「속성 = 값」 칸으로, 링크(`links`)를 화살촉 없는 선과 이름 · 역할 이름으로 그린다. 유형 축에서 VT-101 의 별칭 object diagram 으로 찾힌다.
  - `CommunicationDiagram` — 새 템플릿. 객체 사이 링크 위에 번호 메시지(`order` · `label` · `direction: 'forward' | 'backward'`)와 방향 화살표를 단다. 유형 축에서 VT-108 의 별칭 communication 으로 찾힌다.

  **바뀌는 그림**: ClassDiagram · C4CodeDiagram · SysMLBlockDiagram 에서 속성이나 연산을 비운 상자는 그 칸이 사라지고 이름 칸이 커진다. 예전 모양은 `showEmptyCompartments`(ClassBox 를 직접 쓸 때)로 돌린다.

  유형 수는 87 그대로다(export 90 · 템플릿 71). 시험: `src/molecules/ClassBox.test.tsx` · `src/templates/objectDiagram.test.tsx` · `src/templates/communicationDiagram.test.tsx` · Storybook `Templates/G3` ObjectDiagramSnapshot · `Templates/Diagram Examples` CheckoutAsSequence · CheckoutAsCommunication.

- 0cab764: 화살표 종류와 범례 — 한 도식에 뜻이 다른 화살표를 섞으면 선 모양으로 갈리고 범례 한 줄로 그 뜻을 읽는다(KAN-082.2, 상류 이슈 P11 ①).

  - `RELATION_KINDS` — 관계선의 뜻 열 가지(호출 · 비동기 메시지 · 데이터 이동 · 제어 흐름 · 배치 · 네트워크 연결 · 의존 · 상속 · 포함 · 집합). `RELATION_LINE_STYLES` 가 종류마다 대시와 양 끝 화살촉을 정하고(열 가지가 모두 다르다, 실선은 `none` 으로 고정), `RELATION_KIND_NAMES` 가 범례 이름이다. `relationEdgeProps(kind)` 는 Edge 에 넘길 속성과 공개 훅 `data-bbangto-viz-relation-kind` 를 낸다.
  - `LegendBlock` — 관계선 범례 molecule. 견본 선을 Edge 로 그려 템플릿 선과 같은 매핑을 읽는다. `legendBlockSize` · `relationLegendBox` 로 템플릿이 범례를 놓는다.
  - 템플릿 — C4 다섯(컨텍스트 · 컨테이너 · 컴포넌트 · 코드 · 시스템 지형) · UMLComponentDiagram · UMLDeploymentDiagram · ArchitectureDiagram · NetworkTopology 의 관계 데이터가 `kind` 를 받는다(템플릿마다 쓰는 종류만 — `C4RelationKind` · `UMLComponentRelationKind` · `UMLDeploymentRelationKind` · `ArchRelationKind` · `TopologyLinkKind`). 쓰인 종류가 둘 이상이면 노드 아래에 범례를 붙이고, 데이터 `legend` 로 위치 · 이름을 바꾸거나 `false` 로 끈다. 자동 viewBox 를 쓰는 템플릿은 범례까지 담도록 넓어진다.
  - 상류 이슈 P11 ① — `classRelationshipLineStyle`(ClassDiagram 관계 매핑) · `erCardinalityMarker`(ERDiagram 카디널리티 마커)를 낸다. 두 템플릿이 그것을 쓴다.
  - `EdgeLabel` — 바탕 상자 폭이 한글 · 한자 · 가나를 1em 으로 어림한다(예전에는 모든 글자 0.6em 이라 한글 라벨 양 끝에 선이 비쳤다).

  **바뀌는 그림**: `kind` 를 안 적은 관계는 그대로다. 한글 선 라벨의 바탕 상자가 글자 폭만큼 넓어진다.

  시험: `src/atoms/relationKind.test.tsx`(목록 · 매핑 · 템플릿 아홉의 견본 선 = 템플릿 선) · Storybook `VISUALIZATION/Molecules` LegendBlockAllKinds · `Templates/Diagram Examples` RuntimeMixedArrowsWithLegend.

- da5a38f: SEI Views and Beyond 프레임 `ViewsAndBeyondFrame` 을 더한다(KAN-082.5).

  - Module(코드 구조) · Component-and-Connector(런타임 구조) · Allocation(물리 배치 · 팀 배치) 세 영역을 가로로 놓는다. 영역마다 `slots` 의 중첩 도식을 먼저, 없으면 `data` 불릿을 그린다(Kruchten4Plus1View 와 같은 쓰는 법).
  - 유형이 아니라 다른 도식을 담는 조합 프레임이라 유형 축(registry)에는 넣지 않는다 — Kruchten4Plus1View · ViewpointFrame 과 같다. 유형 수는 87 그대로다.

  시험: `src/templates/viewsAndBeyond.test.tsx` · `src/typeMeta/registry.test.ts`(allowlist 4) · Storybook `Templates/G6-MetaFrames` ViewsAndBeyondSEI.

- 56e0f1c: 진한 면(도형 선 색 `shape.stroke` 로 칠한 면) 위 글자색을 낸다 — `--bbangto-viz-on-shape-stroke`(KAN-083).

  - tokens — `VisualizationFoundation.on.shape.stroke`(선택). 가이드가 진한 면 위 글자색을 직접 적는 칸이다.
  - visualization — `deriveOnInk` 가 `shape.stroke` 면의 글자색을 계산해 `--bbangto-viz-on-shape-stroke` 로 낸다. 면 위 글자는 `vvar('on', 'shape', 'stroke')` 를 쓴다. 계산 규칙은 다른 면과 같다(`on.ink` → 가이드 글자색 넷 → 검정 · 흰색, 4.5:1).
  - visualization-style-guide-catalog — terminal-ascii · neon-gradient-dark 의 Node 래퍼가 넘겨받은 `fill` 을 따른다. 넘기지 않으면 지금처럼 무채움 · 그라디언트다. neon 은 node 종류 면(`vvar('node', kind, 'fill')` 이나 그 대표 hex)을 넘겨도 그라디언트다. 템플릿은 래퍼를 거치지 않고 쇼케이스는 node 대표색만 넘기므로 카탈로그 그림은 바뀌지 않는다.

  Storybook `VISUALIZATION/Templates/Node Wrapper Fill Gate` 가 가이드 30종의 Node 래퍼에 fill · stroke 를 넘겨 계산값을 재고, 진한 면 글자의 대비를 preset 전부에서 잰다.

- ed167f1: 시퀀스 메시지 이름과 연결선 위 라벨 다섯 곳이 스타일 가이드의 EdgeLabel wrapper 를 거친다(KAN-090).

  - `EdgeLabel` 에 `anchor`(`'center'` · `'top'` · `'right'` · `'bottom'` · `'left'`, 기본 `'center'`)를 더했다. (x, y) 에 상자의 어느 가장자리 가운데를 맞출지 정한다. `'bottom'` 이면 상자 아래 끝 가운데가 (x, y) 에 온다. 기본값으로 그리면 예전과 같은 마크업이 나온다. 타입 `EdgeLabelAnchor` 도 내보낸다.
  - SequenceDiagram · UMLSequenceDiagram · CommunicationDiagram 의 메시지 이름, UMLPackageDiagram 의존의 스테레오타입(`data-bbangto-viz-package-dep-stereotype`), BPMNCollaborationDiagram 메시지 흐름의 라벨(`data-bbangto-viz-message-flow-stereotype`)은 `<text>` 를 직접 그려 가이드 wrapper 를 거치지 않았다. 다섯 곳 모두 원형 EdgeLabel 의 대리 부품으로 그린다. 두 표시는 라벨을 감싼 `<g>` 에 단다.
  - 놓는 자리 — 시퀀스 둘은 상자 아래 끝을 화살표 위 1px 에, 커뮤니케이션 가로 링크는 상자 아래 끝을 작은 화살표 위 2px 에, 세로 링크는 상자 오른쪽 끝을 화살표 왼쪽 5px 에 둔다. 가이드가 글자 크기 · 여백을 키워도 상자가 화살표 쪽으로 자라지 않는다. 패키지 의존 · 메시지 흐름은 연결선 중점에서 글자 크기의 4분의 1 위에 상자 가운데를 둔다.
  - 가이드가 없거나 가이드에 EdgeLabel wrapper 가 없으면 라벨 글자 · 크기 · 색 · 서체는 예전과 같고 바탕을 칠하지 않는다. UMLSequenceDiagram 메시지 이름은 예전처럼 페이지 서체를 물려받는다(`fontFamily="inherit"`).

  **바뀌는 그림**: 라벨마다 바탕 없는 `<rect>` 하나가 붙은 `<g data-bbangto-viz-edge-label>` 이 생긴다. 가이드 없이 그린 글자 가운데는 Storybook 에서 잰 값으로 UMLSequenceDiagram 메시지 이름이 1.9px, SequenceDiagram 이 0.5px, BPMN 메시지 흐름이 0.2px 올라가고 나머지는 같다. 가이드를 고르면 그 가이드의 라벨 장식이 붙는다. 카탈로그 30종 가운데 25종은 라벨 밑에 바탕 상자를 깔고(캔버스 색 · 격자 색 등), 패키지 의존 · 메시지 흐름에서는 그 바탕이 점선을 끊는다. 글자 대비는 30종 × 다섯 템플릿 모두 4.5:1 이상이다(가장 낮은 곳 blueprint-technical-01 의 시퀀스 메시지 5.77, 예전 7.02). Provider 없이 · 기본 가이드 · 카탈로그 30종으로 그린 다섯 템플릿의 마크업을 바꾸기 전과 견주면 라벨 밖은 모두 같다.

  시험: `src/atoms/edgeLabelAnchor.test.tsx`(기준점마다 상자 · 글자 자리) · `src/templates/edgeLabels.test.tsx`(연결선 라벨 칸 글자가 EdgeLabel 원형 안에 있는지, 가이드 없는 글자 모양) · 카탈로그 `src/messageLabelClearance.test.ts`(30종에서 메시지 이름 상자가 화살표와 겹치지 않음) · Storybook `VISUALIZATION/Templates/Message Label Wrapper Gate`(EdgeLabel wrapper 만 등록한 시험 가이드로 다섯 템플릿의 라벨마다 장식이 하나씩 붙는지, 가이드 없는 글자 높이 차이 2px 안).

### Patch Changes

- b3cec2e: 번호 배지 · 이정표 표시 · VS 구분선의 진한 면 글자가 `--bbangto-viz-on-shape-stroke` 를 읽는다(KAN-084).

  - `IndexBadge` · `MilestoneMarker` · `VsDivider` 는 도형 선 색(`shape.stroke`)으로 칠한 면 위 글자색을 그 자리에서 따로 계산했다. 그래서 가이드가 `on.shape.stroke` 에 진한 면 글자색을 적어도 세 부품만 다른 색이었다. 이제 다른 부품과 같은 `vvar('on', 'shape', 'stroke')` 를 쓴다.
  - 색을 넘긴 경우(`fill` · `textFill`)는 그대로다.

  **바뀌는 그림**: 가이드가 `on.shape.stroke` 를 적지 않으면 그대로다 — 변수는 같은 규칙(`on.ink` → 가이드 글자색 넷 → 검정 · 흰색, 4.5:1)으로 계산한 값이다. 적은 가이드에서는 세 부품 글자가 그 색이 된다.

  시험: `src/atoms/onShapeStrokeInk.test.tsx` · Storybook `VISUALIZATION/Atoms` 의 「Strong Face Ink Follows Guide」.

- 7413321: 템플릿의 가지 선 · 입체 연결선 · 생명선도 스타일 가이드의 Edge · Lifeline wrapper 를 거친다(KAN-086).

  - SitemapTree · WorkBreakdownStructure 의 가지 선과 IsometricScene 의 입체 연결선은 원형 Edge 와 같은 표시를 단 path 를 직접 그렸고, UMLSequenceDiagram 의 생명선은 파일 안의 제 함수로 그렸다. 원형이 아니라서 가이드 wrapper 를 거치지 않았다. 넷 모두 원형 Edge · Lifeline 의 대리 부품으로 그린다.
  - 가지 선 · 입체 연결선 — 끝점은 좌표, 꺾는 점은 경유점으로 넘긴다. 가이드에 Edge wrapper 가 없으면 그림은 예전과 같다. 자식이 부모 바로 밑에 있으면 경로 `d` 에서 꺾는 점이 한 번만 나온다(`M 70 180 L 70 225 L 70 270`, 예전에는 `L 70 225` 가 두 번). 선 모양은 같다.
  - UMLSequenceDiagram 생명선 — 머리 상자 위치 · 크기, 점선 끝, 이름 글자, 세 색(머리 면 · 테두리 · 이름)은 예전과 같고 `data-bbangto-viz-lifeline-id` 도 그대로 단다. 머리 모양은 SequenceDiagram 생명선과 같아졌다. 모서리가 각지고(예전 rx 4), 이름이 제목 글꼴(`typography.titleFont`)로 머리 가운데에 놓인다(`dominant-baseline="central"`). 가이드와 상관없이 바뀐다.
  - 원형 밖에서 연결선 표시(`data-viz-part="connector"`)나 생명선 표시(`data-bbangto-viz-lifeline`)를 다는 곳이 없다. 템플릿이 다시 달면 정적 검사가 실패한다.
  - SitemapTree · WorkBreakdownStructure · IsometricScene 은 `as="group"` 으로 끼워 넣을 때 안 노드 상자를 바깥 registry 에 올리지 않는다. 예전과 같다.

  **바뀌는 그림**: 카탈로그 가이드 30종은 Edge · Lifeline wrapper 를 등록하지 않아, 가이드를 골라도 네 템플릿에 새 장식은 붙지 않는다. Provider 없이 · 기본 가이드 · 카탈로그 30종으로 그린 그림을 바꾸기 전과 견주면 가지 선 · 입체 연결선은 같고, UMLSequenceDiagram 의 생명선 머리만 위처럼 바뀐다.

  시험: `src/templates/wrapperRouting.test.tsx`(경유 시험의 예외 목록 LOOKALIKE 를 지움 · 원형 밖 표시 정적 검사 · 바꾸기 전 연결선 마크업과 비교 · UML 생명선의 지키는 것과 바뀌는 셋) · `src/templates/edgeLabels.test.tsx` · `src/templates/embedGroup.test.tsx`(Edge 를 쓰게 된 세 템플릿을 덮개에 적음) · Storybook `VISUALIZATION/Templates/Edge Lifeline Wrapper Gate`(Edge · Lifeline wrapper 만 등록한 시험 가이드로 네 템플릿의 선마다 장식이 하나씩 붙는지).

- Updated dependencies [56e0f1c]
- Updated dependencies [87ce7cb]
- Updated dependencies [5f276cb]
  - @centurio1987/bbangto-ui-tokens@2.1.0

## 2.1.0

### Minor Changes

- 8eee38f: 런타임에만 `<head>` 에 들어가던 스타일시트를 `{ id, css }` 목록으로 낸다 — 서버 문자열 렌더(`renderToStaticMarkup`)로 칠해진 정적 HTML 을 만들 수 있다(KAN-081).

  서버 렌더는 insertion effect · effect 를 돌리지 않아 계약 · 모티프 시트가 안 들어가고, 그래서 도형이 브라우저 기본값(검정)으로 그려졌다. 이제 소비자가 목록을 `<style id={id}>{css}</style>` 로 직접 깐다.

  - core — `coreStaticStyles()` · `MOTION_STYLE_ID` · `StaticStyle`
  - visualization — `vizStaticStyles()`(감속 → 계약 순) · `VIZ_CONTRACT_STYLE_ID` · `VIZ_REDUCED_MOTION_STYLE_ID` · `StaticStyle`
  - style-guide-catalog — `motifStylesOf(styleGuide)`
  - visualization-style-guide-catalog — `vizMotifStylesOf(vizStyleGuide)`

  런타임 동작은 바뀌지 않는다. 훅이 같은 상수를 읽어 주입하고, 주입되는 `<style id>` 와 내용도 그대로다. Storybook 테스트가 카탈로그 전 preset 을 그려 런타임이 넣은 시트 72개가 목록과 같은지 확인한다.

## 2.0.0

### Major Changes

- e91c759: 스타일 가이드 토큰 중 그림에 쓰이지 않던 것을 잇거나 지운다(KAN-069).

  `VisualizationFoundation` 의 잎 86개 중 36개를 그림 코드가 읽지 않았다. 가이드가 값을 적어도 그림이 바뀌지 않았다.
  쓰일 자리가 있는 8개는 잇고, 없는 28개는 지운다.

  ### 바뀐 그림 — 이은 토큰

  - 경계(`Boundary`)가 `boundary.dashPattern`·`width`·`radius` 를 따른다. 지금까지는 모든 가이드에서 `'8 6'`·1.5·8 로 그렸다.
    카탈로그 가이드 29개(블루프린트 제외)의 경계선이 바뀌고, 실선을 정한 넷(iso-color-block·swiss-systematic·bauhaus-geometric·
    neobrutalist)은 실선이 된다. 표준 표기 템플릿 안의 경계도 따른다. `strokeWidth`·`dashPattern`·`radius` prop 이 덮는다.
    대시는 계약 스타일시트가 내부 훅 `data-viz-part="boundary"` 에 건다.
  - `C4Box` 테두리 두께가 `c4.l1~l3.borderWidth` 를 따른다(지금까지 3·2·1.4 고정).
  - `Canvas` 의 `markerSize` 기본값이 `edge.marker.size` 다(지금까지 8 고정, 카탈로그 값은 5~9).
  - `GridLayer` 의 `gridUnit` 기본값이 `canvas.gridUnit` 이다(카탈로그는 모두 8 이라 그림은 그대로다).

  Provider 밖에서는 base 값을 쓰고, 그 값은 지금까지의 상수와 같다.

  ### 지운 필드 — tokens · visualization

  `VisualizationFoundation` 과 `VizNodeSemanticStyle`(visualization 의 `NodeSemanticStyle`)에서 지웠다. `baseVisualizationFoundation`
  도 같은 모양이 된다. 자기 가이드에 적어 두었다면 지운다.

  | 지운 필드                                       | 대신                                                                                               |
  | ----------------------------------------------- | -------------------------------------------------------------------------------------------------- |
  | `node.<kind>.tagColor`                          | 노드 글자색은 면마다 계산된다(`--bbangto-viz-on-node-<kind>-fill`). 정하려면 `on.node.<kind>.fill` |
  | `c4.l1~l3.labelColor`                           | C4 글자색도 면마다 계산된다(`--bbangto-viz-on-c4-l1-bg-tint` 등). 정하려면 `on.c4.l1.bgTint` 등    |
  | `node.<kind>.glyph` · `node.external.dashed`    | 없다. 아이콘과 외부 노드 대시는 의미 노드 컴포넌트가 종류마다 정한다                               |
  | `typography.titleWeight` · `typography.sizes.*` | 없다. 글자 크기와 굵기는 템플릿이 정한다                                                           |
  | `iconStyle` · `spacing.*` · `motion.*`          | 없다                                                                                               |

  ### 카탈로그

  - 가이드 30개에서 위 필드를 지웠다. `makeVizColorway` 의 `tagColor`·`c4LabelColor` 선택지도 지웠다.
  - `auditVizContrast` 가 노드·C4 자리에서 실제로 칠하는 글자색(`--bbangto-viz-on-*`)을 잰다. 전에는 칠하지 않는
    `tagColor`·`labelColor` 를 쟀다.
  - 그 결과 `darkluxe-01` 의 `oxblood` preset 이 걸렸다. 노드·C4 글자(계산값 뮤트 골드)가 5.87~6.75:1 로 aaa 선언(7:1)에
    못 미쳤다. `on` 으로 크림(`#EDE3CE`, 13:1 이상)을 정해 그 preset 의 노드·C4 글자색이 바뀐다.
  - 가이드 지침 문장에서 지운 필드 이름(`node.tagColor` 등)을 쉬운 말(노드·C4·경계)로 바꿨다. 지침이 말하는 글자색과
    실제로 칠해지는 노드·C4 글자색이 다른 가이드가 있다(KAN-061 이후 그대로다). 어느 쪽을 맞출지는 KAN-075 에서 정한다.

### Minor Changes

- 09ce0ae: 가이드가 바라는 글자색 `on.ink` 를 더하고, 지침 문장이 글자색을 이름으로 정한 가이드 7개에 적는다(KAN-075).

  ### tokens · visualization — `on.ink`

  `VisualizationFoundation['on']` 에 선택 칸 `ink` 를 더했다. 면 위 글자색을 계산할 때 이 색을 가이드 글자색 넷
  (`edge.stroke` → `shape.stroke` → `boundary.labelColor` → `canvas.bg`)보다 먼저 보고, 면 위에서 4.5:1 을 넘으면
  (반투명 면은 음영을 얹은 면까지 모두에서) 그 색을 쓴다. 못 넘으면 지금처럼 계산 후보로 넘어간다. 면마다 적은 `on` 값은
  여전히 `on.ink` 보다 먼저다. 적지 않은 가이드의 글자색은 그대로다.

  ### catalog — 바뀐 그림

  지침 문장은 「라벨은 크림」인데 연결선 색(골드·네온·시안)이 먼저 뽑혀 칠해지던 가이드의 글자색이 문장대로 바뀐다.
  노드·C4·팔레트·도형·캔버스 면 중 그 색이 4.5:1 을 넘는 133면이다.

  | 가이드               | 색 묶음           | 글자색                | 전에 칠해지던 색                   |
  | -------------------- | ----------------- | --------------------- | ---------------------------------- |
  | artdeco-luxe-01      | default · emerald | 크림 `#EFE6D0`        | 골드                               |
  | darkluxe-01          | default · oxblood | 웜 크림 `#EDE3CE`     | 골드(oxblood 노드·C4 는 이미 크림) |
  | synthwave-01         | default · sunset  | 니어화이트 `#F2ECFF`  | 시안 · 오렌지                      |
  | hud-telemetry-01     | default · amber   | 순백 `#FFFFFF`        | 시안 · 앰버                        |
  | riso-print-01        | default · teal    | 다크 잉크 `#182234`   | 스팟 블루 · 틸                     |
  | colorful-flat-01     | bento-dark        | 다크 브라운 `#241505` | `#121212`                          |
  | bauhaus-geometric-01 | default           | 파랑 위 흰색          | 크림                               |

  darkluxe oxblood 가 노드·C4 면마다 적던 `on` 덮어쓰기는 `on.ink` 로 옮겼다. bauhaus bold 는 default 의 `on.ink` 를
  물려받지만 그림은 그대로다. 가이드 문장과 칠해지는 글자색은 카탈로그 시험(`textInk.test.ts`)이 함께 본다.

  ### visualization — 템플릿·부품의 글자색

  템플릿·패턴·부품이 도형·연결선 색을 글자에 바로 칠하던 곳을 그 글자가 놓인 면의 글자색으로 바꿨다. 그래서 위 가이드들의
  차트 글자(축 눈금·막대 값·패턴 라벨·연결선 라벨 등)도 문장의 색이 된다. `on.ink` 가 없는 가이드는 대부분 그대로이고,
  도형 선색과 캔버스 위 계산값이 다른 ink-line-duotone(검정 → 흐름선 파랑)·iso-color-block(`#2B3138` → `#3A4149`)의 글자가
  바뀐다. 팔레트 틴트 안 제목(Iceberg·BusinessModelCanvas·Kruchten4Plus1View·ViewpointFrame)은 그 틴트 면으로 고른다.
  `PosterEditorial` 부제는 흐리게(opacity) 쓰지 않는다.

  부품 기본 글자색이 바뀌었다. 직접 쓰는 쪽에서 보인다.

  | 부품                                                          | 전                      | 후                                                                                                                     |
  | ------------------------------------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------- |
  | `Axis` 눈금 글자 · `Tag` · `StatNumber`                       | 연결선·도형 선색        | `--bbangto-viz-on-canvas-bg`                                                                                           |
  | `EdgeLabel` · `Lifeline` · `StateNode` · `EntityTable` 머리   | 연결선 색               | 바탕을 넘기지 않으면 `--bbangto-viz-on-canvas-bg`, 넘기면 그대로 연결선 색                                             |
  | `StatCard` 숫자 · 라벨                                        | 도형 선색 · 경계 라벨색 | `--bbangto-viz-on-shape-fill`                                                                                          |
  | `IndexBadge` 번호 · `MilestoneMarker` 기간 · `VsDivider` 글자 | 캔버스 바탕색           | 도형 선색 면 위에서 고른 글자색(배지·알약 색을 넘기면 그대로)                                                          |
  | `PyramidLayer` 층 이름                                        | 연결선·도형 선색        | `--bbangto-viz-on-shape-fill`(층 색을 넘기면 그 색으로 고른 글자색)                                                    |
  | `StatNumber` 증감                                             | 팔레트 p1·p6            | 같은 색이되, 가이드가 `on.ink` 를 적었거나 밑 면(새 `surface` prop, 기본 canvas.bg)에서 4.5:1 에 못 미치면 숫자 글자색 |

  쇼케이스(`makeVizShowcase`)의 안내 문단·섹션 제목도 캔버스 위 글자색이고, 안내 문단의 70% 투명도를 걷었다(darkluxe 4.45:1 해소).

  패턴 글자도 그 글자가 놓인 면으로 고른다. Funnel·Onion·Honeycomb·목록 번호·Cycle 허브는 그 칸의 글자색, BentoGrid 칸(90%)·
  GeoMap 지역 이름(55%)·SWOT 사분면(28%)·Venn 원 이름(32%)은 그 틴트 면으로 고른 색이다. Venn 겹친 자리 라벨은 바탕·원·겹친
  면 어디서나 읽히는 색이고, GeoMap 핀 이름은 캔버스 색 칩 위에 놓인다. PosterEditorial 머리말은 팔레트 p1 대신 캔버스 위
  글자색이다.

### Patch Changes

- 12db5ac: 스타일 가이드의 연결선 대시(`edge.dashPattern`)를 어느 선이 따르는지 정한다(KAN-070).

  관계선은 템플릿과 상관없이 가이드 대시를 따르고, 표준 표기법 템플릿의 연결선과 축은 따르지 않는다.
  카탈로그 가이드 30개와 base foundation 은 모두 `edge.dashPattern: ''`(실선)이라 지금 있는 그림은 바뀌지 않는다.
  props 와 export 는 그대로다.

  ### 바뀐 동작

  - UML·BPMN·ArchiMate·SysML·DMN·ER·Packet 템플릿(유형 메타 `standard` 태그 28개 export 중 C4 여섯을 뺀 22개)은 바깥
    `<svg>` 에 `data-viz-notation` 이 붙고, 그 안의 연결선은 가이드 대시를 따르지 않는다. 표기법에서 실선과 대시가 서로 다른
    관계를 뜻하기 때문이다(BPMN 시퀀스 흐름이 점선이면 메시지 흐름으로 읽힌다). 템플릿이 직접 넘기는 대시(UML 의존 `5 3` 등)는 그대로다.
  - C4 템플릿 여섯은 표준 태그가 있어도 가이드 대시를 따른다. C4 표기는 선 모양을 정하지 않는다(c4model.com/diagrams/notation).
  - SitemapTree·WorkBreakdownStructure 의 트리 가지와 IsometricScene 의 연결선이 가이드 대시를 따른다.
    `Edge` 를 쓰지 않아 지금까지는 대시 가이드에서도 실선이었다.
  - Flowchart 는 `dashed` 선이 하나라도 섞이면 나머지 선을 실선으로 고정한다. 섞이지 않으면 지금처럼 가이드 대시를 따른다.
  - TimelineRoadmap 의 시간 축은 가이드 대시를 따르지 않는다.
  - `edge.dashPattern` JSDoc 에 위 범위를 적었다(tokens 는 문서만 바뀐다).

- ab632ea: README 의 Provider 밖 렌더 서술을 실측대로 고쳤다(KAN-072).

  「Provider 밖에 두면 엣지는 보이지 않는다」고 적었는데, 2026-10-10 chromium 으로 다시 재 보니 선은 그려지지 않지만
  화살촉 마커는 따로 칠해져 검은 삼각형으로 남는다. 「원하는 것이 없을 때」 절과 「구현 규약」의 토큰 계층 항목 두 곳을
  그렇게 고쳤다. 코드는 바뀌지 않았다.

- Updated dependencies [e91c759]
- Updated dependencies [12db5ac]
- Updated dependencies [09ce0ae]
  - @centurio1987/bbangto-ui-tokens@2.0.0

## 1.0.0

### Major Changes

- a1eca39: 채택 매니페스트 4종이 색인과 항목별 상세 두 층으로 나뉜다(KAN-064).

  전에는 매니페스트 파일 하나에 항목 전부의 전체 메타가 들어 있었다. Claude 토크나이저로 재 보니 UI style guide 매니페스트
  하나가 50,325토큰이라, AI 가 "파일 하나를 읽고 고른다"는 쓰임새가 성립하지 않았다. 이제 매니페스트 파일은 후보를 고를 때
  쓰는 필드만 담은 **색인**이고, 고른 후보의 전체 메타는 패키지에 함께 실리는 **상세 파일**에서 읽는다.

  | 패키지                            | 색인(서브패스)               | 색인 크기            | 상세                     |
  | --------------------------------- | ---------------------------- | -------------------- | ------------------------ |
  | style-guide-catalog               | `./manifest.json`            | 8,709토큰(전 50,325) | `./manifest/<name>.json` |
  | visualization-style-guide-catalog | `./manifest.json`            | 5,179토큰(전 30,392) | `./manifest/<name>.json` |
  | foundations                       | `./foundation.manifest.json` | 8,029토큰(전 37,081) | `./manifest/<slug>.json` |
  | visualization                     | `./type.manifest.json`       | 6,675토큰(전 38,474) | `./manifest/<id>.json`   |

  ### 깨지는 것

  색인 서브패스의 모양이 항목 배열에서 `{ axis, detail, columns, rows }` 객체로 바뀐다. `columns` 가 열 이름이고, `rows` 의
  각 배열이 그 순서대로 한 항목의 값을 담는다. `useWhen` · `avoidWhen` · `mood` · `characteristics` · `accessibility` ·
  `related` · `completeness` 는 색인에 없고 상세 파일에만 있다.

  ```ts
  // 전
  import manifest from "@centurio1987/bbangto-ui-style-guide-catalog/manifest.json";
  manifest.find((e) => e.name === "cyberpunk-hud-01")?.meta?.useWhen;

  // 후 — 색인에서 고르고, 상세에서 읽는다
  import index from "@centurio1987/bbangto-ui-style-guide-catalog/manifest.json";
  import detail from "@centurio1987/bbangto-ui-style-guide-catalog/manifest/cyberpunk-hud-01.json";
  const nameAt = index.columns.indexOf("name");
  index.rows.some((row) => row[nameAt] === "cyberpunk-hud-01"); // true
  detail.meta?.useWhen;
  ```

  ### 그대로인 것

  메타 스키마 타입(`StyleGuideMeta` · `FoundationMeta` · `VizTypeMeta`)과 `buildManifest` · `buildFoundationManifest` ·
  `buildTypeManifest` · `selectStyleGuides` · `selectFoundations` · `selectVizTypes` 의 시그니처는 바뀌지 않는다.
  코드에서 객체로 고르던 쓰임새는 영향이 없다.

### Minor Changes

- d51cf96: 면 위 글자가 어느 스타일 가이드에서나 읽힌다(KAN-061).

  Provider 가 면 토큰마다 그 위에 쓸 글자색을 `--bbangto-viz-on-*` CSS 변수로 함께 낸다.
  대상 면은 `palette.p1~p8` · `shape.fill` · `canvas.bg` · `c4.l1~l3.bgTint` · `node.<kind>.fill` 이고, 이름은 면 경로를 따른다
  (예: `palette.p2` 위 글자 → `--bbangto-viz-on-palette-p2`, `c4.l2.bgTint` → `--bbangto-viz-on-c4-l2-bg-tint`).
  값은 가이드 글자색 넷(`edge.stroke` → `shape.stroke` → `boundary.labelColor` → `canvas.bg`) 중 처음으로 면과 4.5:1 을 넘는
  것이고, 없으면 검정·흰색 중 대비가 큰 쪽이다. 반투명 면은 밑에 레인 띠 정도(검정 5%)의 음영이 깔려도 읽히는 쪽을 고른다.
  `visualizationFoundationToStyleObject` 도 같은 변수를 함께 낸다.

  ### tokens

  `VisualizationFoundation` 에 선택 필드 `on` 이 생겼다. 가이드가 여기 적은 글자색은 계산값을 이긴다
  (예: `on: { palette: { p1: '#FFFFFF' } }`). 적지 않은 자리는 계산값이다. 기존 가이드는 고칠 것이 없다.

  ### visualization — 바뀐 동작

  카탈로그 가이드 30개에서 글자 대비가 4.5:1 에 못 미치던 1538곳(템플릿 68개 표본 기준)이 모두 풀렸다.
  그 대신 지금 읽히던 글자도 가이드에 따라 색이 바뀔 수 있다. 같은 면이면 어느 템플릿에서나 같은 글자색이 나온다.

  - `NodeLabel` 기본 글자색: `edge.stroke` → `--bbangto-viz-on-shape-fill`. 보조 글자(`subtitle`)의 opacity 0.7 을 걷었다.
  - `ClassBox` · `EntityTable` · `C4Box` · 의미 노드 7종(`PersonNode` 등): 기본 면 위 이름·태그·속성 글자가 그 면의 `on-*` 를
    쓴다. `fill` 을 직접 주면 그 면의 대비는 준 쪽 몫이라 종전 글자색(`edge.stroke`)을 둔다.
  - 팔레트 면 위 글자: Treemap · WorkBreakdownStructure · PacketDiagram · StackedBarChart · UserJourneyGantt · Mindmap ·
    DMNDiagram · ArchiMateViewpointDiagram · Fishbone 머리 · C4DynamicDiagram 순번. `color`·`fill` 을 직접 주면 종전 글자색이다.
  - 데이터마다 투명도가 바뀌는 면: Heatmap · ChoroplethMap(칸마다) · SankeyDiagram(노드마다 이름 밑 실제 면 — 이름 가운데를 덮는 나가는 리본, 없으면 바탕 — 으로) ·
    ArchiMateDiagram(35% 계층 면). Provider 의 foundation 값으로 계산한다.
  - 흐리게 쓰던 보조 글자의 opacity 를 걷었다: ER 속성 타입(0.6, 9px 로 구분) · QuadrantChart 사분면 이름(0.7) ·
    DataLineage 설명(0.8) · RequirementDiagram 표기·본문(0.6·0.8) · Treemap·PacketDiagram 값(0.85).
  - RequirementDiagram 머리 띠(검정 6%) 위 글자는 띠를 얹은 면으로 고른다. IsometricScene 라벨은 윗면과 그 둘레의 바닥 그림자·옆면 음영 위에서 모두 읽히는 색으로 고른다.

  props 와 export 는 그대로다.

### Patch Changes

- 910cbb6: 스타일 가이드의 `edge.dashPattern` 이 `Edge` 연결선의 기본 대시를 정한다(KAN-057).

  이 토큰은 타입에 선언돼 있었지만 계약 스타일시트도 `Edge` 도 읽지 않아, 가이드에 대시를 적어도 연결선은 실선이었다.
  이제 계약 스타일시트가 `Edge` 연결선에 `stroke-dasharray: var(--bbangto-viz-edge-dash-pattern)` 을 건다.
  `strokeDasharray` prop 은 지금처럼 인라인으로 나가 가이드 값을 이긴다. props 와 export 는 그대로다.

  ### 바뀐 동작

  - 카탈로그 가이드 30개와 base foundation 은 모두 `edge.dashPattern: ''`(실선)이라 지금 있는 그림은 바뀌지 않는다.
  - 대시는 `Edge` 연결선에만 걸린다. 축선·눈금·수염처럼 같은 edge 채널(`data-bbangto-viz-edge`)을 쓰는 구조선은 실선으로 남는다.
    연결선을 가르려고 `Edge` 의 `<path>` 에 `data-viz-part="connector"` 속성이 붙는다.
  - `visualizationFoundationToStyleObject` 가 `*-dash-pattern` 의 빈 값을 `''` 대신 `none` 으로 낸다. React 는 빈 문자열 CSS
    변수를 지우므로, 그대로 두면 대시 가이드 안에 겹친 실선 가이드의 연결선이 바깥 대시를 물려받았다.
  - 가이드 기본값을 앱 스타일시트로 덮으려면 `[data-bbangto-viz-style-guide] [data-viz-part="connector"]` 보다 구체적인 선택자를 쓴다.

- b1dc968: 배포 README 에 「원하는 것이 없을 때」 절을 더하고, visualization 배포물에서 저장소 관리 문서 두 개를 뺐다(KAN-067).

  원하는 컴포넌트나 유형이 없을 때, 앱을 만드는 에이전트가 앱 안에서 확장하지 않고 라이브러리를 떠나거나
  개선 요청으로 결론을 내던 자리다. README 는 목록에서 고르는 법만 적었고, 함께 실린 `visualization-type-inventory.md`
  의 「갭이 보이면 백로그에 행 추가」 지시는 라이브러리에 요청하라는 말로 읽힐 수 있었다.

  - core README: 앱 안에 확장 컴포넌트를 만드는 순서 넷, `--bbangto-*` 변수 갈래, `ref`·`className` 이 넘어가지 않는
    예외(`DataGrid`, React 18 의 `Skeleton`·`Text`), 감쌀 때 걸리는 자리 둘(아이콘 색 고정 · `Button` 의 hover 인라인 색),
    별점 입력 예제.
  - visualization README: atom·molecule 로 조립하는 순서와 부품 표, 결정 그림 예제, 범위 밖 3종(VT-520·VT-610·VT-611)의 사유.
    「Provider 밖에서는 무채색으로 그려진다」는 서술은 틀렸다 — 색 prop 이 없는 도형은 검게 채워지고 엣지는 보이지 않는다
    (chromium 실측). 그 사실로 고쳤다.
  - visualization 배포물: `visualization-type-inventory.md`·`TYPE_METADATA_STRATEGY.md` 를 `files` 에서 뺐다. 두 문서는
    저장소에 그대로 있고, README 와 `.d.ts` 주석이 GitHub 링크로 가리킨다.

  ### 바뀐 동작

  `node_modules/@centurio1987/bbangto-ui-visualization/` 에서 위 두 문서를 파일로 읽던 도구는 그 파일을 찾지 못한다.
  README 의 「저장소에만 있는 문서」 링크로 옮긴다. 코드·export·타입은 바뀌지 않았다.

- Updated dependencies [910cbb6]
- Updated dependencies [d51cf96]
  - @centurio1987/bbangto-ui-tokens@1.5.0

## 0.4.1

### Patch Changes

- d881cf0: 템플릿 13개가 기본 채움·선 색까지 스타일 가이드를 따른다(KAN-056).

  `ArchitectureDiagram` · `ArchiMateDiagram`(계층별 래퍼 포함) · `BlockDiagram` · `BPMNDiagram` · `BPMNCollaborationDiagram` ·
  `C4CodeDiagram` · `KanbanBoard` · `Mindmap` · `RequirementDiagram` · `TimelineDiagram` · `UMLComponentDiagram` ·
  `UMLDeploymentDiagram` · `UMLSequenceDiagram` 이 기본 색을 리터럴(`#FFFFFF` · `#111111` · `#555555` 등)로 넣고 있었다.
  그 값이 인라인 style 로 렌더돼 계약 스타일시트를 이겼으므로, 스타일 가이드를 바꿔도 그 부분 색은 그대로였다.
  이제 기본값을 넘기지 않고 `shape.*` · `edge.*` · `palette.*` · `boundary.labelColor` 토큰이 칠한다.
  props 와 export 는 그대로이고, 명시한 `fill` · `stroke` 는 지금처럼 가이드를 이긴다.

  ### 바뀐 동작

  다른 가이드에서는 위 템플릿의 이 부분이 이제 그 가이드 색을 따른다. 기본 가이드(Blueprint_Technical_01)에서는
  흰 채움·검정 선이 토큰과 같은 값이라 그대로이고, 아래 여섯 곳만 눈에 띄게 바뀐다.

  - `C4CodeDiagram` · `Mindmap` · `RequirementDiagram` 연결선: `#555555` → `edge.stroke`(blueprint `#111111`).
  - `BPMNDiagram` 게이트웨이: `#FFF9C4` → `palette.p4`(blueprint `#E7E058`). `BPMNCollaborationDiagram` 과 같은 색이다.
  - `BPMNDiagram` 끝 이벤트: `#FFCCBC` → `shape.fill`(blueprint `#FFFFFF`). 3px 테두리는 그대로다.
  - `UMLDeploymentDiagram` 노드: `#E8EDF4` → `shape.fill`(blueprint `#FFFFFF`).
  - `UMLSequenceDiagram` 메시지 라벨: `#333333` → `boundary.labelColor`(blueprint `#555555`). 머리 테두리·글자와 생명선은
    `edge.stroke` 를 따른다.
  - `UMLSequenceDiagram` 참여자 머리 바탕: `palette.p2`(blueprint `#C5B6EE`) → `canvas.bg`(blueprint `#F9F8F6`). 파일럿
    `Lifeline` 원자와 같은 조합이다. 전에는 팔레트 면 위의 `#111111` 이름이 카탈로그 가이드 30개 중 11개에서 4.5:1 에
    못 미쳤고, 이제 30개 모두 4.5:1 이상이다.

  `ArchiMateDiagram` 의 계층 면은 business `palette.p4` · application `palette.p5` · technology `palette.p6` 를 fill-opacity
  0.35 로 칠한다. blueprint 에서는 원래 파스텔과 비슷한 밝기다(예: business `#FFF9C4` → 흰 바탕 위 `#F7F4C5`).
  요소에 `fill` 을 명시하면 불투명 그대로다.

- Updated dependencies [10e4a92]
  - @centurio1987/bbangto-ui-tokens@1.4.0

## 0.4.0

### Minor Changes

- 5af8e71: Provider 외부 글꼴을 끌 수 있게 하고, 겹쳐 써도 글꼴마다 한 번만 불러온다(KAN-052).

  ### 새 기능

  - **`fonts?: 'external' | 'none'`** — `FoundationProvider` · `StyleGuideProvider`(core),
    `VisualizationStyleGuideProvider`(visualization)에 더했다. 기본값 `'external'`은 지금 동작 그대로다.
    `'none'`이면 그 Provider는 CDN 글꼴 요청을 하지 않는다. 글꼴을 직접 호스팅하거나 CSP로 외부 요청을 막는 앱용이다.
    주입은 문서 전체가 나눠 쓰므로, 외부 요청을 0건으로 만들려면 문서 안의 Provider 전부에 `'none'`을 준다.

  ### 바뀐 동작

  - 글꼴 `@import`를 렌더 트리 안 `<style>`로 내던 것을 `document.head`의 `#bbangto-font-pretendard` ·
    `#bbangto-font-jetbrains-mono`로 옮겼다. 같은 id가 있으면 넣지 않으므로 Provider를 여러 겹 감싸도,
    core Provider 안에 visualization Provider를 겹쳐도 글꼴당 요청은 한 번이다.
  - SSR HTML에는 글꼴 `@import`가 들어가지 않는다. 화면이 켜진 뒤에 불러온다.

### Patch Changes

- 145f269: 하나만 가져와도 패키지 전체가 번들에 딸려 오던 문제를 고쳤다(KAN-051). 공개 API와 import 경로는 그대로다.

  ### 바뀐 동작

  - **dist 가 파일 단위 출력이 됐다.** 전에는 패키지마다 `dist/index.js` 한 파일이어서, `package.json` 의
    `sideEffects: false` 가 있어도 번들러가 쓰지 않는 컴포넌트를 버리지 못했다(이 선언은 파일 단위로만 작동한다).
    이제 소스 파일마다 출력이 하나씩 나오고 함께 쓰는 코드는 `chunk-*.js` 로 빠진다. 입구(`dist/index.js`,
    visualization 은 `dist/typeMeta/index.js` 도)와 타입 선언(`dist/index.d.ts`)의 경로는 바뀌지 않았다.
  - **style-guide-catalog · visualization-style-guide-catalog: 카탈로그 배열과 조회 맵을 `src/catalog.ts` 로 옮겼다.**
    배럴 최상위에서 `Object.fromEntries(...)` 로 맵을 만들던 것이 모든 preset 을 붙잡고 있었다.
    `styleGuideCatalog` · `styleGuideMap` · `vizStyleGuideCatalog` · `vizStyleGuideMap` 은 지금처럼 루트에서 가져온다.

  ### 크기 (esbuild 0.27.7, minify, react·`@centurio1987/*` 바깥)

  | 가져온 것                                                           | 전       | 후       |
  | ------------------------------------------------------------------- | -------- | -------- |
  | core `Button` 하나                                                  | 324,410B | 4,622B   |
  | visualization `BarChart` 하나                                       | 171,294B | 8,958B   |
  | style-guide-catalog `NeobrutalismShowcase` 하나                     | 829,011B | 101,092B |
  | visualization-style-guide-catalog `minimalLine01VizStyleGuide` 하나 | 335,601B | 11,810B  |

  전부 가져오는 경우는 청크 경계 때문에 조금 커졌다(core 438,855B → 464,763B). style-guide-catalog 의 Showcase 하나가
  여전히 약 101KB 인 것은 Showcase 전부가 함께 쓰는 생성 카피 파일(`_showcaseCopy.generated.ts`) 때문이다.

## 0.3.0

### Minor Changes

- 727a4eb: 상류 소비자 리포트 I 계열 7건 해소 — 87종 유형에 **도달하는 경로**를 고친다.

  콘텐츠는 이미 있었다(87종 전량 authored). 문제는 소비자가 그 존재를 알 방법이 없었고,
  알아도 API가 오답을 줬다는 것이다. 어느 소비자는 87종짜리 라이브러리를 쓰면서 도식 18종 중
  카탈로그 템플릿을 1종만 썼다.

  ### 새 기능

  - **`structuralTraits` 축 신설**(I5) — `dataShape`와 직교하는 구조 술어 8종
    (`sequential`·`branching`·`cyclic`·`nested`·`relational`·`cross-axis`·`paired`·`quantitative`).
    87 엔트리 전량 저작. Flowchart(VT-201)와 Process Steps(VT-202)는 `dataShape`가 똑같이 `['process']`라
    **분기 유무를 기계로 걸러낼 수 없었다** — 이제 `structuralTraits: ['branching']` 한 줄로 갈린다.
    소비자가 손으로 복제하던 "구조 → 권장 컴포넌트" 매핑표가 필요 없어진다.
  - **`selectVizTypes`에 `match: 'any' | 'all'`**(I4) — `'all'`은 지정한 criterion을 **전부** 만족하는
    후보만 남기는 하드 필터다. 기본값 `'any'`는 현행 동작 그대로.
    soft-weighted 합산은 criterion을 더할수록 정답이 내려갈 수 있는데, 그 함정이 이제 JSDoc·README에 명시된다.
  - **동점 tie-break에 precision 편입**(I4) — `score↓ → 매칭 축 수↓ → precision↓ → priority↑ → id↑`.
    축을 넓게 선언한 유형이 recall만으로 앞서던 편향이 사라진다(최종 tie-break가 `id`라 결정성은 유지).
  - **역방향 조회 helper**(I6) — `vizTypesForExport` · `defaultVizTypeForExport` · `vizTypeForVariant`.
    `Statistics`를 이름으로 조회하면 id 순으로 VT-513 Waffle이 먼저 잡히지만 **실제 기본 렌더는 VT-601**이다.
    이제 그 둘을 가릴 수 있다.
  - **컴포넌트 JSDoc에 채택 근거 주입**(I2) — 87개 export 전부에 `@vizType`/`@useWhen`/`@avoidWhen`.
    `dist/index.d.ts`의 `useWhen|avoidWhen|dataShape` 언급이 **0 → 370행**. `.d.ts` 머리에는 정본 위치 배너.
  - **7개 패키지 전부 README 신설**(I1) — 배포물의 마크다운 문서가 0개였다.
  - **유형 SSOT 문서 동봉**(I3) — `visualization-type-inventory.md`·`TYPE_METADATA_STRATEGY.md`를 `files`에 편입.
    `.d.ts` 주석이 지목하던 죽은 참조가 살아난다. 인벤토리 90행 ↔ 매니페스트 87의 차이(⛔ 범위 밖 3행)도 명시.
  - **스타일 쇼케이스에 역할 캡션**(I7) — "paint 축 데모이지 그릴 수 있는 그림의 목록이 아니다 · 유형 87종
    정본은 `type.manifest.json`". `makeVizShowcase({ note: false })`로 끌 수 있다.

  ### 파괴적 변경 (0.x minor)

  - **매니페스트 `variant?: string` → `variants?: { prop, value, isDefault? }[]`**(I6).
    이전 스키마는 값만 담아 `"waffle"`을 **어느 prop에** 넣는지 알 수 없었다.
    `type.manifest.json`의 해당 필드를 읽는 소비자는 경로를 바꿔야 한다.
  - `VizTypeMeta.structuralTraits`가 **required**다. 자체 레지스트리를 저작하는 소비자는 필드를 채워야 한다.

  ### 함께 메운 누락

  `Statistics`의 `mosaic`, `Cycle`의 `orbit`, `Comparison`·`DotPlot`의 전 모드가 유형 레지스트리에
  청구되지 않고 있었다(렌더는 되는데 채택 근거를 읽을 수 없는 상태). 전량 편입하고,
  `*Mode` union 멤버를 정적 스캔해 미청구를 실패시키는 게이트를 심어 재발을 끊었다.

- 649aaaa: 상류 이슈 4건 해소 — 축 정렬 엣지 화살촉 · 콘텐츠 박스 · 경계 라벨 · 라벨 서체

  클라이언트가 올린 4건(P1~P4)을 고쳤다. 각 항목마다 **되돌릴 수 있는 우회**를 적는다.

  **P1 · 축 정렬 엣지에서 화살촉이 90° 틀어지던 문제** (`orthogonalPath`)

  - 축 정렬(`from.x === to.x` / `from.y === to.y`)은 `straightPath`에 위임한다. 그림은 같고 길이 0
    종단 세그먼트가 사라져 `orient="auto"` 마커의 방향이 정의된다.
  - 리포트가 제안한 "정확히 0" 판정보다 한 단계 넓다. 종단 구간이 마커(기본 8 user unit)보다
    짧으면 화살촉이 구간을 덮어 길이가 0이 아니어도 옆을 본 그림이 된다 — 새 상수
    `MIN_TERMINAL_SEGMENT`(=8) 아래면 직선으로 잇는다. `dx === cornerRadius * 2`처럼
    **모서리 분기에서도 길이 0 종단이 나오던 경계**가 여기 함께 잡힌다.
  - `buildPath`의 waypoints 경로도 연속 중복 점을 접는다(같은 결함).
  - 되돌릴 우회: 세로 엣지의 `routing="straight"` 명시. 게이트 2종(`lint-diagrams.ts` ·
    `inspectEdgeGeometry`)은 그대로 둘 것 — 상류 회귀를 계속 잡는다.

  **P2 · 형태별 콘텐츠 박스** (신규 `contentBox(shape, bbox, opts?)`)

  - 도형 안에서 글자를 넣어도 되는 사각형을 돌려준다. cylinder·diamond·hexagon·trapezoid·
    parallelogram·cube·folder·subroutine·circle·ellipse·stadium·doubleCircle·rounded 지원.
  - cylinder 뚜껑 상수는 `cylinderCapHeight`(+`CYLINDER_CAP_RATIO/MIN/MAX`)로 승격해
    `cylinderPaths`와 한 값을 공유한다. `cubeDepth`·`subroutineIndent`·`doubleCircleInnerRadius`·
    `folderTabHeight`도 같은 이유로 export한다 — `Node`가 그리는 값과 계산이 갈릴 수 없다.
  - **주의**: cylinder의 실제 콘텐츠 높이는 리포트가 계산한 `h - 2*cap`(h=62 → 43px)이 아니라
    `h - 3*cap`(h=62 → 34.1px)이다. body path의 윗변이 위 뚜껑의 **아랫 호**라 가로 중앙에서
    `y + 2*cap`까지 내려온다(브라우저 `isPointInFill` 실측). 복제해 둔 계산식을 지울 때 이 값으로 맞출 것.
  - `NodeLabel`에 `height?`·`shape?`를 추가했다. 주면 콘텐츠 박스 안으로 줄 수를 맞추고,
    줄이 줄어 낱말이 빠지면 말줄임으로 드러낸다. 안 주면 종전 동작 그대로다.
  - 되돌릴 우회: `_frame.tsx`의 `cap = clamp(h*0.15,4,12)` 복제와 `database`/`decision` 치수 주석.

  **P3 · 경계 라벨이 프레임 선에 얹히던 문제** (`Boundary`)

  - 기본 배치는 그대로 두고(기존 그림 좌표 보존) 라벨 뒤에 배경색 halo를 깐다
    (`paint-order: stroke`) — 선이 글자를 가로지르지 않는다. `labelHalo` / `labelHaloColor` /
    `labelHaloWidth`로 조절한다.
  - `labelPlacement?: 'on-line' | 'outside' | 'inside'` 추가. 밖/안으로 완전히 빼면 halo 없이도 비껴간다.
  - 실측: fontSize 11 기준 라벨 잉크 하단과 프레임 스트로크 밴드 사이 여유는 2.3px뿐이라
    디센더가 있는 라벨(`Payment gateway`)은 기본 두께 1.5에서 0.32px 겹쳤다.
  - 되돌릴 우회: `_frame.tsx`가 `Boundary`에 label을 넘기지 않고 직접 `<text>`로 그리는 것.

  **P4 · 라벨 기본 서체가 monoFont라 한글이 폴백으로 떨어지던 문제**

  - `typography.labelFont`를 **optional**로 추가했다(required면 스타일가이드 전체가 깨진다).
  - 신규 `resolveLabelFont(label, explicit?)` — 명시값 > `labelFont` 토큰 > 스크립트 판정
    (비라틴이면 `titleFont`, 아니면 `monoFont`). 판정 함수 `hasNonAsciiScript`도 export한다.
    라틴 확장·일반 구두점·통화기호(`«»`·`café`·`—`·`₩`)는 라틴으로 본다.
  - 적용: `Boundary`·`Lane`·`EdgeLabel`·`Tag`·`Axis`(틱 라벨)·`MilestoneMarker` ·
    `ClassBox`·`EntityTable` · 호출자 문자열을 그리는 patterns/templates 28곳.
    축 눈금 수치·순번·델타처럼 항상 라틴인 자리는 mono를 유지한다.
  - 되돌릴 우회: `_frame.tsx`의 `isLatin()` 분기.

### Patch Changes

- Updated dependencies [727a4eb]
- Updated dependencies [649aaaa]
  - @centurio1987/bbangto-ui-tokens@1.3.0

## 0.2.0

### Minor Changes

- 3449f78: ORD-010: visualization 유형 인벤토리 P1 26종 구현(additive — 기존 타입 무변경).

  - 차트 템플릿: BarChart·LineChart·QuadrantChart·PieChart·RadarChart·RadialGauge·Treemap·SankeyDiagram·GanttChart·UserJourneyGantt·UserJourneyMap·GitGraph·PacketDiagram
  - 구조 템플릿: NetworkTopology·DataLineage·SitemapTree·NetworkGraph·ScreenFlow
  - 패턴: Venn·Pathways·GeoMap·BentoGrid·Sketchnote·PosterEditorial·SpectrumSlider + Cycle `spiral` 모드 추가(CycleMode union 확장)
  - 신규 atom: Axis·BandEdge / molecule: MockupNode
  - 신규 geometry(순수 함수 + vitest 단위 테스트): scale(linearScale/bandScale/niceTicks)·treemap(squarify)·venn·sankey·tree(tidyTreeLayout)
  - 6개 스타일 가이드는 계약 CSS(shape/edge)만으로 자동 커버 — 가이드 파일 무변경.

- c7fa242: ORD-011: visualization 유형 인벤토리 P2 22종 구현(additive — 기존 타입 무변경).

  - E 데이터 차트 템플릿: StackedBarChart·AreaChart·ScatterPlot·Histogram·DotPlot·WaterfallChart·Heatmap·ChoroplethMap(caller-supplied path)
  - A 엔지니어링 다이어그램 템플릿: UseCaseDiagram·C4DynamicDiagram·C4SystemLandscapeDiagram·DataFlowDiagram·ActivityDiagram(🔶 근사→전용 승격)
  - 관계/원인 템플릿: ConceptMap(🔶 근사→전용 승격)·Fishbone
  - 패턴: Funnel·ListInfographic·AnnotatedIllustration·SwotMatrix·OnionDiagram
  - 모드 확장(union 확장, 신규 export 아님): Cycle `flywheel`(VT-708)·Statistics `waffle`(VT-513)
  - 신규 molecule: ActorGlyph(UseCase 액터)
  - 신규 geometry(순수 함수 + vitest 단위 테스트): stack·histogram(binning)·waterfall·funnel(trapezoids)·fishbone(layout)
  - 전부 공통 계약(PLAN §C-2) 준수 — 신규 paint 채널 0, Heatmap/Choropleth 강도는 팔레트색+fill-opacity 스케일. 6개 스타일 가이드 계약 CSS만으로 자동 커버(가이드 파일 무변경).

- 3e2473c: ORD-012: visualization 유형 인벤토리 P3 11종 구현(additive — 기존 타입 무변경). 잔여 인벤토리 0(P1·P2·P3 전량 ✅).

  - E 데이터 차트 템플릿: Boxplot(VT-510)·ChordDiagram(VT-516)
  - A 엔지니어링 다이어그램 템플릿: UMLPackageDiagram(VT-102)·DMNDiagram(VT-124)·BPMNCollaborationDiagram(VT-123, 🔶 근사→전용 승격)·ArchiMateViewpointDiagram(VT-121)
  - C 계층 템플릿: WorkBreakdownStructure(VT-307, 🔶 근사→전용 승격)
  - F/G 패턴: InformationalInfographic(VT-604)·Iceberg(VT-704)·BusinessModelCanvas(VT-707, 표준 비대칭 9블록)·Honeycomb(VT-709)
  - 신규 geometry(순수 함수 + vitest 단위 테스트): boxplot(Tukey 5수 요약·outlier)·chord(비정방/음수/합0/self-chord/pad 초과 반환 규약)·iceberg(빙산 폴리곤 사다리꼴 밴드)·hexgrid(벌집 오프셋 패킹) + tree.ts `wbsNumbering`(다중 루트·순환 방어)
  - 신규 shape: Node `folder`(UML 패키지 탭) + DMN inline path 헬퍼(knowledgeSource 물결·bkm 모서리 컷)
  - 전부 공통 계약(PLAN §C-2) 준수 — 신규 paint 채널 0, 면 구분은 팔레트색+fill-opacity. 6개 스타일 가이드 계약 CSS만으로 자동 커버(가이드 파일 무변경).

- 4fa2a01: ORD-008: DIAGRAM → VISUALIZATION 개편 — headless 아토믹 + 스타일 가이드 주입

  - **BREAKING(사전 1.0 클린 rename, shim 없음)**: `@centurio1987/bbangto-ui-diagram` 패키지는
    `@centurio1987/bbangto-ui-visualization`으로 대체·삭제되었다. `DiagramProvider`/`blueprintTheme`/`dvar`/
    `DiagramTheme`/`DiagramCanvas`/`DiagramMarkers` → `VisualizationStyleGuideProvider`/
    (카탈로그 `blueprintTechnical01VizStyleGuide`)/`vvar`/`VisualizationFoundation`/`Canvas`/`Markers`.
    CSS 변수 prefix `--bbangto-diagram-*` → `--bbangto-viz-*`, data 속성 `data-bbangto-diagram-*` → `data-bbangto-viz-*`.
  - tokens: `VisualizationFoundation`/`VizNodeSemanticKind`/`VizNodeSemanticStyle`/`VizFoundationPreset`/
    `VisualizationStyleGuideTokens` 타입 신설(+ foundation `shape` 그룹).
  - visualization: atoms/molecules 전량 headless 전환(계약 스타일시트 + 시맨틱 data-viz-part), 인포그래픽
    패턴 6종(ProcessSteps/Comparison/TimelineRoadmap/Hierarchy/Cycle/Statistics) + 신규 atom 9종/molecule 3종,
    `nodes/`→`molecules/`, `presets/`→`templates/` 아토믹 재매핑.
  - visualization-style-guide-catalog(신규 0.1.0): Blueprint_Technical_01(구 blueprintTheme 승격, paper/whiteprint) ·
    Minimal_Line_01(default/slate) · Colorful_Flat_01(default/candy) — 각각 foundations/foundation presets/
    wrapper components/guidelines/visual motif 완비.

- b632c67: 유형(what) 축 메타 인프라 + iso geometry 프리미티브 + G6 메타 프레임 (additive — 기존 타입 무변경).

  - **신규 서브패스 `./type-meta`**: `VizTypeMeta` registry(87종 전량 authored) + `selectVizTypes` soft-weighted selector + `type.manifest.json`. 루트 배럴 미오염(컴포넌트 소비자 번들 무영향). 스타일 축과 직교하는 "무엇을 그리나" 축.
  - **진짜 isometric geometry 트랙**: `geometry/isometric`(projectIso 30°투영·depth-sort·iso 커넥터·floor grid) 순수 함수 + `IsoPrism` atom + `IsometricScene` 템플릿. 텍스트 skew 없이 좌표 baking(접근성 불변식).
  - **G6 메타 구조 프레임 2종**: `Kruchten4Plus1View`(4+1 뷰) · `ViewpointFrame`(ISO/IEC/IEEE 42010) — 신규 paint 채널 0, 기존 Canvas/Boundary 재사용, 중첩 슬롯으로 타 프리셋 조합.

  모두 신규 export/서브패스. 기존 유형/스타일 계약 무변경.

### Patch Changes

- Updated dependencies [b632c67]
- Updated dependencies [4fa2a01]
  - @centurio1987/bbangto-ui-tokens@1.2.0

> 이 패키지는 `@centurio1987/bbangto-ui-diagram`(≤0.2.2)에서 rename됨(ORD-008, headless 아토믹 개편). 아래 0.2.2 이하 이력은 diagram 시절 기록이다.

## 0.2.2

### Patch Changes

- Updated dependencies [7db914f]
  - @centurio1987/bbangto-ui-tokens@1.1.0

## 0.2.1

### Patch Changes

- Updated dependencies [a45e32e]
  - @centurio1987/bbangto-ui-tokens@1.0.0

## 0.2.0

### Minor Changes

- 패키지 리네이밍 + 테마 통합

  모든 패키지에 `bbangto-ui-` 접두사 추가 및 5개로 분리됐던 테마 패키지를 단일 패키지로 통합.

  - `@centurio1987/core` → `@centurio1987/bbangto-ui-core`
  - `@centurio1987/tokens` → `@centurio1987/bbangto-ui-tokens`
  - `@centurio1987/hooks` → `@centurio1987/bbangto-ui-hooks`
  - `@centurio1987/diagram` → `@centurio1987/bbangto-ui-diagram`
  - `theme-light` + `theme-dark` + `theme-high-contrast` + `theme-amber` + `themes-external` → `@centurio1987/bbangto-ui-themes` (빌트인 5종 + 브랜드 프리셋 74종)

### Patch Changes

- Updated dependencies
  - @centurio1987/bbangto-ui-tokens@0.3.0
