---
card: KAN-092-NMGTAK
title: solid 버튼의 쉴 때 글자 대비 — 대비 게이트와 테마 토큰 · neutral 바탕
created: 2026-12-09
branch: main
worktree: /home/centurio/bbangto-ui
base: 12bd81083f6724f9c763ef69e977b9d1b5a7686c
status: 검토 대기
merged: a47fd6a09702
---

# KAN-092-NMGTAK 검토 요청 — solid 버튼의 쉴 때 글자 대비 — 대비 게이트와 테마 토큰 · neutral 바탕

카드: [KAN-092-NMGTAK.md](../cards/KAN-092-NMGTAK.md)

> 이 문서는 **검토를 위해 만든 문서**다. 수행 내역은 카드 실행 문서에 있고, 시작 전
> 계획은 배치 문서에 있다. 여기 있는 것은 "지금 이 브랜치를 무엇으로 판정하는가" 뿐이다.

## 1. 검토 대상

| 항목 | 값 |
|---|---|
| 브랜치 | `main` — **머지됨**(카드 브랜치 `KAN-092-NMGTAK` 의 끝 `a47fd6a09702` 을 main 에 병합), 대상은 아래 고정 범위 |
| 워크트리 | `/home/centurio/bbangto-ui` |
| 베이스 | `12bd81083f6724f9c763ef69e977b9d1b5a7686c` |
| 변경 훑기 | `git diff 12bd81083f6724f9c763ef69e977b9d1b5a7686c..a47fd6a09702` |

**커밋 10건**

```text
284f158 KAN-092-NMGTAK: 검토 근거 — solid 밖에 남은 화면 위 글자 대비와 기본값을 같이 써서 옮긴 칸을 세는 스크립트
87ce7cb KAN-092-NMGTAK S7: README · 변경 기록 · 전후 그림, 품질 게이트 다섯 초록
9889f95 KAN-092-NMGTAK S6: 스타일 가이드 색 스킴 153개의 solid 색을 값 표대로
de46c91 KAN-092-NMGTAK S5: 브랜드 프리셋 74종의 solid 색을 값 표대로
94f28f7 KAN-092-NMGTAK S4: 고칠 값 표 계산 · high-contrast error · amber 2
a7a4084 KAN-092-NMGTAK S3: Button 의 solid 처리가 토큰 이름 표를 읽고 neutral 을 글자색 바탕으로
849b9c3 KAN-092-NMGTAK S2: solid 버튼 글자 대비 게이트 셋 — 고치기 전 값에서 빨강
5d9b86b KAN-092-NMGTAK S1: tokens 에 solid 버튼 글자 대비 함수와 토큰 이름 표
10db3ea kanban: KAN-092-NMGTAK 묶음 1 착수 시점 판단 · 승인 기록 · S1 시작
b9f32bd kanban: KAN-092-NMGTAK → 진행 중 — 계획 승인(정할 것 1~3 추천 · 「순차 진행」)
```

**변경 파일 136개 (+23703 −509)**

