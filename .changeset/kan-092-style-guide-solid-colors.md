---
'@centurio1987/bbangto-ui-style-guide-catalog': patch
---

스타일 가이드 색 스킴 153개의 solid 버튼 글자 대비를 쉴 때와 마우스를 올렸을 때 모두 4.5 이상으로 맞추고, 같은 기준의 감사를 더한다(KAN-092).

- `auditSolidFillContrast(catalog)` · 타입 `SolidFillViolation` — 모든 색 스킴에서 solid 다섯 색이 4.5 이상인지 쉴 때와 마우스 올림으로 본다. `contrastIntent` 선언과 상관없이 전부 보고, 색을 못 읽으면 `unparseable` 이다.
- `makeSemantic` 의 success · warning 기본값을 두 벌로 나눈다. 글자는 그 색 스킴의 반전 글자색(`fgInverse`)이고, 반전 글자가 밝으면 짙은 바탕(success `#067946` · `#056A3E`, warning `#AC5102` · `#974702`), 어두우면 밝은 바탕(success `#209F66` · `#44AE7E`, warning `#DD6B08` · `#E28330`)을 받는다. 고치기 전 기본값(success `#079455` 위 흰 글자 3.91, warning `#DC6803` 위 흰 글자 3.49) 때문에 success 는 153개 모두, warning 은 152개에서 4.5 아래였다. error 기본값은 그대로다.
- primary 가 4.5 아래이던 33개 색 스킴은 바탕(브랜드 색)을 두고 글자와 마우스 올림 바탕을 고친다. 상태색을 파일에서 덮어쓴 neobrutalism-editorial · terminal-mono · blueprint-technical 은 그 파일에서 고친다.
- 바뀌는 그림: 상태색을 쓰는 다른 부품도 함께 바뀐다. primary 글자가 밝은 색에서 어두운 색으로 바뀐 색 스킴 8곳은 마우스 올림 바탕이 밝아져서, 그 색을 outline 버튼의 마우스 올림 글자로 쓸 때 4.5 아래로 내려간다(이 변경은 outline 대비를 재지 않는다).
