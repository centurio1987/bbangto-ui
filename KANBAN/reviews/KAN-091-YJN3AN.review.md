---
card: KAN-091-YJN3AN
title: 색을 채운 Button 에 마우스를 올리면 글자색이 기본 글자색으로 바뀌는 결함을 고친다 — solid 변형
created: 2026-12-09
branch: main
worktree: /home/centurio/bbangto-ui
base: eed16e6
status: 검토 대기
merged: 64b6fe3377a7
---

# KAN-091-YJN3AN 검토 요청 — 색을 채운 Button 에 마우스를 올리면 글자색이 기본 글자색으로 바뀌는 결함을 고친다 — solid 변형

카드: [KAN-091-YJN3AN.md](../cards/KAN-091-YJN3AN.md)

> 이 문서는 **검토를 위해 만든 문서**다. 수행 내역은 카드 실행 문서에 있고, 시작 전
> 계획은 배치 문서에 있다. 여기 있는 것은 "지금 이 브랜치를 무엇으로 판정하는가" 뿐이다.

## 1. 검토 대상

| 항목 | 값 |
|---|---|
| 브랜치 | `main` — **머지됨**(카드 브랜치 `KAN-091-YJN3AN` 의 끝 `64b6fe3377a7` 을 main 에 병합), 대상은 아래 고정 범위 |
| 워크트리 | `/home/centurio/bbangto-ui` |
| 베이스 | `eed16e6` |
| 변경 훑기 | `git diff eed16e6..64b6fe3377a7` |

**커밋 5건**

```text
7e80b67 test(core): KAN-091 — 마우스 올림 글자색 시험을 dark · high-contrast 로도 돈다
53594d1 kanban: KAN-091-YJN3AN S3 — 품질 게이트 다섯 초록, core patch 변경 기록 · 마우스 올림 글자 대비 측정 기록
4220421 fix(core): KAN-091 S2 — solid Button 에 마우스를 올려도 글자색이 그 색의 foreground 그대로
6799b18 test(core): KAN-091 S1 — solid Button 에 마우스를 올려도 글자색이 그대로인지 시험 먼저
5c95950 kanban: KAN-091-YJN3AN → 진행 중 — 인스턴트 예외(유저 동의)
```

**변경 파일 9개 (+109 −28)**

| 파일 | 상태 | 추가 | 삭제 |
|---|:--:|---:|---:|
| `.changeset/kan-091-solid-button-hover-foreground.md` | M | 11 | 0 |
| `.kanban/archive.jsonl` | M | 1 | 0 |
| `.kanban/log.md` | M | 1 | 1 |
| `.kanban/state.json` | M | 15 | 16 |
| `KANBAN.board.html` | M | 2 | 2 |
| `KANBAN.md` | M | 6 | 6 |
| `KANBAN/cards/KAN-091-YJN3AN.md` | M | 12 | 3 |
| `apps/storybook/src/stories/Button.stories.tsx` | M | 59 | 0 |
| `packages/core/src/components/Button.tsx` | M | 2 | 0 |

**롤백 태그 3개**

```text
kan/KAN-091-YJN3AN/S1
kan/KAN-091-YJN3AN/S2
kan/KAN-091-YJN3AN/S3
```

## 2. 검증 — 기준과 실행 결과

<!-- 기준은 카드 실행 문서 「검증」 절의 사본이다. 원본은 KANBAN/cards/KAN-091-YJN3AN.md 이므로
     기준이 바뀌면 그쪽을 고치고 review-init --refresh 로 이 항만 다시 만든다.
     결과는 작업한 쪽이 이미 돌린 것이다 — 검토자에게 다시 돌리라고 시키지 않는다.
     **다시 돌려 아래와 다르게 나오면 그 자체가 반려할 이유다.** -->

**기준**

- 품질 게이트 다섯이 초록이다: `pnpm typecheck` · `pnpm build` · `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pnpm test`(이 머신은 한국어 언어 설정이라 Calendar 스토리 7건이 글자를 못 찾는다 — HANDOFF.md) · `pnpm --filter storybook build` · `pnpm test:unit`.
- Button 스토리의 마우스 올림 시험에서 solid 다섯 색 모두 글자색이 올리기 전과 같다. 같은 시험이 고치기 전 코드에서는 primary · error · success · warning 넷으로 실패한다.

**실행 결과**

