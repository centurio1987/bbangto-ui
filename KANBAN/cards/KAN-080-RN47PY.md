---
card: KAN-080-RN47PY
title: P 계열 2차(P5~P11) 해소 — 유형 템플릿의 조립 가능성
created: 2026-12-02
scope: packages/visualization/src/**, packages/visualization/README.md, packages/visualization/visualization-type-inventory.md, packages/visualization-style-guide-catalog/src/**, apps/storybook/src/stories/**, .changeset/**
---

# KAN-080-RN47PY — P 계열 2차(P5~P11) 해소 — 유형 템플릿의 조립 가능성

## 전략
지시 원문은 `KANBAN.md` 카드의 `원문:` 블록에 있다(중복 보관하지 않음).

### 다시 세운 까닭 (2026-12-02)

KAN-082(viz 도식 스펙 표현력 확장)가 2026-11-27 에 main 에 들어왔다. 두 카드는 같은 템플릿 파일을 고치므로 KAN-082 를 먼저 하기로 2026-11-24 에 유저가 정했고, 뒤에 하는 이 카드는 KAN-082 가 바꿔 놓은 코드를 보고 전략을 다시 세운다. 아래 진단은 visualization 2.1.0 main(`99c25ca`)에서 다시 잰 값이다.

### 진단 — P5~P11 의 지금 상태

| 번호 | 보고서 제목 | 지금 상태 | 근거 |
|---|---|---|---|
| P5 | 템플릿이 가이드의 wrapper 등록을 건너뛴다 | 남음, 그리고 넓어졌다 | 템플릿 69개 중 `useVizWrapperComponent` 를 거치는 것 0개. 템플릿이 원형을 직접 그린다 — Node 23개 · EdgeLabel 8개 · Tag 2개 · ClassBox 5개 · EntityTable 2개. 분자 8개(DatabaseNode · DecisionNode · C4Box 등)도 안에서 Node 를 직접 그린다. KAN-082 뒤로 Edge 가 라벨을 EdgeLabel 로 직접 그려(`atoms/Edge.tsx:175`) Edge 를 쓰는 템플릿 36개도 같은 문제를 갖는다 |
| P6 | 템플릿이 자기 Canvas 를 소유한다 | 남음 | 69개 중 68개가 `<Canvas>` 를 그린다(나머지 하나 ZenUMLDiagram 은 SequenceDiagram 을 감싼다). Canvas 가 노드 위치 목록(registry)과 화살촉 정의(markers)를 함께 쥐고, registry 는 `data` 나 바로 밑 자식의 x · y · width · height 에서만 만든다(`atoms/Canvas.tsx:23-52`) |
| P7 | 선언 필드가 렌더에 닿지 않는다 | KAN-082.1 이 고침 | 템플릿 전부를 서버 렌더해 라벨 계열 칸이 나오는지 보는 시험이 있다(`templates/edgeLabels.test.tsx`) |
| P8 | `Edge.label` 을 받고 버린다 | KAN-082.1 이 고침 | `atoms/Edge.tsx:174` 가 경로 가운데에 라벨을 그린다 |
| P9 | ClassBox 빈 칸을 숨길 수 없다 | KAN-082.4 가 고침 | `molecules/ClassBox.tsx:62-63` |
| P10 | 글자 폭 계산이 스크립트를 안 본다 | 남음, 그리고 둘로 갈렸다 | `geometry/text.ts:7` 은 여전히 글자 수 × 0.55em + 1em 이고 `wrapText` 는 공백으로만 나눈다. KAN-082 가 한글을 1em 으로 세는 `labelTextWidth`(`atoms/EdgeLabel.tsx:20`)를 EdgeLabel 에만 더해, 같은 글자의 폭을 재는 함수가 둘이다. 배포 템플릿 둘은 둘 중 큰 값을 쓴다. `MilestoneMarker`(글자 수 × 9) · `GeoMap`(글자 수 × 0.6em)은 따로 센다 |
| P11 | 관계 매핑을 export 하지 않는다 | KAN-082.2 · .1 이 고침 | `atoms/relationKind.ts` 의 `RELATION_LINE_STYLES` · `classRelationshipLineStyle` · `erCardinalityMarker`, 포함 · 집합 `markerEnd: 'none'` |

이 카드에 남는 것은 P5 · P6 · P10 과, 카드 목표의 「내용 기반 크기 노드」, 소비 측 계획(`~/.claude/plans/publish-report-skill.md` 「상류 카드 A」)이 함께 적은 「측정기 주입」이다.

### 소비자가 지금 하는 일

~/resume 의 도식 45개가 viz 에서 가져오는 것은 Canvas 42 · Edge 31 · `useVizFoundation` 36 이고 템플릿은 ProcessSteps 하나뿐이다. 노드는 자기 중간층(`diagrams/_frame.tsx` 의 `RoleBox` · `roleBoxHeight`)으로 그린다. 그 하나도 Canvas 안에 ProcessSteps 를 `viewBox`(520×300)로 620 폭에 1.19배 키워 중첩 svg 로 넣는다(`diagrams/lync-drawer-plugin/PluginAdditionFlowDiagram.tsx:97-98`). 템플릿의 설명 글자 11 을 인쇄 최소 13 위로 올리려는 것이다(같은 파일 94-96 줄 주석). 가이드 wrapper 는 Node · Tag · EdgeLabel · ClassBox · EntityTable 다섯을 등록한다(`design/style-guide/resume.viz.tsx:394`).

### 접근

**P10 을 먼저 한다.** 폭 계산은 줄바꿈 · 라벨 바탕 · 노드 크기가 모두 쓰는 바닥이라, 내용 기반 크기 노드와 끼워 넣기의 크기 계산이 그 위에서 돈다.

- 글자 폭을 재는 함수를 `geometry/text.ts` 하나로 모은다. 한글 · 한자 · 가나는 1em, 공백은 따로, 그 밖의 글자는 지금 값으로 세고, 넘침 가드로 쓰이므로 실제 폭보다 작게 나오지 않게 한다. EdgeLabel 의 `labelTextWidth`(연결선 라벨과 Edge 끝 라벨이 쓴다, `atoms/Edge.tsx:168`)는 이 함수를 부르게 바꾸고, 따로 세던 곳(배포 템플릿 둘 · MilestoneMarker · GeoMap)도 이 함수로 바꾼다. NodeLabel 은 지금도 `geometry/text.ts` 를 부르므로(`atoms/NodeLabel.tsx:2`) 고친 함수를 그대로 받는다.
- `wrapText` 는 공백 없는 한글 어절이 폭을 넘으면 글자 단위로 나눈다.
- 실제 폭은 브라우저에서만 잴 수 있다. 서버 렌더(`renderToStaticMarkup`)도 돌아야 하므로 어림을 기본으로 두고, 앱이 재는 함수를 Provider 로 넘기면(측정기 주입) 폭을 재는 부품이 그 값을 쓴다.
- 어림이 실제 폭 이상인지는 Storybook 브라우저 시험에서 `getComputedTextLength` 로 한글 · 라틴 · 섞인 표본을 재서 본다.

**내용 기반 크기 노드를 더한다.** 제목 · 부제 · 모양을 받아 같은 안쪽 여백이 나오는 크기를 계산하는 순수 함수(`contentBox` 와 위 폭 계산을 쓴다)와, 크기를 받지 않고 그 함수로 정하는 노드 분자를 둔다. 이 노드는 width · height 를 props 로 받지 않으므로 지금 Canvas registry 가 못 찾는다. 그래서 Canvas 가 자식 컴포넌트 타입에 붙은 정적 함수 `vizBoxes(props)` 로 상자를 얻게 넓힌다. 렌더 도중에 바깥 registry 에 써 넣는 방법은 렌더 순서에 기대므로 쓰지 않는다 — 정적 함수는 서버 렌더 한 번으로 끝난다. 이 확장은 끼워 넣기(P6)가 그대로 다시 쓴다.

**P5 — 템플릿 안의 원형 호출이 이름으로 가이드 wrapper 를 찾게 한다.** 원형 Node 자체가 wrapper 를 찾게 하면 wrapper 가 원형 Node 를 그리므로 자기를 다시 부른다. 그래서 원형 export 는 그대로 두고, 이름으로 wrapper 를 찾아 없으면 원형을 그리는 대리 부품을 안에 두어 템플릿 · 분자 · Edge 가 그것을 부르게 바꾼다. 같은 결함이 다시 생기지 않게, 템플릿 · 분자 · Edge 가 원형을 직접 그리는 곳이 없는지 보는 정적 검사를 둔다.

P5 를 고치면 그림이 바뀐다. 카탈로그 가이드 30종이 모두 Node · Tag · EdgeLabel wrapper 를 등록해 두었고, Storybook 은 모든 스토리를 blueprint 가이드로 감싼다(`apps/storybook/.storybook/preview.tsx:143`). blueprint 의 Node wrapper 는 노드 뒤에 +4/+4 점선 윤곽을 겹치고 Tag wrapper 는 글자를 `[대문자]` 로 바꾼다(`visualization-style-guide-catalog/src/blueprintTechnical.tsx:155-178`). 그래서 템플릿 스토리 그림이 바뀌고, 태그 글자를 찾는 play 시험이 실패할 수 있다. publish-report 는 「프리셋 Node 래퍼 가운데 칸 밖으로 장식을 내미는 것이 있다(organic-blob 은 좌우로 28)」를 이미 적어 두었다(`~/.claude/skills/publish-report/SKILL.md:169`). 그래서 P5 묶음 끝에 가이드 30종 × 대표 템플릿의 그림을 찍어 장식이 선 · 글자와 겹치는지 보고, 겹치는 가이드 wrapper 는 고친다.

**P6 — 템플릿을 남의 Canvas 안에 끼워 넣는다.** 템플릿에 `as="group"` 을 주면 자기 Canvas 대신 `<g>` 를 그리고, x · y 로 옮기며, 바깥 Canvas 의 화살촉 정의를 쓴다. 템플릿 뿌리를 부품 하나(단독이면 Canvas, 끼워 넣기면 `<g>`)로 모아 68개에 같이 붙인다. 바깥 Edge 가 끼워 넣은 템플릿의 안 노드를 잇도록, 노드와 선을 그리는 템플릿 36개는 `vizBoxes` 로 안 노드 상자를 바깥 registry 에 올린다. 안 노드 id 는 바깥 노드 id 와 겹칠 수 있으므로 끼워 넣은 템플릿의 id 를 앞에 붙인다(`그룹id/노드id`). 끼워 넣기에서는 크기를 바꾸지 않고 옮기기만 한다 — 안 노드 상자를 바깥 목록에 올릴 때 좌표를 옮기기만 하면 되고, 템플릿 글자가 바깥 그림과 같은 크기 기준으로 나온다. 템플릿 글자를 키워야 하는 그림은 지금처럼 `as` 없이 `viewBox` 로 키워 쓴다.

### 하지 않는 것

- P7 · P8 · P9 · P11 은 KAN-082 가 고쳤다. 이 카드는 다시 고치지 않는다.
- Statistics 카드처럼 내용이 캔버스 크기를 넘는 템플릿을 캔버스에 맞추는 일(publish-report 가 「KAN-080 의 몫」으로 적었다, `~/.claude/skills/publish-report/SKILL.md:165`)은 템플릿 배치 전체의 일이라 이 카드에 넣지 않는다 — 아래 「정할 것」 4.
- ~/resume 이 2.x 로 올라오는 이관은 소비 측의 일이다.

### 묶음

| 묶음 | 단계 | 무엇 | 끝나면 |
|---|---|---|---|
| 1 | S1~S4 | 글자 폭 하나로 · 측정기 주입 · 내용 기반 크기 노드 · Canvas 등록 확장 | 한글 라벨 폭이 실제보다 작게 나오지 않고, 크기를 안 준 노드를 Edge 로 이을 수 있다 |
| 2 | S5~S7 | 템플릿 · 분자 · Edge 가 가이드 wrapper 를 거친다 | 가이드에 등록한 wrapper 가 템플릿 그림에 나온다 |
| 3 | S8~S11 | 끼워 넣기 · 안 노드 등록 · 마무리 | 템플릿 둘을 한 그림 안에 넣고 바깥 Edge 로 잇는다. 게이트 다섯 · 검토서 |

묶음마다 visualization minor 변경셋 하나를 둔다(KAN-082 와 같다). 새 export(폭 계산 · 크기 함수 · 크기 노드 · `as="group"`)가 생기고, 바뀌는 그림(한글 줄바꿈 · wrapper 장식)을 그 변경셋에 적는다.

### 수행안

| 수행안 | 대가 | 위험 |
| --- | --- | --- |
| **추천** 「순차 진행」 — 한 세션이 묶음 1 → 2 → 3 을 차례로 | 묶음 셋, 동시에 진행되는 단계 없음 | 세션 여럿에 걸칠 수 있다. 한도로 끊기면 새 세션이 `resume` 으로 이어받는다 |
| 「병렬 진행」 — 묶음 1 뒤에 묶음 2 와 3 을 나란히 | 묶음 3 이 묶음 2 를 기다리지 않게 묶음 문서의 선행을 묶음 1 로 바꾸고, 두 묶음을 워크트리 둘에서 동시에 진행한 뒤 합친다 | 묶음 2(템플릿 import 교체)와 3(템플릿 뿌리 교체)이 같은 템플릿 68개를 고쳐 합칠 때 충돌이 거의 모든 파일에서 난다 |

### 버린 대안

| 대안 | 버린 이유 |
|---|---|
| 원형 Node 가 스스로 wrapper 를 찾는다 | 가이드 wrapper 가 원형 Node 를 그리므로 자기를 다시 부른다 |
| 끼워 넣은 템플릿이 렌더 도중에 바깥 registry 에 상자를 써 넣는다 | 형제 렌더 순서에 기대고, 서버 렌더와 StrictMode 두 번 렌더에서 값이 어긋난다. 정적 함수 `vizBoxes` 는 한 번에 끝난다 |
| 중첩 svg 를 두고 좌표 변환 함수만 export 한다 | 화살촉 정의와 registry 가 갈리는 원인이 그대로라 바깥 Edge 로 못 잇는다 |
| 브라우저 실제 폭만 쓴다 | 서버 렌더에서 잴 수 없다. 어림을 기본으로 두고 측정기를 주입받는다 |
| 폭 함수 둘을 그대로 두고 새 함수를 하나 더 둔다 | 같은 글자의 폭을 재는 곳이 셋이 되고 언젠가 하나만 고쳐진다 |

### 만약

| 만약 | 그러면 | 대응 |
|---|---|---|
| 가이드 wrapper 장식이 템플릿의 선이나 글자와 겹친다 | 장식을 켠 그림이 오히려 읽기 어려워진다 | S7 에서 가이드 30종 × 대표 템플릿을 찍어 보고, 겹치는 wrapper 는 장식 크기를 줄이거나 노드 상자 안으로 옮긴다 |
| 태그 글자 · 노드 수를 찾는 play 시험이 대량으로 실패한다 | 게이트가 빨갛다 | S7 에서 고치고, 몇 건을 왜 고쳤는지 검토서에 적는다 |
| 끼워 넣은 템플릿의 안 노드 id 가 바깥 id 와 같다 | 바깥 Edge 가 엉뚱한 노드에 닿는다 | 바깥 registry 에는 `그룹id/노드id` 로만 올린다. 그룹 id 가 없으면 안 노드를 올리지 않고 경고한다 |
| 한글 줄바꿈이 빨라져 기존 템플릿 그림의 노드 글자가 한 줄 더 늘어난다 | 노드 높이를 넘어 말줄임이 생긴다 | 바뀐 그림을 스토리에서 찾아 적고 변경셋에 적는다. 노드 높이를 늘리는 것은 데이터의 일이라 템플릿이 바꾸지 않는다 |
| KAN-078(README 수정 전후 기획 세션 재실행)이 아직 안 끝났다 | 이 카드가 visualization README 를 고치면 KAN-078 의 「지금」 조건이 바뀐다 | README 는 「바뀐 동작」 절만 더하고 커밋을 따로 둔다. KAN-078 은 README 를 커밋으로 고정해 재므로 그 커밋을 알린다 |
| 다음 세션이 이어받는다 | 맥락 없이 다음 단계를 찾아야 한다 | `resume` 과 단계마다의 태그로 이어 간다 |

### 정할 것

| 정할 것 | 추천 | 다른 길 |
| --- | --- | --- |
| 1. 가이드 wrapper 를 어디까지 거치게 할까 — 템플릿 · 분자 · Edge 라벨 모두, 기본으로 | **추천** 모두 기본으로 거친다. 카드 목표(「가이드의 wrapper 등록이 템플릿에서도 렌더」)와 보고서 P5 가 그렇다. 대가로 카탈로그 가이드 30종과 Storybook 의 템플릿 그림이 바뀌고, S7 에서 그 그림을 확인한다 | 가이드가 켤 때만 거친다 — 지금 그림은 그대로지만 등록이 조용히 무시되는 기본 동작이 남는다. 또는 템플릿만 거치고 분자 · Edge 라벨은 원형 그대로 — 고칠 곳이 줄지만 같은 결함이 분자와 라벨에 남는다 |
| 2. 끼워 넣기를 어떻게 켤까 — `as="group"` 을 줄 때만, 또는 Canvas 안이면 저절로 | **추천** `as="group"` 을 줄 때만 켠다. ~/resume 의 PluginAdditionFlowDiagram 이 Canvas 안에 ProcessSteps 를 `viewBox` 로 1.19배 키워 넣는데(설명 글자를 인쇄 최소 13 위로), 저절로 바꾸면 그 확대가 사라진다 | Canvas 안이면 저절로 `<g>` 로 바꾼다 — 소비자가 아무것도 안 바꿔도 이어지지만 지금 중첩 svg 로 쓰는 그림이 바뀐다 |
| 3. 폭 계산을 하나로 모을 때 바뀌는 그림 — 받아들일까 | **추천** 받아들인다. 한글 노드 글자의 줄바꿈이 빨라지는 것은 지금 계산이 폭을 절반으로 잡아 생긴 넘침을 고치는 것이다. 바뀐 그림은 변경셋에 적는다 | 옛 계산을 옵션으로 남긴다 — 지금 그림을 지킬 수 있지만 폭 계산이 다시 둘이 된다 |
| 4. 내용이 캔버스를 넘는 템플릿(Statistics 카드 등) — 이 카드에 넣을까 | **추천** 넣지 않고 백로그에 따로 카드를 올린다. 템플릿마다 배치 계산을 고치는 일이라 이 카드의 세 문제와 고칠 곳이 다르다 | 이 카드에 넣는다 — publish-report 가 적은 대로 한 번에 끝나지만 묶음이 하나 더 늘고 템플릿을 세 번째로 모두 고친다 |

## 실행 계획
<!-- `S<n>`은 고정 id — 이름을 바꾸지 않는다. 체크 상태는 doc-step 이 갱신한다. -->
- [x] `S1` 글자 폭 시험을 먼저 쓴다 — viz vitest 에 폭 어림 단위 시험(한글 · 한자 · 가나는 1em 이상, 공백 없는 한글 어절이 폭을 넘으면 `wrapText` 가 나눈다, 같은 글자를 재는 함수가 하나뿐이다)과, Storybook play 에서 한글 · 라틴 · 섞인 표본을 `getComputedTextLength` 로 재어 어림이 실제 폭 이상인지 보는 시험을 둔다. 완료 기준: 지금 계산(글자 수 × 0.55em)에서 한글 표본이 빨갛게 실패한다
- [x] `S2` 글자 폭 계산을 `geometry/text.ts` 하나로 모은다 — `estimateWidth` 가 스크립트를 보고 `wrapText` 가 넘치는 어절을 글자 단위로 나눈다. EdgeLabel `labelTextWidth`(연결선 라벨 · 끝 라벨) · 배포 템플릿 둘 · MilestoneMarker · GeoMap 이 이 함수를 부른다(NodeLabel 은 이미 부른다). 글자 수 × 상수로 폭을 세는 곳이 `text.ts` 밖에 없는지 보는 정적 검사를 더한다. 완료 기준: S1 시험과 정적 검사가 초록이고, 바뀐 그림의 스토리 이름을 수행 내역에 적는다
- [x] `S3` 측정기 주입 — `VisualizationStyleGuideProvider` 가 글자 폭을 재는 함수를 받아 컨텍스트로 내리고, 폭을 재는 부품(NodeLabel · EdgeLabel · Edge 끝 라벨)이 그 값을 쓴다. 없으면 S2 의 어림이다. 시험을 먼저 쓴다. 완료 기준: 주입한 함수의 값으로 줄바꿈 · 라벨 바탕 폭이 바뀌는 시험이 초록이다
- [x] `S4` 내용 기반 크기 노드와 Canvas 등록 확장 — 제목 · 부제 · 모양으로 같은 안쪽 여백의 크기를 내는 순수 함수와 크기를 받지 않는 노드 분자를 더하고, Canvas 가 자식 타입의 정적 `vizBoxes(props)` 로 registry 를 채운다. 시험(크기 함수 · Edge 가 크기 노드에 닿는가)과 스토리 play 를 먼저 쓴다. 묶음 1 변경셋. 완료 기준: 시험과 스토리가 초록이고, 서버 렌더에서 Edge 가 「not found in registry」 경고 없이 크기 노드에 닿는다
- [x] `S5` wrapper 경유 시험을 먼저 쓴다 — wrapper 를 등록한 가이드 안에서 템플릿 전부를 서버 렌더해, 그 템플릿이 그리는 원형(Node · EdgeLabel · Tag · ClassBox · EntityTable 과 분자)의 wrapper 표시가 나오는지 본다. 템플릿 · 분자 · Edge 가 원형을 직접 그리는 곳이 없는지 보는 정적 검사를 더한다. 완료 기준: 지금 코드에서 템플릿 이름으로 빨갛게 실패한다
- [x] `S6` 이름으로 wrapper 를 찾는 대리 부품을 두고 템플릿 · 분자 · Edge 가 그것을 부르게 바꾼다 — 원형 export 는 그대로다. 완료 기준: S5 시험과 정적 검사가 초록이고, Provider 밖이나 wrapper 없는 가이드에서는 지금 그림과 같다
- [x] `S7` wrapper 를 켠 그림을 확인한다 — Storybook 기본 가이드(blueprint)로 바뀐 템플릿 스토리의 play 시험을 고치고, 카탈로그 가이드 30종 × 대표 템플릿(Flowchart · ClassDiagram · C4ContainerDiagram · ERDiagram · StateDiagram · ArchitectureDiagram)을 찍어 장식이 선 · 글자와 겹치는지 본다. 겹치는 가이드 wrapper 는 고친다. 묶음 2 변경셋. 완료 기준: `pnpm test` 가 초록이고, 고친 시험 수와 겹침을 고친 가이드 목록을 수행 내역에 적는다
- [x] `S8` 끼워 넣기 시험을 먼저 쓴다 — 템플릿 전부를 바깥 Canvas 안에 `as="group"` 으로 넣어 서버 렌더하고, 중첩 svg 가 없는지 · 끼워 넣은 `<g>` 가 하나인지 · 바깥 Edge 가 그룹 자체와 그룹 안 노드(`그룹id/노드id`)에 닿는지 본다. 완료 기준: 빨갛게 실패한다
- [x] `S9` 템플릿 뿌리를 부품 하나로 모아 68개에 붙인다 — 단독이면 지금처럼 Canvas, `as="group"` 이면 x · y 로 옮긴 `<g>` 를 그리고 바깥 Canvas 의 화살촉 정의를 쓴다. 완료 기준: S8 의 중첩 svg · `<g>` 시험이 초록이고, `as` 를 안 준 템플릿의 서버 렌더 결과가 바뀌지 않는다
- [x] `S10` 노드와 선을 그리는 템플릿 36개가 `vizBoxes` 로 안 노드 상자를 바깥 registry 에 올린다 — `그룹id/노드id`, 그룹 id 가 없으면 올리지 않고 경고한다. 완료 기준: S8 시험 전부가 초록이다
- [x] `S11` 마무리 — 소비자 모양 예시 스토리(머리 · 템플릿 둘 끼워 넣기 · 크기 노드 · 바깥 Edge · 한글 라벨), README 「바뀐 동작」 절, 묶음 3 변경셋, 품질 게이트 다섯, 검토서. 완료 기준: 게이트 다섯이 초록이고 카드가 검토 칸에 있다

## 검증
- 품질 게이트 다섯이 초록이다: `pnpm typecheck` · `pnpm build` · `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pnpm test`(이 머신은 한국어 언어 설정이라 Calendar 스토리 7건이 글자를 못 찾는다 — HANDOFF.md) · `pnpm --filter storybook build` · `pnpm test:unit`.
- 서버 렌더 시험 세 벌이 템플릿 전부에서 초록이다: 선언 필드(`templates/edgeLabels.test.tsx`, KAN-082 에서 이어받음) · wrapper 경유(S5) · 끼워 넣기(S8).
- 브라우저 폭 시험(S1): 한글 · 라틴 · 섞인 표본에서 어림이 `getComputedTextLength` 로 잰 실제 폭 이상이다.
- 정적 검사 둘: 글자 수 × 상수로 폭을 세는 곳이 `geometry/text.ts` 밖에 없다(S2). 템플릿 · 분자 · Edge 가 원형을 직접 그리는 곳이 없다(S5).
- 소비자 모양 예시 스토리(S11) play: 바깥 Edge 가 끼워 넣은 템플릿 안 노드에 닿고, 크기 노드의 글자가 노드 상자 안에 있다.
- 묶음마다 `QUALITY_CHECKLIST.md` 의 해당 절을 그 묶음 마지막 단계의 커밋 메시지에 붙이고, 검토서 2항에 게이트 실행 결과를 싣는다.

## 수행 내역
<!-- KANBAN:LOG append-only — 아래로만 덧붙인다. 위를 고치지 않는다. -->
- 2026-12-02T22:19 · s:2f5bc02a — 「전략」 고침
- 2026-12-02T22:19 · s:2f5bc02a — 「실행 계획」 고침
- 2026-12-02T22:19 · s:2f5bc02a — 「검증」 고침
- 2026-12-02T22:20 · s:2f5bc02a — 전략을 다시 세움 — KAN-082 병합(2026-11-27) 뒤 visualization 2.1.0 에서 P5~P11 을 다시 잼. P7 · P8 · P9 · P11 은 KAN-082 가 고쳤고 P5 · P6 · P10 이 남음. scope 를 정하자 KAN-082 와의 직렬 기록은 풀렸고(resume 의 serial_blockers 0), 다시 세운 전략이 그 기록이 요구한 일이다
- 2026-12-02T22:21 · s:2f5bc02a — 「전략」 고침
- 2026-12-02T22:38 · s:2f5bc02a — 「전략」 고침
- 2026-12-02T22:38 · s:2f5bc02a — 「실행 계획」 고침
- 2026-12-02T22:40 · s:2f5bc02a — 「전략」 고침
- 2026-12-02T22:41 · s:2f5bc02a — 「전략」 고침
- 2026-12-02T23:10 · s:2f5bc02a — 계획 승인(유저, 2026-12-02) — 「순차 진행」, 계획 리포트 버전 1. 정할 것 넷은 추천대로 받음: 1 장식을 템플릿 · 분자 · 연결선 라벨 모두에서 기본으로 거침 · 2 끼워 넣기는 as="group" 을 줄 때만 · 3 폭 계산을 모으며 바뀌는 그림을 받아들임 · 4 캔버스를 넘는 템플릿은 별도 카드 KAN-085-XNM659 로 둠
- 2026-12-02T23:10 · s:2f5bc02a — 실행 표시 켬 — 승인받은 계획대로 이 세션이 이어 간다
- 2026-12-02T23:11 · s:2f5bc02a · S1 doing — 시작
- 2026-12-02T23:14 · s:2f5bc02a · S1 done — 완료
- 2026-12-02T23:14 · s:2f5bc02a — S1 — 시험 먼저. 단위 13건 중 10건 실패, 브라우저 표본 10개 중 한글 · 한자 · 가나 · 섞인 7개 실패(데이터베이스 14px: 실제 84.0 · 어림 60.2 — 한 글자 정확히 1em). 가나 표본에서 공백 실제 폭은 0.28em 이었다
- 2026-12-02T23:14 · s:2f5bc02a · S2 doing — 시작
- 2026-12-02T23:33 · s:2f5bc02a · S2 done — 완료
- 2026-12-02T23:33 · s:2f5bc02a — S2 — 폭 계산을 text.ts 하나로 모음. viz 단위 506 · viz 스토리 177 초록. 바뀐 그림(전후 Storybook viz 스토리 327개 svg 비교): Atoms/Node Label Modes(말줄임 앞 빈칸 빠짐) · Atoms/Strong Face Ink Follows Guide · Patterns/Timeline Roadmap Horizontal · Templates/Dash Gate/Pattern Lines · Paint Gate 둘(기간 배지가 라틴에서 52→45로 좁아짐) · Patterns/Geo Map Basic(소수점 끝자리만). S1 단위 시험의 연결선 라벨 기대값은 KAN-082 가 고정한 값(라틴 0.6em)에 맞춰 고침. 주의: dist 를 다시 빌드한 뒤에는 apps/storybook/node_modules/.cache/storybook 을 지워야 pnpm test 가 새 dist 를 읽는다
- 2026-12-02T23:33 · s:2f5bc02a · S3 doing — 시작
- 2026-12-02T23:35 · s:2f5bc02a · S3 done — 완료
- 2026-12-02T23:35 · s:2f5bc02a — S3 — 측정기 주입. 시험 8건(구현 전 6건 실패) 초록, viz 단위 514 초록. 측정기가 없을 때는 같은 어림을 부르므로 그림이 바뀌지 않는다
- 2026-12-02T23:35 · s:2f5bc02a · S4 doing — 시작
- 2026-12-02T23:59 · s:2f5bc02a · S4 done — 완료
- 2026-12-02T23:59 · s:2f5bc02a — S4 — autoNodeSize · AutoSizeNode · Canvas vizBoxes. 시험 35건(구현 전 registry 3건 빨강), 스토리 AutoSizeNodeFitsContent(Canvas 확장을 끈 빌드에서 Edge 0개로 실패 확인). S2 의 글자 단위 줄바꿈이 NodeLabel 말줄임 판정과 겹치던 결함을 함께 고침. S2 그림 비교 정정: viz 폴더만 봐서 Overview/Extend When Missing 둘(Viz Compose · Viz Outside Provider)을 빠뜨렸고, viz 를 쓰는 스토리 339개로 다시 견줘 바뀐 그림은 9개다. 묶음 1 게이트 다섯 초록(pnpm test 1334 · test:unit viz 549)
- 2026-12-03T00:00 · s:2f5bc02a · S5 doing — 시작
- 2026-12-03T00:14 · s:2f5bc02a — S5 done — templates/wrapperRouting.test.tsx 를 먼저 썼다. 원형 이름 전부에 「거쳤다」 표시를 남기는 wrapper 를 등록한 가이드로 재료 90건(템플릿 · 패턴 · 분자 · Edge, 갈래 포함)을 서버 렌더해 원형이 그려진 수와 wrapper 를 거친 수를 이름마다 견준다. 지금 코드에서 90건 모두 템플릿 이름으로 빨갛다(거친 수 0). 정적 검사는 원형을 atoms · molecules 에서 값으로 가져오는 곳 219건으로 빨갛다. 덮개 둘(원형을 그리는 파일 81개가 모두 재료를 갖고 그 파일이 그리는 원형이 재료에서 다 나온다, 그려지는 원형마다 뿌리 표시가 있다)은 초록이다. 범위를 카드 문장의 다섯(Node · EdgeLabel · Tag · ClassBox · EntityTable)과 분자에서 atoms · molecules 의 공개 컴포넌트 전부로 넓혔다 — 정적 검사가 이름 목록을 손으로 들지 않고 export 에서 읽게 하려는 것이다. 빼는 것은 Canvas(그림 바탕, S8 · S9) · Markers(화살촉 정의) 둘이다. 등록하지 않은 이름은 원형을 그대로 그리므로 카탈로그 가이드(Node · Tag · EdgeLabel · Edge · PersonNode · DatabaseNode · ContainerNode 만 등록) 그림에는 넓힌 몫이 닿지 않는다. GeoMap 은 원형을 그리지 않아(EdgeLabel 의 폭 함수만 쓴다) 재료에서 뺐다.
- 2026-12-03T00:14 · s:2f5bc02a · S5 done — 완료
- 2026-12-03T00:15 · s:2f5bc02a — S5 정정 — 바로 위 줄의 「카탈로그 가이드(Node · Tag · EdgeLabel · Edge · PersonNode · DatabaseNode · ContainerNode 만 등록)」는 틀렸다. 가이드 30종의 wrapperComponents 를 열어 세니 Node · Tag · EdgeLabel 셋만 30종 모두 등록한다. Edge · PersonNode · DatabaseNode · ContainerNode 는 visualization-style-guide-catalog/src/_showcase.tsx 의 import 였다. 결론(넓힌 몫은 카탈로그 그림에 닿지 않는다)은 같다.
- 2026-12-03T00:24 · s:2f5bc02a — S6 done — 대리 부품 internal/parts/<원형>.tsx 39개와 wrappable.tsx 를 두고, 템플릿 · 패턴 · 분자 · Edge 80개 파일이 원형 import 경로만 '../internal/parts/<원형>' 으로 바꿨다. 원형 export 는 그대로다. S5 시험 93건 · 정적 검사 초록. 처음에는 대리 부품을 한 모듈에 모았는데 분자 → 그 모듈 → 분자의 import 고리를 tsup 분할이 한 덩어리로 묶어 번들 크기 게이트가 빨갰다(BarChart 하나 60357B, @__PURE__ 를 달아도 41199B, 상한 13824B). 원형 하나에 파일 하나로 나눠 고리를 없앴다. 크기(같은 esbuild 측정, S5 → S6): BarChart 10543 → 10870B, Flowchart 22898 → 23343B, export 전부 229097 → 230334B. 그림 — 재료 89건을 Provider 없이 · wrapper 없는 가이드 안에서 서버 렌더한 결과가 S6 전과 글자까지 같다(작업 폴더 밖에서 견줌). internal/parts/parts.test.tsx(4건, 구현 뒤에 보탬)가 Node 로 같은 것을 보고, ref · vizBoxes 넘김과 원형마다 대리 부품 파일이 있는지 본다. S5 시험을 셋 고쳤다: ① SitemapTree · WorkBreakdownStructure 의 가지 선과 UMLSequenceDiagram 의 제 Lifeline 은 원형이 아닌데 원형과 같은 표시를 달아 원형으로 세어졌다 — LOOKALIKE 목록으로 빼고 목록이 낡으면 실패하게 했다 ② Statistics waffle 은 원형을 그리지 않아 재료에서 뺐다(S5 때 잘린 실패 문장을 잘못 읽어 놓쳤다) ③ 원형 이름 필터가 상수(RELATION_KINDS 등)도 원형으로 셌다 — S5 의 219건에 상수 import 가 섞여 있었다. PascalCase 만 센다. 남는 빈자리(검토서 판단 항목): SitemapTree · WBS 가지 선과 UML 시퀀스의 생명선은 원형을 쓰지 않아 가이드의 Edge · Lifeline wrapper 가 닿지 않는다.
- 2026-12-03T00:24 · s:2f5bc02a · S6 done — 완료
- 2026-12-03T00:24 · s:2f5bc02a · S7 doing — 시작
- 2026-12-03T00:53 · s:2f5bc02a — S7 — Storybook 기본 가이드(blueprint)로 빨개진 play 시험 25건(9개 파일 24건 + 받침을 넣은 뒤 bento 스토리 1건)을 고쳤다. 고친 방법은 wrapper 가 덧그린 노드(고스트 data-viz-wrapper-ghost · 받침 data-viz-wrapper-underlay)를 빼고 세는 것이고, 도우미는 apps/storybook/src/stories/visualization/_wrapperDecor.ts 하나다. Molecules 의 태그 글자는 대문자를 견디게 비교한다. 겹침 확인 — _matrixFixtures 의 Flowchart · ClassDiagram · C4ContainerDiagram · ERDiagram · StateDiagram · ArchitectureDiagram 을 가이드 30종으로 그려(180칸) 두 가지를 쟀다. ① 글자 · 선 위 점마다 칠한 순서(elementsFromPoint)를 보니 Node 장식이 글자 · 선을 덮은 곳은 0이다. EdgeLabel 바탕이 원형보다 넓어 제 선을 더 가리는 곳은 있으나 라벨 바탕이 선을 끊는 것은 원래 모양이다. ② 글자 1380개마다 화면에 칠해진 바탕색으로 대비를 재 wrapper 를 끈 그림과 견줬다. 고치기 전 대비가 0.5 넘게 떨어져 4.5 미만이 된 글자가 40개, 그중 C4 상자 넷(colorful-flat · bauhaus-geometric · neobrutalist · memphis-pattern)은 12.7~15.6 에서 1.0~1.4 로 글자가 사라졌다. 원인은 반투명한 노드 면(C4Box 의 c4 bgTint 알파 0.02~0.05, ArchiMate 의 fill-opacity) 밑에 깐 그림자 · 고스트 · 얼룩이 면을 뚫고 비친 것이다. 고친 가이드 — 실 노드 밑에 장식을 까는 11종(blueprint-technical · colorful-flat · bauhaus-geometric · riso-print · glitch-duotone · neobrutalist · memphis-pattern · dopamine-max · bento-stat · organic-blob · ukiyoe-flat)에 바탕 받침(_nodeUnderlay.tsx, 같은 도형을 캔버스 바탕색으로 불투명하게)을 장식과 실 노드 사이에 두었다. riso-print 는 모티프 CSS 가 모든 도형을 multiply 로 섞어 받침이 가리지 못해 받침 뿌리를 isolation: isolate 로 따로 섞는다. 고친 뒤 떨어진 글자는 neon-gradient-dark 4개(Flowchart · Architecture 노드, 7.05 → 4.28)뿐이다 — wrapper 가 면을 그라데이션으로 바꾸는 가이드의 색 선택이라 두었다. Tag wrapper 가 괄호를 한 번 더 붙여 [[PERSON]] 이 되던 2종(blueprint-technical · ink-line-duotone)도 고쳤다. 시험은 카탈로그 wrapperText.test.ts(31건, 고치기 전 2건 빨강) · wrapperUnderlay.test.ts(31건, 고치기 전 11건 빨강)다. ClassDiagram · ERDiagram · StateDiagram 은 ClassBox · EntityTable · StateNode 로 그려 Node 가 없어, 카탈로그 가이드(Node · Tag · EdgeLabel 만 등록)는 이 셋에서 연결선 라벨에만 닿는다. 고치지 않고 검토로 넘길 것: neon 대비 4.28, bento 의 모서리 칩이 실 노드 뒤라 늘 가려짐(전부터 그랬다), memphis 의 무늬가 글자 밑에 깔림(가이드 의도), blueprint · colorful-flat · bauhaus 가 고스트 · 그림자에 children 까지 넘겨 글자를 두 번 그림(지금 Node 에 children 을 넘기는 템플릿은 없다), 여러 가이드의 장식 노드가 실 노드와 같은 data-bbangto-viz-node-id 를 단다. 변경 기록 .changeset/kan-080-guide-wrappers-in-templates.md. 게이트 다섯 초록 — typecheck · build(번들 크기 23) · pnpm test 1334 · storybook build · test:unit(viz 646 · 카탈로그 147). 측정 도구(스토리 · playwright 스크립트)는 작업 폴더 밖에 두었다
- 2026-12-03T00:53 · s:2f5bc02a · S7 done — 완료
- 2026-12-03T00:58 · s:2f5bc02a · S8 doing — 시작
- 2026-12-03T01:02 · s:2f5bc02a — S8 done — templates/embedGroup.test.tsx 를 먼저 썼다. 템플릿 69개를 바깥 Canvas 안에 as="group" · id=t · x=300 · y=200 으로 넣어 서버 렌더하고, Canvas svg(data-bbangto-viz-canvas)가 바깥 하나뿐인지 · data-bbangto-viz-group="t" 인 <g> 가 하나이고 translate 로 옮겼는지 · 경고가 없는지 본다. 노드와 선을 그리는 36개는 정적 함수 vizBoxes 가 그룹 상자(x · y 에서 시작)와 안 노드 상자(t/노드id)를 내는지, 안 노드 상자가 템플릿이 Node 를 그린 자리를 그룹만큼 옮긴 것인지(가이드 Node wrapper 로 그린 props 를 모아 견줌), 바깥 Edge 가 그룹과 안 노드 하나의 테두리에 닿는지 본다. vizBoxes 는 렌더 밖에서 불러 템플릿 본체가 훅을 부르면 실패하게 했다. 그룹 id 가 없으면 상자를 올리지 않고 알리는지, as 가 없으면 올리지 않는지도 본다. 지금 코드에서 109건 중 107건이 템플릿 이름으로 빨갛다 — 69개는 Canvas svg 가 둘 이상이고 <g> 가 없으며, 36개는 vizBoxes 가 없다. 덮개 둘(템플릿마다 재료가 있다, 노드와 선을 그리는 템플릿이 36개다)은 초록이다. svg 태그 수가 아니라 Canvas 표시를 단 svg 수를 세는 까닭: C4 넷은 분자의 24×24 아이콘 svg 를, 메타 프레임 셋은 슬롯 view 를 칸 크기로 줄이는 svg 를 둔다. 크기를 바꾸려고 둔 그림 안의 svg 라 끼워 넣어도 남는다. 재료는 S5 시험의 것을 src/internal/testing/templateCases.tsx 로 옮겨 함께 쓰고(S5 시험 93건 그대로 초록), 원형을 그리지 않아 S5 재료가 없던 템플릿 11개(ChordDiagram · ChoroplethMap · Fishbone · GitGraph · Heatmap · Kruchten4Plus1View · PieChart · RadarChart · Treemap · ViewsAndBeyondFrame · ZenUMLDiagram)는 EMBED_ONLY 재료를 따로 두었다
- 2026-12-03T01:02 · s:2f5bc02a · S8 done — 완료
- 2026-12-03T01:02 · s:2f5bc02a · S9 doing — 시작
- 2026-12-03T01:04 · s:2f5bc02a — S9 done — 템플릿 뿌리를 모을 부품을 Canvas 자신으로 했다(묶음 3 문서 §4). Canvas 가 as="group" 을 받으면 자기 <svg> 대신 <g data-bbangto-viz-group="<id>" transform="translate(x-viewBox왼쪽, y-viewBox위)" role="group"> 을 그리고, 안의 Edge 가 바깥 Canvas 의 화살촉 정의(바깥 uid)를 가리키게 CanvasContext 의 uid 를 바깥 것으로 내린다. 크기는 바꾸지 않는다(width · height · viewBox 크기 · 화살촉 props 를 쓰지 않는다). 바깥 Canvas 가 없으면 svg 로 그리고 알린다. registry 계산은 canvasRegistry 함수로 꺼내 S10 의 vizBoxes 가 같은 함수를 쓴다. 템플릿 68개가 모두 남은 props 를 Canvas 로 넘기므로 템플릿 파일은 고치지 않았다. S8 의 끼워 넣기 시험 69건(템플릿 전부, ZenUMLDiagram · 메타 프레임 포함)이 초록이다. 남은 38건은 vizBoxes 몫이다(S10). as 를 안 준 렌더 — 재료 100건(S5 재료 89 · 끼워 넣기 재료 11)을 고치기 전과 서버 렌더로 견줘 한 글자도 같다. 패턴도 Canvas 를 거쳐 함께 된다 — 재료가 있는 10개(AnnotatedIllustration · Comparison · Cycle · Hierarchy · Pathways · ProcessSteps · Sketchnote · Statistics · TimelineRoadmap)를 끼워 넣어 Canvas svg 하나 · <g> 하나를 확인했다(시험에는 넣지 않았다). viz 단위 755건 중 717 초록, 빨간 38건은 모두 S10 몫
- 2026-12-03T01:04 · s:2f5bc02a · S9 done — 완료
- 2026-12-03T01:04 · s:2f5bc02a — S9 정정 — 바로 위 줄의 「재료가 있는 10개」는 9개다(이름 아홉이 맞다). 나머지 패턴 13개는 원형을 그리지 않아 재료가 없어 보지 않았다
- 2026-12-03T01:04 · s:2f5bc02a · S10 doing — 시작
- 2026-12-03T01:12 · s:2f5bc02a — S10 done — 노드와 선을 그리는 템플릿 36개에 정적 함수 vizBoxes 를 붙였다(층별 ArchiMate 셋 · ZenUMLDiagram 도 — 둘 다 다른 템플릿을 돌려주므로 그 템플릿의 vizBoxes 를 따른다). 공용 함수 groupVizBoxes(src/internal/templateBoxes.ts)가 템플릿 함수를 한 번 불러 돌려받은 Canvas 요소의 props 로 canvasRegistry(Canvas 가 쓰는 것)를 돌리고, Canvas 가 <g> 를 옮기는 것과 같은 함수 groupShift 로 상자를 옮긴다. as 가 group 이 아니면 []를, id 가 없으면 알리고 []를 낸다. 처음 돌린 결과 13건이 빨갰다. 원인 셋 — (1) viewBox 를 안 준 템플릿에서 상자 원점을 노드 합집합으로 잡아 Canvas(원점 0)와 40~60 어긋났다. 제 실수이고 groupShift 를 Canvas 와 함께 쓰게 고쳤다. (2) SequenceDiagram · UMLSequenceDiagram 은 메시지를 점으로 그려 노드 위치 목록이 비어 있었다 — 참여자 머리 상자를 Canvas data 로 올렸다(메시지는 이 목록을 보지 않는다). (3) ArchiMateDiagram 본체가 글자색을 고르려고 useVizFoundation 을 불렀다 — 요소를 그리는 안쪽 부품 ArchiMateElements 로 내렸다. 결과: 끼워 넣기 시험 110건 초록(ZenUML 위임 시험 1건 더함). as 없는 서버 렌더 200건(재료 100 × Provider 있음 · 없음)이 S9 와 한 글자도 같다. viz 단위 756건 초록. 크기 게이트: 처음 viz 전체가 231,616B 로 상한 231,424B 를 192B 넘었다. 상한은 고치지 않고 코드를 줄였다 — 제가 넣은 한국어 경고 둘을 기존 Edge 경고처럼 짧은 영어로 바꾸고(esbuild 가 한글을 \uXXXX 로 적어 글자마다 6B), Canvas 두 갈래에 겹친 제목 · 설명 처리를 하나로 묶었다. 지금 231,378B(여유 46B) · BarChart 11,774B. 시험 재료 파일 src/internal/testing/templateCases.tsx 가 tsup entry 글롭에 걸려 dist 에 나가던 것도 entry 에서 뺐다(S8 에서 「빌드에 안 들어간다」고 적은 것이 틀렸다 — 바로잡음). pnpm typecheck · pnpm build 초록
- 2026-12-03T01:12 · s:2f5bc02a · S10 done — 완료
- 2026-12-03T01:12 · s:2f5bc02a · S11 doing — 시작
- 2026-12-03T01:28 · s:2f5bc02a · S11 — S11 done — 소비자 모양 예시 스토리 VISUALIZATION/Embedding(TwoTemplatesLinked: 머리 글 · Flowchart 와 C4ContextDiagram 을 as="group" 으로 끼워 넣기 · AutoSizeNode · 바깥 Edge 셋 · 한글 라벨)를 더했다. play 는 Canvas svg 가 하나인지, 안 노드로 가는 선 둘이 그린 도형 테두리에서 끝나는지(getScreenCTM 으로 바깥 좌표), 그룹으로 가는 선이 그룹 상자 테두리에서 끝나는지, 크기 노드 글자가 면 안에 있는지를 본다. 꺾은선은 끝 구간을 늘 가로로 그어(geometry/routing.ts, 원래 동작) 아래에서 들어가면 상자 테두리를 따라가므로 안 노드로 가는 둘은 routing="straight" 로 그었다. axe-core 4.12.1 위반 0건. README 에 「바뀐 동작 (KAN-080)」 절(글자 폭과 AutoSizeNode · 가이드 wrapper · 템플릿 끼워 넣기)을 넣었다 — README 만 담은 커밋은 680e0f4 다(KAN-078 이 README 를 고정 커밋으로 잰다). 묶음 3 변경 기록 .changeset/kan-080-embed-group.md. 시험 재료를 빌드에서 빼려고 packages/visualization/tsup.config.ts 에 '!src/internal/testing/**' 를 넣었다(카드 범위 밖 파일 하나). 게이트 다섯 초록 — typecheck · build(번들 크기 23, viz 전체 231378B / 상한 231424B) · pnpm test 201 파일 1335 · storybook build · test:unit(hooks 115 · foundations 143 · viz 756 · sgc 116 · vsgc 147). 빠뜨린 것: 묶음 2 를 닫은 커밋 bbb321c 에 QUALITY_CHECKLIST 절을 붙이지 않았다(묶음 1 은 ebf1b59, 묶음 3 은 86b3206 에 있다). 앞쪽 커밋 다섯은 카드 번호를 「KAN-080 S<n>」로 줄여 적어 review-init 이 남의 커밋으로 셌다. 검토서(.kanban/reviews/KAN-080-RN47PY.review.json) 판단 항목 여섯: 끼워 넣기 방식 · 상자를 안 올리는 32개 · 크기 여유 46B · 가이드가 닿지 않는 세 곳 · 대비가 낮은 두 가이드 · 확인 못 한 것
- 2026-12-03T01:28 · s:2f5bc02a · S11 done — 완료
- 2026-12-03T01:28 · s:2f5bc02a — 실행 표시 풀림 — 검토로 옮김
- 2026-12-04T21:53 · s:be8cff01 · S11 — 검토 1번 의견(유저: 「방식은 알아서 하고, 샘플의 도식이 깨져있는게 문제다」) 반영 — 커밋 7420d6b. 원인 셋. (1) 그룹 상자를 viewBox 전체로 잡아 그룹으로 가는 선이 여백에서 시작하고 끝났다. 그린 것(노드 · 경계 · 범례)을 감싸는 상자로 바꿨다. (2) 경계 이름표가 글자 둘레만 선을 지워 점선 조각이 글자 밑에 남았다. 글자 폭만큼 선을 끊는다. 처음에는 어림 폭을 그대로 써서 163개 중 94개가 오른쪽 끝에서 모자랐고(11px 고정폭 글자가 6.6 이 아니라 7 로 그려진다), 어림에 1할을 더해 0개가 됐다. (3) 샘플 배치가 선 둘을 사선으로 만들었다. 꺾는 점을 주어 가로 · 세로로만 가게 했다. 같은 문제를 시각화 스토리 329개에서 찾았다(328개 확인). 빈 곳에서 끝나는 선은 이 샘플 하나, 이름표 밑 점선 조각은 경계 이름표를 그리는 템플릿 11개 모두에 있었다. 크기 상한은 고치지 않았다(230,910B / 231,424B)
- 2026-12-04T21:53 · s:be8cff01 — 검토에서 유저가 새 카드로 넘긴 것 셋(검토 4 · 5 · 6번). main 에 병합한 뒤 main 에서 카드를 만든다 — 지금 만들면 보드 상태 파일이 병합 때 충돌한다. (1) SitemapTree · WorkBreakdownStructure 의 가지 선과 UMLSequenceDiagram 의 생명선을 원형 부품으로 다시 그려 가이드 wrapper 가 닿게 한다. (2) 시각화 카탈로그 가이드 색을 고친다 — neon-gradient-dark 노드 글자 대비 4.28, memphis-pattern 무늬, bento-stat 모서리 칩. (3) 키보드 · 화면 낭독기 접근성을 확인하고, 장식 노드가 실제 노드와 같은 data-bbangto-viz-node-id 를 다는 문제를 고친다