| 파일 | 상태 | 추가 | 삭제 |
|---|:--:|---:|---:|
| `.changeset/kan-092-core-solid-neutral.md` | M | 11 | 0 |
| `.changeset/kan-092-foundations-solid-colors.md` | M | 11 | 0 |
| `.changeset/kan-092-style-guide-solid-colors.md` | M | 10 | 0 |
| `.changeset/kan-092-tokens-solid-fill-contrast.md` | M | 10 | 0 |
| `.kanban/archive.jsonl` | M | 1 | 0 |
| `.kanban/log.md` | M | 1 | 1 |
| `.kanban/state.json` | M | 14 | 14 |
| `KANBAN.board.html` | M | 2 | 2 |
| `KANBAN.md` | M | 6 | 5 |
| `KANBAN/batches/KAN-092-NMGTAK.batch1.md` | M | 1 | 0 |
| `KANBAN/batches/KAN-092-NMGTAK.batch2.md` | M | 1 | 0 |
| `KANBAN/cards/KAN-092-NMGTAK.md` | M | 24 | 7 |
| `KANBAN/docs/solid-fill-contrast/apply.py` | M | 95 | 0 |
| `KANBAN/docs/solid-fill-contrast/apply_sg.py` | M | 80 | 0 |
| `KANBAN/docs/solid-fill-contrast/before-after.html` | M | 11 | 0 |
| `KANBAN/docs/solid-fill-contrast/before-after.png` | B | 0 | 0 |
| `KANBAN/docs/solid-fill-contrast/compute.mts` | M | 340 | 0 |
| `KANBAN/docs/solid-fill-contrast/motif-probe.mts` | M | 99 | 0 |
| `KANBAN/docs/solid-fill-contrast/outline-probe.mts` | M | 80 | 0 |
| `KANBAN/docs/solid-fill-contrast/render.mts` | M | 94 | 0 |
| `KANBAN/docs/solid-fill-contrast/review-figs.mts` | M | 189 | 0 |
| `KANBAN/docs/solid-fill-contrast/sg-names.json` | M | 155 | 0 |
| `KANBAN/docs/solid-fill-contrast/table.md` | M | 566 | 0 |
| `KANBAN/docs/solid-fill-contrast/values.json` | M | 20961 | 0 |
| `README.md` | M | 17 | 0 |
| `apps/storybook/src/stories/Button.stories.tsx` | M | 53 | 0 |
| `packages/core/src/components/Button.tsx` | M | 8 | 5 |
| `packages/core/src/foundations/highContrast.ts` | M | 1 | 1 |
| `packages/foundations/src/amber.ts` | M | 4 | 4 |
| `packages/foundations/src/solidFillContrast.test.ts` | M | 85 | 0 |
| `packages/foundations/src/themes/acid-mint.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/arctic-white.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/aubergine.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/aurora-yellow.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/azure-clean.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/bavarian.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/blueprint.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/broadsheet.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/carbon-night.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/carbon.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/catalog-red.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/celluloid.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/charcoal-warm.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/cobalt.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/code-dark.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/code-ivory.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/commerce-noir.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/coral.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/cosmonaut.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/cream-bloom.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/dark-chrome.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/editorial-dark.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/electric-void.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/ember-cream.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/forest-cream.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/glacial.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/gold-rush.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/gradient-violet.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/grand-noir.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/graphite.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/honey-cream.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/indigo-night.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/iron.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/ivory-loft.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/jade-leaf.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/jungle-night.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/lime.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/magazine-light.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/midnight-indigo.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/midnight-ink.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/mint-code.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/moss-clean.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/motion-dark.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/navy-dark.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/neon-yellow.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/obsidian-gold.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/obsidian-violet.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/onyx.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/oxide-green.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/periwinkle-retro.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/pitch.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/precision.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/prism.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/race-night.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/raspberry.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/scarlet-noir.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/serenity.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/signal-red.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/social-blue.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/stark-white.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/sunflower.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/sunset.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/tangerine.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/terminal.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/terracotta.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/urban-mono.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/violet-depth.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/void.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/volt-emerald.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/warm-canvas.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/warm-ivory.ts` | M | 5 | 5 |
| `packages/foundations/src/themes/warm-linen.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/warm-parchment.ts` | M | 6 | 6 |
| `packages/foundations/src/themes/web-blue.ts` | M | 5 | 5 |
| `packages/style-guide-catalog/src/_foundation.ts` | M | 24 | 7 |
| `packages/style-guide-catalog/src/accessibility.test.ts` | M | 144 | 0 |
| `packages/style-guide-catalog/src/accessibilityAudit.ts` | M | 45 | 1 |
| `packages/style-guide-catalog/src/aiSurrealGradient3d.tsx` | M | 4 | 4 |
| `packages/style-guide-catalog/src/artDecoLuxe.tsx` | M | 2 | 2 |
| `packages/style-guide-catalog/src/auroraGradient.tsx` | M | 2 | 2 |
| `packages/style-guide-catalog/src/bauhausGeometric.tsx` | M | 2 | 2 |
| `packages/style-guide-catalog/src/bentoModular.tsx` | M | 2 | 2 |
| `packages/style-guide-catalog/src/blueprintTechnical.tsx` | M | 3 | 0 |
| `packages/style-guide-catalog/src/claymorphismPlayful.tsx` | M | 4 | 4 |
| `packages/style-guide-catalog/src/cyberpunkHud.tsx` | M | 2 | 2 |
| `packages/style-guide-catalog/src/glassmorphismAurora.tsx` | M | 2 | 2 |
| `packages/style-guide-catalog/src/glitchDistortion.tsx` | M | 1 | 1 |
| `packages/style-guide-catalog/src/halftoneDotPrint.tsx` | M | 1 | 1 |
| `packages/style-guide-catalog/src/heritageFolkOrnament.tsx` | M | 5 | 5 |
| `packages/style-guide-catalog/src/index.ts` | M | 4 | 1 |
| `packages/style-guide-catalog/src/kawaiiPastel.tsx` | M | 2 | 2 |
| `packages/style-guide-catalog/src/kineticTypography.tsx` | M | 1 | 1 |
| `packages/style-guide-catalog/src/maximalismDopamine.tsx` | M | 3 | 3 |
| `packages/style-guide-catalog/src/neobrutalismEditorial.tsx` | M | 3 | 2 |
| `packages/style-guide-catalog/src/neumorphismSoft.tsx` | M | 2 | 2 |
| `packages/style-guide-catalog/src/organicFluidBlob.tsx` | M | 2 | 2 |
| `packages/style-guide-catalog/src/pixelArtRetro.tsx` | M | 1 | 1 |
| `packages/style-guide-catalog/src/punkGrungeGraffiti.tsx` | M | 1 | 1 |
| `packages/style-guide-catalog/src/retro70sWarm.tsx` | M | 2 | 2 |
| `packages/style-guide-catalog/src/risographPrint.tsx` | M | 3 | 3 |
| `packages/style-guide-catalog/src/scandiWarm.tsx` | M | 2 | 2 |
| `packages/style-guide-catalog/src/spatial3d.tsx` | M | 4 | 4 |
| `packages/style-guide-catalog/src/tactileTexture.tsx` | M | 3 | 3 |
| `packages/style-guide-catalog/src/terminalMono.tsx` | M | 4 | 3 |
| `packages/tokens/src/contrast.ts` | M | 78 | 0 |
| `packages/tokens/src/index.ts` | M | 13 | 1 |

