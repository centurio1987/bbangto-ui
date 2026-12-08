# @centurio1987/bbangto-ui-visualization

Headless 시각화 디자인 시스템 — 다이어그램 / 인포그래픽 **87종**을 React 컴포넌트로 낸다.
페인트(색·서체·선)는 토큰으로 분리돼 있어, 같은 그림을 스타일 가이드만 바꿔 다시 칠할 수 있다.

## 30초 요약

```bash
npm i @centurio1987/bbangto-ui-visualization
```

```tsx
import { Canvas, Flowchart } from '@centurio1987/bbangto-ui-visualization';
```

**이름만 보고 고르지 말 것.** 이 패키지의 핵심은 컴포넌트 목록이 아니라 **"언제 무엇을 쓰는가"가
기계가독 형태로 저작돼 있다**는 점이다. 87종 각각에 `useWhen`·`avoidWhen`·`dataShape`·`structuralTraits`가 붙어 있다.

## 유형 고르는 순서

1. **좁힌다** — `dataShape`(가진 데이터가 무엇인가) + `structuralTraits`(그 데이터의 구조가 무엇인가)
2. **확정한다** — 후보의 `useWhen` / `avoidWhen`을 읽는다

```ts
import { selectVizTypes, vizTypeRegistry } from '@centurio1987/bbangto-ui-visualization/type-meta';

selectVizTypes(vizTypeRegistry, {
  dataShape: ['process'],           // 절차 데이터
  structuralTraits: ['branching'],  // 조건에 따라 갈린다
  match: 'all',                     // 지정한 축을 전부 만족하는 것만
  explain: true,
});
// → VT-201 Flowchart · VT-106 UML Activity · VT-122 BPMN … (ProcessSteps는 분기가 없어 탈락)
```

