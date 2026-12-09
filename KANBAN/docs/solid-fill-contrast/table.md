# solid 버튼 글자 대비 — 새 토큰 값 표 (KAN-092 S4)

`compute.mts` 가 만든 표다. 값의 정본은 `values.json` 이고, 이 문서는 그 가운데 바뀐 칸만 사람이 읽게 옮긴다.

- 벌 수: 232 (core 기본 셋 3 · foundations 확장 76 · 스타일 가이드 색 스킴 153)
- 고치기 전 4.5 아래였던 칸(벌 × primary · 상태색 셋): 524
- 값이 바뀐 칸: 524 — 글자 밝기가 뒤집힌 칸 276 · 바탕이 바뀐 칸 453 · 마우스 올림 바탕이 바뀐 칸 480
- 고친 뒤 4.5 아래로 남은 칸: 0 · neutral 이 4.5 아래인 벌: 0
- 그 색을 화면 위 글자로 쓸 때(화면 바탕이 단색인 벌): 4.5 이상으로 올라간 값 434(바탕 304 · 마우스 올림 130) · 4.5 아래로 내려간 값 8

## 화면 위 글자로 쓸 때 4.5 아래로 내려간 값

이 카드는 outline · ghost · soft · link · neon 버튼의 글자 대비를 재지 않으므로 고치지 않고 남긴다.

- sg:bauhaus-geometric-01/red primary.hover #C92D3B → #EA5964 (4.75 → 3.05)
- sg:cyberpunk-hud-01/light primary.hover #00786A → #1F9A8A (4.81 → 3.10)
- sg:bento-modular-01/teal primary.hover #0F766E → #2FA399 (5.19 → 2.92)
- sg:risograph-print-01/dark primary.hover #6580D8 → #455DB3 (4.82 → 2.97)
- sg:risograph-print-01/fluoro primary.hover #CE0079 → #F13DA8 (4.73 → 3.09)
- sg:organic-fluid-blob-01/aqua primary.hover #0E7490 → #2BA0BD (5.16 → 2.95)
- sg:heritage-folk-ornament-01/default primary.hover #C0452A → #D76347 (4.62 → 3.30)
- sg:heritage-folk-ornament-01/pine primary.hover #0B7A6E → #2B9A8E (4.84 → 3.18)

## 스타일 가이드 상태색 기본값

기본값을 그대로 쓰는 색 스킴 가운데 걸린 색만 두 벌로 나눈다. 글자는 그 색 스킴의 반전 글자색이다.

| 색 | 지금 기본값(바탕 · 마우스 올림 · 글자) | 반전 글자가 밝은 색 스킴 | 반전 글자가 어두운 색 스킴 |
|---|---|---|---|
| error | #D92D20 · #B42318 · #FFFFFF | 그대로 | 그대로 |
| success | #079455 · #067647 · #FFFFFF | #067946 · #056A3E | #209F66 · #44AE7E |
| warning | #DC6803 · #B54708 · #FFFFFF | #AC5102 · #974702 | #DD6B08 · #E28330 |

반전 글자가 검정 · 흰색에서 1.5 넘게 떨어진 색 스킴은 기본값을 정할 때 빼고 그 파일에서 덮어쓴다:

- sg:blueprint-technical-01/default success: 바탕 #6ABF99 · 마우스 올림 #8BCDAF · 글자 #0B3D91
- sg:blueprint-technical-01/default warning: 바탕 #E99E5E · 마우스 올림 #EEB585 · 글자 #0B3D91

## 바뀐 칸