**롤백 태그 9개**

```text
kan/KAN-092-NMGTAK/S1
kan/KAN-092-NMGTAK/S2
kan/KAN-092-NMGTAK/S3
kan/KAN-092-NMGTAK/S4
kan/KAN-092-NMGTAK/S5
kan/KAN-092-NMGTAK/S6
kan/KAN-092-NMGTAK/S7
kan/KAN-092-NMGTAK/batch1
kan/KAN-092-NMGTAK/batch2
```

## 2. 검증 — 기준과 실행 결과

<!-- 기준은 카드 실행 문서 「검증」 절의 사본이다. 원본은 KANBAN/cards/KAN-092-NMGTAK.md 이므로
     기준이 바뀌면 그쪽을 고치고 review-init --refresh 로 이 항만 다시 만든다.
     결과는 작업한 쪽이 이미 돌린 것이다 — 검토자에게 다시 돌리라고 시키지 않는다.
     **다시 돌려 아래와 다르게 나오면 그 자체가 반려할 이유다.** -->

**기준**

- 품질 게이트 다섯이 초록이다: `pnpm typecheck` · `pnpm build` · `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pnpm test`(이 머신은 한국어 언어 설정이라 Calendar 스토리 7건이 글자를 못 찾는다 — HANDOFF.md) · `pnpm --filter storybook build` · `pnpm test:unit`.
- `pnpm --filter @centurio1987/bbangto-ui-foundations exec vitest --run src/solidFillContrast.test.ts` 가 초록이다 — 확장 foundation 76개의 solid 다섯 색이 쉴 때와 마우스를 올렸을 때 모두 4.5 이상이다.
- `pnpm --filter @centurio1987/bbangto-ui-style-guide-catalog exec vitest --run src/accessibility.test.ts` 가 초록이다 — 기본 셋과 스타일 가이드 색 스킴 153개가 같은 기준을 넘는다.
- Button 스토리 「Solid Text Contrast」 세 테마와 「Solid Hover Keeps Foreground」 세 테마가 초록이다.
- `KANBAN/docs/solid-fill-contrast/` 의 새 값 표 232벌이 쉴 때 · 마우스 올림 모두 4.5 이상이고, 고친 소스 값이 표와 같다.
- S2 의 세 게이트가 고치기 전 코드에서 빨갛게 실패한 기록이 수행 내역에 있다.

