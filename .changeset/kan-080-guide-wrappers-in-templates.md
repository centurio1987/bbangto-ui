---
'@centurio1987/bbangto-ui-visualization': minor
'@centurio1987/bbangto-ui-visualization-style-guide-catalog': patch
---

템플릿 · 패턴 · 분자 · Edge 가 그리는 원형도 스타일 가이드의 wrapper 를 거친다(KAN-080 묶음 2, 상류 이슈 P5).

- 대리 부품 — `src/internal/parts/<원형>.tsx` 39개를 두었다. atoms · molecules 의 공개 컴포넌트에서 Canvas(그림 바탕) · Markers(화살촉 정의)를 뺀 전부다. 대리 부품은 `useVizWrapperComponent(이름, 원형)` 으로 가이드에 등록된 wrapper 를 찾아 같은 props 와 ref 로 그리고, 없으면 원형을 그린다. 원형의 정적 함수 `vizBoxes` 도 그대로 보인다. 템플릿 · 패턴 · 분자 · Edge 80개 파일이 원형을 이 대리 부품에서 가져온다. 원형 export 는 그대로라, 원형을 직접 쓰는 코드는 예전처럼 wrapper 를 거치지 않는다. 대리 부품은 원형 하나에 파일 하나다. 한 모듈에 모으면 분자 → 그 모듈 → 분자의 import 고리를 번들 분할이 한 덩어리로 묶어 BarChart 하나를 가져가도 분자 전부가 따라왔다(60357B, 상한 13824B). 지금 BarChart 는 10870B 다.
- 가이드에 wrapper 가 없으면 그림은 글자까지 예전과 같다(재료 89건을 Provider 없이 · wrapper 없는 가이드 안에서 견줌).
- 가지 선 · 입체 연결선 · 생명선 — SitemapTree · WorkBreakdownStructure 의 가지 선, IsometricScene 의 입체 연결선, UMLSequenceDiagram 의 생명선도 원형 Edge · Lifeline 으로 그려 가이드의 wrapper 를 거친다(KAN-086, `kan-086-edge-lifeline-in-templates.md`).
- 메시지 · 의존 · 메시지 흐름 라벨 — SequenceDiagram · UMLSequenceDiagram · CommunicationDiagram 의 메시지 이름, UMLPackageDiagram 의존의 스테레오타입, BPMNCollaborationDiagram 메시지 흐름의 라벨도 원형 EdgeLabel 로 그려 가이드의 EdgeLabel wrapper 를 거친다(KAN-090, `kan-090-message-labels-in-templates.md`).
- 카탈로그 Tag wrapper — 원형 Tag 는 label 을 이미 `[label]` 로 감싸 그린다. blueprint-technical-01 · ink-line-duotone-01 의 Tag wrapper 가 label 에 괄호를 한 번 더 붙여 `[[PERSON]]` 처럼 겹쳤다. 덧붙이던 괄호를 지웠다.
- 카탈로그 Node wrapper 의 바탕 받침 — 실 노드 밑에 그림자 · 고스트 · 얼룩을 까는 가이드 11종(blueprint-technical · colorful-flat · bauhaus-geometric · riso-print · glitch-duotone · neobrutalist · memphis-pattern · dopamine-max · bento-stat · organic-blob · ukiyoe-flat)이 장식과 실 노드 사이에 같은 도형을 캔버스 바탕색으로 한 번 더 깐다(`data-viz-wrapper-underlay`, aria-hidden). C4Box(c4 bgTint 알파 0.02~0.05) · ArchiMate(fill-opacity)처럼 면이 반투명한 노드에서 장식이 면을 뚫고 비쳐, colorful-flat · bauhaus-geometric · neobrutalist · memphis-pattern 의 C4 상자 글자 대비가 12.7~15.6 에서 1.0~1.4 로 떨어졌다. 받침이 있으면 장식은 노드 밖으로 비어져 나온 곳만 보인다. 받침은 `isolation: isolate` 로 따로 섞어 riso-print 의 `mix-blend-mode: multiply` 가 받침을 장식과 섞지 못하게 한다.

**바뀌는 그림**: 가이드를 고른 그림에서 템플릿 · 분자의 노드 · 태그 · 연결선 라벨에 그 가이드의 장식이 붙는다(예: blueprint 는 노드 뒤 4px 어긋난 점선 윤곽과 대문자 태그 `[CONTAINER]`). 템플릿 노드 뿌리가 여럿으로 늘 수 있다 — 고스트 · 그림자 · 받침도 원형 Node 라 `[data-bbangto-viz-node]` 로 세면 함께 잡힌다. 템플릿이 그린 노드만 세려면 `:not([data-viz-wrapper-ghost]):not([data-viz-wrapper-underlay])` 처럼 wrapper 표시를 뺀다(Storybook `_wrapperDecor.ts`). 받침이 있는 11종에서 반투명한 노드 안은 캔버스 바탕 위의 그 면이 되어, 그 밑에 있던 격자 · 경계 면이 노드 안에서는 보이지 않는다. neon-gradient-dark-01 은 Node wrapper 가 면을 그라데이션으로 바꿔 Flowchart · Architecture 노드 글자 대비가 7.05 에서 4.28 로 내려간다(가이드가 고른 색이라 그대로 두었다).

시험: `src/templates/wrapperRouting.test.tsx`(재료 89건 — 그려진 원형 수와 wrapper 를 거친 수 · 덮개 · 정적 검사) · `src/internal/parts/parts.test.tsx` · 카탈로그 `src/wrapperText.test.ts`(Tag 괄호 한 겹) · `src/wrapperUnderlay.test.ts`(밑에 까는 장식이 있으면 받침이 하나, 장식 뒤 · 실 노드 앞, 같은 도형, 불투명).
