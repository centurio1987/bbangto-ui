---
card: KAN-086-CFXEHR
batch: 1
created: 2026-12-06
branch: KAN-086-CFXEHR
status: 계획
steps: S1, S2, S3
stages: S1 > S2, S3
---

# KAN-086-CFXEHR 배치1 — 시험 먼저 · 가지 선과 입체 연결선

카드: [KAN-086-CFXEHR.md](../cards/KAN-086-CFXEHR.md) · 범위 `S1` · `S2` · `S3`
선행: 없음 (이 카드의 첫 배치)

> **이 문서는 시작 전 계획이다.** 수행 내역은 카드 실행 문서의 「수행 내역」에 있다.

## 1. 작업 패키지
<!-- work 하나에 WP 하나. 각 WP 는 완료 기준으로 끝난다. 글은 평서로, 이 스킬 안에서만 통하는 낱말과 잘 쓰이지 않는 한자어 없이 쓴다 — 목록은 manage-kanban 의 assets/writing/words.md(SKILL.md 5.10). 여러 낱말로 된 약속된 용어는 「」로 감싼다. -->
### WP1 · `S1` 시험을 먼저 쓴다

**완료 기준**: 네 템플릿 이름으로 wrapper 경유 시험 · 정적 검사 · 시험 가이드 스토리 play 가 빨갛게 실패하고, 가지 선 · 입체 연결선을 Provider 없이 그린 결과를 떠 둔 비교 시험은 초록이다

### WP2 · `S2` SitemapTree · WorkBreakdownStructure 가지 선을 Edge 대리 부품으로

**완료 기준**: 두 템플릿의 경유 시험 · 정적 검사 · 렌더 비교가 초록이다. 부모 바로 밑 자식의 접힌 경유점은 선 모양이 같다는 것을 시험으로 보인다

### WP3 · `S3` IsometricScene 입체 연결선을 Edge 대리 부품으로

**완료 기준**: IsometricScene 의 경유 시험 · 정적 검사 · 렌더 비교가 초록이다


## 2. 의존과 순서
<!-- 이 배치 안에서 무엇이 무엇을 기다리는가. 배치 밖 의존이 있으면 여기 적는다. -->
S1 의 시험이 S2 · S3 의 목표다. S2 와 S3 은 서로 다른 템플릿 파일을 고쳐 서로 기다리지 않는다. 생명선을 다루는 S4 는 묶음 2 로 둔다 — S4 만 그림이 바뀌므로 그림 확인(S5)과 한 묶음에 있는 편이 낫다.

## 3. 리스크
<!-- 이 배치가 예산을 넘길 지점, 되돌리기 어려운 지점. -->
- 렌더 비교 시험은 지금 코드의 출력을 떠 두는 것이라, S2 · S3 을 하기 전에 떠야 한다. 순서를 어기면 비교가 늘 초록이 된다.
- Storybook 스토리 play 는 dist 를 읽는다. 빌드한 뒤 `apps/storybook/node_modules/.cache/storybook` 을 지워야 새 dist 를 읽는다(KAN-080 묶음 2 「착수 시점 판단」).

## 4. 착수 시점 판단
<!-- 이 묶음을 시작할 때 채운다 — 마지막 work 를 다음 배치로 미룰지 여기서 정한다. -->
2026-12-06 시작. S3 을 다음 묶음으로 미루지 않는다. 고칠 코드를 읽어 보니 S2 · S3 모두 path 하나를 Edge 대리 부품 호출로 바꾸는 일이다(`templates/SitemapTree.tsx:69-79` · `templates/WorkBreakdownStructure.tsx:78-88` · `templates/IsometricScene.tsx:186-193`). Edge 는 끝점이 좌표이고 `id` 를 비우면 지금 path 와 같은 속성만 내고(`atoms/Edge.tsx:148-162`), 경유점이 있을 때 쓰는 문자열 형식도 지금과 같다(`geometry/routing.ts:158-162`). IsometricScene 은 일직선 연결이면 경유점이 비어 Edge 가 경로 방식으로 돌아가므로 `routing="straight"` 를 함께 넘긴다.

LOOKALIKE 목록은 비우지 않고 통째로 지운다. 새 정적 검사가 원형과 같은 표시를 다는 곳을 아예 막으므로, 목록에 무엇을 적어도 그 검사에서 실패한다.