**실행 결과**

```text
$ 품질 게이트 다섯 (gates.log)
14:44:43 START typecheck
14:45:03 END typecheck exit=0
14:45:03 START build
14:45:23 END build exit=0
14:45:23 START test
14:46:48 END test exit=0
14:46:48 START sbbuild
14:47:06 END sbbuild exit=0
14:47:06 START unit
14:47:18 END unit exit=0
14:47:18 ALL DONE

$ 게이트별 요약 (gate_*.txt 에서)
[pnpm test] Test Files  203 passed (203)
[pnpm test] Tests  1344 passed (1344)
[pnpm test:unit] packages/hooks test:  Test Files  30 passed (30)
[pnpm test:unit] packages/hooks test:       Tests  115 passed (115)
[pnpm test:unit] packages/foundations test:  Test Files  11 passed (11)
[pnpm test:unit] packages/foundations test:       Tests  149 passed (149)
[pnpm test:unit] packages/visualization test:  Test Files  50 passed (50)
[pnpm test:unit] packages/visualization test:       Tests  788 passed (788)
[pnpm test:unit] packages/style-guide-catalog test:  Test Files  6 passed (6)
[pnpm test:unit] packages/style-guide-catalog test:       Tests  130 passed (130)
[pnpm test:unit] .../visualization-style-guide-catalog test:  Test Files  10 passed (10)
[pnpm test:unit] .../visualization-style-guide-catalog test:       Tests  152 passed (152)
[pnpm build] Test Files  1 passed (1)
[pnpm build] Tests  23 passed (23)

$ pnpm --filter @centurio1987/bbangto-ui-foundations exec vitest --run src/solidFillContrast.test.ts
 Test Files  1 passed (1)
      Tests  6 passed (6)
exit=0

$ pnpm --filter @centurio1987/bbangto-ui-style-guide-catalog exec vitest --run src/accessibility.test.ts
 Test Files  1 passed (1)
      Tests  63 passed (63)
exit=0

$ (apps/storybook) pnpm exec vitest --run src/stories/Button.stories.tsx --reporter=verbose
 ✓ |storybook (chromium)| src/stories/Button.stories.tsx > Solid Hover Keeps Foreground
 ✓ |storybook (chromium)| src/stories/Button.stories.tsx > Solid Hover Keeps Foreground (dark)
 ✓ |storybook (chromium)| src/stories/Button.stories.tsx > Solid Hover Keeps Foreground (high-contrast)
 ✓ |storybook (chromium)| src/stories/Button.stories.tsx > Solid Text Contrast
 ✓ |storybook (chromium)| src/stories/Button.stories.tsx > Solid Text Contrast (dark)
 ✓ |storybook (chromium)| src/stories/Button.stories.tsx > Solid Text Contrast (high-contrast)
 Test Files  1 passed (1)
      Tests  17 passed (17)

$ (packages/style-guide-catalog) tsx compute.mts --check
표와 같음 · 4.5 이상 (232벌 전부)
exit=0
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
python3 scripts/kanban.py review-choose <project-root> --card KAN-092-NMGTAK --item <번호> --choice <번호|이름>
# 추가 의견
python3 scripts/kanban.py review-note <project-root> --card KAN-092-NMGTAK --item <번호> --text "<추가 의견>"
# 반려 · 철회 — 화면에는 없고 명령에만 있습니다
python3 scripts/kanban.py review-judge <project-root> --card KAN-092-NMGTAK --item <번호> --verdict 반려|철회
# 추가 의견을 반영하다 새 의견이 생겼으면 (맨 뒤에 붙어 앞 번호가 안 밀립니다)
python3 scripts/kanban.py review-item <project-root> --card KAN-092-NMGTAK --add "<주제>
  <상세>"
```

