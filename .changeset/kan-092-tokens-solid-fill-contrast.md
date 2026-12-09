---
'@centurio1987/bbangto-ui-tokens': minor
---

solid 버튼 글자 대비를 재는 함수와 토큰 이름 표를 더한다(KAN-092).

- `SOLID_FILL_CONTRAST_MIN` — solid 버튼 글자가 바탕과 가져야 하는 대비 하한 4.5(WCAG 1.4.3 본문 글자 AA). 버튼 크기와 `contrastIntent` 와 상관없이 하나다.
- `SOLID_FILL_TOKENS` · `SOLID_FILL_COLORS` — 다섯 색(primary · error · success · warning · neutral)마다 solid 버튼이 칠하는 바탕 · 마우스를 올렸을 때 바탕 · 글자 토큰의 자리(`[묶음, 이름]`). 네 색은 제 묶음의 `base` · `hover` · `foreground`, neutral 은 `foreground.base` · `foreground.muted` · `foreground.inverse` 다. core 의 `Button` 이 같은 표를 읽는다.
- `solidFillContrast(semantic)` — 그 표대로 다섯 색 × 쉴 때 · 마우스 올림 열 줄의 `{ color, state, bg, fg, ratio }` 를 낸다. 바탕이 그라디언트면 가장 낮은 스톱으로 재고, 색을 못 읽으면 `ratio` 가 `null` 이다.
- 타입 `SolidFillColor` · `SemanticTokenPath` · `SolidFillTokens` · `SolidFillContrast`.
