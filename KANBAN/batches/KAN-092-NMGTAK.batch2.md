---
card: KAN-092-NMGTAK
batch: 2
created: 2026-12-09
branch: KAN-092-NMGTAK
status: 계획
steps: S4, S5, S6, S7
stages: S4 > S5, S6 > S7
sessions: S5 | S6
---

# KAN-092-NMGTAK 배치2 — 고칠 값 계산 · 토큰 고치기 · 마무리

카드: [KAN-092-NMGTAK.md](../cards/KAN-092-NMGTAK.md) · 범위 `S4` · `S5` · `S6` · `S7`
선행: [배치1](KAN-092-NMGTAK.batch1.md)

> **이 문서는 시작 전 계획이다.** 수행 내역은 카드 실행 문서의 「수행 내역」에 있다.

## 1. 작업 패키지
<!-- work 하나에 WP 하나. 각 WP 는 완료 기준으로 끝난다. 글은 평서로, 이 스킬 안에서만 통하는 낱말과 잘 쓰이지 않는 한자어 없이 쓴다 — 목록은 manage-kanban 의 assets/writing/words.md(SKILL.md 5.10). 여러 낱말로 된 약속된 용어는 「」로 감싼다. -->
### WP1 · `S4` 고칠 값 계산과 기본 셋 · amber

**범위**: KANBAN/docs/solid-fill-contrast/**, packages/core/src/foundations/highContrast.ts, packages/foundations/src/amber.ts

**완료 기준**: 정할 것 2 의 원칙을 옮긴 스크립트와 232벌의 새 값 표가 `KANBAN/docs/solid-fill-contrast/` 에 있고 표의 모든 줄이 쉴 때 · 마우스 올림 모두 4.5 이상이다. high-contrast error 와 amber 2 를 고쳐 「Solid Text Contrast」가 세 테마 모두 초록이고, 스타일 가이드 게이트에서 기본 셋 줄이, foundations 게이트에서 amber 줄이 사라진다

### WP2 · `S5` 브랜드 프리셋 74종

**범위**: packages/foundations/src/themes/**

**완료 기준**: 74개 파일의 primary · success · warning · error 값이 표와 같고 foundations 게이트와 foundations 패키지 시험 전체가 초록이다

### WP3 · `S6` 스타일 가이드 색 스킴 153개

**범위**: packages/style-guide-catalog/src/_foundation.ts, packages/style-guide-catalog/src/*.tsx

**완료 기준**: 상태색 기본값과 색 스킴마다의 primary · 상태색 덮어쓰기가 표와 같은 값을 내고, 스타일 가이드 게이트와 style-guide-catalog 패키지 시험 전체가 초록이다

### WP4 · `S7` 문서 · 변경 기록 · 그림 · 품질 게이트

**범위**: README.md, .changeset/**

**완료 기준**: 루트 README 사례 6 에 이 게이트 문단이 있고, 변경 기록 넷(tokens minor · core · foundations · style-guide-catalog patch)이 있다. 기본 셋과 대표 색 스킴의 전후 그림을 찍었고 품질 게이트 다섯이 초록이다


## 2. 의존과 순서
<!-- 이 배치 안에서 무엇이 무엇을 기다리는가. 배치 밖 의존이 있으면 여기 적는다. -->
S4 가 만든 값 표를 S5 · S6 이 읽는다. S5 와 S6 은 고치는 파일이 겹치지 않아 어느 쪽을 먼저 해도 된다(「순차 진행」이면 S5 → S6). S7 은 모든 값을 고친 뒤에야 전후 그림과 품질 게이트를 돌릴 수 있다. 묶음 1 의 함수 · 게이트 셋 · Button 처리를 그대로 쓴다.

## 3. 리스크
<!-- 이 배치가 예산을 넘길 지점, 되돌리기 어려운 지점. -->
- S5 는 파일 74개, S6 은 파일 수십 개를 고친다. 손으로 옮기지 않고 값 표에서 고치는 스크립트로 바꾸고, 바꾼 뒤 소스에서 다시 읽은 값이 표와 같은지 견준다.
- 스타일 가이드 상태색 기본값 하나로 밝은 색 스킴과 어두운 색 스킴을 다 맞출 수 없으면 기본값을 두 벌로 나눈다(카드 「만약」). 두 벌로도 남는 색 스킴만 그 파일에서 덮어쓴다.
- 색 값이 바뀌어 시각화 카탈로그 대비 시험이나 카탈로그 스토리가 실패할 수 있다. 실패한 시험이 재는 대비가 내려간 것이면 값을 다시 계산하고, 기대값을 그대로 적어 둔 시험이면 고친 까닭을 수행 내역에 적는다.
- `pnpm test` 는 이 머신에서 `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8` 를 붙여야 Calendar 스토리 7건이 초록이다(HANDOFF.md).

## 4. 착수 시점 판단
<!-- 이 묶음을 시작할 때 채운다 — 마지막 work 를 다음 배치로 미룰지 여기서 정한다. -->
2026-12-09 — S7 을 이 묶음에 그대로 둔다. 묶음이 둘뿐이라 미룰 다음 묶음이 없고, S7 의 품질 게이트 다섯은 S4 ~ S6 이 값을 다 고친 바로 뒤에 돌려야 이 묶음의 결과를 확인한다. 「순차 진행」이므로 S5 → S6 차례로 한다. 묶음 1 이 끝난 지금 foundations 게이트 218줄 · 스타일 가이드 게이트 354줄 + 기본 셋 2줄 · 「Solid Text Contrast」 high-contrast 2줄이 남아 있다.
