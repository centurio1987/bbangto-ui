---
card: KAN-086-CFXEHR
title: 가이드 장식이 닿지 않는 세 곳을 기본 부품으로 다시 그린다 — SitemapTree · WorkBreakdownStructure 가지 선, UMLSequenceDiagram 생명선
created: 2026-12-06
branch: main
worktree: /home/centurio/bbangto-ui
base: 6ce74de
status: 검토 대기
merged: 3aa083695b29
---

# KAN-086-CFXEHR 검토 요청 — 가이드 장식이 닿지 않는 세 곳을 기본 부품으로 다시 그린다 — SitemapTree · WorkBreakdownStructure 가지 선, UMLSequenceDiagram 생명선

카드: [KAN-086-CFXEHR.md](../cards/KAN-086-CFXEHR.md)

> 이 문서는 **검토를 위해 만든 문서**다. 수행 내역은 카드 실행 문서에 있고, 시작 전
> 계획은 배치 문서에 있다. 여기 있는 것은 "지금 이 브랜치를 무엇으로 판정하는가" 뿐이다.

## 1. 검토 대상

| 항목 | 값 |
|---|---|
| 브랜치 | `main` — **머지됨**(카드 브랜치 `KAN-086-CFXEHR` 의 끝 `3aa083695b29` 을 main 에 병합), 대상은 아래 고정 범위 |
| 워크트리 | `/home/centurio/bbangto-ui` |
| 베이스 | `6ce74de` |
| 변경 훑기 | `git diff 6ce74de..3aa083695b29` |

**커밋 6건**

```text
7413321 docs(visualization): KAN-086 S5 — 세 곳이 wrapper 를 거친다고 문서를 고치고 patch 변경 기록을 더함
92acc22 fix(visualization): KAN-086 S4 — UMLSequenceDiagram 생명선을 Lifeline 대리 부품으로 그림
ecf8691 fix(visualization): KAN-086 S3 — IsometricScene 입체 연결선을 Edge 대리 부품으로 그림, Edge 를 쓰게 된 세 템플릿을 선 라벨 · 끼워 넣기 덮개 시험에 적음
6ed5926 fix(visualization): KAN-086 S2 — SitemapTree · WorkBreakdownStructure 가지 선을 Edge 대리 부품으로 그림
b2d8cea test(visualization): KAN-086 S1 — 원형 밖 연결선 · 생명선 표시 검사, 바꾸기 전 연결선 비교, Edge · Lifeline wrapper 게이트 스토리
56f7252 kanban: KAN-086-CFXEHR 계획 승인 · 진행 중으로 옮김
```

**변경 파일 21개 (+546 −159)**

| 파일 | 상태 | 추가 | 삭제 |
|---|:--:|---:|---:|
| `.changeset/kan-080-guide-wrappers-in-templates.md` | M | 1 | 1 |
| `.changeset/kan-086-edge-lifeline-in-templates.md` | M | 15 | 0 |
| `.kanban/archive.jsonl` | M | 1 | 0 |
| `.kanban/log.md` | M | 1 | 1 |
| `.kanban/state.json` | M | 15 | 20 |
| `KANBAN.board.html` | M | 2 | 2 |
| `KANBAN.md` | M | 11 | 10 |
| `KANBAN/batches/KAN-086-CFXEHR.batch1.md` | M | 3 | 0 |
| `KANBAN/batches/KAN-086-CFXEHR.batch2.md` | M | 1 | 0 |
| `KANBAN/cards/KAN-086-CFXEHR.md` | M | 21 | 7 |
| `apps/storybook/src/stories/visualization/EdgeLifelineWrapperGate.stories.tsx` | M | 163 | 0 |
| `apps/storybook/src/stories/visualization/TemplateDashGate.stories.tsx` | M | 3 | 2 |
| `packages/visualization/README.md` | M | 7 | 5 |
| `packages/visualization/src/internal/testing/templateCases.tsx` | M | 10 | 1 |
| `packages/visualization/src/templates/IsometricScene.tsx` | M | 11 | 7 |
| `packages/visualization/src/templates/SitemapTree.tsx` | M | 12 | 6 |
| `packages/visualization/src/templates/UMLSequenceDiagram.tsx` | M | 17 | 47 |
| `packages/visualization/src/templates/WorkBreakdownStructure.tsx` | M | 12 | 6 |
| `packages/visualization/src/templates/edgeLabels.test.tsx` | M | 5 | 1 |
| `packages/visualization/src/templates/embedGroup.test.tsx` | M | 20 | 1 |
| `packages/visualization/src/templates/wrapperRouting.test.tsx` | M | 215 | 42 |