```text
$ pnpm typecheck
packages/style-guide-catalog typecheck: Done
.../visualization-style-guide-catalog typecheck: Done
exit 0

$ pnpm build
번들 크기 게이트(foundations test:bundle)
 Test Files  1 passed (1)
      Tests  23 passed (23)
exit 0

$ LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pnpm test
 Test Files  203 passed (203)
      Tests  1341 passed (1341)
exit 0

$ pnpm --filter storybook build
└  Storybook build completed successfully
exit 0

$ pnpm test:unit
packages/hooks test:  Test Files  30 passed (30)
packages/hooks test:       Tests  115 passed (115)
packages/foundations test:  Test Files  10 passed (10)
packages/foundations test:       Tests  143 passed (143)
packages/visualization test:  Test Files  50 passed (50)
packages/visualization test:       Tests  788 passed (788)
packages/style-guide-catalog test:  Test Files  6 passed (6)
packages/style-guide-catalog test:       Tests  116 passed (116)
.../visualization-style-guide-catalog test:  Test Files  10 passed (10)
.../visualization-style-guide-catalog test:       Tests  152 passed (152)
exit 0

$ cd apps/storybook && pnpm exec vitest --run src/stories/Button.stories.tsx   # 고친 코드
 Test Files  1 passed (1)
      Tests  14 passed (14)

$ (같은 시험 파일을 고치기 전 코드 6799b18 위에서)
   × Solid Hover Keeps Foreground — primary · error · success 가 rgb(255, 255, 255) → rgb(28, 27, 24)
   × Solid Hover Keeps Foreground (dark) — primary · error · success · warning 이 rgb(28, 27, 24) → rgb(236, 233, 225)
   × Solid Hover Keeps Foreground (high-contrast) — primary · success · warning 이 rgb(0, 0, 0) → rgb(255, 255, 255)
      Tests  3 failed | 11 passed (14)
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
python3 scripts/kanban.py review-choose <project-root> --card KAN-091-YJN3AN --item <번호> --choice <번호|이름>
# 추가 의견
python3 scripts/kanban.py review-note <project-root> --card KAN-091-YJN3AN --item <번호> --text "<추가 의견>"
# 반려 · 철회 — 화면에는 없고 명령에만 있습니다
python3 scripts/kanban.py review-judge <project-root> --card KAN-091-YJN3AN --item <번호> --verdict 반려|철회
# 추가 의견을 반영하다 새 의견이 생겼으면 (맨 뒤에 붙어 앞 번호가 안 밀립니다)
python3 scripts/kanban.py review-item <project-root> --card KAN-091-YJN3AN --add "<주제>
  <상세>"
```

**전체 승인은 살아있는 항목이 전부 승인일 때만 섭니다**(철회는 분모에서 빠집니다). 하나라도
반려·추가 의견·미정이면 4항의 전체 승인도 `→ 완료` 이동도 종료코드 14로 거부됩니다.