**전체 승인은 살아있는 항목이 전부 승인일 때만 섭니다**(철회는 분모에서 빠집니다). 하나라도
반려·추가 의견·미정이면 4항의 전체 승인도 `→ 완료` 이동도 종료코드 14로 거부됩니다.

- [ ] 스타일 가이드 상태색 기본값을 두 벌로 나누면서, 글자만 바꿔도 되던 111칸의 바탕도 함께 옮겨졌습니다 — 그대로 둘까요
    - **보기**
      - 종류: 결과물
      - ![스타일 가이드 네 색 스킴의 success · warning 버튼을 고치기 전(앞)과 지금(뒤)으로 칠한 것 — 첫째 · 둘째 줄은 두 벌을 하나씩 받는 색 스킴, 셋째 줄은 글자만 바꿔도 되던 칸, 넷째 줄은 파일에서 덮어쓴 칸](KAN-092-NMGTAK.assets/ed9eebee7187.png)
    - **배경**
      - 스타일 가이드 색 스킴 153개는 success · warning 값을 대부분 공통 기본값에서 받습니다. 고치기 전 기본값(초록 `#079455` · 주황 `#DC6803` 위 흰 글자) 때문에 success 는 153개 모두, warning 은 152개에서 4.5 아래였습니다. 원문: KANBAN/cards/KAN-092-NMGTAK.md:137
      - 계획의 「만약」 표대로 기본값을 두 벌로 나눴습니다. 버튼 글자는 그 색 스킴의 반전 글자색(짙은 바탕 위에 쓰는 글자색)이고, 반전 글자가 밝은 색 스킴은 짙은 바탕을, 어두운 색 스킴은 밝은 바탕을 받습니다. 원문: KANBAN/cards/KAN-092-NMGTAK.md:95
      - 한 벌을 같은 쪽 색 스킴이 모두 같이 쓰므로, 반전 글자가 어두운 색 스킴 64개의 111칸은 글자만 바꿔도 4.5 를 넘었는데 바탕도 함께 옮겨졌습니다. 그래서 바탕이 바뀐 칸이 계획 때 계산한 342칸에서 453칸이 됐습니다. 원문: KANBAN/docs/solid-fill-contrast/outline-probe.mts:68
      - 옮긴 폭은 warning 이 `#DC6803` → `#DD6B08` 로 거의 같고, success 는 `#079455` → `#209F66` 로 한 단계 밝아졌습니다. 원문: packages/style-guide-catalog/src/_foundation.ts:92
      - 반전 글자가 짙은 파랑(`#0B3D91`)인 blueprint-technical-01 기본 색 스킴은 두 벌 어느 쪽으로도 4.5 가 안 되어, 계획대로 그 파일에서 success · warning 을 덮어썼습니다. 원문: packages/style-guide-catalog/src/blueprintTechnical.tsx:57
    - **정할 것**
      기본값 두 벌을 지금대로 쓸까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 지금대로 둔다 | 111칸의 바탕이 고치기 전과 조금 다릅니다 | 같은 쪽 색 스킴은 같은 상태색을 쓰고, 색 스킴 파일에 따로 적은 값이 늘지 않습니다 |
    | 64개 색 스킴에 옛 바탕을 덮어써 둔다 | 64개 색 스킴 정의에 success · warning 값을 따로 적어야 합니다 | 111칸의 바탕이 고치기 전 그대로이고, 나중에 기본값을 바꿔도 이 색 스킴들은 따라오지 않습니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] 마우스 올림 바탕을 쉴 때 바탕과 떨어뜨리는 규칙을 계획에 없이 더했습니다 — 그대로 둘까요
    - **보기**
      - 종류: 결과물
      - ![추천 · 떨어뜨린다(지금) — 네 칸의 쉴 때 · 마우스 올림 버튼과 두 바탕 사이 대비](KAN-092-NMGTAK.assets/c531ce3f09cf.png)
      - ![떨어뜨리지 않는다 — 같은 네 칸을 두 바탕 모두 4.5 를 막 넘는 곳까지만 옮겼을 때](KAN-092-NMGTAK.assets/cc75e12fe0ed.png)
    - **배경**
      - 계획은 바탕이나 마우스 올림 바탕이 글자와 4.5 가 안 되면 4.5 를 넘는 첫 값까지만 옮기는 것이었습니다. 원문: KANBAN/cards/KAN-092-NMGTAK.md:50
      - 그대로 계산하니 309칸에서 두 바탕이 서로 대비 1.05 아래로 붙어, 마우스를 올려도 버튼이 바뀌는 것이 눈에 잘 안 보였습니다. 원문: KANBAN/cards/KAN-092-NMGTAK.md:141
      - 그래서 고치기 전 두 바탕 사이의 대비(1.2 까지)를 지키도록 마우스 올림 바탕을 글자에서 더 먼 쪽으로 옮기는 규칙을 더했습니다. 붙은 칸은 0이 됐고, 글자에서 멀어지는 쪽이라 4.5 는 그대로 넘습니다. 원문: KANBAN/docs/solid-fill-contrast/compute.mts:87
      - 대신 마우스 올림 바탕이 바뀐 칸이 계획 때 163칸에서 480칸이 됐습니다. 늘어난 317칸은 새 글자로도 옛 마우스 올림 바탕이 4.5 를 넘었지만 쉴 때 바탕과 떨어뜨리려고 옮긴 칸입니다. 원문: KANBAN/docs/solid-fill-contrast/table.md:7
    - **정할 것**
      마우스 올림 바탕을 떨어뜨리는 규칙을 그대로 둘까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 그대로 둔다 | 마우스 올림 바탕 317칸이 계획보다 더 바뀝니다 | 마우스를 올리면 바탕이 바뀌는 것이 보입니다 |
    | 규칙을 뺀다 | 309칸에서 마우스를 올려도 바탕이 거의 안 바뀝니다 | 마우스 올림 바탕이 바뀌는 칸이 계획대로 163칸입니다. 값 표를 다시 계산해 기본 셋 · 확장 테마 · 스타일 가이드 파일에 다시 옮겨야 합니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] outline · ghost · link 버튼의 글자 대비는 이번에 재지 않았습니다 — 따로 새 카드로 올릴까요
    - **보기**
      - 종류: 결과물
      - ![마우스 올림 글자가 내려간 8개 색 스킴에서 primary 의 쉴 때 · 마우스 올림 색을 화면 바탕 위 글자로 칠한 것 — 고치기 전과 지금](KAN-092-NMGTAK.assets/f635152225ea.png)
    - **배경**
      - outline · ghost · link 버튼은 그 색의 바탕 토큰을 쉴 때 글자색으로, 마우스 올림 바탕 토큰을 마우스를 올렸을 때 글자색으로 화면 위에 씁니다. 원문: packages/core/src/components/Button.tsx:63
      - 계획은 이 버튼들의 글자 대비를 범위 밖에 두었고, 그 때문에 8개 색 스킴의 primary 마우스 올림 글자가 4.5 아래로 내려가는 것을 정할 것 2 를 고를 때 함께 받아들였습니다. 실제로 내려간 것도 그 8곳입니다. 원문: KANBAN/cards/KAN-092-NMGTAK.md:66
      - 8곳 모두 solid 글자와도, 화면 바탕과도 4.5 를 함께 넘는 마우스 올림 바탕 색이 없습니다. 쉴 때 글자인 브랜드 색도 고치기 전부터 화면 바탕과 3.55~3.91 입니다. 원문: KANBAN/docs/solid-fill-contrast/outline-probe.mts:73
      - 화면 바탕이 단색인 212벌 가운데 150벌에, 네 색(primary · error · success · warning)의 바탕이나 마우스 올림 바탕을 화면 위 글자로 쓸 때 4.5 아래인 칸이 있습니다. 모두 317칸이고 그중 309칸은 고치기 전부터 4.5 아래였습니다. 많은 것은 error 바탕 106칸 · primary 바탕 74칸입니다. 원문: KANBAN/docs/solid-fill-contrast/outline-probe.mts:57
    - **정할 것**
      outline · ghost · link 글자 대비를 새 카드로 올릴까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 새 카드로 올린다 — 화면 위 글자 대비 게이트와 걸리는 토큰 | 브랜드 색이 화면 위 글자로 4.5 가 안 되는 곳은 브랜드 색을 바꿀지, outline 글자를 따로 둘지 새로 정해야 합니다 | 이 카드는 계획대로 solid 까지로 닫히고, 남은 317칸은 새 카드에서 다룹니다 |
    | 올리지 않는다 | 317칸이 기록 없이 남습니다 | outline · ghost · link 버튼은 지금 그대로입니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] 스타일 가이드 모티프 CSS 가 덮어 칠하는 버튼은 이번 게이트가 재지 않습니다 — 어림해 보니 19개 스타일 가이드에서 4.5 아래입니다. 새 카드로 올릴까요
    - **보기**
      - 종류: 결과물
      - ![스타일 가이드 여섯 색 스킴에서 게이트가 잰 primary 토큰 버튼과 모티프 CSS 가 칠하는 버튼을 나란히 — 오른쪽은 CSS 규칙만 읽은 어림값](KAN-092-NMGTAK.assets/f19c2f9315d9.png)
    - **배경**
      - 스타일 가이드는 자기 모양을 내는 CSS(모티프 CSS)를 갖고, 그 가이드로 그린 Button 에는 색과 변형에 상관없이 그 CSS 의 클래스가 붙습니다. 원문: packages/style-guide-catalog/src/_motif.tsx:66
      - 그 CSS 가 글자나 바탕을 `!important` 로 칠하면 토큰 색이 덮입니다. 예를 들어 kawaii-pastel 은 분홍 바탕에 흰 글자를 고정해, 이번에 primary 글자를 검정으로 바꾼 것이 버튼에 나타나지 않습니다. 원문: packages/style-guide-catalog/src/kawaiiPastel.tsx:143
      - 계획은 이 경우를 범위 밖에 두었습니다. 원문: KANBAN/cards/KAN-092-NMGTAK.md:69
      - CSS 규칙만 읽어 어림하면 모티프가 버튼 글자나 바탕을 칠하는 스타일 가이드 45개 가운데 19개(색 스킴 39개)에서 4.5 아래 칸이 302개입니다. 브라우저에 그려 재지는 않았습니다. 원문: KANBAN/docs/solid-fill-contrast/motif-probe.mts:1
    - **정할 것**
      모티프 CSS 가 칠하는 버튼을 어떻게 할까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 새 카드로 올린다 — 모티프 버튼을 브라우저에 그려 재는 게이트와 걸리는 CSS 수정 | 스타일 가이드마다 모양을 해치지 않는 색을 정해야 해서 19개를 하나씩 봐야 합니다 | 이 카드는 토큰까지로 닫히고, 모티프 버튼은 새 카드에서 다룹니다 |
    | 이 카드에서 고친다 | 검토를 되돌려 진행 중으로 가고, 승인받은 계획에 없던 일이 늘어납니다 | 이 카드 하나로 모티프 버튼까지 4.5 를 넘깁니다 |
    | 올리지 않는다 | 19개 스타일 가이드의 버튼이 4.5 아래로 남습니다 | 모티프 CSS 는 지금 그대로입니다 |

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
     `review-judge --card KAN-092-NMGTAK --verdict 승인` 이 이 판정을 적고
     frontmatter 의 status 도 함께 고친다. 손으로 적어도 되지만, 그때는 수렴 검사를
     안 거치므로 `validate` 가 항목 판정과 어긋난 승인을 error 로 잡는다. -->

**판정**: (아직 없습니다)

**판정 이력**:

- 승인이면 → `apply --op move --id KAN-092-NMGTAK --to done` 뒤에 `main` 병합과 워크트리 정리(출력의 `cleanup`)
- 반려면 → `apply --op move --id KAN-092-NMGTAK --to doing` 뒤에 `doc-log --entry "<반려 이유>"`.
  검토서는 **지우지도 새로 만들지도 않습니다** — 고친 뒤 그 항목을 `review-judge --verdict 승인` 으로
  바꾸면 같은 문서에서 모든 항목이 승인될 때까지 이어 갑니다. 1·2항이 최신이 아니면 `review-init --refresh` 로 그 두 항만 새로 씁니다.
