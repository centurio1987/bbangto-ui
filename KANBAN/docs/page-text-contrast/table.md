# 화면 위 글자 대비 — 새 토큰 값 표 (KAN-093 S4)

`compute.mts` 가 만든 표다. 값의 정본은 `values.json` 이고, 이 문서는 그 가운데 바뀐 칸만 사람이 읽게 옮긴다.

- 벌 수: 232 (core 기본 셋 3 · foundations 확장 76 · 스타일 가이드 색 스킴 153)
- 고치기 전 4.5 아래였던 줄(버튼 종류 × 색 × 상태 × 바탕): 5040
- 칸마다 둔 text: 419 (primary 136 · error 96 · success 92 · warning 95)
- 스타일 가이드 상태색 text 기본값을 받는 칸: 259 · 기본값에서 빼고 파일에서 덮어쓰는 칸: 49
- subtle 을 바꾼 칸: 208 (기본값 193 · 기본값을 바탕에서 떼어 파일에서 덮어씀 8 · 파일 4 · core dark 3) · 바뀐 subtle 과 화면 바탕 사이 최저 대비 1.05
- 고친 뒤 4.5 아래로 남은 줄: 0

## 스타일 가이드 상태색 기본값

| 화면 · 벌 | base | text 기본값 | 옮긴 정도 | 색 스킴 수 |
|---|---|---|---|---|
| 어두운 화면 · error | #D92D20 | #E77D75 | 38% | 64 |
| 어두운 화면 · success:darkText | #209F66 | #5EBA91 | 28% | 65 |
| 어두운 화면 · warning:darkText | #DD6B08 | #E7944D | 28% | 64 |
| 밝은 화면 · error | #D92D20 | #C8291D | 8% | 83 |
| 밝은 화면 · success:lightText | #067946 | 없음(base 통과) | 0% | 83 |
| 밝은 화면 · warning:lightText | #AC5102 | 없음(base 통과) | 0% | 83 |

어두운 화면용 subtle 기본값: error #56231F · success #1F4534 · warning #573517 (base 를 #1E1E1E 에 30% 섞음).

## 벌마다 바뀐 칸

