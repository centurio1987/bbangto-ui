---
card: KAN-086-CFXEHR
title: 가이드 장식이 닿지 않는 세 곳을 기본 부품으로 다시 그린다 — SitemapTree · WorkBreakdownStructure 가지 선, UMLSequenceDiagram 생명선
created: 2026-12-06
scope: packages/visualization/src/templates/SitemapTree.tsx, packages/visualization/src/templates/WorkBreakdownStructure.tsx, packages/visualization/src/templates/IsometricScene.tsx, packages/visualization/src/templates/UMLSequenceDiagram.tsx, packages/visualization/src/templates/wrapperRouting.test.tsx, packages/visualization/src/templates/embedGroup.test.tsx, packages/visualization/src/templates/edgeLabels.test.tsx, packages/visualization/src/internal/testing/templateCases.tsx, apps/storybook/src/stories/visualization/**, packages/visualization/README.md, .changeset/**
---

# KAN-086-CFXEHR — 가이드 장식이 닿지 않는 세 곳을 기본 부품으로 다시 그린다 — SitemapTree · WorkBreakdownStructure 가지 선, UMLSequenceDiagram 생명선

## 전략
지시 원문은 `KANBAN.md` 카드의 `원문:` 블록에 있다(중복 보관하지 않음).

### 무엇이 문제인가

KAN-080 이 템플릿 안의 원형 호출을 대리 부품(`internal/parts/<원형>.tsx`)으로 바꿔, 가이드가 등록한 wrapper(원형 둘레에 장식을 덧그리는 부품)가 템플릿 그림에도 나오게 했다. 대리 부품을 거치지 않는 곳은 원형을 쓰지 않고 원형과 같은 표시를 단 선을 직접 그리는 곳이다. KAN-080 은 그런 곳을 세 곳으로 적었다(`.changeset/kan-080-guide-wrappers-in-templates.md:10`). 가이드가 연결선이나 생명선 모양을 바꾸는 wrapper 를 등록하면 이곳들만 예전 모양으로 남는다.

### 다시 세어 본 결과 — 세 곳이 아니라 네 곳

Edge 원자 밖에서 연결선 표시(`data-viz-part="connector"`)나 생명선 표시(`data-bbangto-viz-lifeline`)를 직접 다는 곳을 `packages/visualization/src` 전체에서 찾았다. 넷이다.

| 템플릿 | 직접 그리는 것 | 위치 |
|---|---|---|
| SitemapTree | 가지 선 — 부모 아래 → 자식 위로 세로 · 가로 · 세로 꺾은선 | `templates/SitemapTree.tsx:69-79` |
| WorkBreakdownStructure | 가지 선 — 같은 꺾은선 | `templates/WorkBreakdownStructure.tsx:78-88` |
| IsometricScene | 입체 연결선 — 투영한 꺾은선 | `templates/IsometricScene.tsx:186-193` |
| UMLSequenceDiagram | 생명선 — 파일 안의 제 `Lifeline` 함수(머리 상자 · 이름 · 점선) | `templates/UMLSequenceDiagram.tsx:50-87` |

IsometricScene 이 KAN-080 목록에서 빠진 까닭은 시험 재료다. wrapper 경유 시험(`templates/wrapperRouting.test.tsx`)은 그린 원형 수를 뿌리 표시로 세는데, IsometricScene 재료는 링크 없이 칸 하나만 그려(`internal/testing/templateCases.tsx:450`) 연결선이 하나도 나오지 않았다. 저장소의 대시 게이트 스토리는 이미 이 셋을 「Edge 없이 관계선을 그리는 셋」으로 적어 두었다(`apps/storybook/src/stories/visualization/TemplateDashGate.stories.tsx:99`). 카드 원문은 세 곳이지만 목표(「가이드 모양이 모든 템플릿에 같게 닿는다」)를 채우려면 넷째도 고쳐야 한다 — 정할 것 1.

연결선 표시 없이 직접 그리는 선은 더 있다(Fishbone 뼈대 · GitGraph 브랜치 선 · DataFlowDiagram 저장소 선 · Iceberg 수면선 등). 이 선들은 구조선이라 연결선 대시도 받지 않는다 — 라이브러리가 연결선으로 보지 않는 선이다(`atoms/Edge.tsx:139-141`). 이 카드는 연결선 표시를 단 선과 생명선만 다룬다.

### 고치는 방법

- **가지 선 · 입체 연결선** — Edge 대리 부품(`internal/parts/Edge`)으로 그린다. 시작점 · 끝점을 좌표로 주고 꺾이는 점을 경유점(`waypoints`)으로 주면 Edge 가 같은 꺾은선 문자열을 만든다 — 경유점이 있으면 둥근 모서리 없이 점을 직선으로 잇는다(`geometry/routing.ts:151-162`). 화살촉은 `markerEnd="none"` 으로 끈다. 그래서 가이드에 Edge wrapper 가 없으면 그림은 지금과 같다. 다른 곳이 하나 있다. 자식이 부모 바로 밑에 있으면 두 경유점이 같은 점이라 Edge 가 하나로 접는다 — 선 모양은 같고 path 문자열만 짧아진다.
- **생명선** — 파일 안의 `Lifeline` 함수를 지우고 Lifeline 대리 부품(`internal/parts/Lifeline`)을 SequenceDiagram 과 같은 방식으로 쓴다(`templates/SequenceDiagram.tsx:131-142`). 원자 Lifeline 은 지금 그림과 세 군데가 다르다. 머리 상자 모서리가 둥글지 않고(지금 rx 4), 이름이 제목 글꼴로 나오고(지금은 물려받은 글꼴), 이름이 머리 가운데에 맞춰진다(지금은 글자 바닥 기준 +5) — 정할 것 2. 이름 색은 지금 규칙(면을 주면 테두리 색)을 `labelColor` 로 넘겨 그대로 둔다. `data-bbangto-viz-lifeline-id` 도 그대로 단다.
- **다시 생기지 않게** — wrapper 경유 시험의 「원형과 같은 표시를 단 제 부품」 목록(`LOOKALIKE`)을 비우고, Edge · Lifeline 원자 밖에서 연결선 표시나 생명선 표시를 직접 다는 곳이 없는지 보는 정적 검사를 더한다. IsometricScene 재료에 링크를 넣는다.

### 바뀌는 그림

- 카탈로그 가이드 30종은 Node · Tag · EdgeLabel wrapper 만 등록한다(세 이름 모두 30개 파일에 있고 Edge · Lifeline 은 0개). 그래서 카탈로그 가이드를 골라도 네 템플릿에 새 장식은 붙지 않는다.
- 가지 선 · 입체 연결선은 가이드가 있든 없든 그림이 그대로다. UMLSequenceDiagram 생명선 머리는 가이드와 상관없이 위 세 군데가 바뀐다 — 원자 Lifeline 의 모양이 지금 파일 안 함수의 모양과 다르기 때문이다.
- 그래서 「가이드 모양이 닿는다」는 카탈로그 그림으로는 볼 수 없다. Edge · Lifeline wrapper 를 등록한 시험 가이드로 네 템플릿을 그려 장식이 붙는지 Storybook 에서 본다.

### 문서

KAN-080 변경셋의 「거치지 않는 곳」 줄과 README 「바뀐 동작」 절(`packages/visualization/README.md:276-277`)이 세 곳에 닿지 않는다고 적는다. KAN-080 변경셋은 아직 배포 전이라(visualization 2.1.0, `.changeset/` 에 남아 있음) 이 카드의 변경셋과 같은 배포 기록에 실린다. 그 줄을 고치고 visualization patch 변경셋을 더한다.

### 하지 않는 것

- 연결선 표시가 없는 구조선(Fishbone · GitGraph · DataFlowDiagram · Iceberg 등)은 고치지 않는다.
- 메시지 라벨 — SequenceDiagram · UMLSequenceDiagram 의 메시지 이름은 선 위에 직접 쓴 글자라(`templates/UMLSequenceDiagram.tsx:160`) EdgeLabel wrapper 가 닿지 않는다. 원형 표시를 단 곳이 아니라서 KAN-080 목록에도 없다 — 정할 것 3.
- 카탈로그 가이드에 Edge · Lifeline wrapper 를 더하는 일은 하지 않는다.

### 수행안

| 수행안 | 대가 | 위험 |
| --- | --- | --- |
| **추천** 「순차 진행」 — 한 세션이 묶음 1 → 2 를 차례로 | 묶음 둘, 동시에 진행되는 단계 없음 | 고칠 템플릿이 넷이라 한 세션 안에서 끝날 크기다 |
| 「병렬 진행」 — 묶음 1 의 시험 뒤에 가지 선 · 연결선과 생명선을 워크트리 둘에서 나란히 | 묶음 문서의 선행을 바꾸고 두 워크트리를 합쳐야 한다 | 두 쪽이 같은 시험 파일(`wrapperRouting.test.tsx`)과 변경셋을 고쳐 합칠 때 충돌한다. 고칠 파일이 넷뿐이라 나눠서 줄어드는 시간이 적다 |

### 버린 대안

| 대안 | 버린 이유 |
|---|---|
| 가지 선을 Edge 의 직각 경로(`routing="orthogonal"`)로 그린다 | 직각 경로는 가로 → 세로 → 가로로 꺾어(`geometry/routing.ts:23-52`) 트리의 세로 → 가로 → 세로 가지가 나오지 않고, 모서리도 둥글어져 그림이 바뀐다 |
| 원자 Lifeline 에 머리 모서리 반지름 prop 을 더해 지금 모양을 지킨다 | 공개 원자 props 가 늘고, 같은 생명선을 그리는 SequenceDiagram 과 UMLSequenceDiagram 의 모양이 계속 다르다 — 정할 것 2 의 다른 길이다 |
| 트리 가지 선 원자를 새로 만든다 | 가이드가 등록할 이름이 하나 늘고, Edge wrapper 를 만든 가이드도 가지 선에는 닿지 않는다 |
| `LOOKALIKE` 목록을 남기고 IsometricScene 만 더한다 | 닿지 않는 곳을 목록으로 인정하는 셈이라 카드 목표와 반대다 |

### 만약

| 만약 | 그러면 | 대응 |
|---|---|---|
| 가지 선 path 문자열이 바뀌어 스토리 play 나 그림 비교 시험이 실패한다 | 게이트가 빨갛다 | 어느 시험이 왜 실패했는지 보고, 선 모양이 같으면 기대값을 고친다. 고친 수를 수행 내역에 적는다 |
| UML 생명선 머리가 바뀌어 play 시험이 실패한다 | 게이트가 빨갛다 | 생명선 수를 세는 시험(`G2Templates.stories.tsx:446`)과 생명선 끝 y 를 재는 시험(`DiagramExamples.stories.tsx:318`)은 그대로 통과하도록 높이를 같게 넘긴다. 그 밖에 실패하면 왜인지 적고 고친다 |
| Edge 가 끝점을 노드 목록에서 찾다 경고를 낸다 | 콘솔에 「not found in registry」 | 끝점을 모두 좌표로 넘겨 노드 목록을 보지 않게 한다 |
| KAN-085(템플릿 내용 크기 맞추기)가 같은 템플릿 파일을 고친다 | 두 카드가 겹친다 | KAN-085 는 백로그이고 범위를 적지 않았다. 이 카드가 먼저 끝나면 KAN-085 가 바뀐 코드를 보고 시작한다 |
| 다음 세션이 이어받는다 | 맥락 없이 다음 단계를 찾아야 한다 | `resume` 과 단계마다의 태그로 이어 간다 |

### 정할 것

| 정할 것 | 추천 | 다른 길 |
| --- | --- | --- |
| 1. IsometricScene 연결선도 고칠까 — 원문의 세 곳 밖에서 찾은 넷째 | **추천** 고친다. 같은 결함이고 카드 목표가 「모든 템플릿」이다. 고치는 방법도 가지 선과 같다(경유점이 있는 Edge) | 세 곳만 고치고 IsometricScene 은 따로 카드를 올린다 — 원문 범위를 지키지만 목표가 채워지지 않고, 새 정적 검사가 IsometricScene 을 예외로 둬야 한다 |
| 2. UML 생명선 머리 모양 — 원자 Lifeline 모양을 받아들일까 | **추천** 받아들인다. 머리 모서리가 각지고 이름이 제목 글꼴로 가운데에 맞춰진다. SequenceDiagram 생명선과 같은 모양이 되고, KAN-080 검토 4번에서 「그림이 조금 달라질 수 있어 다시 확인」을 고른 범위다 | 원자 Lifeline 에 머리 모서리 반지름 prop 을 더해 rx 4 를 지킨다 — 지금 그림은 남지만 공개 원자 props 가 늘고 두 시퀀스 템플릿 모양은 계속 다르다 |
| 3. 메시지 라벨 — 이 카드에서 다룰까 | **추천** 다루지 않는다. EdgeLabel 로 바꾸면 이름이 선 위 글자에서 바탕 상자가 있는 라벨로 바뀌어 UML 표기가 달라진다. 검토서에 남겨 두고 필요하면 그때 카드를 만든다 | 이 카드에 넣어 EdgeLabel 대리 부품으로 그린다 — 가이드 모양이 메시지 라벨까지 닿지만 두 시퀀스 템플릿의 메시지 그림이 모두 바뀐다 |

## 실행 계획
<!-- `S<n>`은 고정 id — 이름을 바꾸지 않는다. 체크 상태는 doc-step 이 갱신한다. -->
- [x] `S1` 시험을 먼저 쓴다 — IsometricScene 재료에 링크를 넣고, wrapper 경유 시험의 `LOOKALIKE` 목록을 비우고, Edge · Lifeline 원자 밖에서 연결선 · 생명선 표시를 직접 다는 곳이 없는지 보는 정적 검사를 더한다. 가지 선 · 입체 연결선을 Provider 없이 그린 결과를 지금 코드에서 떠 두어 바뀌지 않는지 보는 시험과, Edge · Lifeline wrapper 를 등록한 시험 가이드로 네 템플릿을 그려 장식 수를 세는 Storybook 스토리 play 를 둔다. 완료 기준: 네 템플릿 이름으로 경유 시험 · 정적 검사 · 스토리 play 가 빨갛게 실패하고, 떠 둔 렌더 비교는 초록이다
- [x] `S2` SitemapTree · WorkBreakdownStructure 가지 선을 Edge 대리 부품으로 그린다 — 끝점 좌표 · 경유점 · `markerEnd="none"`. 완료 기준: 두 템플릿의 경유 시험 · 정적 검사가 초록이고 Provider 없는 렌더 비교가 초록이다(부모 바로 밑 자식은 선 모양이 같다는 것을 시험으로 보인다)
- [x] `S3` IsometricScene 입체 연결선을 Edge 대리 부품으로 그린다. 완료 기준: IsometricScene 의 경유 시험 · 정적 검사 · 렌더 비교가 초록이다
- [x] `S4` UMLSequenceDiagram 생명선을 Lifeline 대리 부품으로 그린다 — 파일 안의 `Lifeline` 함수를 지우고 이름 색 규칙을 `labelColor` 로 지킨다. 완료 기준: vitest 경유 시험 · 정적 검사가 모두 초록이고, 생명선 끝 y · 머리 상자 위치와 크기 · 이름 글자 · 색이 지금과 같다는 시험이 초록이다
- [x] `S5` 그림 확인과 문서 — 시험 가이드 스토리 play 를 초록으로 만들고, 바뀐 UML 생명선 머리를 고치기 전후로 찍는다. 카탈로그 가이드 몇 종과 가이드 없이 네 템플릿을 찍어, 가지 선 · 입체 연결선은 그대로이고 UML 생명선 머리만 세 군데 바뀌었는지 본다. KAN-080 변경셋의 「거치지 않는 곳」 줄과 README 276-277 줄을 고치고 visualization patch 변경셋을 더한다. 완료 기준: 스토리 play 가 초록이고 전후 그림과 확인한 가이드 목록이 수행 내역에 있다
- [x] `S6` 마무리 — 품질 게이트 다섯과 검토서. 완료 기준: 게이트 다섯이 초록이고 카드가 검토 칸에 있다

## 검증
- 품질 게이트 다섯이 초록이다: `pnpm typecheck` · `pnpm build` · `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pnpm test`(이 머신은 한국어 언어 설정이라 Calendar 스토리 7건이 글자를 못 찾는다 — HANDOFF.md) · `pnpm --filter storybook build` · `pnpm test:unit`.
- `pnpm --filter @centurio1987/bbangto-ui-visualization exec vitest --run src/templates/wrapperRouting.test.tsx` 가 초록이다. 그 파일의 `LOOKALIKE` 목록(원형과 같은 표시를 단 제 부품을 셈에서 빼던 예외 목록)은 지웠다 — 아래 정적 검사가 그런 곳을 막으므로 목록에 적을 곳이 생기지 않는다.
- 새 정적 검사가 Edge · Lifeline 원자 밖에서 `data-viz-part="connector"` · `data-bbangto-viz-lifeline` 을 직접 다는 곳을 0 으로 센다.
- Edge · Lifeline wrapper 를 등록한 시험 가이드 스토리에서 네 템플릿의 가지 선 · 연결선 · 생명선마다 장식이 하나씩 붙는다.
- 가지 선 · 입체 연결선을 Provider 없이 그린 결과가 고치기 전과 같다(path 모양 기준).

## 수행 내역
<!-- KANBAN:LOG append-only — 아래로만 덧붙인다. 위를 고치지 않는다. -->
- 2026-12-06T01:42 · s:9d2ceaa2 — 「전략」 고침
- 2026-12-06T01:42 · s:9d2ceaa2 — 「실행 계획」 고침
- 2026-12-06T01:42 · s:9d2ceaa2 — 「검증」 고침
- 2026-12-06T02:00 · s:9d2ceaa2 — 「전략」 고침
- 2026-12-06T02:00 · s:9d2ceaa2 — 「실행 계획」 고침
- 2026-12-06T22:47 · s:9d2ceaa2 — 계획 리포트 버전 1 승인(유저, 2026-12-06 「승인」) — 「순차 진행」, 정할 것 1 IsometricScene 도 고친다 · 2 원자 Lifeline 모양을 받아들인다 · 3 메시지 라벨은 다루지 않는다(검토서에 남김)
- 2026-12-06T22:47 · s:9d2ceaa2 — 실행 표시 켬 — 승인받은 계획대로 이 세션이 이어 간다
- 2026-12-06T22:48 · s:9d2ceaa2 · S1 doing — 시작
- 2026-12-06T22:52 · s:9d2ceaa2 — 「검증」 고침
- 2026-12-06T22:52 · s:9d2ceaa2 · S1 done — 시험 먼저 — 경유 시험의 LOOKALIKE 를 지우고 IsometricScene 재료에 연결을 넣음, 원형 밖 연결선 · 생명선 표시를 막는 정적 검사, 바꾸기 전 연결선 마크업을 떠 둔 비교(트리 둘 · 입체 장면), 시험 가이드 스토리(EdgeLifelineWrapperGate). 빨강 확인: vitest 7건(경유 넷 · 정적 둘 · 부모 밑 직선 하나), 스토리 1건(장식 없는 연결선 6 · 6 · 3, 생명선 3). 비교 셋은 초록
- 2026-12-06T22:52 · s:9d2ceaa2 · S2 doing — 시작
- 2026-12-06T22:52 · s:9d2ceaa2 · S2 done — SitemapTree · WorkBreakdownStructure 가지 선을 Edge 대리 부품으로(끝점 좌표 · 경유점 둘 · routing straight · markerEnd none). 경유 시험 두 템플릿 초록, 정적 검사 목록에서 두 파일 빠짐, 바꾸기 전 비교 초록, 부모 바로 밑 자식 선은 같은 점 두 번 없이 세로 직선(시험 초록), tsc 통과
- 2026-12-06T22:52 · s:9d2ceaa2 · S3 doing — 시작
- 2026-12-06T22:54 · s:9d2ceaa2 — S3 뒤 패키지 시험 전체에서 KAN-080 규칙 둘이 세 템플릿을 새로 잡음 — Edge 를 쓰는 템플릿은 ① 선 라벨 칸 표(edgeLabels.test)에 있어야 하고 ② 끼워 넣을 때 안 노드 상자를 올려야 함(embedGroup.test, KAN-080 S8). ①은 세 템플릿 모두 데이터에 선 칸이 없어 NO_FIELD 에 이유와 함께 적고 수를 36 → 39 로. ②는 바꾸기 전에도 없던 기능이고(KAN-080 진단은 Edge 를 쓰는 템플릿만 셈) IsometricScene 은 본체가 훅을 불러 구조를 바꿔야 해서 승인 범위 밖으로 보고 NO_GROUP_BOXES 에 까닭과 함께 적음(낡으면 덮개 시험이 알림). 이 예외를 남길지는 검토서 판단 항목으로 넘김. 범위에 두 시험 파일을 더함
- 2026-12-06T22:54 · s:9d2ceaa2 · S3 done — IsometricScene 입체 연결선을 Edge 대리 부품으로(투영한 첫 점 · 끝 점 = 끝점, 가운데 = 경유점, id 유지, routing straight · markerEnd none). 경유 시험 · 연결선 표시 정적 검사 · 바꾸기 전 비교 초록. 패키지 시험 768건 중 실패 2건은 묶음 2 의 UML 생명선뿐
- 2026-12-06T22:55 · s:9d2ceaa2 · S4 doing — 시작
- 2026-12-06T22:56 · s:9d2ceaa2 · S4 done — UMLSequenceDiagram 생명선을 Lifeline 대리 부품으로 — 파일 안 Lifeline 함수 지움, 참가자 id 표시 유지, 이름 색은 면 · 테두리를 둘 다 준 경우만 labelColor 로 테두리 색. 시험 먼저: 지키는 것(머리 상자 · 점선 끝 y 290 · 이름 · 세 색, 색 규칙 네 경우)은 바꾸기 전에도 초록, 바뀌는 셋(rx 없음 · 제목 글꼴 · 가운데 맞춤)은 빨강 → 초록. 패키지 시험 774건 초록, tsc 통과
- 2026-12-06T22:56 · s:9d2ceaa2 · S5 doing — 시작
- 2026-12-06T23:00 · s:9d2ceaa2 · S5 done — 시험 가이드 스토리(EdgeLifelineWrapperGate) 초록(빌드 · 캐시 지운 뒤). 바꾸기 전(56f7252) 템플릿 넷을 임시로 꺼내 32가지(Provider 없음 · 기본 가이드 · 카탈로그 30종)로 전후 마크업을 견줌 — 32가지 모두 트리 둘은 접힌 점만 다르고 IsometricScene 은 같고 UML 은 생명선 안만 다름. 그림 셋: UML 전후(기본 · blueprint-technical-01), 시험 가이드로 그린 네 템플릿 전후. 문서: KAN-080 변경 기록 10줄 · README 276-277 · 376-377 · TemplateDashGate 주석 98-99 를 고치고 visualization patch 변경 기록(kan-086-edge-lifeline-in-templates.md)을 더함. 끼워 넣기 문서의 「36개」는 상자를 올리는 템플릿 수로 맞아 그대로 둠
- 2026-12-06T23:00 · s:9d2ceaa2 · S6 doing — 시작
- 2026-12-06T23:06 · s:9d2ceaa2 · S6 done — 품질 게이트 다섯 초록(typecheck · build · en_US 로 pnpm test 202파일 1336건 · storybook build · test:unit). 검토서 판단 항목 다섯(장식 전후 · UML 머리 · 끼워 넣기 상자 예외 · 메시지 라벨 · 계획과 달라진 곳)과 그림 넷을 붙이고 검토로 옮김
- 2026-12-06T23:06 · s:9d2ceaa2 — 실행 표시 풀림 — 검토로 옮김
- 2026-12-07T14:06 · s:9d2ceaa2 — 검토에서 유저가 새 카드로 넘긴 것 둘(검토 3 · 4번, 2026-12-07 화면). main 에 병합한 뒤 main 에서 카드를 만든다 — 지금 만들면 보드 상태 파일이 병합 때 충돌한다(KAN-080 과 같은 순서). (1) SitemapTree · WorkBreakdownStructure · IsometricScene 에 끼워 넣기 상자를 더해, 다른 그림 안에 넣어도 바깥 선을 이을 수 있게 한다. 입체 그림의 상자를 어떻게 정할지부터 다룬다. 지금은 templates/embedGroup.test.tsx 예외 목록에 셋이 이유와 함께 적혀 있다. (2) SequenceDiagram · UMLSequenceDiagram 의 메시지 이름에 가이드의 선 라벨 장식(EdgeLabel wrapper)이 닿게 한다. UML 표기를 지키는 길을 찾는다. 카탈로그 가이드 30종이 모두 이 장식을 등록해 지금은 시퀀스 메시지 이름만 가이드 모양에서 빠진다
