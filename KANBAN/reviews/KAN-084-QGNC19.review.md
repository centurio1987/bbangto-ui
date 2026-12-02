---
card: KAN-084-QGNC19
title: 가이드가 적은 진한 면 글자색을 VS 구분선 · 이정표 표시 · 번호 배지에도 닿게 한다
created: 2026-11-27
branch: main
worktree: /home/centurio/bbangto-ui
base: a5797bce8edcefe9046fff62fc73f37de5af6e44
status: 검토 대기
merged: 19989902cf53
---

# KAN-084-QGNC19 검토 요청 — 가이드가 적은 진한 면 글자색을 VS 구분선 · 이정표 표시 · 번호 배지에도 닿게 한다

카드: [KAN-084-QGNC19.md](../cards/KAN-084-QGNC19.md)

> 이 문서는 **검토를 위해 만든 문서**다. 수행 내역은 카드 실행 문서에 있고, 시작 전
> 계획은 배치 문서에 있다. 여기 있는 것은 "지금 이 브랜치를 무엇으로 판정하는가" 뿐이다.

## 1. 검토 대상

| 항목 | 값 |
|---|---|
| 브랜치 | `main` — **머지됨**(카드 브랜치 `KAN-084-QGNC19` 의 끝 `19989902cf53` 을 main 에 병합), 대상은 아래 고정 범위 |
| 워크트리 | `/home/centurio/bbangto-ui` |
| 베이스 | `a5797bce8edcefe9046fff62fc73f37de5af6e44` |
| 변경 훑기 | `git diff a5797bce8edcefe9046fff62fc73f37de5af6e44..19989902cf53` |

**커밋 5건**

```text
01eed8f kanban: KAN-084-QGNC19 scope 에 Atoms 스토리 파일을 더함(S1 에서 고친 파일)
b3cec2e chore(visualization): KAN-084 변경셋(patch) · 게이트 다섯 (KAN-084 S3)
9245658 fix(visualization): 번호 배지 · 이정표 표시 · VS 구분선의 진한 면 글자가 --bbangto-viz-on-shape-stroke 를 읽는다 (KAN-084 S2)
1917fd5 test(visualization): 세 부품 진한 면 글자색이 --bbangto-viz-on-shape-stroke 를 읽는지 — 시험 먼저 (KAN-084 S1)
3caa993 kanban: KAN-084-QGNC19 진행 중으로 이동 — 카드 문서(전략 · 단계 셋 · 검증), 인스턴트 예외(유저 동의)
```

**변경 파일 12개 (+191 −36)**

| 파일 | 상태 | 추가 | 삭제 |
|---|:--:|---:|---:|
| `.changeset/kan-084-strong-face-ink-parts.md` | M | 12 | 0 |
| `.kanban/archive.jsonl` | M | 1 | 0 |
| `.kanban/log.md` | M | 1 | 1 |
| `.kanban/state.json` | M | 22 | 14 |
| `KANBAN.board.html` | M | 2 | 2 |
| `KANBAN.md` | M | 5 | 3 |
| `KANBAN/cards/KAN-084-QGNC19.md` | M | 38 | 0 |
| `apps/storybook/src/stories/visualization/Atoms.stories.tsx` | M | 62 | 0 |
| `packages/visualization/src/atoms/IndexBadge.tsx` | M | 3 | 6 |
| `packages/visualization/src/atoms/MilestoneMarker.tsx` | M | 3 | 5 |
| `packages/visualization/src/atoms/VsDivider.tsx` | M | 2 | 5 |
| `packages/visualization/src/atoms/onShapeStrokeInk.test.tsx` | M | 40 | 0 |

**롤백 태그 3개**

```text
kan/KAN-084-QGNC19/S1
kan/KAN-084-QGNC19/S2
kan/KAN-084-QGNC19/S3
```

## 2. 검증 — 기준과 실행 결과

<!-- 기준은 카드 실행 문서 「검증」 절의 사본이다. 원본은 KANBAN/cards/KAN-084-QGNC19.md 이므로
     기준이 바뀌면 그쪽을 고치고 review-init --refresh 로 이 항만 다시 만든다.
     결과는 작업한 쪽이 이미 돌린 것이다 — 검토자에게 다시 돌리라고 시키지 않는다.
     **다시 돌려 아래와 다르게 나오면 그 자체가 반려할 이유다.** -->

**기준**

- 세 부품의 기본 글자색이 `var(--bbangto-viz-on-shape-stroke)` 다(vitest `atoms/onShapeStrokeInk.test.tsx`).
- 가이드가 `on.shape.stroke` 를 적으면 세 부품 글자가 실제 브라우저에서 그 색이다(Storybook play).
- 가이드가 적지 않으면 그림이 그대로다 — 기존 스토리 · Paint Gate · 대비 시험이 초록.
- 품질 게이트 다섯: `pnpm typecheck` · `pnpm build` · `pnpm test` · `pnpm --filter storybook build` · `pnpm test:unit`.

**실행 결과**

