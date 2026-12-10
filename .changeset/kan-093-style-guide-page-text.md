---
'@centurio1987/bbangto-ui-style-guide-catalog': patch
---

스타일 가이드 색 스킴 153개의 outline · ghost · link · neon 버튼 글자를 화면 바탕 · 카드 바탕 · 마우스 올림 바탕 위에서 모두 4.5 이상으로 맞추고, 같은 기준의 감사를 더한다(KAN-093).

- `auditPageTextContrast(catalog)` · 타입 `PageTextViolation` — 모든 색 스킴에서 네 변형 × 다섯 색을 화면 바탕 · 카드 바탕 위에서, outline · ghost 는 마우스 올림 바탕 위에서도 본다. `contrastIntent` 선언과 상관없이 전부 보고, 색을 못 읽으면 `unparseable` 이다.
- 고치기 전에는 153개 가운데 152개가 한 곳 이상 4.5 아래였다(error 152 · primary 83 · warning 81 · success 80).
- `makeSemantic` 이 화면 밝기를 본다(화면 · 카드 바탕의 평균 상대휘도 0.18 이하면 어두운 화면). 상태색 `subtle` 기본값이 두 벌이 된다 — 밝은 화면은 지금 그대로, 어두운 화면은 error `#56231F` · success `#1F4534` · warning `#573517`. 지금까지는 어두운 화면에도 밝은 subtle 이 깔려, 그 위의 상태색 글자가 4.5 를 넘을 수 없었다.
- 상태색 `text` 기본값 — 밝은 화면 error `#C8291D`, 어두운 화면 error `#E77D75` · success `#5EBA91` · warning `#E7944D`(반전 글자 밝기에 맞는 벌만). 같은 쪽 색 스킴이 따로 맞춘 값의 가운데 값이고, 그보다 더 옮겨야 하는 색 스킴은 그 파일에서 덮어쓴다. 밝은 화면 success · warning 은 대부분 base 가 이미 통과해 기본값이 없다. 상태색의 `base` 나 `subtle` 을 파일에서 덮어쓴 색 스킴에는 기본값이 들어가지 않는다.
- 새 입력 `primaryText` — 81개 색 스킴이 primary 의 화면 위 글자를 따로 둔다. 상태색 `text` · `subtle` 을 파일에서 덮어쓴 곳은 54곳, swiss-international 의 `primarySubtle` 두 곳은 화면 바탕에 가까운 회색으로 바꿨다.
- 바뀌는 그림: 상태색 `subtle` 을 바탕으로 쓰는 soft 버튼과 다른 부품도 어두운 색 스킴에서 짙은 바탕이 된다. soft 버튼 글자는 core 에서 `text` 로 바뀌어 232벌 1160칸 모두 4.5 이상이다.
