---
'@centurio1987/bbangto-ui-core': patch
---

solid Button 의 neutral 을 글자색 바탕으로 바꾸고, 기본 셋 high-contrast 의 error 글자를 검정으로 바꾼다(KAN-092).

- solid 변형은 바탕 · 마우스 올림 바탕 · 글자를 tokens 의 `SOLID_FILL_TOKENS` 에서 읽는다. primary · error · success · warning 은 그리는 짝이 그대로다.
- neutral 은 테두리 색 바탕(`border.strong`, 마우스 올림 `border.focus`) 위 기본 글자였다. 이제 기본 글자색 바탕(`foreground.base`) 위 반전 글자(`foreground.inverse`)이고, 마우스를 올리면 바탕이 흐린 글자색(`foreground.muted`)이 된다. 밝은 테마에서는 짙은 버튼, 어두운 테마에서는 밝은 버튼이다. 고치기 전 대비는 light 의 마우스 올림 3.31, dark 의 쉴 때 1.22 · 마우스 올림 2.07, high-contrast 의 쉴 때 1.00 · 마우스 올림 1.25 였다.
- high-contrast 의 `error.foreground` 를 `#ffffff` 에서 `#000000` 으로 — 빨강 `#ff0000` 위 흰 글자는 4.00 이었고 검정은 5.25 다.
- outline · ghost · soft · gradient · link · neon 변형과 disabled 버튼은 바뀌지 않는다.
- Storybook `ARCHETYPE/Components/Atoms/Button` 의 「Solid Text Contrast」가 light · dark · high-contrast 에서 브라우저가 그린 글자색과 바탕색을 쉴 때와 마우스를 올린 뒤 잰다.