**롤백 태그 8개**

```text
kan/KAN-086-CFXEHR/S1
kan/KAN-086-CFXEHR/S2
kan/KAN-086-CFXEHR/S3
kan/KAN-086-CFXEHR/S4
kan/KAN-086-CFXEHR/S5
kan/KAN-086-CFXEHR/batch1
kan/KAN-086-CFXEHR/S6
kan/KAN-086-CFXEHR/batch2
```

## 2. 검증 — 기준과 실행 결과

<!-- 기준은 카드 실행 문서 「검증」 절의 사본이다. 원본은 KANBAN/cards/KAN-086-CFXEHR.md 이므로
     기준이 바뀌면 그쪽을 고치고 review-init --refresh 로 이 항만 다시 만든다.
     결과는 작업한 쪽이 이미 돌린 것이다 — 검토자에게 다시 돌리라고 시키지 않는다.
     **다시 돌려 아래와 다르게 나오면 그 자체가 반려할 이유다.** -->

**기준**

- 품질 게이트 다섯이 초록이다: `pnpm typecheck` · `pnpm build` · `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pnpm test`(이 머신은 한국어 언어 설정이라 Calendar 스토리 7건이 글자를 못 찾는다 — HANDOFF.md) · `pnpm --filter storybook build` · `pnpm test:unit`.
- `pnpm --filter @centurio1987/bbangto-ui-visualization exec vitest --run src/templates/wrapperRouting.test.tsx` 가 초록이다. 그 파일의 `LOOKALIKE` 목록(원형과 같은 표시를 단 제 부품을 셈에서 빼던 예외 목록)은 지웠다 — 아래 정적 검사가 그런 곳을 막으므로 목록에 적을 곳이 생기지 않는다.
- 새 정적 검사가 Edge · Lifeline 원자 밖에서 `data-viz-part="connector"` · `data-bbangto-viz-lifeline` 을 직접 다는 곳을 0 으로 센다.
- Edge · Lifeline wrapper 를 등록한 시험 가이드 스토리에서 네 템플릿의 가지 선 · 연결선 · 생명선마다 장식이 하나씩 붙는다.
- 가지 선 · 입체 연결선을 Provider 없이 그린 결과가 고치기 전과 같다(path 모양 기준).

**실행 결과**

```text
품질 게이트 다섯 — 카드 워크트리, 커밋 7413321 위에서 2026-12-06 23:00~23:02 에 차례로 돌림. 모두 종료코드 0
- pnpm typecheck → 패키지마다 Done
- pnpm build → 끝의 번들 크기 게이트 Test Files 1 passed (1) · Tests 23 passed (23)
- (Storybook 캐시를 지운 뒤) LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pnpm test → Test Files 202 passed (202) · Tests 1336 passed (1336)
- pnpm --filter storybook build → Storybook build completed successfully
- pnpm test:unit → hooks 115 · foundations 143 · visualization 774 · style-guide-catalog 116 · visualization-style-guide-catalog 147, 모두 passed

wrapperRouting.test.tsx · edgeLabels.test.tsx · embedGroup.test.tsx (visualization 패키지, 23:02) → Test Files 3 passed (3) · Tests 276 passed (276)
- LOOKALIKE 목록은 지웠다(파일에 없음)
- 정적 검사: '연결선 표시' 은 'atoms/Edge.tsx' 만 단다 ✓ · '생명선 표시' 은 'atoms/Lifeline.tsx' 만 단다 ✓ · 정규식이 원형 파일의 표시를 알아본다 ✓
- Provider 없이 그린 연결선이 Edge 로 바꾸기 전과 같다: SitemapTree ✓ · WorkBreakdownStructure ✓ · IsometricScene ✓ · 부모 바로 밑 자식의 가지 선 ✓

시험 가이드 스토리 EdgeLifelineWrapperGate 단독 (chromium, 23:06 전후) → Test Files 1 passed (1) · Tests 1 passed (1)
- 네 템플릿 모두 장식 없이 그려진 연결선 · 생명선 0, 장식 수 Edge 6 · 6 · 3 · 3, Lifeline 0 · 0 · 0 · 3
```