- [ ] solid 버튼에 마우스를 올려도 글자색이 쉴 때와 같습니다 — 기본 테마 셋으로 찍어 고치기 전과 나란히 놓았습니다
    - **보기**
      - 종류: 동작
      - ![기본 테마 셋(light · dark · high-contrast)에서 solid 다섯 색을 쉴 때와 마우스를 올렸을 때 찍은 것 — 왼쪽 고치기 전, 오른쪽 고친 뒤](KAN-091-YJN3AN.assets/daf43489509c.png)
    - **배경**
      - 고치기 전에는 마우스를 올렸을 때의 글자색을 기본 글자색일 때 복사해 두고, solid 처리는 쉴 때의 글자색만 그 색의 foreground 로 바꿨습니다. 원문: packages/core/src/components/Button.tsx:51
      - 이제 solid 처리에서 마우스를 올렸을 때의 글자색도 쉴 때와 같은 값으로 둡니다. gradient 변형이 이미 그렇게 하고 있었습니다. 원문: packages/core/src/components/Button.tsx:72
      - 카드 메모는 light 테마의 primary 만 적었습니다. 기본 테마 셋으로 찍어 보니 고치기 전에는 light 의 primary · error · success, dark 의 primary · error · success · warning, high-contrast 의 primary · success · warning 이 마우스를 올리면 글자색이 바뀌었습니다. 원문: KANBAN/cards/KAN-091-YJN3AN.md:49
      - 계획은 light 테마 시험에서 warning 까지 넷이 실패한다고 적었지만 실제로는 셋이었습니다. light 테마의 warning 글자색 토큰이 기본 글자색과 같은 값이기 때문입니다. 그래서 같은 시험을 dark · high-contrast 로도 돌게 더했고, 고치기 전 코드에서 세 시험이 모두 실패했습니다. 원문: KANBAN/cards/KAN-091-YJN3AN.md:43
      - 고친 코드에서 Button 스토리 14건과 품질 게이트 다섯이 초록입니다. 원문: apps/storybook/src/stories/Button.stories.tsx:254
    - **정할 것**
      이대로 둘까요?

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] 마우스를 올린 solid 버튼의 글자 대비가 33개 조합에서는 4.5 아래로 내려갑니다 — 33개 모두 쉴 때부터 4.5 아래인 테마 토큰입니다
    - **보기**
      - 종류: 동작
      - ![마우스를 올렸을 때 대비가 4.5 아래로 내려가는 33개 조합 — 쉴 때 대비와 마우스를 올렸을 때 대비(고치기 전 → 고친 뒤)](KAN-091-YJN3AN.assets/d2d47ae80366.png)
    - **배경**
      - 마우스를 올린 solid 버튼의 글자 대비를 foundation 79개 × primary · error · success · warning, 316개 조합에서 쟀습니다. 고치기 전에 4.5 아래이던 203개 조합이 4.5 이상으로 올라가고, 4.5 이상이던 33개 조합이 4.5 아래로 내려갑니다. 원문: KANBAN/cards/KAN-091-YJN3AN.md:47
      - 내려가는 33개는 primary 32개와 success 1개이고, 모두 쉴 때부터 4.5 아래입니다. 고친 뒤에는 마우스를 올려도 쉴 때와 같은 글자색이라 대비도 쉴 때와 비슷해집니다. 원문: KANBAN/cards/KAN-091-YJN3AN.md:47
      - 예를 들어 cosmonaut 는 primary 바탕과 primary 글자색이 모두 #FFFFFF 라 쉴 때도 글자가 보이지 않습니다. 고치기 전에는 마우스를 올리면 기본 글자색으로 바뀌어서 그때만 읽혔습니다. 원문: packages/foundations/src/themes/cosmonaut.ts:51
      - 지금 대비 게이트는 foreground.base 글자와 background.base 바탕만 봅니다. 그 색의 foreground 글자와 그 색의 바탕은 보지 않습니다. 원문: packages/foundations/src/meta/manifest.ts:93
    - **정할 것**
      이 33개 조합을 받아들이고 Button 수정은 그대로 둘까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** Button 수정은 그대로 두고 토큰은 따로 고친다 | 33개 조합은 토큰을 고칠 때까지 마우스를 올려도 쉴 때처럼 잘 읽히지 않습니다 | 모든 테마에서 Button 이 토큰이 정한 글자색을 쓰고, 203개 조합이 4.5 이상으로 올라갑니다 |
    | 이 카드에서 테마 토큰까지 고친다 | 테마 32개의 브랜드 색을 이 카드에서 다시 정해야 해서 검토가 한 바퀴 더 돕니다 | 33개 조합도 쉴 때와 마우스를 올렸을 때 모두 4.5 이상이 됩니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] 쉴 때부터 글자 대비가 4.5 아래인 solid 버튼 — 테마 토큰과 neutral 바탕을 새 카드로 올릴까요
    - **보기**
      - 종류: 동작
      - ![같은 전후 그림 — 오른쪽 high-contrast 쉴 때 줄 끝의 neutral 버튼은 흰 바탕에 흰 글자라 글자가 보이지 않습니다](KAN-091-YJN3AN.assets/daf43489509c.png)
    - **배경**
      - 쉴 때 그 색의 foreground 글자와 그 색의 base 바탕의 대비가 4.5 아래인 조합이 316개 가운데 111개입니다. success 76개 · primary 32개 · error 3개입니다. 원문: KANBAN/cards/KAN-091-YJN3AN.md:47
      - 확장 프리셋 74종의 warning 은 마우스를 올렸을 때의 바탕 #B45309 위 글자 #111111 이 3.76 입니다. 고치기 전과 같은 값입니다. 원문: packages/foundations/src/themes/acid-mint.ts:73
      - neutral solid 은 바탕으로 border.strong 을 쓰고 글자는 foreground.base 입니다. 그래서 쉴 때 대비가 dark 1.22, high-contrast 1.00 입니다. 이 수정과 상관없이 전부터 그랬습니다. 원문: packages/core/src/components/Button.tsx:62
      - 이 카드의 범위는 마우스를 올렸을 때 글자색이 바뀌는 결함이라 위 셋은 손대지 않았습니다. 원문: KANBAN/cards/KAN-091-YJN3AN.md:49
    - **정할 것**
      새 카드로 올릴까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 새 카드 하나로 올린다 | 백로그에 카드가 하나 늘어납니다 | 그 색의 글자와 바탕(쉴 때 · 마우스를 올렸을 때)을 재는 대비 게이트와 neutral solid 바탕을 한 카드에서 다룹니다 |
    | 올리지 않는다 | 쉴 때부터 읽기 어려운 버튼이 기록 없이 남습니다 | 이번 검토에서 잰 값은 카드 수행 내역에만 남습니다 |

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
     `review-judge --card KAN-091-YJN3AN --verdict 승인` 이 이 판정을 적고
     frontmatter 의 status 도 함께 고친다. 손으로 적어도 되지만, 그때는 수렴 검사를
     안 거치므로 `validate` 가 항목 판정과 어긋난 승인을 error 로 잡는다. -->

**판정**: (아직 없습니다)

**판정 이력**:

- 승인이면 → `apply --op move --id KAN-091-YJN3AN --to done` 뒤에 `main` 병합과 워크트리 정리(출력의 `cleanup`)
- 반려면 → `apply --op move --id KAN-091-YJN3AN --to doing` 뒤에 `doc-log --entry "<반려 이유>"`.
  검토서는 **지우지도 새로 만들지도 않습니다** — 고친 뒤 그 항목을 `review-judge --verdict 승인` 으로
  바꾸면 같은 문서에서 모든 항목이 승인될 때까지 이어 갑니다. 1·2항이 최신이 아니면 `review-init --refresh` 로 그 두 항만 새로 씁니다.