| 벌 | 색 | 바탕 | 마우스 올림 바탕 | 글자 | 쉴 때 대비 | 마우스 올림 대비 |
|---|---|---|---|---|---|---|
| core:high-contrast | error | #ff0000 | #ff0000 | #ffffff → **#000000** | 4.00 → 5.25 | 4.00 → 5.25 |
| foundations:amber-dark | error | #f6465d | #dc3545 → **#F8677A** | #ffffff → **#181a20** | 3.53 → 4.93 | 4.53 → 5.97 |
| foundations:amber-dark | success | #0ecb81 | #0ca86a → **#51DAA4** | #ffffff → **#181a20** | 2.13 → 8.18 | 3.08 → 9.87 |
| foundations:amber-light | error | #f6465d → **#D43C50** | #dc3545 → **#BB3546** | #ffffff | 3.53 → 4.60 | 4.53 → 5.66 |
| foundations:amber-light | success | #0ecb81 → **#098655** | #0ca86a → **#08764B** | #ffffff | 2.13 → 4.61 | 3.08 → 5.67 |
| foundations:acid-mint | primary | #FA2C2C | #FA2C2C | #ffffff → **#111111** | 3.85 → 4.91 | 3.85 → 4.91 |
| foundations:acid-mint | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:acid-mint | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:arctic-white | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:arctic-white | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:aubergine | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:aubergine | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:aurora-yellow | primary | #EFDF00 | #EFDF00 | #ffffff → **#111111** | 1.38 → 13.69 | 1.38 → 13.69 |
| foundations:aurora-yellow | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:aurora-yellow | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:azure-clean | primary | #0096D6 | #0096D6 | #ffffff → **#111111** | 3.32 → 5.70 | 3.32 → 5.70 |
| foundations:azure-clean | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:azure-clean | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:bavarian | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:bavarian | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:blueprint | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:blueprint | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:broadsheet | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:broadsheet | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:carbon-night | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:carbon-night | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:carbon | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:carbon | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:catalog-red | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:catalog-red | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:celluloid | primary | #00D1B2 | #00D1B2 | #ffffff → **#111111** | 1.95 → 9.68 | 1.95 → 9.68 |
| foundations:celluloid | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:celluloid | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:charcoal-warm | primary | #01A4FF | #01A4FF | #ffffff → **#111111** | 2.71 → 6.97 | 2.71 → 6.97 |
| foundations:charcoal-warm | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:charcoal-warm | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:cobalt | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:cobalt | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:code-dark | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:code-dark | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:code-ivory | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:code-ivory | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:commerce-noir | primary | #96BF48 | #96BF48 | #ffffff → **#111111** | 2.13 → 8.85 | 2.13 → 8.85 |
| foundations:commerce-noir | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:commerce-noir | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:coral | primary | #FF5A5F | #FF5A5F | #ffffff → **#111111** | 3.05 → 6.19 | 3.05 → 6.19 |
| foundations:coral | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:coral | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:cosmonaut | primary | #FFFFFF | #FFFFFF | #ffffff → **#111111** | 1.00 → 18.88 | 1.00 → 18.88 |
| foundations:cosmonaut | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:cosmonaut | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:cream-bloom | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:cream-bloom | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:dark-chrome | primary | #FF6363 | #FF6363 | #ffffff → **#111111** | 2.91 → 6.49 | 2.91 → 6.49 |
| foundations:dark-chrome | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:dark-chrome | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:editorial-dark | primary | #F03E2F | #F03E2F | #ffffff → **#111111** | 3.86 → 4.89 | 3.86 → 4.89 |
| foundations:editorial-dark | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:editorial-dark | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:electric-void | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:electric-void | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:ember-cream | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:ember-cream | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:forest-cream | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:forest-cream | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:glacial | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:glacial | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:gold-rush | primary | #F3BA2F | #F3BA2F | #ffffff → **#111111** | 1.77 → 10.68 | 1.77 → 10.68 |
| foundations:gold-rush | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:gold-rush | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:gradient-violet | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:gradient-violet | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:grand-noir | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:grand-noir | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:graphite | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:graphite | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:honey-cream | primary | #F54E00 | #F54E00 | #ffffff → **#111111** | 3.52 → 5.37 | 3.52 → 5.37 |
| foundations:honey-cream | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:honey-cream | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:indigo-night | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:indigo-night | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:iron | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:iron | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:ivory-loft | primary | #2D7FF9 | #2D7FF9 | #ffffff → **#111111** | 3.81 → 4.96 | 3.81 → 4.96 |
| foundations:ivory-loft | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:ivory-loft | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:jade-leaf | primary | #00ED64 | #00ED64 | #ffffff → **#111111** | 1.58 → 11.96 | 1.58 → 11.96 |
| foundations:jade-leaf | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:jade-leaf | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:jungle-night | primary | #1DB954 | #1DB954 | #ffffff → **#111111** | 2.59 → 7.30 | 2.59 → 7.30 |
| foundations:jungle-night | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:jungle-night | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:lime | primary | #9FE870 | #9FE870 | #ffffff → **#111111** | 1.47 → 12.81 | 1.47 → 12.81 |
| foundations:lime | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:lime | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:magazine-light | primary | #F6F600 | #F6F600 | #ffffff → **#111111** | 1.16 → 16.28 | 1.16 → 16.28 |
| foundations:magazine-light | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:magazine-light | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:midnight-indigo | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:midnight-indigo | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:midnight-ink | primary | #F5A623 | #F5A623 | #ffffff → **#111111** | 2.03 → 9.32 | 2.03 → 9.32 |
| foundations:midnight-ink | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:midnight-ink | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:mint-code | primary | #3ECF8E | #3ECF8E | #ffffff → **#111111** | 2.00 → 9.46 | 2.00 → 9.46 |
| foundations:mint-code | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:mint-code | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:moss-clean | primary | #16A34A | #16A34A | #ffffff → **#111111** | 3.30 → 5.73 | 3.30 → 5.73 |
| foundations:moss-clean | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:moss-clean | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:motion-dark | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:motion-dark | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:navy-dark | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:navy-dark | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:neon-yellow | primary | #FAFF69 | #FAFF69 | #ffffff → **#111111** | 1.07 → 17.60 | 1.07 → 17.60 |
| foundations:neon-yellow | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:neon-yellow | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:obsidian-gold | primary | #DAA520 | #DAA520 | #ffffff → **#111111** | 2.24 → 8.44 | 2.24 → 8.44 |
| foundations:obsidian-gold | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:obsidian-gold | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:obsidian-violet | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:obsidian-violet | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:onyx | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:onyx | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:oxide-green | primary | #76B900 | #76B900 | #ffffff → **#111111** | 2.41 → 7.83 | 2.41 → 7.83 |
| foundations:oxide-green | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:oxide-green | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:periwinkle-retro | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:periwinkle-retro | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:pitch | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:pitch | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:precision | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:precision | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:prism | primary | #F24E1E | #F24E1E | #ffffff → **#111111** | 3.57 → 5.29 | 3.57 → 5.29 |
| foundations:prism | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:prism | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:race-night | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:race-night | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:raspberry | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:raspberry | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:scarlet-noir | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:scarlet-noir | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:serenity | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:serenity | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:signal-red | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:signal-red | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:social-blue | primary | #0081FB | #0081FB | #ffffff → **#111111** | 3.80 → 4.98 | 3.80 → 4.98 |
| foundations:social-blue | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:social-blue | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:stark-white | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:stark-white | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:sunflower | primary | #FFD02F | #FFD02F | #ffffff → **#111111** | 1.47 → 12.87 | 1.47 → 12.87 |
| foundations:sunflower | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:sunflower | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:sunset | primary | #FF7000 | #FF7000 | #ffffff → **#111111** | 2.77 → 6.81 | 2.77 → 6.81 |
| foundations:sunset | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:sunset | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:tangerine | primary | #FF4A00 | #FF4A00 | #ffffff → **#111111** | 3.37 → 5.60 | 3.37 → 5.60 |
| foundations:tangerine | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:tangerine | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:terminal | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:terminal | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:terracotta | primary | #D4734A | #D4734A | #ffffff → **#111111** | 3.31 → 5.71 | 3.31 → 5.71 |
| foundations:terracotta | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:terracotta | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:urban-mono | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:urban-mono | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:violet-depth | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:violet-depth | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:void | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:void | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:volt-emerald | primary | #F59E0B | #F59E0B | #ffffff → **#111111** | 2.15 → 8.79 | 2.15 → 8.79 |
| foundations:volt-emerald | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:volt-emerald | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:warm-canvas | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:warm-canvas | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:warm-ivory | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:warm-ivory | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:warm-linen | primary | #1F8EFA | #1F8EFA | #ffffff → **#111111** | 3.33 → 5.67 | 3.33 → 5.67 |
| foundations:warm-linen | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:warm-linen | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:warm-parchment | primary | #FF6B6B | #FF6B6B | #ffffff → **#111111** | 2.78 → 6.80 | 2.78 → 6.80 |
| foundations:warm-parchment | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:warm-parchment | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| foundations:web-blue | success | #16A34A → **#12863D** | #15803D → **#107636** | #ffffff | 3.30 → 4.66 | 5.02 → 5.73 |
| foundations:web-blue | warning | #D97706 → **#B26205** | #B45309 → **#9D5604** | #111111 → **#ffffff** | 5.93 → 4.52 | 3.76 → 5.58 |
| sg:neobrutalism-editorial-01/default | success | #5C7A4A → **#587547** | #4E6840 → **#4D673E** | #FAF2DD | 4.34 → 4.64 | 5.57 → 5.66 |
| sg:neobrutalism-editorial-01/default | warning | #B8860B → **#8C6608** | #A2770A → **#7B5A07** | #1C1B17 → **#FAF2DD** | 5.30 → 4.68 | 4.25 → 5.69 |
| sg:neobrutalism-editorial-01/midnight | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#1C1B17** | 3.91 → 5.10 | 5.69 → 6.24 |
| sg:neobrutalism-editorial-01/berry | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FAF2DD** | 3.91 → 4.91 | 5.69 → 5.99 |
| sg:neobrutalism-editorial-01/berry | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FAF2DD** | 3.49 → 4.78 | 5.43 → 5.85 |
| sg:glassmorphism-aurora-01/default | primary | #7C5CFF | #6B4AF0 → **#8C70FF** | #FFFFFF → **#000000** | 4.35 → 4.83 | 5.44 → 5.88 |
| sg:glassmorphism-aurora-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#10122E** | 3.91 → 5.41 | 5.69 → 6.62 |
| sg:glassmorphism-aurora-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#10122E** | 3.49 → 5.38 | 5.43 → 6.55 |
| sg:glassmorphism-aurora-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F5F3FF** | 3.91 → 5.00 | 5.69 → 6.10 |
| sg:glassmorphism-aurora-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F5F3FF** | 3.49 → 4.87 | 5.43 → 5.95 |
| sg:glassmorphism-aurora-01/jade | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#06201C** | 3.91 → 5.05 | 5.69 → 6.17 |
| sg:glassmorphism-aurora-01/jade | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#06201C** | 3.49 → 5.02 | 5.43 → 6.11 |
| sg:neumorphism-soft-01/default | primary | #5B8DEF | #4A7BD6 | #FFFFFF → **#000000** | 3.23 → 6.50 | 4.12 → 5.10 |
| sg:neumorphism-soft-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:neumorphism-soft-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:neumorphism-soft-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#1A1F2B** | 3.91 → 4.87 | 5.69 → 5.96 |
| sg:neumorphism-soft-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#1A1F2B** | 3.49 → 4.85 | 5.43 → 5.90 |
| sg:neumorphism-soft-01/sage | primary | #6FA368 | #5F9358 | #FFFFFF → **#000000** | 2.95 → 7.11 | 3.62 → 5.80 |
| sg:neumorphism-soft-01/sage | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:neumorphism-soft-01/sage | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:flat-material-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F5EFF7** | 3.91 → 4.85 | 5.69 → 5.92 |
| sg:flat-material-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F5EFF7** | 3.49 → 4.72 | 5.43 → 5.77 |
| sg:flat-material-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#1D1B20** | 3.91 → 5.05 | 5.69 → 6.18 |
| sg:flat-material-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#1D1B20** | 3.49 → 5.03 | 5.43 → 6.12 |
| sg:flat-material-01/teal | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#ECF5F3** | 3.91 → 4.94 | 5.69 → 6.03 |
| sg:flat-material-01/teal | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#ECF5F3** | 3.49 → 4.81 | 5.43 → 5.88 |
| sg:minimal-saas-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:minimal-saas-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:minimal-saas-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0F172A** | 3.91 → 5.28 | 5.69 → 6.46 |
| sg:minimal-saas-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0F172A** | 3.49 → 5.25 | 5.43 → 6.40 |
| sg:minimal-saas-01/warm | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:minimal-saas-01/warm | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:swiss-international-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:swiss-international-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:swiss-international-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0A0A0A** | 3.91 → 5.86 | 5.69 → 7.17 |
| sg:swiss-international-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0A0A0A** | 3.49 → 5.83 | 5.43 → 7.09 |
| sg:swiss-international-01/blue | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:swiss-international-01/blue | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:terminal-mono-01/default | error | #F85149 | #B42318 → **#F9706A** | #0C0E0C | 5.78 → 5.78 | 2.95 → 6.97 |
| sg:terminal-mono-01/default | success | #3FB950 | #067647 → **#65C773** | #0C0E0C | 7.63 → 7.63 | 3.40 → 9.20 |
| sg:terminal-mono-01/default | warning | #E3B341 | #B54708 → **#EBC876** | #0C0E0C | 9.96 → 9.96 | 3.57 → 12.05 |
| sg:terminal-mono-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F4F6F2** | 3.91 → 5.04 | 5.69 → 6.15 |
| sg:terminal-mono-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F4F6F2** | 3.49 → 4.91 | 5.43 → 6.00 |
| sg:terminal-mono-01/amber | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0E0B06** | 3.91 → 5.81 | 5.69 → 7.11 |
| sg:terminal-mono-01/amber | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0E0B06** | 3.49 → 5.78 | 5.43 → 7.04 |
| sg:claymorphism-playful-01/default | primary | #7C6CF0 | #6B5AE6 → **#8C7EF2** | #FFFFFF → **#000000** | 3.99 → 5.26 | 4.96 → 6.38 |
| sg:claymorphism-playful-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:claymorphism-playful-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:claymorphism-playful-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#241C40** | 3.91 → 4.72 | 5.69 → 5.78 |
| sg:claymorphism-playful-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#241C40** | 3.49 → 4.70 | 5.43 → 5.72 |
| sg:claymorphism-playful-01/candy | primary | #FF6FA5 | #F25C95 → **#FF8CB7** | #FFFFFF → **#4A1E33** | 2.60 → 5.29 | 3.12 → 6.35 |
| sg:claymorphism-playful-01/candy | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:claymorphism-playful-01/candy | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:editorial-magazine-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FBF7F0** | 3.91 → 5.13 | 5.69 → 6.27 |
| sg:editorial-magazine-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FBF7F0** | 3.49 → 5.00 | 5.43 → 6.11 |
| sg:editorial-magazine-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#1B1712** | 3.91 → 5.27 | 5.69 → 6.45 |
| sg:editorial-magazine-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#1B1712** | 3.49 → 5.25 | 5.43 → 6.39 |
| sg:editorial-magazine-01/indigo | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F7F5F0** | 3.91 → 5.03 | 5.69 → 6.14 |
| sg:editorial-magazine-01/indigo | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F7F5F0** | 3.49 → 4.90 | 5.43 → 5.99 |
| sg:bauhaus-geometric-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:bauhaus-geometric-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:bauhaus-geometric-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#1A1A1A** | 3.91 → 5.15 | 5.69 → 6.30 |
| sg:bauhaus-geometric-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#1A1A1A** | 3.49 → 5.12 | 5.43 → 6.23 |
| sg:bauhaus-geometric-01/red | primary | #E63946 | #C92D3B → **#EA5964** | #FFFFFF → **#000000** | 4.17 → 5.04 | 5.35 → 6.11 |
| sg:bauhaus-geometric-01/red | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:bauhaus-geometric-01/red | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:y2k-futurism-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:y2k-futurism-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:y2k-futurism-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0B0A1F** | 3.91 → 5.77 | 5.69 → 7.06 |
| sg:y2k-futurism-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0B0A1F** | 3.49 → 5.74 | 5.43 → 6.98 |
| sg:y2k-futurism-01/cyan | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:y2k-futurism-01/cyan | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:vaporwave-synth-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#1A0B2E** | 3.91 → 5.49 | 5.69 → 6.72 |
| sg:vaporwave-synth-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#1A0B2E** | 3.49 → 5.46 | 5.43 → 6.65 |
| sg:vaporwave-synth-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FBEFFF** | 3.91 → 4.93 | 5.69 → 6.02 |
| sg:vaporwave-synth-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FBEFFF** | 3.49 → 4.80 | 5.43 → 5.87 |
| sg:vaporwave-synth-01/cyan | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0C0518** | 3.91 → 5.91 | 5.69 → 7.24 |
| sg:vaporwave-synth-01/cyan | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0C0518** | 3.49 → 5.88 | 5.43 → 7.16 |
| sg:maximalism-dopamine-01/default | primary | #FF2E97 | #E61F83 → **#FF5CAE** | #FFFFFF → **#141018** | 3.45 → 5.45 | 4.30 → 6.62 |
| sg:maximalism-dopamine-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:maximalism-dopamine-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:maximalism-dopamine-01/dark | primary | #FF4FA8 | #FF6BB6 | #FFFFFF → **#120A16** | 3.03 → 6.42 | 2.62 → 7.43 |
| sg:maximalism-dopamine-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#120A16** | 3.91 → 5.75 | 5.69 → 7.03 |
| sg:maximalism-dopamine-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#120A16** | 3.49 → 5.72 | 5.43 → 6.96 |
| sg:maximalism-dopamine-01/voltage | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:maximalism-dopamine-01/voltage | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:cyberpunk-hud-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#07090F** | 3.91 → 5.89 | 5.69 → 7.21 |
| sg:cyberpunk-hud-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#07090F** | 3.49 → 5.86 | 5.43 → 7.13 |
| sg:cyberpunk-hud-01/light | primary | #008C7A | #00786A → **#1F9A8A** | #FFFFFF → **#06131A** | 4.17 → 4.51 | 5.39 → 5.42 |
| sg:cyberpunk-hud-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#EAF4F2** | 3.91 → 4.89 | 5.69 → 5.97 |
| sg:cyberpunk-hud-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#EAF4F2** | 3.49 → 4.76 | 5.43 → 5.82 |
| sg:cyberpunk-hud-01/magenta | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0A050B** | 3.91 → 5.98 | 5.69 → 7.31 |
| sg:cyberpunk-hud-01/magenta | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0A050B** | 3.49 → 5.95 | 5.43 → 7.24 |
| sg:aurora-gradient-01/default | primary | #A24BFF | #9438F0 → **#AF64FF** | #FFFFFF → **#0A0E1A** | 4.21 → 4.57 | 5.14 → 5.58 |
| sg:aurora-gradient-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0A0E1A** | 3.91 → 5.70 | 5.69 → 6.97 |
| sg:aurora-gradient-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0A0E1A** | 3.49 → 5.67 | 5.43 → 6.90 |
| sg:aurora-gradient-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:aurora-gradient-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:aurora-gradient-01/teal | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#06110F** | 3.91 → 5.67 | 5.69 → 6.94 |
| sg:aurora-gradient-01/teal | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#06110F** | 3.49 → 5.65 | 5.43 → 6.87 |
| sg:scandi-warm-01/default | primary | #A6794F | #946A44 → **#B18964** | #FFFFFF → **#000000** | 3.84 → 5.47 | 4.77 → 6.63 |
| sg:scandi-warm-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FBF8F2** | 3.91 → 5.17 | 5.69 → 6.31 |
| sg:scandi-warm-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FBF8F2** | 3.49 → 5.04 | 5.43 → 6.16 |
| sg:scandi-warm-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#26221C** | 3.91 → 4.68 | 5.69 → 5.72 |
| sg:scandi-warm-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#26221C** | 3.49 → 4.65 | 5.43 → 5.66 |
| sg:scandi-warm-01/sage | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F9F7F0** | 3.91 → 5.11 | 5.69 → 6.24 |
| sg:scandi-warm-01/sage | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F9F7F0** | 3.49 → 4.98 | 5.43 → 6.09 |
| sg:darkluxe-editorial-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0B0B0C** | 3.91 → 5.82 | 5.69 → 7.12 |
| sg:darkluxe-editorial-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0B0B0C** | 3.49 → 5.79 | 5.43 → 7.05 |
| sg:darkluxe-editorial-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F4F0E8** | 3.91 → 4.82 | 5.69 → 5.89 |
| sg:darkluxe-editorial-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F4F0E8** | 3.49 → 4.70 | 5.43 → 5.74 |
| sg:darkluxe-editorial-01/platinum | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0C0C0E** | 3.91 → 5.78 | 5.69 → 7.07 |
| sg:darkluxe-editorial-01/platinum | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0C0C0E** | 3.49 → 5.75 | 5.43 → 7.00 |
| sg:skeuomorphism-tactile-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FBF4E6** | 3.91 → 5.01 | 5.69 → 6.11 |
| sg:skeuomorphism-tactile-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FBF4E6** | 3.49 → 4.88 | 5.43 → 5.96 |
| sg:skeuomorphism-tactile-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#241C15** | 3.91 → 4.96 | 5.69 → 6.07 |
| sg:skeuomorphism-tactile-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#241C15** | 3.49 → 4.94 | 5.43 → 6.01 |
| sg:skeuomorphism-tactile-01/green | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F4F4E4** | 3.91 → 4.94 | 5.69 → 6.03 |
| sg:skeuomorphism-tactile-01/green | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F4F4E4** | 3.49 → 4.81 | 5.43 → 5.88 |
| sg:memphis-postmodern-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:memphis-postmodern-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:memphis-postmodern-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#17141A** | 3.91 → 5.40 | 5.69 → 6.60 |
| sg:memphis-postmodern-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#17141A** | 3.49 → 5.37 | 5.43 → 6.53 |
| sg:memphis-postmodern-01/cyan | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:memphis-postmodern-01/cyan | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:frutiger-aero-glossy-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:frutiger-aero-glossy-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:frutiger-aero-glossy-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#06202E** | 3.91 → 4.95 | 5.69 → 6.06 |
| sg:frutiger-aero-glossy-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#06202E** | 3.49 → 4.93 | 5.43 → 6.00 |
| sg:frutiger-aero-glossy-01/meadow | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:frutiger-aero-glossy-01/meadow | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:retro70s-warm-01/default | primary | #C75D3A | #B14D2D → **#CF7456** | #FBF3E2 → **#000000** | 3.76 → 5.06 | 4.79 → 6.29 |
| sg:retro70s-warm-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FBF3E2** | 3.91 → 4.96 | 5.69 → 6.06 |
| sg:retro70s-warm-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FBF3E2** | 3.49 → 4.84 | 5.43 → 5.91 |
| sg:retro70s-warm-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#241A10** | 3.91 → 5.05 | 5.69 → 6.18 |
| sg:retro70s-warm-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#241A10** | 3.49 → 5.02 | 5.43 → 6.11 |
| sg:retro70s-warm-01/olive | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FCF5E4** | 3.91 → 5.04 | 5.69 → 6.16 |
| sg:retro70s-warm-01/olive | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FCF5E4** | 3.49 → 4.91 | 5.43 → 6.00 |
| sg:collage-scrapbook-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FBF6EA** | 3.91 → 5.08 | 5.69 → 6.21 |
| sg:collage-scrapbook-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FBF6EA** | 3.49 → 4.95 | 5.43 → 6.05 |
| sg:collage-scrapbook-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#2A241C** | 3.91 → 4.54 | 5.69 → 5.56 |
| sg:collage-scrapbook-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#2A241C** | 3.49 → 4.52 | 5.43 → 5.50 |
| sg:collage-scrapbook-01/botanical | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FBF7EC** | 3.91 → 5.12 | 5.69 → 6.25 |
| sg:collage-scrapbook-01/botanical | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FBF7EC** | 3.49 → 4.99 | 5.43 → 6.10 |
| sg:kawaii-pastel-01/default | primary | #FF7FB6 | #FB6AA8 | #FFFFFF → **#000000** | 2.34 → 8.96 | 2.72 → 7.73 |
| sg:kawaii-pastel-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:kawaii-pastel-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:kawaii-pastel-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#241B2E** | 3.91 → 4.89 | 5.69 → 5.98 |
| sg:kawaii-pastel-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#241B2E** | 3.49 → 4.86 | 5.43 → 5.92 |
| sg:kawaii-pastel-01/lavender | primary | #9B7DE8 | #8A6ADB | #FFFFFF → **#000000** | 3.23 → 6.49 | 4.07 → 5.17 |
| sg:kawaii-pastel-01/lavender | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:kawaii-pastel-01/lavender | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:artdeco-luxe-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0E1411** | 3.91 → 5.51 | 5.69 → 6.75 |
| sg:artdeco-luxe-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0E1411** | 3.49 → 5.49 | 5.43 → 6.68 |
| sg:artdeco-luxe-01/ivory | primary | #A8842F | #8F6E22 → **#B4954C** | #FBF6E9 → **#14201B** | 3.24 → 4.80 | 4.40 → 5.86 |
| sg:artdeco-luxe-01/ivory | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FBF6E9** | 3.91 → 5.08 | 5.69 → 6.20 |
| sg:artdeco-luxe-01/ivory | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FBF6E9** | 3.49 → 4.95 | 5.43 → 6.05 |
| sg:artdeco-luxe-01/jade | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0B1210** | 3.91 → 5.61 | 5.69 → 6.86 |
| sg:artdeco-luxe-01/jade | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0B1210** | 3.49 → 5.58 | 5.43 → 6.79 |
| sg:bento-modular-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:bento-modular-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:bento-modular-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#14161B** | 3.91 → 5.35 | 5.69 → 6.55 |
| sg:bento-modular-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#14161B** | 3.49 → 5.33 | 5.43 → 6.48 |
| sg:bento-modular-01/teal | primary | #0D9488 | #0F766E → **#2FA399** | #FFFFFF → **#000000** | 3.74 → 5.61 | 5.47 → 6.82 |
| sg:bento-modular-01/teal | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:bento-modular-01/teal | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:kinetic-typography-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0A0A0A** | 3.91 → 5.86 | 5.69 → 7.17 |
| sg:kinetic-typography-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0A0A0A** | 3.49 → 5.83 | 5.43 → 7.09 |
| sg:kinetic-typography-01/light | primary | #FF4D00 | #E64400 | #FFFFFF → **#0A0A0A** | 3.33 → 5.95 | 4.05 → 4.89 |
| sg:kinetic-typography-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FAFAFA** | 3.91 → 5.25 | 5.69 → 6.41 |
| sg:kinetic-typography-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FAFAFA** | 3.49 → 5.12 | 5.43 → 6.25 |
| sg:kinetic-typography-01/cyan | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0A0A0A** | 3.91 → 5.86 | 5.69 → 7.17 |
| sg:kinetic-typography-01/cyan | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0A0A0A** | 3.49 → 5.83 | 5.43 → 7.09 |
| sg:spatial-3d-01/default | primary | #3B82F6 | #2F6FE0 → **#5694F7** | #FFFFFF → **#0E1117** | 3.68 → 5.14 | 4.70 → 6.28 |
| sg:spatial-3d-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0E1117** | 3.91 → 5.59 | 5.69 → 6.84 |
| sg:spatial-3d-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0E1117** | 3.49 → 5.56 | 5.43 → 6.77 |
| sg:spatial-3d-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:spatial-3d-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:spatial-3d-01/violet | primary | #8B5CF6 | #7C3AED → **#9970F7** | #FFFFFF → **#000000** | 4.23 → 4.96 | 5.70 → 6.02 |
| sg:spatial-3d-01/violet | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#12101A** | 3.91 → 5.57 | 5.69 → 6.82 |
| sg:spatial-3d-01/violet | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#12101A** | 3.49 → 5.54 | 5.43 → 6.75 |
| sg:humanist-imperfect-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FBF7EF** | 3.91 → 5.13 | 5.69 → 6.26 |
| sg:humanist-imperfect-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FBF7EF** | 3.49 → 5.00 | 5.43 → 6.11 |
| sg:humanist-imperfect-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#211C18** | 3.91 → 4.99 | 5.69 → 6.11 |
| sg:humanist-imperfect-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#211C18** | 3.49 → 4.97 | 5.43 → 6.05 |
| sg:humanist-imperfect-01/olive | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F7F6EE** | 3.91 → 5.06 | 5.69 → 6.17 |
| sg:humanist-imperfect-01/olive | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F7F6EE** | 3.49 → 4.93 | 5.43 → 6.02 |
| sg:tactile-texture-01/default | primary | #FF6FA5 | #FF5896 → **#FF86B3** | #FFFFFF → **#3A2E33** | 2.60 → 4.99 | 2.96 → 5.75 |
| sg:tactile-texture-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:tactile-texture-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:tactile-texture-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#241B20** | 3.91 → 4.96 | 5.69 → 6.07 |
| sg:tactile-texture-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#241B20** | 3.49 → 4.93 | 5.43 → 6.01 |
| sg:tactile-texture-01/sky | primary | #3B92E8 | #2B80D6 | #FFFFFF → **#000000** | 3.25 → 6.46 | 4.07 → 5.16 |
| sg:tactile-texture-01/sky | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:tactile-texture-01/sky | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:risograph-print-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FAF7EF** | 3.91 → 5.12 | 5.69 → 6.25 |
| sg:risograph-print-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FAF7EF** | 3.49 → 4.99 | 5.43 → 6.10 |
| sg:risograph-print-01/dark | primary | #4E6ACB | #6580D8 → **#455DB3** | #FFFFFF | 4.94 → 4.94 | 3.73 → 6.05 |
| sg:risograph-print-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#241A33** | 3.91 → 4.89 | 5.69 → 5.98 |
| sg:risograph-print-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#241A33** | 3.49 → 4.86 | 5.43 → 5.92 |
| sg:risograph-print-01/fluoro | primary | #EC008C | #CE0079 → **#F13DA8** | #FFFFFF → **#000000** | 4.25 → 4.95 | 5.38 → 5.97 |
| sg:risograph-print-01/fluoro | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FAF7EF** | 3.91 → 5.12 | 5.69 → 6.25 |
| sg:risograph-print-01/fluoro | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FAF7EF** | 3.49 → 4.99 | 5.43 → 6.10 |
| sg:blueprint-technical-01/default | success | #079455 → **#6ABF99** | #067647 → **#8BCDAF** | #FFFFFF → **#0B3D91** | 3.91 → 4.56 | 5.69 → 5.48 |
| sg:blueprint-technical-01/default | warning | #DC6803 → **#E99E5E** | #B54708 → **#EEB585** | #FFFFFF → **#0B3D91** | 3.49 → 4.55 | 5.43 → 5.54 |
| sg:blueprint-technical-01/whiteprint | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F3EFE4** | 3.91 → 4.77 | 5.69 → 5.83 |
| sg:blueprint-technical-01/whiteprint | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F3EFE4** | 3.49 → 4.65 | 5.43 → 5.68 |
| sg:blueprint-technical-01/cyan | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#12161C** | 3.91 → 5.37 | 5.69 → 6.57 |
| sg:blueprint-technical-01/cyan | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#12161C** | 3.49 → 5.34 | 5.43 → 6.50 |
| sg:grainy-blur-dreamy-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FFFDFA** | 3.91 → 5.40 | 5.69 → 6.59 |
| sg:grainy-blur-dreamy-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FFFDFA** | 3.49 → 5.26 | 5.43 → 6.43 |
| sg:grainy-blur-dreamy-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#14121F** | 3.91 → 5.47 | 5.69 → 6.69 |
| sg:grainy-blur-dreamy-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#14121F** | 3.49 → 5.44 | 5.43 → 6.62 |
| sg:grainy-blur-dreamy-01/lavender | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FCFBFF** | 3.91 → 5.32 | 5.69 → 6.50 |
| sg:grainy-blur-dreamy-01/lavender | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FCFBFF** | 3.49 → 5.18 | 5.43 → 6.33 |
| sg:gothic-medieval-digital-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0B0A0C** | 3.91 → 5.84 | 5.69 → 7.15 |
| sg:gothic-medieval-digital-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0B0A0C** | 3.49 → 5.81 | 5.43 → 7.08 |
| sg:gothic-medieval-digital-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F2EBDD** | 3.91 → 4.62 | 5.69 → 5.64 |
| sg:gothic-medieval-digital-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F2EBDD** | 3.49 → 4.50 | 5.43 → 5.50 |
| sg:gothic-medieval-digital-01/amethyst | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0C0A12** | 3.91 → 5.82 | 5.69 → 7.12 |
| sg:gothic-medieval-digital-01/amethyst | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0C0A12** | 3.49 → 5.79 | 5.43 → 7.05 |
| sg:glitch-distortion-01/default | primary | #FF00C8 | #E600B4 | #FFFFFF → **#0A0A0E** | 3.45 → 5.73 | 4.18 → 4.73 |
| sg:glitch-distortion-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0A0A0E** | 3.91 → 5.85 | 5.69 → 7.15 |
| sg:glitch-distortion-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0A0A0E** | 3.49 → 5.82 | 5.43 → 7.08 |
| sg:glitch-distortion-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F4F4F7** | 3.91 → 4.99 | 5.69 → 6.10 |
| sg:glitch-distortion-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F4F4F7** | 3.49 → 4.87 | 5.43 → 5.94 |
| sg:glitch-distortion-01/cyan | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#05090C** | 3.91 → 5.91 | 5.69 → 7.23 |
| sg:glitch-distortion-01/cyan | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#05090C** | 3.49 → 5.88 | 5.43 → 7.16 |
| sg:organic-fluid-blob-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:organic-fluid-blob-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:organic-fluid-blob-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#14101F** | 3.91 → 5.53 | 5.69 → 6.77 |
| sg:organic-fluid-blob-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#14101F** | 3.49 → 5.50 | 5.43 → 6.70 |
| sg:organic-fluid-blob-01/aqua | primary | #0891B2 | #0E7490 → **#2BA0BD** | #FFFFFF → **#000000** | 3.68 → 5.70 | 5.36 → 6.87 |
| sg:organic-fluid-blob-01/aqua | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:organic-fluid-blob-01/aqua | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:radiant-glow-dark-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0A0A0C** | 3.91 → 5.85 | 5.69 → 7.16 |
| sg:radiant-glow-dark-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0A0A0C** | 3.49 → 5.82 | 5.43 → 7.09 |
| sg:radiant-glow-dark-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:radiant-glow-dark-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:radiant-glow-dark-01/cyan | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#05080C** | 3.91 → 5.94 | 5.69 → 7.26 |
| sg:radiant-glow-dark-01/cyan | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#05080C** | 3.49 → 5.91 | 5.43 → 7.19 |
| sg:halftone-dot-print-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:halftone-dot-print-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:halftone-dot-print-01/dark | primary | #EC008C | #FF3DA6 | #FFFFFF → **#000000** | 4.25 → 4.95 | 3.25 → 6.47 |
| sg:halftone-dot-print-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#14110D** | 3.91 → 5.57 | 5.69 → 6.81 |
| sg:halftone-dot-print-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#14110D** | 3.49 → 5.54 | 5.43 → 6.74 |
| sg:halftone-dot-print-01/cyan | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:halftone-dot-print-01/cyan | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:ukiyoe-woodblock-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FBF8F0** | 3.91 → 5.16 | 5.69 → 6.31 |
| sg:ukiyoe-woodblock-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FBF8F0** | 3.49 → 5.03 | 5.43 → 6.15 |
| sg:ukiyoe-woodblock-01/night | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#1F1B16** | 3.91 → 5.06 | 5.69 → 6.20 |
| sg:ukiyoe-woodblock-01/night | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#1F1B16** | 3.49 → 5.04 | 5.43 → 6.13 |
| sg:ukiyoe-woodblock-01/beni | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FCF8EF** | 3.91 → 5.17 | 5.69 → 6.31 |
| sg:ukiyoe-woodblock-01/beni | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FCF8EF** | 3.49 → 5.04 | 5.43 → 6.16 |
| sg:punk-grunge-graffiti-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F4F2EC** | 3.91 → 4.90 | 5.69 → 5.98 |
| sg:punk-grunge-graffiti-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F4F2EC** | 3.49 → 4.77 | 5.43 → 5.83 |
| sg:punk-grunge-graffiti-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#14110F** | 3.91 → 5.56 | 5.69 → 6.81 |
| sg:punk-grunge-graffiti-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#14110F** | 3.49 → 5.53 | 5.43 → 6.74 |
| sg:punk-grunge-graffiti-01/riot | primary | #FF2D78 | #E01F63 → **#FF5B96** | #14110F | 5.28 → 5.28 | 4.07 → 6.44 |
| sg:punk-grunge-graffiti-01/riot | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:punk-grunge-graffiti-01/riot | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:ai-surreal-gradient3d-01/default | primary | #8B5CF6 | #7C3AED → **#9970F7** | #FFFFFF → **#0A0B14** | 4.23 → 4.63 | 5.70 → 5.62 |
| sg:ai-surreal-gradient3d-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0A0B14** | 3.91 → 5.80 | 5.69 → 7.10 |
| sg:ai-surreal-gradient3d-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0A0B14** | 3.49 → 5.77 | 5.43 → 7.03 |
| sg:ai-surreal-gradient3d-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F4F2FB** | 3.91 → 4.94 | 5.69 → 6.04 |
| sg:ai-surreal-gradient3d-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F4F2FB** | 3.49 → 4.82 | 5.43 → 5.89 |
| sg:ai-surreal-gradient3d-01/magenta | primary | #EC4899 | #DB2777 → **#EF69AB** | #FFFFFF → **#0E0916** | 3.53 → 5.57 | 4.60 → 6.81 |
| sg:ai-surreal-gradient3d-01/magenta | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0E0916** | 3.91 → 5.81 | 5.69 → 7.11 |
| sg:ai-surreal-gradient3d-01/magenta | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0E0916** | 3.49 → 5.78 | 5.43 → 7.04 |
| sg:shattered-glass-cinematic-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0B0D12** | 3.91 → 5.75 | 5.69 → 7.03 |
| sg:shattered-glass-cinematic-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0B0D12** | 3.49 → 5.72 | 5.43 → 6.96 |
| sg:shattered-glass-cinematic-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:shattered-glass-cinematic-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:shattered-glass-cinematic-01/rose | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#100A11** | 3.91 → 5.79 | 5.69 → 7.08 |
| sg:shattered-glass-cinematic-01/rose | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#100A11** | 3.49 → 5.76 | 5.43 → 7.01 |
| sg:pixel-art-retro-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#10121A** | 3.91 → 5.53 | 5.69 → 6.77 |
| sg:pixel-art-retro-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#10121A** | 3.49 → 5.50 | 5.43 → 6.70 |
| sg:pixel-art-retro-01/arcade-paper | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F4F1E8** | 3.91 → 4.85 | 5.69 → 5.93 |
| sg:pixel-art-retro-01/arcade-paper | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F4F1E8** | 3.49 → 4.73 | 5.43 → 5.78 |
| sg:pixel-art-retro-01/synthwave | primary | #FF3DAE | #E62698 | #FFFFFF → **#17101E** | 3.22 → 5.78 | 4.12 → 4.51 |
| sg:pixel-art-retro-01/synthwave | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#17101E** | 3.91 → 5.50 | 5.69 → 6.73 |
| sg:pixel-art-retro-01/synthwave | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#17101E** | 3.49 → 5.47 | 5.43 → 6.66 |
| sg:halftone-glitch-colorsep-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0E0E10** | 3.91 → 5.70 | 5.69 → 6.98 |
| sg:halftone-glitch-colorsep-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0E0E10** | 3.49 → 5.68 | 5.43 → 6.91 |
| sg:halftone-glitch-colorsep-01/paper | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F4F1E9** | 3.91 → 4.86 | 5.69 → 5.93 |
| sg:halftone-glitch-colorsep-01/paper | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F4F1E9** | 3.49 → 4.73 | 5.43 → 5.78 |
| sg:halftone-glitch-colorsep-01/cyan | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#04141B** | 3.91 → 5.54 | 5.69 → 6.78 |
| sg:halftone-glitch-colorsep-01/cyan | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#04141B** | 3.49 → 5.51 | 5.43 → 6.71 |
| sg:mixed-media-collage-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FCFAF5** | 3.91 → 5.25 | 5.69 → 6.42 |
| sg:mixed-media-collage-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FCFAF5** | 3.49 → 5.12 | 5.43 → 6.26 |
| sg:mixed-media-collage-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#1C1915** | 3.91 → 5.18 | 5.69 → 6.34 |
| sg:mixed-media-collage-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#1C1915** | 3.49 → 5.15 | 5.43 → 6.27 |
| sg:mixed-media-collage-01/cobalt | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FBFAF6** | 3.91 → 5.25 | 5.69 → 6.41 |
| sg:mixed-media-collage-01/cobalt | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FBFAF6** | 3.49 → 5.11 | 5.43 → 6.25 |
| sg:photo-type-editorial-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:photo-type-editorial-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:photo-type-editorial-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#141210** | 3.91 → 5.53 | 5.69 → 6.76 |
| sg:photo-type-editorial-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#141210** | 3.49 → 5.50 | 5.43 → 6.69 |
| sg:photo-type-editorial-01/cobalt | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:photo-type-editorial-01/cobalt | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:op-art-kinetic-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:op-art-kinetic-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:op-art-kinetic-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0B0B0B** | 3.91 → 5.82 | 5.69 → 7.12 |
| sg:op-art-kinetic-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0B0B0B** | 3.49 → 5.79 | 5.43 → 7.05 |
| sg:op-art-kinetic-01/scarlet | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:op-art-kinetic-01/scarlet | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:warped-checkerboard-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:warped-checkerboard-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:warped-checkerboard-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#1A0A0E** | 3.91 → 5.68 | 5.69 → 6.95 |
| sg:warped-checkerboard-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#1A0A0E** | 3.49 → 5.65 | 5.43 → 6.88 |
| sg:warped-checkerboard-01/cobalt | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:warped-checkerboard-01/cobalt | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:iridescent-chrome-01/default | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0E0F13** | 3.91 → 5.67 | 5.69 → 6.93 |
| sg:iridescent-chrome-01/default | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0E0F13** | 3.49 → 5.64 | 5.43 → 6.86 |
| sg:iridescent-chrome-01/light | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F4F2F8** | 3.91 → 4.93 | 5.69 → 6.02 |
| sg:iridescent-chrome-01/light | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F4F2F8** | 3.49 → 4.81 | 5.43 → 5.87 |
| sg:iridescent-chrome-01/cyan | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#0B0F12** | 3.91 → 5.69 | 5.69 → 6.97 |
| sg:iridescent-chrome-01/cyan | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#0B0F12** | 3.49 → 5.66 | 5.43 → 6.89 |
| sg:romantic-botanical-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:romantic-botanical-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:romantic-botanical-01/night | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#1E1A22** | 3.91 → 5.07 | 5.69 → 6.20 |
| sg:romantic-botanical-01/night | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#1E1A22** | 3.49 → 5.04 | 5.43 → 6.14 |
| sg:romantic-botanical-01/sage | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:romantic-botanical-01/sage | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:heritage-folk-ornament-01/default | primary | #D24E2E | #C0452A → **#D76347** | #FFFFFF → **#000000** | 4.31 → 4.87 | 5.09 → 5.77 |
| sg:heritage-folk-ornament-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#FBF3E4** | 3.91 → 4.97 | 5.69 → 6.07 |
| sg:heritage-folk-ornament-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#FBF3E4** | 3.49 → 4.84 | 5.43 → 5.92 |
| sg:heritage-folk-ornament-01/night | primary | #E86B47 | #F07E5C | #FFFFFF → **#1F1A17** | 3.17 → 5.44 | 2.68 → 6.44 |
| sg:heritage-folk-ornament-01/night | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#1F1A17** | 3.91 → 5.10 | 5.69 → 6.24 |
| sg:heritage-folk-ornament-01/night | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#1F1A17** | 3.49 → 5.07 | 5.43 → 6.17 |
| sg:heritage-folk-ornament-01/pine | primary | #0E8C7F | #0B7A6E → **#2B9A8E** | #FFFFFF → **#000000** | 4.14 → 5.08 | 5.22 → 6.12 |
| sg:heritage-folk-ornament-01/pine | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF → **#F4F7F5** | 3.91 → 5.08 | 5.69 → 6.21 |
| sg:heritage-folk-ornament-01/pine | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF → **#F4F7F5** | 3.49 → 4.95 | 5.43 → 6.05 |
| sg:naive-doodle-01/default | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:naive-doodle-01/default | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
| sg:naive-doodle-01/dark | success | #079455 → **#209F66** | #067647 → **#44AE7E** | #FFFFFF → **#1F2430** | 3.91 → 4.59 | 5.69 → 5.62 |
| sg:naive-doodle-01/dark | warning | #DC6803 → **#DD6B08** | #B54708 → **#E28330** | #FFFFFF → **#1F2430** | 3.49 → 4.57 | 5.43 → 5.56 |
| sg:naive-doodle-01/blue | success | #079455 → **#067946** | #067647 → **#056A3E** | #FFFFFF | 3.91 → 5.48 | 5.69 → 6.69 |
| sg:naive-doodle-01/blue | warning | #DC6803 → **#AC5102** | #B54708 → **#974702** | #FFFFFF | 3.49 → 5.34 | 5.43 → 6.53 |