## 3. 판단 항목 — 스크립트가 판정할 수 없는 것

<!-- 스크립트가 판정할 수 없는 것만 적는다 — 값의 진위, 선택지 중 하나를 고른 근거,
     범위를 정한 기준. 2항에서 이미 돌아간 검증을 여기 옮겨 적지 않는다.
     한 줄 형식: 체크박스 하나에 의견 하나 — "<주제> — <지금 고른 값과 그 근거>".
     **의견마다 상세가 따라붙고, 상세는 조각 둘이다** — `**배경**` 과 `**정할 것**` 이
     각각 단독 줄이다(없거나 하나뿐이면 종료코드 12). 검토자는 이 카드를 수행하지
     않았으므로 내부 기호(`L10`·`P5`·`S8`)만 던지면 판정할 재료가 없고, 재료가 있어도
     줄글 한 덩이면 필요한 부분만 골라 읽지 못한다.
       **보기** — 그림이 설명보다 먼저다. `- 종류: 동작|설계|결과물` 과 `- ![캡션](경로)`, 그릴 것이
         없으면 `- 종류: 없음 — <이유>`. 그림은 `review-attach` 로 붙인다(SKILL.md 5.6).
       **배경** — 무엇이 문제인가. `- ` 목록으로, 항목 하나에 사실 하나. 기호를 풀어 쓰고
         항목 끝에 `원문: 파일:줄` 이나 링크를 건다. ①②… 로 늘어놓을 것은 항목으로 가른다.
         목록이 없으면 종료코드 12 — 줄글은 화면에서 한 문단으로 붙는다.
       **정할 것** — 정할 것 한 줄. 그 아래 갈래마다 대가와 결과를 표로 단다:
         | 선택지 | 대가 | 그러면 어떻게 되는가 |
       추천은 선택지 셀 맨 앞의 `**추천** ` 접두다. 「~가 맞는가」로만 묻더라도 아니라고 답할 때
         갈 길(고친다 · 뺀다 · 미룬다)이 있으면 그 길을 갈래로 적는다 — 화면에서 표 없는 항목은
         「승인」 · 「직접 적기」 둘뿐이다. 정말 동의만 구하는 항목이면 표를 비운다.
     **말투와 낱말(SKILL.md 5.10).** 주제 · 배경 · 정할 것은 존댓말(합쇼체 — 「~합니다」 ·
     「~할까요?」)로 쓰고, 이 스킬 안에서만 통하는 낱말과 잘 쓰이지 않는 한자어를 쓰지 않는다 — 목록은 manage-kanban 의
     assets/writing/words.md 이고, 쓰면 경고가 뜬다. 여러 낱말로 된 약속된 용어(「기획 결정」 등)는
     「」로 감싸 앞뒤 글과 구분한다.
     **올리기 전에 둘을 본다.** ① 이 의견이 카드 의도(원문·목적·이유·목표)와 이어지는가
     — 이어지지 않으면 올리지 않는다. 문제를 위한 문제는 판단 항목이 아니라 별도 카드다.
     ② 지시 원본보다 낮은 레이어로 내려가지 않았는가 — 유저가 제품 관점으로 지시했는데
     플래그 이름·함수 이름을 묻고 있으면 서술을 고칠 것이 아니라 올릴 것이 아니다.
     (SKILL.md 5.6 「판단 항목에 무엇을 올리는가」)
     비어 있으면 "기계가 다 판정했고 사람이 정할 것이 없다"는 뜻이다. 그 판단도
     작업한 쪽이 하는 것이지 검토자가 빈칸을 보고 추측할 일이 아니다.
     **넘겨받은 절(3-0, `--inherit`)이 있으면 그것이 먼저 온다** — 다른 검토서에서 넘어온 의견이고,
     판정은 그것을 넘겨받은 이 문서 하나에서만 내려진다. -->

