---
'@centurio1987/bbangto-ui-core': patch
---

outline · ghost · link · neon Button 의 글자를 화면 위 글자 토큰으로 바꾸고, 기본 셋 light · dark 에 `text` 를 더한다(KAN-093).

- 네 변형의 글자와 outline · ghost 의 마우스 올림 바탕은 tokens 의 `PAGE_TEXT_TOKENS` 에서 읽는다. 글자는 `<색>.text`(없으면 `base` 와 같은 값)이고, 테두리와 neon 빛은 지금처럼 `base` 다.
- neutral 의 글자가 테두리 색(`border.strong`)에서 기본 글자색(`foreground.base`)으로 바뀐다. light 에서 화면 바탕 위 대비가 3.03 에서 14.20 이 된다.
- 마우스를 올려도 글자색은 바뀌지 않는다(지금까지는 `hover` 색으로 바뀌었다). outline · ghost 는 깔리는 바탕과 테두리로, link 는 밑줄이 1px 에서 2px 로 굵어지는 것으로 보인다.
- light: primary `#40598A` · error `#9B4545` · warning `#795B23`. dark: primary `#77ADFF` · error `#FFE1E1` · success `#95F0B4` · warning `#FFE7C8`. high-contrast 는 그대로 통과한다. 고치기 전에는 light 24줄(warning 쉴 때 1.88 등), dark 16줄(error 마우스 올림 2.49 등)이 4.5 아래였다.
- dark 의 subtle 이 중간 밝기(error `#A84B4B` · warning `#8A6313`)라 그 위에서 4.5 를 넘기려면 error · warning 글자가 거의 흰색이 된다.
- solid · soft · gradient 변형과 disabled 버튼은 바뀌지 않는다.
- Storybook `ARCHETYPE/Components/Atoms/Button` 의 「Page Text Contrast」(light · dark · high-contrast)가 화면 바탕과 카드 바탕 위에 그린 글자를 쉴 때와 마우스를 올린 뒤 잰다.
