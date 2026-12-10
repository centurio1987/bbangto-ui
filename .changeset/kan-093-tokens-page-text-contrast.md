---
'@centurio1987/bbangto-ui-tokens': minor
---

화면 위 글자 토큰 `text` 와, outline · ghost · link · neon 버튼의 글자 대비를 재는 함수와 토큰 이름 표를 더한다(KAN-093).

- `SemanticColors` 의 primary · error · success · warning 에 `text?` — 바탕을 칠하지 않는 버튼이 화면 위에 쓰는 글자색이다. `base` 는 solid 버튼의 바탕(브랜드 색)이라 그대로 두고, 화면 위에서 대비가 모자랄 때만 `text` 를 둔다.
- `text` 가 없으면 `foundationToCSSString` · `foundationToStyleObject` 가 `--bbangto-semantic-<색>-text` 를 `base` 값으로 채운다(`withTextTokens` · `TEXT_TOKEN_COLORS`). 기존 foundation 은 고치지 않아도 지금까지와 같은 색을 그린다. `flattenToCSSVars` 는 그대로다.
- `mergeFoundation` 으로 `base` 만 덮어쓰고 `text` 를 주지 않으면 옛 `text` 를 지운다 — 새 `base` 로 채워져, 바꾼 브랜드 색과 옛 글자색이 섞이지 않는다.
- `PAGE_TEXT_CONTRAST_MIN` — 4.5(WCAG 1.4.3 본문 글자 AA).
- `PAGE_TEXT_TOKENS` · `PAGE_TEXT_VARIANTS` — 네 변형 × 다섯 색마다 글자와 마우스를 올렸을 때 깔리는 바탕의 토큰 자리. 네 색은 `<색>.text` 위 글자, outline · ghost 의 마우스 올림 바탕은 `<색>.subtle` 이다. neutral 은 `foreground.base` 글자와 `background.sunken` 바탕이다. link · neon 은 마우스를 올려도 바탕이 없다(`null`). core 의 `Button` 이 같은 표를 읽는다.
- `pageTextContrast(semantic)` — 그 표대로 글자를 화면 바탕 · 카드 바탕(`background.elevated`, 반투명이면 화면 바탕 위에 합성) 위에서 잰 예순 줄의 `{ variant, color, state, surface, bg, fg, ratio }`. outline · ghost 는 마우스를 올렸을 때 그 바탕 위에 `subtle` 을 겹쳐 잰다. 그라디언트면 가장 낮은 스톱, 색을 못 읽으면 `ratio` 가 `null` 이다.
- 타입 `PageTextVariant` · `PageTextTokens` · `PageTextContrast`.
- 번들 크기: tokens 전체 진입점 6,876 B → 8,437 B. `bundle-budget.json` 의 기준값을 다시 재서 고쳤고, 규칙대로 상한이 7,168 B 에서 10,240 B 가 된다.