```text
게이트 다섯 (워크트리 /home/centurio/orca/workspaces/bbangto-ui/KAN-084-QGNC19, 2026-11-27)
pnpm typecheck — 통과
pnpm build — 통과(끝의 번들 크기 게이트 포함)
pnpm test — 199 파일 · 1332 통과 (LANG=en_US.UTF-8; 이 머신 기본 ko_KR 에서는 Calendar 7건이 월 이름 글자 탓에 실패하며 이번 변경과 무관)
pnpm --filter storybook build — 통과
pnpm test:unit — 통과 (visualization 40 파일 · 492, 새 시험 4 포함)
시험 먼저: onShapeStrokeInk.test.tsx 기본 글자색 3건이 고치기 전 빨강, Atoms 스토리가 고치기 전 빨강(노랑을 적어도 rgb(249,248,246))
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
python3 scripts/kanban.py review-choose <project-root> --card KAN-084-QGNC19 --item <번호> --choice <번호|이름>
# 추가 의견
python3 scripts/kanban.py review-note <project-root> --card KAN-084-QGNC19 --item <번호> --text "<추가 의견>"
# 반려 · 철회 — 화면에는 없고 명령에만 있습니다
python3 scripts/kanban.py review-judge <project-root> --card KAN-084-QGNC19 --item <번호> --verdict 반려|철회
# 추가 의견을 반영하다 새 의견이 생겼으면 (맨 뒤에 붙어 앞 번호가 안 밀립니다)
python3 scripts/kanban.py review-item <project-root> --card KAN-084-QGNC19 --add "<주제>
  <상세>"
```

**전체 승인은 살아있는 항목이 전부 승인일 때만 섭니다**(철회는 분모에서 빠집니다). 하나라도
반려·추가 의견·미정이면 4항의 전체 승인도 `→ 완료` 이동도 종료코드 14로 거부됩니다.

- [ ] 세 부품이 가이드가 적은 진한 면 글자색을 따르게 바꿨는데 이대로 둘까요 — 가이드가 적지 않으면 그림은 그대로입니다
    - **보기**
      - 종류: 동작
      - ![Storybook VISUALIZATION/Atoms 「Strong Face Ink Follows Guide」 — 위 줄은 가이드가 진한 면 글자색을 노랑(#FFEE00)으로 적은 경우로 번호 배지 · 이정표 · VS 글자가 노랑, 아래 줄은 적지 않은 기본 가이드로 계산한 흰 글자](KAN-084-QGNC19.assets/8ba6baecd5f5.png)
    - **배경**
      - 번호 배지 · 이정표 표시 · VS 구분선은 도형 선 색으로 칠한 진한 면 위에 글자를 씁니다. 세 부품만 그 글자색을 따로 계산해서, 가이드가 진한 면 글자색을 적어도 따르지 않았습니다. 원문: KANBAN.md:61
      - 이제 세 부품이 다른 부품과 같은 진한 면 글자색 변수를 읽습니다. 원문: packages/visualization/src/atoms/IndexBadge.tsx:23
      - 이 변수는 가이드가 적은 값을 먼저 쓰고, 없으면 그 면과 4.5:1 대비가 나는 색을 같은 규칙으로 계산합니다. 원문: packages/visualization/src/tokens/onInk.test.ts:205
      - 카탈로그 가이드 30종 중 진한 면 글자색을 적은 가이드는 없어서 카탈로그 그림은 바뀌지 않습니다.
      - 배지 · 알약에 색을 넘긴 경우는 예전처럼 캔버스 바탕색이나 넘긴 글자색입니다. 원문: packages/visualization/src/atoms/onShapeStrokeInk.test.tsx:34
      - 실제 브라우저에서 세 부품 글자색을 재는 예시를 더했습니다. 고치기 전에는 노랑을 적어도 흰 글자였습니다. 원문: apps/storybook/src/stories/visualization/Atoms.stories.tsx:802
    - **정할 것**
      바꾼 대로 둘까요?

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
     `review-judge --card KAN-084-QGNC19 --verdict 승인` 이 이 판정을 적고
     frontmatter 의 status 도 함께 고친다. 손으로 적어도 되지만, 그때는 수렴 검사를
     안 거치므로 `validate` 가 항목 판정과 어긋난 승인을 error 로 잡는다. -->

**판정**: (아직 없습니다)

**판정 이력**:

- 승인이면 → `apply --op move --id KAN-084-QGNC19 --to done` 뒤에 `main` 병합과 워크트리 정리(출력의 `cleanup`)
- 반려면 → `apply --op move --id KAN-084-QGNC19 --to doing` 뒤에 `doc-log --entry "<반려 이유>"`.
  검토서는 **지우지도 새로 만들지도 않습니다** — 고친 뒤 그 항목을 `review-judge --verdict 승인` 으로
  바꾸면 같은 문서에서 모든 항목이 승인될 때까지 이어 갑니다. 1·2항이 최신이 아니면 `review-init --refresh` 로 그 두 항만 새로 씁니다.