**의견마다 선택지를 고르거나 추가 의견을 답니다.** 「정할 것」 표가 있으면 선택지 하나를 고르고, 표가 없으면
그 의견을 승인합니다. 고른 순간 그 항목은 승인이고, 마음에 드는 선택지가 없으면 추가 의견을 적습니다 —
그 항목은 열린 채 남습니다. 의견 하나만 먼저 고를 수도 있습니다. 검토 화면에서는 「제출」 한 번으로 보냅니다.
`<번호>`는 의견 순서이고, 주제의 문구 일부로도 찾습니다.

```
# 고르기 — 갈래 번호(1부터)나 이름. 표가 없는 항목은 --choice 없이(그 의견의 승인)
python3 scripts/kanban.py review-choose <project-root> --card KAN-086-CFXEHR --item <번호> --choice <번호|이름>
# 추가 의견
python3 scripts/kanban.py review-note <project-root> --card KAN-086-CFXEHR --item <번호> --text "<추가 의견>"
# 반려 · 철회 — 화면에는 없고 명령에만 있습니다
python3 scripts/kanban.py review-judge <project-root> --card KAN-086-CFXEHR --item <번호> --verdict 반려|철회
# 추가 의견을 반영하다 새 의견이 생겼으면 (맨 뒤에 붙어 앞 번호가 안 밀립니다)
python3 scripts/kanban.py review-item <project-root> --card KAN-086-CFXEHR --add "<주제>
  <상세>"
```

**전체 승인은 살아있는 항목이 전부 승인일 때만 섭니다**(철회는 분모에서 빠집니다). 하나라도
반려·추가 의견·미정이면 4항의 전체 승인도 `→ 완료` 이동도 종료코드 14로 거부됩니다.