`match: 'all'`이 빈 배열을 주면 **"그런 유형은 없다"가 답이다.** 축을 줄여 다시 묻는다. 축을 줄여도 맞는 유형이 없으면
[원하는 것이 없을 때](#원하는-것이-없을-때)로 간다 — atom 으로 조립한다.

> `match`를 생략하면 기본값 `'any'`(soft-weighted)다. `'any'`는 후보가 탈락하지 않는 대신
> **criterion을 더할수록 정답이 아래로 내려갈 수 있다** — 구체적으로 묻는 중이라면 `'all'`을 쓴다.

### 두 축은 직교한다

| 축 | 무엇을 말하나 | 예 |
| -- | ------------- | -- |
| `dataShape` (16종) | 가진 **데이터**의 성격 | `process` · `hierarchy` · `magnitude` · `temporal` … |
| `structuralTraits` (8종) | 그 데이터의 **구조** | `branching` · `sequential` · `cyclic` · `nested` · `relational` · `cross-axis` · `paired` · `quantitative` |

Flowchart(VT-201)와 Process Steps(VT-202)는 `dataShape`가 똑같이 `['process']`다.
둘을 가르는 것은 `branching`뿐이다 — 분기가 있는 파이프라인을 직선 스텝으로 그리는 사고가 여기서 갈린다.

## 도식 고르기 — 노드가 무엇인가 · 화살표가 무엇을 뜻하는가

아키텍처 · 소프트웨어 도식은 **노드가 무엇인가**와 **화살표가 무엇을 뜻하는가**로 고른다. 둘이 정해지면 도식이 거의 저절로
정해진다. 도식 하나에는 노드 종류 하나, 화살표 뜻 하나만 담고, 섞어야 하면 관계 데이터에 `kind` 를 적어 범례로 가른다
(아래 「화살표 뜻이 섞이면 범례로 가른다」).

| 도식 | 노드 | 화살표 | 시간 축 | 템플릿 |
| ---- | ---- | ------ | ------- | ------ |
| 물리 대상(배포 · 토폴로지) | 서버 · VM · 컨테이너 호스트 · 네트워크 영역 | 네트워크 연결 · 배치(어디에 올라가 있나) | 없음 | `UMLDeploymentDiagram` · `C4DeploymentDiagram` · `NetworkTopology` |
| 런타임(C4 Container · C&C) | API 서버 · 워커 · DB · 큐 · 앱 | 호출 · 통신(HTTP · gRPC · 메시지) | 없음 | `C4ContainerDiagram` · `UMLComponentDiagram` · `ArchitectureDiagram` |
| 데이터 흐름(DFD · Context Diagram) | 처리 · 저장소 · 외부 엔티티 | 데이터의 이동 | 없음(순서 · 분기 없음) | `DataFlowDiagram`(최상위 Context Diagram 은 처리 하나로) |
| 코드 구조(클래스 · 객체 · C4 Component) | 클래스 · 모듈 · 객체 | 의존 · 소유 · 상속 · 참조 | 없음 | `ClassDiagram` · `ObjectDiagram` · `C4ComponentDiagram` · `C4CodeDiagram` |
| 동작(시퀀스 · 상태 · 커뮤니케이션) | 객체(수명선) · 상태 | 시간순 메시지 · 상태 전이 | **있음** | `UMLSequenceDiagram` · `StateDiagram` · `CommunicationDiagram` · `C4DynamicDiagram` |
| 플로우(플로우차트 · 액티비티 · BPMN) | 작업 단계 · 분기 | 제어 흐름(다음에 무엇을 하나) | 순서는 있음, 주체는 약함 | `Flowchart` · `ActivityDiagram` · `BPMNDiagram` |

자주 헷갈리는 쌍 — **DFD vs 플로우차트**(DFD 화살표는 데이터, 플로우차트 화살표는 제어), **시퀀스 vs 액티비티**(누가 누구에게
언제 말하나 vs 무엇을 어떤 순서로 하나, 스윔레인을 넣으면 중간쯤), **배포 vs 런타임**(EC2 하나에 API 서버와 워커가 같이 있으면
배포 도식은 상자 하나, 런타임 도식은 상자 둘). 뷰를 묶는 프레임은 `Kruchten4Plus1View` · `ViewsAndBeyondFrame` · `ViewpointFrame`
이고, C4 는 템플릿 여섯(`C4ContextDiagram` · Container · Component · Code · Dynamic · Deployment)과 시스템 지형이다.
예시는 Storybook `VISUALIZATION/Templates/Diagram Examples` 에 모여 있다(KAN-082).

## 정본은 셋, 전부 같은 데이터다

| 경로 | 언제 쓰나 |
| ---- | --------- |
| `.../type-meta`의 `vizTypeRegistry` | 코드에서 질의할 때(**코드 SSOT**) |
| `type.manifest.json` 색인 + `manifest/<id>.json` 상세 (패키지 동봉, 87종) | 파일로 고를 때 — 색인으로 후보를 좁히고 후보의 상세만 연다 |
| 각 컴포넌트 선언 위 JSDoc `@vizType`/`@useWhen`/`@avoidWhen` | IDE 툴팁·`d.ts`를 읽을 때 |

셋은 `vizTypeRegistry`에서 생성·투영된 것이라 어긋나지 않는다(생성기 + 최신성 테스트가 강제).

## 한 컴포넌트가 여러 유형을 겸할 때

`Statistics`·`Cycle`·`Hierarchy`는 `mode` prop에 따라 다른 유형을 그린다.
**이름으로 조회하면 기본 렌더가 아닌 유형이 먼저 잡힐 수 있다** — 기본값은 따로 물어야 한다.

```ts
import {
  vizTypesForExport, defaultVizTypeForExport, vizTypeForVariant, vizTypeRegistry,
} from '@centurio1987/bbangto-ui-visualization/type-meta';

vizTypesForExport(vizTypeRegistry, 'Statistics');        // [VT-513 Waffle, VT-514 Isotype, VT-601 Statistical Infographic]
defaultVizTypeForExport(vizTypeRegistry, 'Statistics');  // VT-601 — prop 없이 렌더하면 나오는 그림
vizTypeForVariant(vizTypeRegistry, 'Statistics', 'waffle'); // VT-513
```

상세 파일의 `variants`는 `{ prop, value, isDefault? }` 꼴이라 **값을 어느 prop에 넣을지**까지 담는다.

## 매니페스트 스키마

색인 `type.manifest.json` 은 열 이름을 한 번만 적고 유형을 한 줄씩 늘어놓은 표다.

```jsonc
{
  "axis": "viz-type",
  "detail": "manifest/{id}.json",         // 상세 파일 자리(패키지 루트 기준)
  "columns": ["id","name","kind","category","exportNames","aliases","summary","tags","metaStatus"],
  "rows": [
    ["VT-202","Process Steps","pattern","process-flow",["ProcessSteps"],["process infographic","how-to","step-by-step"],"순차 스텝 체인(배지+커넥터)",["infographic"],"authored"]
    // …87행
  ]
}
```

상세 `manifest/VT-202.json` 은 그 유형 하나의 전체다.

```jsonc
{
  "id": "VT-202",
  "name": "Process Steps",
  "kind": "pattern",                       // 'template' | 'pattern'
  "exportNames": ["ProcessSteps"],
  "variants": [ /* { prop, value, isDefault? } — 있을 때만 */ ],
  "metaStatus": "authored",                // 전량 authored (pending 0)
  "completeness": { "exportCount": 1, "hasVariant": false, "useWhenCount": 2, "primitiveCount": 3 },
  "meta": {
    "category": "process-flow",            // A~G 7대역
    "summary": "순차 스텝 체인(배지+커넥터)",
    "dataShape": ["process"],
    "structuralTraits": ["sequential"],
    "primitives": ["node", "leader", "grid"],
    "aliases": ["process infographic", "how-to", "step-by-step"], "tags": ["infographic"],
    "useWhen": ["튜토리얼/워크플로를 순서대로 안내할 때", "…"],
    "avoidWhen": ["조건 분기가 있으면 Flowchart(VT-201) 사용", "…"],
    "related": ["VT-201", "VT-208"]
  }
}
```

`id` 체계: `VT-1xx` 엔지니어링 · `2xx` 프로세스 · `3xx` 계층/관계 · `4xx` 시간축 ·
`5xx` 데이터 차트 · `6xx` 인포그래픽/에디토리얼 · `7xx` 개념 프레임워크.

> 인벤토리 문서에는 VT 행이 **90개**지만 레지스트리·매니페스트는 **87개**다. 차이 3은 제품 범위 밖으로
> 정한 유형이고 컴포넌트가 없다. 누락이 아니라 의도적 제외다.
>
> - VT-520 Data Table — 행·열 원자료를 조회하는 일은 SVG 그림이 아니라 DOM 표의 일이다. core 의 `Table`·`DataGrid` 를 쓴다.
> - VT-610 Infographic Resume — 개인 문서에 특화된 조합이라 유형으로 두지 않았다. 아래 「원하는 것이 없을 때」처럼 조립한다.
> - VT-611 Scrollytelling — 스크롤 연동은 정적 SVG 컴포넌트의 범위 밖이다. 그림은 이 패키지로 그리고 스크롤 연동은 앱이 맡는다.

## 스타일(paint) 축은 별개다

`@centurio1987/bbangto-ui-visualization-style-guide-catalog`가 30종 스타일 가이드를 낸다.
그쪽 쇼케이스는 **페인트 비교용 데모**라 유형을 셋만 그린다 — 그릴 수 있는 그림의 목록이 아니다.

```tsx
import { VisualizationStyleGuideProvider } from '@centurio1987/bbangto-ui-visualization';
import { blueprintTechnical01VizStyleGuide } from '@centurio1987/bbangto-ui-visualization-style-guide-catalog';

<VisualizationStyleGuideProvider styleGuide={blueprintTechnical01VizStyleGuide}>
  <Flowchart data={…} />
</VisualizationStyleGuideProvider>
```

Provider는 기본으로 JetBrains Mono를 Google Fonts에서 불러온다. 글꼴을 직접 호스팅하거나 CSP로
외부 요청을 막는 앱은 `fonts="none"`으로 끈다. 글꼴은 `document.head`에 한 번만 들어가므로
(`#bbangto-font-jetbrains-mono`) core Provider 안에 겹쳐도 요청이 두 번 나가지 않는다.
외부 요청을 0건으로 만들려면 문서 안의 Provider 전부에 `fonts="none"`을 준다. SSR HTML에는 `@import`가
들어가지 않고 화면이 켜진 뒤에 불러온다.

## 정적 렌더(서버 문자열 렌더)

`renderToStaticMarkup` 은 effect 를 돌리지 않아, Provider 와 preset 래퍼가 런타임에 `<head>` 에 넣는 시트가 빠진다.
그 시트 없이 구운 HTML 은 도형이 브라우저 기본값(검정 채움)으로 나온다. 네 패키지가 그 시트를 `{ id, css }` 목록으로 낸다 —
목록을 `<head>` 에 깔고 마크업을 붙이면 브라우저에서 마운트한 것과 같은 그림이 나온다.

```tsx
import { renderToStaticMarkup } from 'react-dom/server';
import { coreStaticStyles } from '@centurio1987/bbangto-ui-core';
import { vizStaticStyles } from '@centurio1987/bbangto-ui-visualization';
import { motifStylesOf } from '@centurio1987/bbangto-ui-style-guide-catalog';
import { vizMotifStylesOf } from '@centurio1987/bbangto-ui-visualization-style-guide-catalog';

const body = renderToStaticMarkup(<App />); // StyleGuideProvider(ui) · VisualizationStyleGuideProvider(viz) 를 품은 트리
const sheets = [...coreStaticStyles(), ...vizStaticStyles(), ...motifStylesOf(ui), ...vizMotifStylesOf(viz)];
const head = sheets.map((s) => `<style id="${s.id}">${s.css}</style>`).join('');
```

- `id` 는 런타임이 쓰는 `<style id>` 와 같다. 같은 페이지에서 나중에 런타임이 돌아도 id 로 중복을 걸러 두 번 들어가지 않는다.
- 목록은 한 패키지 안에서 런타임 주입 순서다. 패키지 사이 순서는 소비자가 정한다.
- 글꼴(`fonts`)은 목록에 없다 — 바깥 요청이라 정적 HTML 에서는 소비자가 글꼴을 직접 싣는다.

## 원하는 것이 없을 때

87종 중 맞는 유형이 없으면 **atom 과 molecule 로 그림을 조립한다.** 라이브러리를 빼거나 다른 차트·다이어그램
라이브러리로 바꿀 일이 아니다. 87종도 같은 atom 으로 만들어져 있어서, 조립한 그림도 스타일 가이드를 바꾸면 함께
다시 칠해진다. 순서는 넷이다.

1. **유형에서 찾는다.** `selectVizTypes` 로 좁히고 `useWhen`/`avoidWhen` 으로 확정한다(위 「유형 고르는 순서」).
   이름이 달라도 `aliases` 에 같은 그림이 있을 수 있다. `match: 'all'` 이 빈 배열이면 축을 하나씩 빼고 다시 묻는다.
2. **가까운 유형이 있으면 그 컴포넌트의 prop 부터 본다.** prop 과 채택 근거(`@useWhen`·`@avoidWhen`)는
   `dist/index.d.ts` 의 JSDoc 에 있다.
3. **없으면 atom 으로 조립한다.** 부품은 아래 표에 있다. 노드-엣지 그림은 좌표를 호출자가 정한다(자동 배치 없음).
   트리·트리맵처럼 배치를 계산해야 하면 `geometry` 의 순수 함수를 쓴다. 색·선은 비워 둔다 — 비워 두면
   `VisualizationStyleGuideProvider` 의 스타일 가이드가 칠한다. 그래서 그림은 Provider 안에 둔다. 밖에 두면 기본 색
   규칙이 없어 도형은 검게 채워지고, 엣지는 선이 그려지지 않아 검은 화살촉만 남는다.
   `Node` 는 `Canvas` 바로 아래에 둔다. `<g>`·Fragment 안에 넣거나 `id`·`x`·`y`·`width`·`height` 를 props 로
   받지 않는 래퍼로 감싸면 `Edge` 가 id 로 노드를 찾지 못한다(「구현 규약 · 작성 모델」).
4. **개선 요청은 그다음이다.** 그림을 완성한 뒤, 다른 앱에도 쓸모 있는 유형이면 저장소에 제안한다. 요청을 이유로
   구현을 멈추거나 라이브러리를 바꾸지 않는다.

| 층 | 부품 |
| --- | --- |
| atom | `Canvas` · `Node` · `NodeLabel` · `Edge` · `EdgeLabel` · `Markers` · `Tag` · `Boundary` · `Lane` · `Lifeline` · `GridLayer` · `Axis` · `BandEdge` · `StatNumber` · `IndexBadge` · `IconBadge` · `RingSegment` · `ProportionBlock` · `PictographUnit` · `MilestoneMarker` · `PyramidLayer` · `VsDivider` · `IsoPrism` |
| molecule | `PersonNode` · `ExternalNode` · `ContainerNode` · `DatabaseNode` · `QueueNode` · `DecisionNode` · `ProcessNode` · `C4Box` · `ClassBox` · `StateNode` · `EntityTable` · `StepConnector` · `CalloutLeader` · `StatCard` · `MockupNode` · `ActorGlyph` · `LegendBlock` |
| 배치 계산(`geometry`) | `tidyTreeLayout` · `squarifyLayout` · `sankeyLayout` · `chordLayout` · `fishboneLayout` · `icebergLayout` · `hexLayout` |

### 예제 — 결정 그림

노드 셋과 엣지 둘로 그린 작은 결정 그림이다. 색을 주지 않았으므로 감싼 Provider 의 스타일 가이드가 칠한다.
이 예제는 저장소 Storybook 의 `Overview/Extend When Missing` 이 실제로 그려 확인한다.

```tsx
import { Canvas, Edge, Node, NodeLabel } from '@centurio1987/bbangto-ui-visualization';

// 87종 어디에도 맞지 않는 그림은 atom 으로 조립한다. 좌표는 호출자가 정하고(자동 배치 없음),
// 색·선은 비워 둔다 — 비워 두면 VisualizationStyleGuideProvider 의 스타일 가이드가 칠한다.
// Node 는 Canvas 바로 아래에 둔다. 그래야 Edge 가 id 로 노드를 찾는다.

const W = 140;
const H = 56;
const nodes = [
  { id: 'ask', x: 170, y: 16, title: '예산이 1억을 넘는가', shape: 'diamond' as const },
  { id: 'vendor', x: 40, y: 136, title: '외주 입찰', shape: 'rounded' as const },
  { id: 'inhouse', x: 300, y: 136, title: '내부 개발', shape: 'rounded' as const },
];

export function DecisionSketch() {
  return (
    <Canvas viewBox="0 0 480 208" width={480} height={208} title="예산에 따른 개발 방식 결정">
      {nodes.map((n) => (
        <Node key={n.id} id={n.id} x={n.x} y={n.y} width={W} height={H} shape={n.shape} />
      ))}
      {nodes.map((n) => (
        <NodeLabel key={`${n.id}-label`} x={n.x} y={n.y + H / 2} width={W} title={n.title} />
      ))}
      <Edge from="ask" to="vendor" fromSide="left" toSide="top" routing="orthogonal" markerEnd="arrow" label="예" />
      <Edge from="ask" to="inhouse" fromSide="right" toSide="top" routing="orthogonal" markerEnd="arrow" label="아니오" />
    </Canvas>
  );
}
```

## 바뀐 동작 (KAN-080)

앞 판을 쓰던 앱이 알아야 할 동작 변화다. 셋 다 예전 코드를 고치지 않아도 돈다. 그림이 달라지는 곳은 1 · 2 에 적었다.

### 1. 한글 글자 폭과 내용으로 크기를 정하는 노드

- 글자 폭 어림이 한글 · 한자 · 가나를 1em 으로 센다(예전에는 모든 글자를 0.55em). 그래서 한글 노드 글자가 상자를 넘지 않는 대신
  줄이 더 일찍 나뉘고, 공백 없는 긴 한글 어절도 글자 단위로 줄을 바꾼다. 브라우저 측정값을 쓰려면
  `VisualizationStyleGuideProvider` 에 `measureText` 를 준다.
- `AutoSizeNode` 는 width · height 를 받지 않고 제목 · 부제 · 도형으로 크기를 정한다(`autoNodeSize`).
- `Canvas` 는 직접 자식의 타입에 정적 함수 `vizBoxes(props, ctx)` 가 있으면 그 상자를 노드 위치 목록(registry)에 올린다.
  `AutoSizeNode` 와 아래 3 의 끼워 넣은 템플릿을 `Edge` 로 이을 수 있는 까닭이다. `vizBoxes` 가 없는 래퍼로 감싼 `Node` 는
  예전처럼 `Edge` 가 찾지 못한다.

### 2. 스타일 가이드의 wrapper 가 템플릿 안에도 닿는다

가이드가 `wrapperComponents` 로 `Node` · `Tag` · `EdgeLabel` 등을 바꾸면, 예전에는 앱이 직접 그린 원자에만 닿고 템플릿 ·
분자 · `Edge` 가 그린 것에는 닿지 않았다. 지금은 템플릿 안의 노드 · 태그 · 연결선 라벨도 그 wrapper 를 거친다.

- 가이드를 고른 그림에서 템플릿 노드에 그 가이드의 장식(고스트 윤곽 · 그림자 · 받침)이 붙는다. 장식도 `Node` 라
  `[data-bbangto-viz-node]` 로 세면 함께 잡힌다. 템플릿이 그린 노드만 세려면
  `:not([data-viz-wrapper-ghost]):not([data-viz-wrapper-underlay])` 를 붙인다.
- 트리 가지 선(SitemapTree · WorkBreakdownStructure) · IsometricScene 의 입체 연결선 · UMLSequenceDiagram 의 생명선도
  원형 `Edge` · `Lifeline` 으로 그려, 가이드의 `Edge` · `Lifeline` wrapper 를 거친다.
- 메시지 이름(SequenceDiagram · UMLSequenceDiagram · CommunicationDiagram), UMLPackageDiagram 의존의 스테레오타입,
  BPMNCollaborationDiagram 메시지 흐름의 라벨도 원형 `EdgeLabel` 로 그려 가이드의 `EdgeLabel` wrapper 를 거친다.
  메시지 이름은 상자의 화살표 쪽 끝을 기준점에 두므로(`anchor`) 가이드가 글자 크기 · 여백을 키워도 상자가 화살표와
  겹치지 않는다.
- 가이드에 wrapper 가 없으면 그림은 예전과 같다. UMLSequenceDiagram 의 생명선 머리만 SequenceDiagram 생명선과 같은
  모양이 됐다. 모서리가 각지고, 이름이 제목 글꼴로 머리 가운데에 놓인다. 가이드와 상관없이 바뀐다. 위 다섯 템플릿의
  라벨은 글자 · 크기 · 색 · 서체가 같고, 바탕 없는 상자가 하나 붙으며 글자 높이가 2px 안에서 움직인다.

### 3. 템플릿을 다른 그림 안에 끼워 넣는다

템플릿은 자기 `<svg>` 를 그려서, 바깥 `Canvas` 안에 넣으면 svg 안의 svg 가 되고 바깥 `Edge` 가 템플릿 안 노드를 찾지
못했다. 지금은 템플릿에 `as="group"` · `id` · `x` · `y` 를 주면 바깥 Canvas 안의 `<g>` 로 그려진다.

```tsx
import { AutoSizeNode, C4ContextDiagram, Canvas, Edge, Flowchart } from '@centurio1987/bbangto-ui-visualization';

<Canvas viewBox="0 0 1240 520" width={1240} height={520} title="주문 · 결제 시스템">
  <Flowchart as="group" id="flow" x={20} y={170} viewBox="0 0 560 220" data={flowData} />
  <C4ContextDiagram as="group" id="ctx" x={640} y={90} viewBox="0 0 580 390" data={c4Data} />
  <AutoSizeNode id="gw" x={502} y={430} title="API 게이트웨이" />
  {/* 순서도 안의 노드 pay, C4 안의 시스템 pg — 아래에서 들어가는 선은 꺾는 점을 준다 */}
  <Edge from="gw" to="flow/pay" fromSide="left" toSide="bottom" waypoints={[{ x: 440, y: 450 }]} label="주문 요청" />
  <Edge from="gw" to="ctx/pg" fromSide="right" toSide="bottom" waypoints={[{ x: 770, y: 450 }]} label="결제 위임" />
  <Edge from="flow" to="ctx" /> {/* 그룹 상자끼리 */}
</Canvas>
```

- 끼워 넣은 템플릿은 바깥 `Canvas` 의 **직접 자식**으로 둔다. 그래야 Canvas 가 그 상자를 registry 에 올린다.
- 크기는 바꾸지 않는다. 템플릿 viewBox 의 왼쪽 위가 `x` · `y` 에 오고, viewBox 의 한 단위가 바깥 그림의 한 단위다.
  `width` · `height` 는 쓰지 않는다.
- 그룹 상자는 viewBox 가 아니라 **그린 것을 감싸는 상자**다(노드와 경계 · 범례). 그래서 그룹으로 가는 선이 여백이 아니라
  그린 것의 가장자리에서 끝난다(시퀀스 도식은 참여자 머리와 조각 상자만 재고 생명선은 재지 않는다). 노드가 고르지 않게 놓여 가장자리 가운데가 비어 있으면 안 노드(`그룹id/노드id`)로 잇는다.
- `Edge` 의 꺾은선은 끝 구간을 늘 가로로 긋는다. 위나 아래에서 들어가게 하려면 `toSide` 와 `waypoints` 를 함께 준다.
- 바깥 `Edge` 는 `to="그룹id"` 로 그룹 상자에, `to="그룹id/노드id"` 로 안 노드에 닿는다. 시퀀스 도식은 참여자 머리가 노드다.
- 노드를 `Edge` 로 잇는 템플릿 37개만 상자를 올린다. 나머지 32개(차트 · SitemapTree · WorkBreakdownStructure · KanbanBoard ·
  GitGraph · SankeyDiagram · Fishbone · 메타 프레임 셋 등)는 끼워 넣을 수 있지만 상자를 올리지 않으므로, 바깥 `Edge` 로
  이으려면 좌표(`{ x, y }`)를 준다.
- `id` 가 없으면 상자를 올리지 않고 경고한다. 바깥 `Canvas` 가 없는 곳에서 `as="group"` 을 주면 예전처럼 svg 로 그리고 경고한다.
- 저장소 Storybook 의 `VISUALIZATION/Embedding` 이 이 모양을 브라우저에서 그려 바깥 선의 양 끝이 눈에 보이는 도형 테두리에 닿는지 확인한다.

## 구현 규약 (구 PLAN §C-2)

새 유형을 더하거나 컴포넌트를 고칠 때 지키는 규약이다. 소비자에게는 공개 계약이기도 하다 —
어떤 props 가 오고, 무엇을 지원하지 않는지가 여기서 정해진다.

### 구조

- **geometry 는 컴포넌트에, paint 는 스타일 레이어에.** 컴포넌트는 리터럴 색 대신 시맨틱 data 속성
  (`data-viz-part="shape"` · `data-bbangto-viz-edge` · `data-bbangto-viz-pattern` …)을 낸다.
  `src/provider/contractCss.ts` 의 계약 스타일시트가 그 속성을 `--bbangto-viz-*` 토큰에 묶는다.
  예외는 면 위에 반투명 검정을 얹는 음영·틴트(`Node` cube 면, `IsoPrism`, `IsometricScene` 바닥 그림자, `Lane`,
  `KanbanBoard` 열 바탕, `RequirementDiagram` 머리 띠)뿐이다 — 어떤 스타일 가이드 위에서도 같은 명암을 내는 장치라
  토큰을 따르지 않는다. Storybook `VISUALIZATION/Templates/Paint Gate`
  (`apps/storybook/src/stories/visualization/TemplatePaintGate.stories.tsx`)가 이 규약을 검사한다. 검사는
  `_paintGateFixtures.tsx` 의 표본(fixture)을 그리고, `src/templates/index.ts` 가 내보내는 템플릿마다 표본이 하나씩
  있어야 한다. 새 템플릿을 내보내고 표본을 더하지 않으면 `test:unit` 에서
  `packages/foundations/src/vizPaintGateCoverage.test.ts` 가 그 템플릿 이름으로 실패한다.
- **명시한 prop 이 이긴다.** 사용자가 준 `fill`·`stroke` 는 인라인 `style` 로 렌더된다. SVG presentation
  attribute 는 author stylesheet 에 지기 때문이다. attribute 안의 `var()` 는 색·글꼴 속성(`fill`·`stroke`·
  `font-family`)에서는 풀린다 — 2026-10-08 Playwright 1.61.0 의 chromium 149 · firefox 151 · webkit 26.5 에서
  확인했고, 출시판 Safari 와 옛 판 브라우저는 확인하지 않았다. `transform` 속성 안의 `var()` 는 세 브라우저 모두
  풀지 않으므로 쓰지 않는다.
- **토큰 계층**: `VisualizationFoundation`(tokens 패키지) → `vvar()` 가 만드는 `var(--bbangto-viz-…)` →
  `VisualizationStyleGuideProvider` 가 CSS 변수와 계약 스타일시트(`[data-bbangto-viz-style-guide]` 범위)를 주입한다.
  Provider 밖에는 둘 다 없어서, 색 prop 을 주지 않은 도형은 SVG 기본값(검은 채움 · 선 없음)으로 그려지고 엣지는
  선이 그려지지 않는다. 화살촉 마커(`Edge` 기본값 `markerEnd="arrow"`)는 따로 칠해져 검은 삼각형만 남는다
  (2026-10-09·10 chromium 실측 — atom 조립 예제와 Flowchart·Mindmap, 화살촉은 2026-10-10 Flowchart·atom 예제).
  무채색 `baseVisualizationFoundation` 으로 떨어지는 것은 `useVizFoundation()` 이 돌려주는 JS 값뿐이다.
- **스타일 가이드는 core 와 같은 모양이고 core 에 기대지 않는다.** `VisualizationStyleGuide` 는 core `StyleGuide` 의
  구조를 로컬로 다시 선언했다. 이 패키지의 런타임 의존은 `@centurio1987/bbangto-ui-tokens` 하나다.
- **레이어**: `atoms/` → `molecules/` → `patterns/` · `templates/`(다이어그램·인포그래픽 유형). 배치 계산은 `geometry/` 의 순수 함수다.
- **마커 id 가 겹치지 않는다.** `Canvas` 가 `useId` 로 캔버스마다 마커 id 를 따로 만든다. defs 가 더 필요하면
  Provider 의 `useVizDefsPrefix()` 를 쓴다.
- **렌더 중에 DOM 을 재지 않는다.** 글자 폭은 `geometry/text.ts` 의 `estimateWidth` 로 추정하고
  `getComputedTextLength` 는 쓰지 않는다 — 그래서 서버 렌더와 브라우저 렌더의 결과가 같다.
- **모션 줄이기를 따른다.** `prefers-reduced-motion: reduce` 면 스타일 가이드 범위 안의 애니메이션·전환을 사실상 끈다.
  꼭 남겨야 하는 움직임에만 `data-bbangto-viz-animate="essential"` 을 붙인다(`src/provider/defs.ts`).

### 작성 모델

- **노드-엣지 유형은 좌표를 호출자가 준다.** Flowchart·C4·UML 처럼 노드와 엣지로 그리는 유형에는 자동 레이아웃
  엔진이 없다 — `data.nodes` 의 `x`·`y`·`width`·`height` 를 그대로 그린다. 트리·트리맵·차트처럼 배치가 데이터에서
  정해지는 유형만 `geometry/` 의 순수 함수(`tidyTreeLayout`·`squarifyLayout` 등)로 위치를 계산한다.
  텍스트 DSL 파서와 mermaid·dagre·d3 의존은 없다.
- **표기 키트이지 검증기가 아니다.** BPMN·ArchiMate·SysML 같은 표준의 의미와 제약을 런타임에 검사하지 않는다.
- **`children` 과 `data`**: 둘 다 받고, `children` 이 있으면 `children` 만 그린다(둘을 섞지 않는다).
  `data` 항목은 `id` 가 필수다 — 자동 번호를 매기면 SSR 과 CSR 의 id 가 어긋난다.
- **`children` 모드의 노드 등록은 한 단계뿐이다.** `Canvas` 는 바로 아래 자식 엘리먼트의 props 에서
  `id`·`x`·`y`·`width`·`height` 를 읽어 엣지가 찾을 좌표로 등록한다. `<g>`·Fragment 처럼 다른 엘리먼트 안에 넣은 노드나
  그 다섯 값을 props 로 받지 않는 래퍼 컴포넌트는 등록되지 않는다. 그 id 를 가리키는 `Edge` 는 콘솔 경고만 내고
  그려지지 않는다(throw 하지 않는다). 그럴 때는 `Edge` 의 `from`/`to` 에 `{ x, y }` 를 직접 주거나 노드를 `Canvas` 바로 아래에 둔다.
- **`NodeLabel` 은 기본이 `wrap`(어절 단위 줄바꿈, `maxLines` 기본 3)이고 `truncate`(말줄임)를 고를 수 있다.**
  한 줄에 눌러 맞추는 `fit`(SVG `lengthAdjust`)은 폰트가 대체되면 글자가 찌그러지므로 직접 골라야만 켜진다.

### 공통 계약 (ORD-010 이후 유형 전부)

- **props 이름**: 주 입력 `data`, 대체 모드 `children`, 항목 배열 `items`/`series`, 항목 필드 `{ id, label, value, color? }`
  (`id` 는 필수 string), 값 포맷 `formatValue?: (n) => string`, 차트 도메인 `domain?: [min, max]`
  (없으면 데이터에서 계산하고 0 기준선을 넣는다).
- **data 속성은 두 갈래다.** 테스트·외부 셀렉터용 공개 훅은 `data-bbangto-viz-*`(`-bar`·`-point`·`-line`·`-axis`·`-tick`·
  `-band-edge`·`-pattern` …)이고, `data-viz-part="shape"`·`data-viz-part="connector"`·`data-viz-notation` 은 계약 스타일시트만
  쓰는 내부 훅이다.
- **paint 채널을 늘리지 않는다.** 계약 채널은 `shape`·`edge` 둘이다. 면을 갈라야 하는 유형은
  `vvar('palette', 'pN')` 인라인 fill 과 fill-opacity 상수로, 텍스트 위계는 `vvar('typography', …)` 로 낸다.
- **관계선은 가이드의 연결선 대시를 따르고, 표기법이 정한 선은 따르지 않는다.** 스타일 가이드의 `edge.dashPattern` 은
  관계선 훅 `data-viz-part="connector"` 에만 걸린다. 이 훅은 `Edge` 만 단다 — 트리 가지(SitemapTree·WorkBreakdownStructure)와
  IsometricScene 의 연결선도 `Edge` 로 그리고, 템플릿이 훅을 직접 달면 `templates/wrapperRouting.test.tsx` 의 정적 검사가
  실패한다. 축·눈금·뼈대·구분선처럼 같은 edge 칠을 쓰는 구조선에는 달지 않는다. 유형 메타의 `standard` 태그 템플릿(UML·BPMN·ArchiMate·SysML·DMN·ER·Packet)은
  `Canvas` 에 `data-viz-notation` 을 달아 안쪽 연결선의 가이드 대시를 끈다. BPMN 시퀀스 흐름이 점선이 되면 메시지 흐름으로
  읽히기 때문이다. C4 는 태그가 있어도 달지 않는다 — C4 표기는 선 모양을 정하지 않으므로(c4model.com/diagrams/notation)
  관계선처럼 가이드를 따른다. 새 표준 템플릿의 표기법이 선 모양을 정하지 않으면 Dash Gate 의 `GUIDE_FOLLOWING_STANDARD` 에 적는다. 템플릿이 넘긴 인라인 대시(UML 의존 `5 3` 등)는 그대로 남는다. 한 그림에서 대시 선과 대비돼 뜻을 갖는
  실선(Flowchart 에 `dashed` 선이 섞일 때)과 TimelineRoadmap 의 시간 축은 `strokeDasharray="none"` 으로 고정한다.
  Storybook `VISUALIZATION/Templates/Dash Gate`(`TemplateDashGate.stories.tsx`)가 레지스트리의 `standard` 목록을 읽어 이
  규칙을 검사하므로, 표준 템플릿을 새로 내보내면 `Canvas` 두 곳에 훅을 단다. `StepConnector` 는 기본(`arrow`)이 가이드
  대시를 따르고 `variant="dashed"` 는 `6 4` 로 남는다. 두 변형을 한 그림에 섞어 뜻을 가르려면 실선 가이드를 쓴다.
- **면 위 글자는 그 면의 `on-*` 글자색을 쓴다.** 기본 가이드에서 읽힌다고 다른 가이드에서도 읽히지는 않는다
  (synthwave 의 `palette.p2` 와 `edge.stroke` 는 둘 다 `#28E0F0`). 그래서 Provider 가 면 토큰(`palette.p1~p8`·`shape.fill`·
  `shape.stroke`·`canvas.bg`·`c4.l1~l3.bgTint`·`node.<kind>.fill`)마다 그 위에 쓸 글자색을 `--bbangto-viz-on-*` 로 함께 낸다.
  `shape.stroke` 는 도형 선 색으로 칠한 진한 면이고 그 위 글자는 `vvar('on', 'shape', 'stroke')` 다(KAN-083).
  `vvar('palette', 'p2')` 면 위 글자는 `vvar('on', 'palette', 'p2')` 를 쓴다. 값은 가이드가 바라는 글자색(`on.ink`)과 가이드 글자색 넷(`edge.stroke` →
  `shape.stroke` → `boundary.labelColor` → `canvas.bg`) 중 처음으로 면과 4.5:1 을 넘는 것이고, 없으면 검정·흰색 중 대비가
  큰 쪽이다. 반투명 면은 밑에 레인 띠 정도(검정 5%)의 음영이 깔려도 읽히는 쪽을 고르고, 그보다 짙은 음영을 까는
  템플릿(IsometricScene)은 자기 음영을 얹은 면으로 따로 고른다. 가이드는 `foundations.on` 에 면마다 값을 직접 적어 계산값을
  덮을 수 있고, `on.ink` 에 적은 색은 계산의 첫 후보가 된다(KAN-075). 데이터마다 투명도가 바뀌는 면(heatmap 칸 등)은 미리 계산할 수 없어 `useVizFoundation()` 과 같은 계산
  (`src/tokens/onInk.ts`)으로 칸마다 고른다. 글자를 흐리게(opacity) 쓰지 않는다 — 위계는 크기와 굵기로 낸다.
  Paint Gate 와 같은 파일의 `LabelContrastGate` 가 표본 전부를 카탈로그 가이드 전부에서 그려 글자 대비를 재고,
  기준 목록(`_labelContrastBaseline.ts`)은 비어 있다. 새 미달은 목록에 올리지 말고 고친다.
  글자에 도형·연결선 색(`vvar('shape', 'stroke')`·`vvar('edge', 'stroke')`)을 바로 칠하지 않는다 — 그러면 `on.ink` 와
  대비 계산을 건너뛴다. 캔버스 위 글자는 `vvar('on', 'canvas', 'bg')`, 면 안 글자는 그 면의 on 변수, 투명도를 얹은 면은
  `pickOnInk(f, surfacesFor(f, 색, 투명도))` 다. `src/tokens/textPaint.test.ts` 가 소스에서 그 꼴을 막고, 같은 파일의
  `TextInkGate` 가 `on.ink` 를 적은 가이드에서 글자가 그 색으로 칠해지는지 잰다(KAN-075). 사용자가 면 색을 넘긴 부품
  갈래(`fill`·`bgFill`·`headFill`)만 그 면을 계산할 수 없어 연결선 색으로 둔다.
  팔레트 색·캔버스 바탕색도 글자에 바로 칠하지 않는다(소스 검사가 함께 막는다). 예외는 통계 숫자 증감의 의미 색이고,
  가이드가 `on.ink` 를 적었거나 그 색이 밑 면에서 4.5:1 에 못 미치면 숫자와 같은 글자색이 된다. 밑에 올 면이 여럿인 글자(Sankey 이름 · Venn 겹친 자리)는
  그 면 전부에서 읽히는 색을 고르고 `data-viz-ink-multi` 를 단다. 대비 검사와 `TextInkGate` 는 템플릿 표본에 패턴 스토리까지
  그린다. `useVizFoundation()` 은 데이터 없음 분기의 `return` 보다 먼저 부른다(`src/styleGuide/hookOrder.test.ts`).
- **관계선 라벨은 데이터로 받으면 그린다.** `Edge` 는 `label` 을 그린 경로의 가운데(경로를 따라 잰 길이의 절반)에
  바탕과 함께 그리고, `fromLabel`·`toLabel` 은 양 끝에서 경로 안쪽으로 조금 들어가 선 옆(가로선은 위, 세로선은 왼쪽)에
  그린다. 글자 크기는 `labelFontSize` 다. 가운데 라벨이 노드나 다른 라벨과 겹치면 `labelOffset: { x, y }` 만큼 옮긴다 —
  라벨을 넘기는 템플릿의 관계 데이터도 같은 칸을 받는다. 템플릿은 데이터의 라벨 칸을 `Edge` 로 넘긴다 — 관계 label, C4 관계의
  `technology`(「설명 [기술]」 한 줄), StateDiagram 전이 라벨, Flowchart 분기 라벨, ClassDiagram 의 관계 이름 · 양 끝
  다중성(`fromLabel`·`toLabel`) · 클래스 `stereotype`(«…»). ClassDiagram 의 포함 · 집합은 전체 쪽(`from`)에 마름모만
  붙고 부분 쪽에는 화살촉이 없다. KAN-082 전(2.1.0 까지)에는 이 칸들을 받고도 그리지 않았으므로, 그때 채워 둔 라벨은
  새 버전에서 그림에 나타난다. 이미 라벨을 따로 그리던 템플릿(DataFlowDiagram · C4DynamicDiagram · C4SystemLandscapeDiagram
  등)은 자리를 그대로 둔다. `src/templates/edgeLabels.test.tsx` 가 Edge 를 쓰는 템플릿 전부를 서버 렌더해 넣은 글자가 그림에
  정확히 한 번 나오는지 보고, 라벨 칸이 없는 템플릿은 그 파일에 이유와 함께 적는다.
- **화살표 뜻이 섞이면 범례로 가른다.** 관계선의 뜻은 고정 목록 `RELATION_KINDS` 열 가지다 — 호출(`call`) · 비동기
  메시지(`asyncMessage`) · 데이터 이동(`dataFlow`) · 제어 흐름(`controlFlow`) · 배치(`deployment`) · 네트워크 연결(`network`) ·
  의존(`dependency`) · 상속(`inheritance`) · 포함(`composition`) · 집합(`aggregation`). 종류마다 선 모양(`RELATION_LINE_STYLES` —
  대시와 양 끝 화살촉의 짝)이 모두 다르고, 실선 종류는 `strokeDasharray: none` 으로 고정해 가이드의 연결선 대시가 뜻을
  바꾸지 않는다. C4 다섯 · UML 컴포넌트 · UML 배포 · 아키텍처 · 네트워크 토폴로지는 관계 데이터에 `kind` 를 받고(템플릿마다
  쓰는 종류만 — `C4RelationKind` 등), 쓰인 종류가 둘 이상이면 노드 아래에 `LegendBlock` 범례를 붙인다. 범례 위치 · 이름은
  데이터 `legend: { x, y, title, names }` 로 바꾸고 `legend: false` 면 그리지 않는다. 범례 견본 선은 `Edge` 로 그려 템플릿 선과
  같은 매핑을 읽는다. 종류가 붙은 선에는 공개 훅 `data-bbangto-viz-relation-kind` 가 달린다. `kind` 를 안 적은 관계는 예전 선
  모양 그대로다. 표기법 템플릿의 매핑도 낸다 — `classRelationshipLineStyle`(ClassDiagram) · `erCardinalityMarker`(ERDiagram).
  선 라벨 바탕 상자는 한글 · 한자 · 가나를 1em 으로 어림한다(`edgeLabelBox`).
- **배치 도식은 노드를 겹쳐 담는다.** UMLDeploymentDiagram 노드는 `parent` 로 다른 노드 안에 들어가고(좌표는 데이터가 준다 —
  자동 배치 없음, 부모를 먼저 그리고 자식이 있는 노드의 이름은 위쪽), `kind`(«device» · «executionEnvironment») ·
  `stereotype` · `artifacts`(노드 위에 놓인 파일) 를 그린다. C4 의 배포 도식은 `C4DeploymentDiagram` 이다 — 배포 노드
  (`nodes`, `parent` 로 중첩 · `instances` 로 「×N」) 위에 컨테이너 인스턴스(`containers`, `node` 로 올라간 노드)를 놓는다.
  C4 컨테이너는 `shape: 'database' | 'queue'` 로 DB · 큐 모양이 된다. 원문 예 「EC2 하나에 API 서버와 워커」는 배포 도식에서
  상자 하나 안의 둘이고 런타임 도식(C4ContainerDiagram)에서 상자 둘이다(Storybook `Templates/Diagram Examples`).
  두 배포 도식은 그리기 전에 상자를 맞춘다 — 자식이 부모 밖으로 나가거나 부모의 이름 글자 띠 안으로 들어와도 부모 상자가
  자식을 담도록 커지고, 이름 · 스테레오타입 · artifact 칩이 자식과 겹치지 않는다. 데이터가 이미 맞으면 상자는 그대로이고,
  형제 상자끼리 겹치는 것은 옮기지 않는다(Storybook `Templates/G2` 의 「좌표가 어긋난 데이터」 두 예시).
- **인스턴스 · 상호작용 도식.** `ObjectDiagram` 은 클래스 도식의 인스턴스 스냅샷이다 — 머리는 밑줄 친 「이름 : 클래스」
  (`name` 을 비우면 「: 클래스」), 칸은 슬롯(「속성 = 값」) 하나, 링크는 화살촉 없는 선에 이름 · 역할 이름이다. 유형 축에서는
  VT-101 의 별칭 object diagram 이다. `CommunicationDiagram` 은 시퀀스 도식과 같은 상호작용을 객체 사이 링크 위에 번호
  메시지(`order` · `label` · `direction`)로 단다 — VT-108 의 별칭 communication 이다. 둘 다 ClassBox 를 다시 쓰고, ClassBox 는
  빈 칸(속성 · 연산이 없는 칸)을 그리지 않는다(`showEmptyCompartments` 로 예전처럼 세 칸, `nameUnderline` 으로 이름 밑줄).
- **아키텍처 뷰 프레임은 셋이다.** 다른 도식을 슬롯에 담는 조합 프레임 — `Kruchten4Plus1View`(Logical · Development ·
  Process · Physical + Scenarios), `ViewpointFrame`(ISO 42010 관점), `ViewsAndBeyondFrame`(SEI Views and Beyond 의 Module ·
  C&C · Allocation). 영역마다 `slots` 의 도식을 먼저, 없으면 `data` 불릿을 그린다. 유형이 아니라 유형 축(registry)에는 없다.
- **접근성**: 루트 `Canvas` 는 `role="img"`(`accessible="structured"` 면 `group`)와 `title`(선택 `desc`)을 갖는다.
  값은 항상 텍스트로 함께 적는다 — 그래픽만으로 값을 말하지 않는다. 노드 글리프·아이콘 배지 같은 장식은 `aria-hidden` 이다.
- **경계 입력**: 빈 데이터는 빈 캔버스다(throw 하지 않는다). 항목 하나도 그린다. `children`·`data` 를 함께 주면 `children` 이다.
- **지원 범위**: Sankey 는 비순환·좌→우·수동 노드 좌표. GitGraph merge 는 직선. Venn 은 2원 정밀 + 3원 대칭 근사.
  GeoMap 은 호출자가 준 region path 를 그린다(투영 없음, 고정 viewBox). 대량 데이터 최적화는 대상이 아니다.
- **테스트는 두 갈래다.** 순수 geometry 는 `src/**/*.test.ts` 의 vitest 단위 테스트로, 컴포넌트 렌더는 Storybook `play()` 로 본다.
  템플릿이 데이터로 받은 글자를 그리는지만은 vitest 에서 서버 렌더(`react-dom/server`)로 본다(`src/**/*.test.tsx`).
  `play()` 에서는 텍스트 bbox·computed width 를 대조하지 않는다(실행마다 흔들린다) — geometry 가 낸 값과
  attribute 정수를 ±1 로 대조한다.

## 저장소에만 있는 문서

아래 문서는 npm 배포물에 없다. 이 패키지를 고치는 사람을 위한 설계·관리 문서라, 앱을 만들 때 따를 절차가 아니다.

- [`visualization-type-inventory.md`](https://github.com/centurio1987/bbangto-ui/blob/main/packages/visualization/visualization-type-inventory.md) — 유형 축 인벤토리(VT 행 90, 사람용 SSOT)
- [`TYPE_METADATA_STRATEGY.md`](https://github.com/centurio1987/bbangto-ui/blob/main/packages/visualization/TYPE_METADATA_STRATEGY.md) — 유형 메타 레이어 설계·저작 규약
- [`style-classification.md`](https://github.com/centurio1987/bbangto-ui/blob/main/packages/visualization/style-classification.md) — 88장 레퍼런스 기반 스타일 패밀리 분류와 횡단 구현 규칙
- [`viz-style-expansion.md`](https://github.com/centurio1987/bbangto-ui/blob/main/packages/visualization/viz-style-expansion.md) — 88장 밖 스타일 확장 계획

## 라이선스·저장소

[github.com/centurio1987/bbangto-ui](https://github.com/centurio1987/bbangto-ui)
