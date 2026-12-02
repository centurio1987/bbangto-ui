# 인수인계 — bbangto-ui main

다른 머신에서 새 세션을 열었을 때 어디서부터 이어 갈지 찾는 문서입니다.

| 항목 | 값 |
|---|---|
| 기준 시각 | 2026-12-02 (KST) |
| 브랜치 | `main` |
| 이 머신의 작업 트리 | `/home/centurio/bbangto-ui` (리눅스 머신. 앞선 인수인계는 `/Users/centurio/bbangto-ui` 에서 썼습니다) |

## 진행 중인 브랜치

없습니다.

- `KAN-082-MD50S0`(viz 도식 스펙 표현력 확장): 카드 여섯 장이 모두 검토 승인을 받아 완료 칸으로 갔고, 2026-11-27 에 main 에 병합했습니다(`c727fb7`). 로컬 카드 브랜치는 지웠습니다.
- `KAN-084-QGNC19`(세 부품 진한 면 글자색): 2026-12-02 에 검토 승인을 받아 main 에 병합했습니다(`9a4e0ec`, 앞으로 감기 병합). 번호 배지 · 이정표 표시 · VS 구분선이 가이드가 적은 진한 면 글자색(`--bbangto-viz-on-shape-stroke`)을 읽습니다. 카드 워크트리와 브랜치는 지웠습니다.

## main 의 지금 상태

- **2026-11-27 에 main 을 원격에 올렸습니다**(`f158b56..88504bf`). changesets(패키지 버전 기록 도구) 봇이 이 push 로 릴리스 PR #14 를 갱신합니다 — KAN-082 의 변경셋 다섯(`.changeset/kan-082-*.md`, visualization minor)이 함께 실립니다.
- 원격의 `origin/KAN-082-MD50S0` 브랜치는 그대로 있습니다. 이 머신에서 쌓은 검토 반영 커밋(S20 등)은 그 브랜치가 아니라 병합된 main 에만 있습니다.
- `KANBAN.md` 의 「진행 중」 · 「검토」 칸은 비어 있습니다.
- **KAN-084 의 커밋 9개는 아직 원격에 올리지 않았습니다**(`origin/main..main`). 올리면 릴리스 PR #14 에 변경셋 `.changeset/kan-084-strong-face-ink-parts.md`(visualization patch)가 더해집니다.
- 「할 일」 칸은 비어 있습니다.
- 백로그의 `KAN-080-RN47PY`(템플릿 조립 가능성 P5~P11)는 KAN-082 다음에 하기로 직렬 중재(순서를 정해 두는 칸반 기록)가 걸려 있습니다(2026-11-24 주인 결정, `38be1fa`). KAN-082 가 끝났으므로 KAN-080 은 **전략을 다시 세운 뒤에** 시작할 수 있습니다(`dep-serialize --pair KAN-080-RN47PY,KAN-082-MD50S0 --restrategy-done`).
- 이 머신은 언어 설정이 `LANG=ko_KR.UTF-8` 이라 `pnpm test` 에서 Calendar 스토리 7건이 「January 2025」 글자를 못 찾아 실패합니다. `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pnpm test` 로 돌리면 1331건 모두 통과합니다(2026-11-27 확인).

## 다음 할 일

1. main 을 원격에 올립니다(주인 요청이 있을 때).
2. KAN-080 을 시작하려면 먼저 전략을 다시 세웁니다(위 직렬 중재).
3. 릴리스 PR #14 를 병합하면 패키지가 배포됩니다. 병합 여부는 주인이 정합니다.

## 다른 머신에서 이어 가는 법

```bash
git clone https://github.com/centurio1987/bbangto-ui.git   # 처음이면
cd bbangto-ui && git fetch && git switch main
pnpm install                                   # pnpm 9.15.0, Node 18 이상
pnpm --filter storybook exec playwright install chromium   # pnpm test(브라우저 시험)용
```

- 작업 규칙과 품질 게이트 다섯은 `CLAUDE.md` 에 있습니다.
- 칸반 작업에는 `~/.claude/skills/manage-kanban` 스킬이 있어야 합니다. 이 저장소가 아니라 `~/.claude` 설정 저장소에 들어 있습니다.
- 로컬 게이트에 필요한 환경 변수는 찾지 못했습니다(루트와 storybook 의 package.json 스크립트만 봤습니다). CI 배포 단계는 `NODE_AUTH_TOKEN` 을 씁니다.
- `kan/*` 롤백 태그는 `git fetch --tags` 로 받습니다. 이 머신에서 단 `kan/KAN-082-MD50S0/S20` 도 2026-11-27 에 올렸습니다. KAN-084 의 `kan/KAN-084-QGNC19/S1`~`S3` 은 아직 로컬에만 있습니다.
- Storybook 미리 묶음 캐시(`apps/storybook/node_modules/.cache/storybook`)는 dist 를 다시 빌드해도 갱신되지 않습니다. 고친 뒤에도 스토리가 옛 동작이면 그 폴더와 `.vite` 를 지우고 다시 돌립니다.

## 마지막 세션 요약

- 요청: 「084 착수해라」 → 「바로 진행」(계획 리포트 없이 카드 문서 단계 셋) → 「최종승인」.
- 한 일: KAN-084 를 시험 먼저 → 세 줄 수정 → 게이트 다섯 통과(브라우저 1332 · viz 단위 492) → 검토(항목 1, 유저 승인) → 문서 전체 승인 → 완료 · merge-record · main 병합 · 워크트리와 브랜치 정리.
- 그 앞 세션: 「이어서」, 그 뒤 카드마다 「검토 판정을 읽고 처리해 주세요」.
- 그 앞 세션에 한 일: KAN-082.1 검토서 세 항목을 반영 결과에 맞춰 「승인」 선택지로 고침 → 여섯 장 검토 화면을 허브에 띄움 → KAN-082.3 2번 의견(「레이아웃 깨짐, 글자, 도식 겹침 등이 발생하지 않도록」)을 S20 으로 반영(배포 도식 두 템플릿이 그리기 전에 상자를 맞춘다) → 여섯 장 모두 승인 → 하위부터 완료 · 루트 완료 → merge-record → main 병합.