- [ ] 네 템플릿의 가지 선 · 입체 연결선 · 생명선도 이제 가이드의 장식을 거칩니다 — 장식을 등록한 시험 가이드로 그려 선마다 붙는 것을 확인했습니다
    - **보기**
      - 종류: 동작
      - ![고치기 전 — 연결선 · 생명선 장식만 등록한 시험 가이드로 네 템플릿을 그린 Storybook 화면. 분홍 띠가 UML 메시지 선에만 있음](KAN-086-CFXEHR.assets/1ce5368c7450.png)
      - ![고친 뒤 — 같은 시험 가이드 · 같은 화면. 가지 선 · 입체 연결선 · 생명선 머리에도 분홍 띠가 붙음](KAN-086-CFXEHR.assets/9700eba24deb.png)
    - **배경**
      - 스타일 가이드는 연결선 · 생명선 같은 원형 부품마다 그 둘레에 덧그릴 장식 부품(wrapper)을 등록할 수 있습니다. 원문: packages/visualization/README.md:270
      - 고치기 전에는 SitemapTree · WorkBreakdownStructure 의 가지 선, IsometricScene 의 입체 연결선, UMLSequenceDiagram 의 생명선을 원형 없이 직접 그려서, 가이드가 장식을 등록해도 이 네 곳에는 붙지 않았습니다. 원문: KANBAN/cards/KAN-086-CFXEHR.md:23
      - 이제 넷 모두 원형으로 그립니다. 그림의 분홍 띠는 이 확인을 위해 만든 시험용 장식입니다. 원문: apps/storybook/src/stories/visualization/EdgeLifelineWrapperGate.stories.tsx:29
      - 같은 확인이 브라우저 시험에 들어 있어서, 장식 없이 그려진 선이 하나라도 생기면 시험이 실패합니다. 원문: apps/storybook/src/stories/visualization/EdgeLifelineWrapperGate.stories.tsx:159
      - 카탈로그 가이드 30종은 이 두 장식을 등록하지 않아 실제 가이드 그림에는 새 장식이 붙지 않습니다. 가이드 없이 · 기본 가이드 · 카탈로그 30종, 모두 32가지로 그린 결과를 고치기 전과 견주니 가지 선 · 입체 연결선은 같았고 UML 생명선 머리만 달랐습니다(2번 항목). 원문: KANBAN/cards/KAN-086-CFXEHR.md:124
      - 그림에 안 보이는 차이가 하나 있습니다. 자식이 부모 바로 밑에 있으면 가지 선 경로 글자에서 같은 점이 두 번이 아니라 한 번 나옵니다. 선 모양은 같습니다. 원문: .changeset/kan-086-edge-lifeline-in-templates.md:8
    - **정할 것**
      이대로 둘까요?

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] UMLSequenceDiagram 생명선 머리가 SequenceDiagram 과 같은 모양이 됐습니다 — 계획 때 고른 대로 원형 모양을 받아들였고, 가이드와 상관없이 바뀝니다
    - **보기**
      - 종류: 결과물
      - ![왼쪽은 고치기 전(둥근 머리를 지키는 길과 같은 그림), 오른쪽은 지금(이대로 두는 길) — 기본 가이드와 blueprint-technical-01 가이드로 같은 재료를 그린 것](KAN-086-CFXEHR.assets/63844f6615eb.png)
    - **배경**
      - UMLSequenceDiagram 은 생명선을 원형이 아닌 파일 안의 제 함수로 그렸습니다. 이 카드에서 그 함수를 지우고 SequenceDiagram 과 같은 원형 생명선으로 그립니다. 원문: KANBAN/cards/KAN-086-CFXEHR.md:35
      - 원형 생명선은 옛 그림과 세 군데가 다릅니다. 머리 모서리가 각지고(예전에는 둥긂), 이름이 제목 글꼴로 나오고, 이름이 머리 높이 가운데에 놓입니다. 원문: .changeset/kan-086-edge-lifeline-in-templates.md:9
      - 머리 상자 위치와 크기, 점선 끝, 이름 글자, 세 색(머리 면 · 테두리 · 이름)은 그대로이고 시험으로 지킵니다. 원문: packages/visualization/src/templates/wrapperRouting.test.tsx:405
      - 계획 승인 때 이 모양을 받아들이기로 골랐습니다(정할 것 2). 이 항목은 바뀐 그림을 보고 그 선택을 확인하는 자리입니다. 원문: KANBAN/cards/KAN-086-CFXEHR.md:111
    - **정할 것**
      바뀐 머리 모양을 그대로 둘까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 이대로 둔다 | 지금 UML 그림을 쓰는 곳은 머리 모서리 · 이름 글꼴 · 이름 높이가 조금 바뀝니다 | 두 시퀀스 템플릿의 생명선이 같은 모양이 되고, 가이드가 생명선 장식을 등록하면 UML 에도 붙습니다 |
    | 둥근 머리를 지킨다 | 공개 부품 Lifeline 에 모서리 반지름 속성을 하나 더해야 해서 이 카드에 단계가 하나 늡니다 | 왼쪽 그림처럼 둥근 머리가 남고, 두 시퀀스 템플릿의 생명선 모양은 계속 다릅니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] SitemapTree · WorkBreakdownStructure · IsometricScene 은 다른 그림 안에 끼워 넣어도 바깥 선을 이을 수 없습니다 — 고치기 전과 같고, 시험에 예외로 적어 두었습니다
    - **보기**
      - 종류: 설계
      - ![이 카드의 범위 — 고친 곳 · 새 카드 후보 둘 · 고치지 않는 구조선을 나눈 그림. 이 항목은 새 카드 후보의 첫째 줄](KAN-086-CFXEHR.assets/4e801c0a3c9b.png)
    - **배경**
      - 템플릿을 다른 그림 안에 묶음으로 끼워 넣으면, 바깥 선이 그 묶음과 안 노드에 닿도록 상자를 바깥 그림에 올리는 기능이 있습니다(KAN-080). 노드와 선을 그리는 템플릿 36개가 이 기능을 갖습니다. 원문: .changeset/kan-080-embed-group.md:8
      - 이 기능은 템플릿마다 상자를 내는 함수를 따로 두어야 생깁니다. 이 세 템플릿에는 그 함수가 없어 끼워 넣어도 바깥 그림에 아무 상자도 올라가지 않습니다. 원문: packages/visualization/README.md:264
      - 이 카드로 세 템플릿이 연결선 원형을 쓰게 되자, 「연결선 원형을 쓰는 템플릿은 모두 이 기능을 갖는다」는 시험이 셋을 빠졌다고 잡았습니다. 원문: KANBAN/cards/KAN-086-CFXEHR.md:119
      - 이 기능을 더하는 일은 승인받은 범위(선을 원형으로 그리기) 밖이라, 셋을 시험의 예외 목록에 이유와 함께 적었습니다. 하나라도 기능이 생기면 목록이 지금과 맞지 않는다고 시험이 알려 줍니다. 원문: packages/visualization/src/templates/embedGroup.test.tsx:36
      - 트리 둘은 그림 바탕에 노드 목록을 넘기지 않고, 입체 그림은 노드가 투영한 입체라 상자가 정해져 있지 않습니다. 원문: packages/visualization/src/templates/embedGroup.test.tsx:37
    - **정할 것**
      이 셋에 끼워 넣기 상자를 더하는 일을 어떻게 할까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 새 카드로 올린다 | 그 카드가 끝날 때까지 세 템플릿은 끼워 넣어도 바깥 선을 이을 수 없습니다 | 이 카드는 승인받은 범위대로 닫히고, 새 카드에서 입체 그림의 상자를 어떻게 정할지부터 다룹니다 |
    | 이 카드에서 더한다 | 단계가 늘고, IsometricScene 은 그림 계산을 화면 그리기 밖으로 옮기는 일까지 해야 합니다 | 세 템플릿도 다른 36개처럼 끼워 넣어 바깥 선을 이을 수 있습니다 |
    | 카드 없이 예외로 둔다 | 끼워 넣기 문서는 「노드와 선을 그리는 템플릿」이 된다고 적는데, 이 셋은 말없이 예외로 남습니다 | 시험의 예외 목록만이 그 사실을 기록합니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] 두 시퀀스 템플릿의 메시지 이름에는 가이드의 선 라벨 장식이 붙지 않습니다 — 계획 때 이 카드에서 다루지 않기로 했고, 카탈로그 가이드 30종이 모두 이 장식을 등록하므로 새 카드로 올리기를 권합니다
    - **보기**
      - 종류: 설계
      - ![이 카드의 범위 — 이 항목은 새 카드 후보의 둘째 줄(메시지 라벨)](KAN-086-CFXEHR.assets/4e801c0a3c9b.png)
    - **배경**
      - SequenceDiagram · UMLSequenceDiagram 의 메시지 이름(1번 그림의 login · query · rows)은 선 위에 글자를 직접 씁니다. 그래서 가이드가 선 라벨 장식을 등록해도 이 글자에는 붙지 않습니다. 원문: packages/visualization/src/templates/UMLSequenceDiagram.tsx:130
      - 카탈로그 가이드 30종은 모두 선 라벨 장식을 등록합니다. 그래서 지금도 다른 템플릿의 선 라벨에는 가이드 장식이 붙고 두 시퀀스 템플릿의 메시지 이름에만 안 붙습니다. 원문: packages/visualization-style-guide-catalog/src/corporateSchematic.tsx:181
      - 라벨 원형으로 바꾸면 이름이 선 위 글자에서 바탕 상자가 있는 라벨로 바뀌어 두 시퀀스 템플릿의 메시지 그림이 모두 달라집니다. 그래서 계획 때 이 카드에서 다루지 않고 검토서에 남기기로 했습니다(정할 것 3). 원문: KANBAN/cards/KAN-086-CFXEHR.md:86
    - **정할 것**
      메시지 라벨을 새 카드로 올릴까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 새 카드로 올린다 | 백로그에 카드가 하나 늘고, 그 카드에서 UML 표기를 지키며 가이드 모양을 입히는 길을 따로 찾아야 합니다 | 두 시퀀스 템플릿만 가이드 라벨 모양에서 빠지는 차이가 기록되어 다룰 차례를 받습니다 |
    | 카드를 만들지 않는다 | 카탈로그 가이드를 쓰면 시퀀스 메시지 이름만 가이드 라벨 모양이 아닌 채로 남습니다 | 지금 그림은 그대로이고, 필요해지면 그때 카드를 만듭니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] 계획과 달라진 곳 셋 — 예외 목록을 비우지 않고 지웠고, 덮개 시험 파일 둘과 문서 두 곳을 범위에 더했습니다
    - **보기**
      - 종류: 동작
      - ![카드 워크트리의 visualization 패키지에서 이 카드가 고친 시험 파일 셋을 돌린 출력 — KAN-086 이 든 시험 줄과 합계만 걸러 냄](KAN-086-CFXEHR.assets/9654567d17f2.png)
    - **배경**
      - 계획은 경유 시험의 예외 목록(원형과 같은 표시를 단 제 부품을 셈에서 빼던 목록)을 「비운다」였는데, 목록을 통째로 지웠습니다. 새 정적 검사가 원형 밖에서 같은 표시를 다는 곳을 막으므로 목록에 적을 곳이 다시 생기지 않습니다. 원문: KANBAN/cards/KAN-086-CFXEHR.md:99
      - 세 템플릿이 연결선 원형을 쓰게 되자 KAN-080 이 만든 덮개 시험 둘(선 라벨 칸 표, 끼워 넣기 상자)이 셋을 새로 잡았습니다. 두 시험 파일을 범위에 더해 셋을 이유와 함께 적었습니다. 선 라벨 쪽 이유는 「재료에 선을 적는 칸이 없다」이고 끼워 넣기 쪽은 3번 항목입니다. 원문: KANBAN/cards/KAN-086-CFXEHR.md:119
      - 문서는 계획에 적은 두 곳(KAN-080 변경 기록 · README 276-277) 말고 두 곳을 더 고쳤습니다. README 의 대시 설명과 대시 게이트 스토리 주석이 고치기 전 그대로 「세 템플릿은 원형 없이 선을 그린다」고 적고 있었습니다. 원문: packages/visualization/README.md:378
      - 그림의 시험 15건과 품질 게이트 다섯이 모두 통과했습니다(검증 절).
    - **정할 것**
      이대로 둘까요?

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._