| 벌 | 색 | 키 | 앞 | 뒤 | 까닭 |
|---|---|---|---|---|---|
| core:light | primary | text | (없음 — base #4E6CA8) | #40598A | 칸마다 |
| core:light | error | text | (없음 — base #A84B4B) | #9B4545 | 칸마다 |
| core:light | warning | text | (없음 — base #D8A33F) | #795B23 | 칸마다 |
| core:dark | primary | text | (없음 — base #68a4ff) | #77ADFF | 칸마다 |
| core:dark | error | subtle | #A84B4B | #603D3B | core dark 화면 바탕에 base 30%(검토 1) |
| core:dark | error | text | (없음 — base #ff8c8c) | #FF9898 | 칸마다 |
| core:dark | success | subtle | #3E6B4F | #2A5836 | core dark 화면 바탕에 base 30%(검토 1) |
| core:dark | warning | subtle | #8A6313 | #604D32 | core dark 화면 바탕에 base 30%(검토 1) |
| foundations:amber-dark | error | text | (없음 — base #f6465d) | #F8677A | 칸마다 |
| foundations:amber-light | primary | text | (없음 — base #fcd535) | #836F1C | 칸마다 |
| foundations:amber-light | error | text | (없음 — base #d43c50) | #C7384B | 칸마다 |
| foundations:amber-light | success | text | (없음 — base #098655) | #098152 | 칸마다 |
| foundations:amber-light | warning | text | (없음 — base #fcd535) | #836F1C | 칸마다 |
| foundations:acid-mint | primary | text | (없음 — base #FA2C2C) | #C32222 | 칸마다 |
| foundations:acid-mint | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:acid-mint | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:acid-mint | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:arctic-white | primary | text | (없음 — base #CC0000) | #C80000 | 칸마다 |
| foundations:arctic-white | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:arctic-white | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:arctic-white | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:aubergine | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:aubergine | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:aubergine | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:aurora-yellow | primary | text | (없음 — base #EFDF00) | #787000 | 칸마다 |
| foundations:aurora-yellow | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:aurora-yellow | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:aurora-yellow | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:azure-clean | primary | text | (없음 — base #0096D6) | #006F9E | 칸마다 |
| foundations:azure-clean | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:azure-clean | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:azure-clean | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:bavarian | primary | text | (없음 — base #1C69D4) | #1A63C7 | 칸마다 |
| foundations:bavarian | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:bavarian | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:bavarian | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:blueprint | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:blueprint | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:blueprint | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:broadsheet | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:broadsheet | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:broadsheet | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:carbon-night | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:carbon-night | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:carbon-night | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:carbon | primary | text | (없음 — base #0F62FE) | #0E5AEA | 칸마다 |
| foundations:carbon | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:carbon | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:carbon | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:catalog-red | primary | text | (없음 — base #007DB8) | #006EA2 | 칸마다 |
| foundations:catalog-red | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:catalog-red | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:catalog-red | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:celluloid | primary | text | (없음 — base #00D1B2) | #007967 | 칸마다 |
| foundations:celluloid | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:celluloid | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:celluloid | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:charcoal-warm | primary | text | (없음 — base #01A4FF) | #016CA8 | 칸마다 |
| foundations:charcoal-warm | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:charcoal-warm | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:charcoal-warm | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:cobalt | primary | text | (없음 — base #0052FF) | #0050FA | 칸마다 |
| foundations:cobalt | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:cobalt | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:cobalt | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:code-dark | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:code-dark | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:code-dark | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:code-ivory | primary | text | (없음 — base #2563EB) | #235DDD | 칸마다 |
| foundations:code-ivory | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:code-ivory | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:code-ivory | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:commerce-noir | primary | text | (없음 — base #96BF48) | #5A732B | 칸마다 |
| foundations:commerce-noir | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:commerce-noir | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:commerce-noir | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:coral | primary | text | (없음 — base #FF5A5F) | #B33F43 | 칸마다 |
| foundations:coral | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:coral | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:coral | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:cosmonaut | primary | text | (없음 — base #FFFFFF) | #707070 | 칸마다 |
| foundations:cosmonaut | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:cosmonaut | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:cosmonaut | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:cream-bloom | primary | text | (없음 — base #7C3AED) | #7A39E8 | 칸마다 |
| foundations:cream-bloom | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:cream-bloom | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:cream-bloom | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:dark-chrome | primary | text | (없음 — base #FF6363) | #B34545 | 칸마다 |
| foundations:dark-chrome | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:dark-chrome | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:dark-chrome | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:editorial-dark | primary | text | (없음 — base #F03E2F) | #C03226 | 칸마다 |
| foundations:editorial-dark | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:editorial-dark | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:editorial-dark | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:electric-void | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:electric-void | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:electric-void | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:ember-cream | primary | text | (없음 — base #2563EB) | #235DDD | 칸마다 |
| foundations:ember-cream | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:ember-cream | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:ember-cream | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:forest-cream | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:forest-cream | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:forest-cream | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:glacial | primary | text | (없음 — base #0071E3) | #0063C8 | 칸마다 |
| foundations:glacial | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:glacial | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:glacial | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:gold-rush | primary | text | (없음 — base #F3BA2F) | #88681A | 칸마다 |
| foundations:gold-rush | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:gold-rush | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:gold-rush | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:gradient-violet | primary | text | (없음 — base #635BFF) | #5750E0 | 칸마다 |
| foundations:gradient-violet | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:gradient-violet | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:gradient-violet | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:grand-noir | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:grand-noir | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:grand-noir | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:graphite | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:graphite | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:graphite | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:honey-cream | primary | text | (없음 — base #F54E00) | #BA3B00 | 칸마다 |
| foundations:honey-cream | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:honey-cream | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:honey-cream | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:indigo-night | primary | text | (없음 — base #0666EB) | #065ED8 | 칸마다 |
| foundations:indigo-night | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:indigo-night | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:indigo-night | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:iron | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:iron | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:iron | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:ivory-loft | primary | text | (없음 — base #2D7FF9) | #2466C7 | 칸마다 |
| foundations:ivory-loft | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:ivory-loft | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:ivory-loft | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:jade-leaf | primary | text | (없음 — base #00ED64) | #007B34 | 칸마다 |
| foundations:jade-leaf | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:jade-leaf | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:jade-leaf | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:jungle-night | primary | text | (없음 — base #1DB954) | #137A37 | 칸마다 |
| foundations:jungle-night | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:jungle-night | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:jungle-night | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:lime | primary | text | (없음 — base #9FE870) | #53793A | 칸마다 |
| foundations:lime | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:lime | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:lime | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:magazine-light | primary | text | (없음 — base #F6F600) | #767600 | 칸마다 |
| foundations:magazine-light | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:magazine-light | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:magazine-light | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:midnight-indigo | primary | text | (없음 — base #5E6AD2) | #555FBD | 칸마다 |
| foundations:midnight-indigo | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:midnight-indigo | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:midnight-indigo | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:midnight-ink | primary | text | (없음 — base #F5A623) | #936415 | 칸마다 |
| foundations:midnight-ink | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:midnight-ink | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:midnight-ink | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:mint-code | primary | text | (없음 — base #3ECF8E) | #247852 | 칸마다 |
| foundations:mint-code | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:mint-code | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:mint-code | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:moss-clean | primary | text | (없음 — base #16A34A) | #107937 | 칸마다 |
| foundations:moss-clean | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:moss-clean | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:moss-clean | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:motion-dark | primary | text | (없음 — base #0055FF) | #0053FA | 칸마다 |
| foundations:motion-dark | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:motion-dark | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:motion-dark | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:navy-dark | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:navy-dark | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:navy-dark | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:neon-yellow | primary | text | (없음 — base #FAFF69) | #737530 | 칸마다 |
| foundations:neon-yellow | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:neon-yellow | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:neon-yellow | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:obsidian-gold | primary | text | (없음 — base #DAA520) | #876614 | 칸마다 |
| foundations:obsidian-gold | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:obsidian-gold | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:obsidian-gold | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:obsidian-violet | primary | text | (없음 — base #7B5EA7) | #765AA0 | 칸마다 |
| foundations:obsidian-violet | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:obsidian-violet | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:obsidian-violet | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:onyx | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:onyx | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:onyx | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:oxide-green | primary | text | (없음 — base #76B900) | #4C7600 | 칸마다 |
| foundations:oxide-green | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:oxide-green | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:oxide-green | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:periwinkle-retro | primary | text | (없음 — base #E4000F) | #C9000D | 칸마다 |
| foundations:periwinkle-retro | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:periwinkle-retro | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:periwinkle-retro | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:pitch | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:pitch | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:pitch | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:precision | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:precision | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:precision | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:prism | primary | text | (없음 — base #F24E1E) | #B83B17 | 칸마다 |
| foundations:prism | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:prism | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:prism | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:race-night | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:race-night | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:race-night | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:raspberry | primary | text | (없음 — base #E60023) | #CA001F | 칸마다 |
| foundations:raspberry | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:raspberry | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:raspberry | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:scarlet-noir | primary | text | (없음 — base #DC0000) | #CA0000 | 칸마다 |
| foundations:scarlet-noir | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:scarlet-noir | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:scarlet-noir | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:serenity | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:serenity | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:serenity | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:signal-red | primary | text | (없음 — base #E60000) | #CA0000 | 칸마다 |
| foundations:signal-red | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:signal-red | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:signal-red | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:social-blue | primary | text | (없음 — base #0081FB) | #0067C9 | 칸마다 |
| foundations:social-blue | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:social-blue | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:social-blue | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:stark-white | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:stark-white | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:stark-white | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:sunflower | primary | text | (없음 — base #FFD02F) | #856C18 | 칸마다 |
| foundations:sunflower | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:sunflower | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:sunflower | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:sunset | primary | text | (없음 — base #FF7000) | #AD4C00 | 칸마다 |
| foundations:sunset | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:sunset | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:sunset | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:tangerine | primary | text | (없음 — base #FF4A00) | #BD3700 | 칸마다 |
| foundations:tangerine | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:tangerine | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:tangerine | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:terminal | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:terminal | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:terminal | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:terracotta | primary | text | (없음 — base #D4734A) | #9D5537 | 칸마다 |
| foundations:terracotta | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:terracotta | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:terracotta | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:urban-mono | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:urban-mono | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:urban-mono | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:violet-depth | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:violet-depth | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:violet-depth | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:void | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:void | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:void | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:volt-emerald | primary | text | (없음 — base #F59E0B) | #935F07 | 칸마다 |
| foundations:volt-emerald | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:volt-emerald | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:volt-emerald | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:warm-canvas | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:warm-canvas | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:warm-canvas | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:warm-ivory | primary | text | (없음 — base #EB001B) | #CA0017 | 칸마다 |
| foundations:warm-ivory | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:warm-ivory | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:warm-ivory | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:warm-linen | primary | text | (없음 — base #1F8EFA) | #1769B9 | 칸마다 |
| foundations:warm-linen | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:warm-linen | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:warm-linen | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:warm-parchment | primary | text | (없음 — base #FF6B6B) | #AD4949 | 칸마다 |
| foundations:warm-parchment | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:warm-parchment | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:warm-parchment | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| foundations:web-blue | primary | text | (없음 — base #146EF5) | #1261D8 | 칸마다 |
| foundations:web-blue | error | text | (없음 — base #DC2626) | #CA2323 | 칸마다 |
| foundations:web-blue | success | text | (없음 — base #12863D) | #11813B | 칸마다 |
| foundations:web-blue | warning | text | (없음 — base #B26205) | #A75C05 | 칸마다 |
| sg:neobrutalism-editorial-01/default | error | text | (없음 — base #C0392B) | #B13428 | 칸마다 |
| sg:neobrutalism-editorial-01/default | success | text | (없음 — base #587547) | #465E39 | 칸마다 |
| sg:neobrutalism-editorial-01/default | warning | text | (없음 — base #8C6608) | #6D5006 | 칸마다 |
| sg:neobrutalism-editorial-01/midnight | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:neobrutalism-editorial-01/midnight | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:glassmorphism-aurora-01/default | primary | text | (없음 — base #7C5CFF) | #BEAEFF | 칸마다 |
| sg:glassmorphism-aurora-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:glassmorphism-aurora-01/default | error | text | (없음 — base #D92D20) | #EB928B | 기본값에서 뺀 칸 |
| sg:glassmorphism-aurora-01/default | success | subtle | #DCFAE6 | #234938 | 기본값을 바탕에서 뗌 |
| sg:glassmorphism-aurora-01/default | success | text | (없음 — base #209F66) | #67BE97 | 기본값에서 뺀 칸 |
| sg:glassmorphism-aurora-01/default | warning | subtle | #FEF0C7 | #5E3D20 | 기본값을 바탕에서 뗌 |
| sg:glassmorphism-aurora-01/default | warning | text | (없음 — base #DD6B08) | #EAA366 | 기본값에서 뺀 칸 |
| sg:glassmorphism-aurora-01/light | primary | text | (없음 — base #6B4AF0) | #6546E2 | 칸마다 |
| sg:glassmorphism-aurora-01/jade | primary | text | (없음 — base #2DD4A8) | #89E7CE | 칸마다 |
| sg:glassmorphism-aurora-01/jade | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:glassmorphism-aurora-01/jade | error | text | (없음 — base #D92D20) | #EEA39D | 기본값에서 뺀 칸 |
| sg:glassmorphism-aurora-01/jade | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:glassmorphism-aurora-01/jade | success | text | (없음 — base #209F66) | #7EC7A6 | 기본값에서 뺀 칸 |
| sg:glassmorphism-aurora-01/jade | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:glassmorphism-aurora-01/jade | warning | text | (없음 — base #DD6B08) | #EBA970 | 기본값에서 뺀 칸 |
| sg:neumorphism-soft-01/default | primary | text | (없음 — base #5B8DEF) | #4063A7 | 칸마다 |
| sg:neumorphism-soft-01/default | success | text | (없음 — base #067946) | #067745 | 기본값에서 뺀 칸 |
| sg:neumorphism-soft-01/default | warning | text | (없음 — base #AC5102) | #A94F02 | 기본값에서 뺀 칸 |
| sg:neumorphism-soft-01/dark | primary | text | (없음 — base #7FA9F5) | #8CB2F6 | 칸마다 |
| sg:neumorphism-soft-01/dark | error | subtle | #FEE4E2 | #592723 | 기본값을 바탕에서 뗌 |
| sg:neumorphism-soft-01/dark | error | text | (없음 — base #D92D20) | #E88179 | 기본값에서 뺀 칸 |
| sg:neumorphism-soft-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:neumorphism-soft-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:neumorphism-soft-01/sage | primary | text | (없음 — base #6FA368) | #496C45 | 칸마다 |
| sg:neumorphism-soft-01/sage | warning | text | (없음 — base #AC5102) | #A94F02 | 기본값에서 뺀 칸 |
| sg:flat-material-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:flat-material-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:flat-material-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:minimal-saas-01/dark | primary | text | (없음 — base #818CF8) | #939CF9 | 칸마다 |
| sg:minimal-saas-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:minimal-saas-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:minimal-saas-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:swiss-international-01/default | primary | subtle | #E2231A | #DBDBDB | 그 화면 바탕에 base 15% |
| sg:swiss-international-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:swiss-international-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:swiss-international-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:swiss-international-01/blue | primary | subtle | #0057B8 | #DBDBDB | 그 화면 바탕에 base 15% |
| sg:terminal-mono-01/light | primary | text | (없음 — base #1A7F37) | #187533 | 칸마다 |
| sg:terminal-mono-01/amber | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:terminal-mono-01/amber | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:terminal-mono-01/amber | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:claymorphism-playful-01/default | primary | text | (없음 — base #7C6CF0) | #5C50B2 | 칸마다 |
| sg:claymorphism-playful-01/default | warning | text | (없음 — base #AC5102) | #A94F02 | 기본값에서 뺀 칸 |
| sg:claymorphism-playful-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:claymorphism-playful-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:claymorphism-playful-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:claymorphism-playful-01/candy | primary | text | (없음 — base #FF6FA5) | #9E4566 | 칸마다 |
| sg:editorial-magazine-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:editorial-magazine-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:editorial-magazine-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:bauhaus-geometric-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:bauhaus-geometric-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:bauhaus-geometric-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:bauhaus-geometric-01/red | primary | text | (없음 — base #E63946) | #B32C37 | 칸마다 |
| sg:y2k-futurism-01/default | primary | text | (없음 — base #FF4FD8) | #992F82 | 칸마다 |
| sg:y2k-futurism-01/default | error | text | (없음 — base #D92D20) | #BF281C | 기본값에서 뺀 칸 |
| sg:y2k-futurism-01/default | success | text | (없음 — base #067946) | #067443 | 기본값에서 뺀 칸 |
| sg:y2k-futurism-01/default | warning | text | (없음 — base #AC5102) | #A24C02 | 기본값에서 뺀 칸 |
| sg:y2k-futurism-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:y2k-futurism-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:y2k-futurism-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:y2k-futurism-01/cyan | primary | text | (없음 — base #4FE0FF) | #246775 | 칸마다 |
| sg:y2k-futurism-01/cyan | error | text | (없음 — base #D92D20) | #BF281C | 기본값에서 뺀 칸 |
| sg:y2k-futurism-01/cyan | success | text | (없음 — base #067946) | #067443 | 기본값에서 뺀 칸 |
| sg:y2k-futurism-01/cyan | warning | text | (없음 — base #AC5102) | #A24C02 | 기본값에서 뺀 칸 |
| sg:vaporwave-synth-01/default | primary | text | (없음 — base #FF6AD5) | #FF76D8 | 칸마다 |
| sg:vaporwave-synth-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:vaporwave-synth-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:vaporwave-synth-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:vaporwave-synth-01/light | primary | text | (없음 — base #D81B9A) | #B51781 | 칸마다 |
| sg:vaporwave-synth-01/cyan | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:vaporwave-synth-01/cyan | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:vaporwave-synth-01/cyan | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:maximalism-dopamine-01/default | primary | text | (없음 — base #FF2E97) | #B8216D | 칸마다 |
| sg:maximalism-dopamine-01/dark | primary | text | (없음 — base #FF4FA8) | #FF56AB | 칸마다 |
| sg:maximalism-dopamine-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:maximalism-dopamine-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:maximalism-dopamine-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:maximalism-dopamine-01/voltage | primary | text | (없음 — base #7A4DFF) | #6641D6 | 칸마다 |
| sg:cyberpunk-hud-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:cyberpunk-hud-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:cyberpunk-hud-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:cyberpunk-hud-01/light | primary | text | (없음 — base #008C7A) | #007062 | 칸마다 |
| sg:cyberpunk-hud-01/magenta | primary | text | (없음 — base #FF2A6D) | #FF447F | 칸마다 |
| sg:cyberpunk-hud-01/magenta | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:cyberpunk-hud-01/magenta | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:cyberpunk-hud-01/magenta | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:aurora-gradient-01/default | primary | text | (없음 — base #A24BFF) | #D1A5FF | 칸마다 |
| sg:aurora-gradient-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:aurora-gradient-01/default | error | text | (없음 — base #D92D20) | #EC9690 | 기본값에서 뺀 칸 |
| sg:aurora-gradient-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:aurora-gradient-01/default | success | text | (없음 — base #209F66) | #67BE97 | 기본값에서 뺀 칸 |
| sg:aurora-gradient-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:aurora-gradient-01/default | warning | text | (없음 — base #DD6B08) | #E99D5C | 기본값에서 뺀 칸 |
| sg:aurora-gradient-01/light | primary | text | (없음 — base #8A2BE6) | #7C27CF | 칸마다 |
| sg:aurora-gradient-01/light | success | text | (없음 — base #067946) | #067745 | 기본값에서 뺀 칸 |
| sg:aurora-gradient-01/light | warning | text | (없음 — base #AC5102) | #A94F02 | 기본값에서 뺀 칸 |
| sg:aurora-gradient-01/teal | primary | text | (없음 — base #2FE3B8) | #4CE7C2 | 칸마다 |
| sg:aurora-gradient-01/teal | error | subtle | #FEE4E2 | #6A3D3A | 기본값을 바탕에서 뗌 |
| sg:aurora-gradient-01/teal | error | text | (없음 — base #D92D20) | #EFA7A1 | 기본값에서 뺀 칸 |
| sg:aurora-gradient-01/teal | success | subtle | #DCFAE6 | #2C5040 | 기본값을 바탕에서 뗌 |
| sg:aurora-gradient-01/teal | success | text | (없음 — base #209F66) | #7EC7A6 | 기본값에서 뺀 칸 |
| sg:aurora-gradient-01/teal | warning | subtle | #FEF0C7 | #614125 | 기본값을 바탕에서 뗌 |
| sg:aurora-gradient-01/teal | warning | text | (없음 — base #DD6B08) | #EBA970 | 기본값에서 뺀 칸 |
| sg:scandi-warm-01/default | primary | text | (없음 — base #A6794F) | #7E5C3C | 칸마다 |
| sg:scandi-warm-01/dark | primary | text | (없음 — base #C99B63) | #D1A979 | 칸마다 |
| sg:scandi-warm-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:scandi-warm-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:scandi-warm-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:scandi-warm-01/sage | primary | text | (없음 — base #5F7355) | #526349 | 칸마다 |
| sg:darkluxe-editorial-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:darkluxe-editorial-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:darkluxe-editorial-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:darkluxe-editorial-01/light | primary | text | (없음 — base #8A6D34) | #745C2C | 칸마다 |
| sg:darkluxe-editorial-01/platinum | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:darkluxe-editorial-01/platinum | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:darkluxe-editorial-01/platinum | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:skeuomorphism-tactile-01/default | primary | text | (없음 — base #8A5A2B) | #583A1C | 칸마다 |
| sg:skeuomorphism-tactile-01/default | error | text | (없음 — base #D92D20) | #8F1E15 | 기본값에서 뺀 칸 |
| sg:skeuomorphism-tactile-01/default | success | text | (없음 — base #067946) | #045531 | 기본값에서 뺀 칸 |
| sg:skeuomorphism-tactile-01/default | warning | text | (없음 — base #AC5102) | #783901 | 기본값에서 뺀 칸 |
| sg:skeuomorphism-tactile-01/dark | primary | text | (없음 — base #C79055) | #D3A87A | 칸마다 |
| sg:skeuomorphism-tactile-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:skeuomorphism-tactile-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:skeuomorphism-tactile-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:skeuomorphism-tactile-01/green | primary | text | (없음 — base #4E7A44) | #304C2A | 칸마다 |
| sg:skeuomorphism-tactile-01/green | error | text | (없음 — base #D92D20) | #982016 | 기본값에서 뺀 칸 |
| sg:skeuomorphism-tactile-01/green | success | text | (없음 — base #067946) | #045A34 | 기본값에서 뺀 칸 |
| sg:skeuomorphism-tactile-01/green | warning | text | (없음 — base #AC5102) | #7F3C01 | 기본값에서 뺀 칸 |
| sg:memphis-postmodern-01/default | primary | text | (없음 — base #FF5CA2) | #A83D6B | 칸마다 |
| sg:memphis-postmodern-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:memphis-postmodern-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:memphis-postmodern-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:memphis-postmodern-01/cyan | primary | text | (없음 — base #12B0C4) | #0C717D | 칸마다 |
| sg:frutiger-aero-glossy-01/default | primary | text | (없음 — base #5BB8F0) | #356B8B | 칸마다 |
| sg:frutiger-aero-glossy-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:frutiger-aero-glossy-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:frutiger-aero-glossy-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:frutiger-aero-glossy-01/meadow | primary | text | (없음 — base #5FBF3F) | #3B7627 | 칸마다 |
| sg:retro70s-warm-01/default | primary | text | (없음 — base #C75D3A) | #93452B | 칸마다 |
| sg:retro70s-warm-01/default | error | text | (없음 — base #D92D20) | #C3291D | 기본값에서 뺀 칸 |
| sg:retro70s-warm-01/default | success | text | (없음 — base #067946) | #067745 | 기본값에서 뺀 칸 |
| sg:retro70s-warm-01/default | warning | text | (없음 — base #AC5102) | #A54E02 | 기본값에서 뺀 칸 |
| sg:retro70s-warm-01/dark | primary | text | (없음 — base #E07A52) | #E69271 | 칸마다 |
| sg:retro70s-warm-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:retro70s-warm-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:retro70s-warm-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:retro70s-warm-01/olive | primary | text | (없음 — base #6B7233) | #5A602B | 칸마다 |
| sg:collage-scrapbook-01/default | primary | text | (없음 — base #C0392B) | #9A2E22 | 칸마다 |
| sg:collage-scrapbook-01/default | error | text | (없음 — base #D92D20) | #BB271C | 기본값에서 뺀 칸 |
| sg:collage-scrapbook-01/default | success | text | (없음 — base #067946) | #066F40 | 기본값에서 뺀 칸 |
| sg:collage-scrapbook-01/default | warning | text | (없음 — base #AC5102) | #9B4902 | 기본값에서 뺀 칸 |
| sg:collage-scrapbook-01/dark | primary | text | (없음 — base #E8705E) | #F0A398 | 칸마다 |
| sg:collage-scrapbook-01/dark | error | subtle | #FEE4E2 | #5D2C28 | 기본값을 바탕에서 뗌 |
| sg:collage-scrapbook-01/dark | error | text | (없음 — base #D92D20) | #EA8982 | 기본값에서 뺀 칸 |
| sg:collage-scrapbook-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:collage-scrapbook-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:collage-scrapbook-01/botanical | primary | text | (없음 — base #2E7D5B) | #256449 | 칸마다 |
| sg:collage-scrapbook-01/botanical | error | text | (없음 — base #D92D20) | #C3291D | 기본값에서 뺀 칸 |
| sg:collage-scrapbook-01/botanical | success | text | (없음 — base #067946) | #067745 | 기본값에서 뺀 칸 |
| sg:collage-scrapbook-01/botanical | warning | text | (없음 — base #AC5102) | #A54E02 | 기본값에서 뺀 칸 |
| sg:kawaii-pastel-01/default | primary | text | (없음 — base #FF7FB6) | #9E4F71 | 칸마다 |
| sg:kawaii-pastel-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:kawaii-pastel-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:kawaii-pastel-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:kawaii-pastel-01/lavender | primary | text | (없음 — base #9B7DE8) | #705AA7 | 칸마다 |
| sg:artdeco-luxe-01/default | primary | text | (없음 — base #C8A24B) | #C9A44F | 칸마다 |
| sg:artdeco-luxe-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:artdeco-luxe-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:artdeco-luxe-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:artdeco-luxe-01/ivory | primary | text | (없음 — base #A8842F) | #765C21 | 칸마다 |
| sg:artdeco-luxe-01/jade | primary | text | (없음 — base #3FB98B) | #62C6A0 | 칸마다 |
| sg:artdeco-luxe-01/jade | error | subtle | #FEE4E2 | #5D2C28 | 기본값을 바탕에서 뗌 |
| sg:artdeco-luxe-01/jade | error | text | (없음 — base #D92D20) | #EA8982 | 기본값에서 뺀 칸 |
| sg:artdeco-luxe-01/jade | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:artdeco-luxe-01/jade | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:bento-modular-01/dark | primary | text | (없음 — base #818CF8) | #8691F8 | 칸마다 |
| sg:bento-modular-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:bento-modular-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:bento-modular-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:bento-modular-01/teal | primary | text | (없음 — base #0D9488) | #0B7970 | 칸마다 |
| sg:kinetic-typography-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:kinetic-typography-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:kinetic-typography-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:kinetic-typography-01/light | primary | text | (없음 — base #FF4D00) | #C23B00 | 칸마다 |
| sg:kinetic-typography-01/cyan | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:kinetic-typography-01/cyan | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:kinetic-typography-01/cyan | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:spatial-3d-01/default | primary | text | (없음 — base #3B82F6) | #5391F7 | 칸마다 |
| sg:spatial-3d-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:spatial-3d-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:spatial-3d-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:spatial-3d-01/light | primary | text | (없음 — base #2563EB) | #225BD8 | 칸마다 |
| sg:spatial-3d-01/violet | primary | text | (없음 — base #8B5CF6) | #A27DF8 | 칸마다 |
| sg:spatial-3d-01/violet | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:spatial-3d-01/violet | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:spatial-3d-01/violet | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:humanist-imperfect-01/default | primary | text | (없음 — base #C2410C) | #BA3E0C | 칸마다 |
| sg:humanist-imperfect-01/dark | primary | text | (없음 — base #E8703A) | #E8733E | 칸마다 |
| sg:humanist-imperfect-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:humanist-imperfect-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:humanist-imperfect-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:tactile-texture-01/default | primary | text | (없음 — base #FF6FA5) | #A3476A | 칸마다 |
| sg:tactile-texture-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:tactile-texture-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:tactile-texture-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:tactile-texture-01/sky | primary | text | (없음 — base #3B92E8) | #2A69A7 | 칸마다 |
| sg:risograph-print-01/dark | primary | text | (없음 — base #4E6ACB) | #8397DB | 칸마다 |
| sg:risograph-print-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:risograph-print-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:risograph-print-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:risograph-print-01/fluoro | primary | text | (없음 — base #EC008C) | #BD0070 | 칸마다 |
| sg:blueprint-technical-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:blueprint-technical-01/default | error | text | (없음 — base #D92D20) | #ED9A94 | 기본값에서 뺀 칸 |
| sg:blueprint-technical-01/default | success | subtle | #DCFAE6 | #195192 | 그 화면 바탕에 base 15% |
| sg:blueprint-technical-01/default | success | text | (없음 — base #6ABF99) | #91D0B4 | 칸마다 |
| sg:blueprint-technical-01/default | warning | subtle | #FEF0C7 | #2C4C89 | 그 화면 바탕에 base 15% |
| sg:blueprint-technical-01/default | warning | text | (없음 — base #E99E5E) | #EEB381 | 칸마다 |
| sg:blueprint-technical-01/cyan | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:blueprint-technical-01/cyan | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:blueprint-technical-01/cyan | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:grainy-blur-dreamy-01/default | primary | text | (없음 — base #FF7E6B) | #A85347 | 칸마다 |
| sg:grainy-blur-dreamy-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:grainy-blur-dreamy-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:grainy-blur-dreamy-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:gothic-medieval-digital-01/default | primary | text | (없음 — base #7E1F1A) | #AF7471 | 칸마다 |
| sg:gothic-medieval-digital-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:gothic-medieval-digital-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:gothic-medieval-digital-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:gothic-medieval-digital-01/light | error | text | (없음 — base #D92D20) | #C3291D | 기본값에서 뺀 칸 |
| sg:gothic-medieval-digital-01/light | success | text | (없음 — base #067946) | #067745 | 기본값에서 뺀 칸 |
| sg:gothic-medieval-digital-01/light | warning | text | (없음 — base #AC5102) | #A54E02 | 기본값에서 뺀 칸 |
| sg:gothic-medieval-digital-01/amethyst | primary | text | (없음 — base #5A2E8C) | #9579B5 | 칸마다 |
| sg:gothic-medieval-digital-01/amethyst | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:gothic-medieval-digital-01/amethyst | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:gothic-medieval-digital-01/amethyst | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:glitch-distortion-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:glitch-distortion-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:glitch-distortion-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:glitch-distortion-01/light | primary | text | (없음 — base #C6009A) | #BE0094 | 칸마다 |
| sg:glitch-distortion-01/cyan | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:glitch-distortion-01/cyan | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:glitch-distortion-01/cyan | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:organic-fluid-blob-01/default | primary | text | (없음 — base #DB2777) | #C9246D | 칸마다 |
| sg:organic-fluid-blob-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:organic-fluid-blob-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:organic-fluid-blob-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:organic-fluid-blob-01/aqua | primary | text | (없음 — base #0891B2) | #077792 | 칸마다 |
| sg:radiant-glow-dark-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:radiant-glow-dark-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:radiant-glow-dark-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:radiant-glow-dark-01/light | primary | text | (없음 — base #D6197A) | #BC166B | 칸마다 |
| sg:radiant-glow-dark-01/cyan | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:radiant-glow-dark-01/cyan | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:radiant-glow-dark-01/cyan | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:halftone-dot-print-01/dark | primary | text | (없음 — base #EC008C) | #F361B8 | 칸마다 |
| sg:halftone-dot-print-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:halftone-dot-print-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:halftone-dot-print-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:halftone-dot-print-01/cyan | primary | text | (없음 — base #0079A8) | #006F9B | 칸마다 |
| sg:ukiyoe-woodblock-01/night | primary | text | (없음 — base #7C93C4) | #91A4CD | 칸마다 |
| sg:ukiyoe-woodblock-01/night | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:ukiyoe-woodblock-01/night | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:ukiyoe-woodblock-01/night | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:punk-grunge-graffiti-01/default | error | text | (없음 — base #D92D20) | #C3291D | 기본값에서 뺀 칸 |
| sg:punk-grunge-graffiti-01/default | success | text | (없음 — base #067946) | #067443 | 기본값에서 뺀 칸 |
| sg:punk-grunge-graffiti-01/default | warning | text | (없음 — base #AC5102) | #A54E02 | 기본값에서 뺀 칸 |
| sg:punk-grunge-graffiti-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:punk-grunge-graffiti-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:punk-grunge-graffiti-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:punk-grunge-graffiti-01/riot | primary | text | (없음 — base #FF2D78) | #C2225B | 칸마다 |
| sg:ai-surreal-gradient3d-01/default | primary | text | (없음 — base #8B5CF6) | #976CF7 | 칸마다 |
| sg:ai-surreal-gradient3d-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:ai-surreal-gradient3d-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:ai-surreal-gradient3d-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:ai-surreal-gradient3d-01/magenta | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:ai-surreal-gradient3d-01/magenta | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:ai-surreal-gradient3d-01/magenta | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:shattered-glass-cinematic-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:shattered-glass-cinematic-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:shattered-glass-cinematic-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:shattered-glass-cinematic-01/light | primary | text | (없음 — base #0E7C8B) | #0D7280 | 칸마다 |
| sg:shattered-glass-cinematic-01/rose | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:shattered-glass-cinematic-01/rose | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:shattered-glass-cinematic-01/rose | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:pixel-art-retro-01/default | primary | text | (없음 — base #2D5BFF) | #5F82FF | 칸마다 |
| sg:pixel-art-retro-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:pixel-art-retro-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:pixel-art-retro-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:pixel-art-retro-01/arcade-paper | primary | text | (없음 — base #2D5BFF) | #2952E6 | 칸마다 |
| sg:pixel-art-retro-01/synthwave | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:pixel-art-retro-01/synthwave | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:pixel-art-retro-01/synthwave | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:halftone-glitch-colorsep-01/default | primary | text | (없음 — base #C8102E) | #D9586D | 칸마다 |
| sg:halftone-glitch-colorsep-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:halftone-glitch-colorsep-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:halftone-glitch-colorsep-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:halftone-glitch-colorsep-01/paper | primary | text | (없음 — base #C8102E) | #C4102D | 칸마다 |
| sg:halftone-glitch-colorsep-01/cyan | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:halftone-glitch-colorsep-01/cyan | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:halftone-glitch-colorsep-01/cyan | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:mixed-media-collage-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:mixed-media-collage-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:mixed-media-collage-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:photo-type-editorial-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:photo-type-editorial-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:photo-type-editorial-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:op-art-kinetic-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:op-art-kinetic-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:op-art-kinetic-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:op-art-kinetic-01/scarlet | primary | text | (없음 — base #E0142B) | #CE1228 | 칸마다 |
| sg:warped-checkerboard-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:warped-checkerboard-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:warped-checkerboard-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:iridescent-chrome-01/default | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:iridescent-chrome-01/default | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:iridescent-chrome-01/default | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:iridescent-chrome-01/light | primary | text | (없음 — base #6A4FD0) | #684DCC | 칸마다 |
| sg:iridescent-chrome-01/cyan | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:iridescent-chrome-01/cyan | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:iridescent-chrome-01/cyan | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:romantic-botanical-01/night | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:romantic-botanical-01/night | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:romantic-botanical-01/night | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:heritage-folk-ornament-01/default | primary | text | (없음 — base #D24E2E) | #B04227 | 칸마다 |
| sg:heritage-folk-ornament-01/night | primary | text | (없음 — base #E86B47) | #E86E4B | 칸마다 |
| sg:heritage-folk-ornament-01/night | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:heritage-folk-ornament-01/night | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:heritage-folk-ornament-01/night | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:heritage-folk-ornament-01/pine | primary | text | (없음 — base #0E8C7F) | #0B7066 | 칸마다 |
| sg:naive-doodle-01/default | primary | text | (없음 — base #D62828) | #CD2626 | 칸마다 |
| sg:naive-doodle-01/dark | error | subtle | #FEE4E2 | #56231F | 어두운 화면용 기본값 |
| sg:naive-doodle-01/dark | success | subtle | #DCFAE6 | #1F4534 | 어두운 화면용 기본값 |
| sg:naive-doodle-01/dark | warning | subtle | #FEF0C7 | #573517 | 어두운 화면용 기본값 |
| sg:naive-doodle-01/blue | primary | text | (없음 — base #2D6FE0) | #2964CA | 칸마다 |