## 4. 판정

<!-- 문서 하나에 대한 판정이다. **항목별로 갈리는 말은 여기 적지 않는다** — 3항 각 의견의
     「판정」과 「추가 의견」에 적는다. 여기 남는 것은 그 항목들이 전부 승인으로 닫혔다는
     사실 하나뿐이다.
     아래 「판정 이력」은 **덧붙기만 하는 이력**이다. 왕복이 돌면 줄이 쌓이고, 그것이 이 문서가
     무엇을 거쳐 승인에 닿았는지의 전부다 — 지우지 않는다. **판정에는 이유를 적는 칸이 없다** —
     승인은 대체로 덧붙일 말이 없고, 있다면 그것은 문서 전체가 아니라 그 항목에 대한
     말이라 3항의 「추가 의견」이 받는다.
     `review-judge --card KAN-086-CFXEHR --verdict 승인` 이 이 판정을 적고
     frontmatter 의 status 도 함께 고친다. 손으로 적어도 되지만, 그때는 수렴 검사를
     안 거치므로 `validate` 가 항목 판정과 어긋난 승인을 error 로 잡는다. -->

**판정**: (아직 없습니다)

**판정 이력**:

- 승인이면 → `apply --op move --id KAN-086-CFXEHR --to done` 뒤에 `main` 병합과 워크트리 정리(출력의 `cleanup`)
- 반려면 → `apply --op move --id KAN-086-CFXEHR --to doing` 뒤에 `doc-log --entry "<반려 이유>"`.
  검토서는 **지우지도 새로 만들지도 않습니다** — 고친 뒤 그 항목을 `review-judge --verdict 승인` 으로
  바꾸면 같은 문서에서 모든 항목이 승인될 때까지 이어 갑니다. 1·2항이 최신이 아니면 `review-init --refresh` 로 그 두 항만 새로 씁니다.
