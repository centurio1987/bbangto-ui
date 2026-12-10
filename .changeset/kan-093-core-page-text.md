---
'@centurio1987/bbangto-ui-core': patch
---

outline · ghost · link · neon · soft Button 의 글자를 화면 위 글자 토큰으로 바꾸고, 기본 셋 light · dark 에 `text` 를 더한다. dark 의 상태색 `subtle` 은 화면 바탕 쪽으로 짙게 바꾼다(KAN-093).

- 네 변형의 글자와 outline · ghost 의 마우스 올림 바탕은 tokens 의 `PAGE_TEXT_TOKENS` 에서 읽는다. 글자는 `<색>.text`(없으면 `base` 와 같은 값)이고, 테두리와 neon 빛은 지금처럼 `base` 다.
- neutral 의 글자가 테두리 색(`border.strong`)에서 기본 글자색(`foreground.base`)으로 바뀐다. light 에서 화면 바탕 위 대비가 3.03 에서 14.20 이 된다.
- 마우스를 올려도 글자색은 바뀌지 않는다(지금까지는 `hover` 색으로 바뀌었다). outline · ghost 는 깔리는 바탕과 테두리로, link 는 밑줄이 1px 에서 2px 로 굵어지는 것으로 보인다.
- soft 는 ghost 에 마우스를 올렸을 때와 같은 짝을 읽는다 — `subtle` 바탕 위 `<색>.text`, neutral 은 `background.sunken` 위 기본 글자색이다. 마우스를 올려도 글자는 그대로고, 그 색 `base` 테두리가 나타난다(지금까지는 글자가 `hover` 색으로 바뀌었다). 고치기 전에는 light 의 primary 3.38 · warning 1.68 · neutral 2.73, dark 의 error 2.49 등이 4.5 아래였다.
- dark 의 error · success · warning `subtle` 을 화면 바탕(`#1C1B18`)에 base 를 30% 섞은 색으로 바꾼다 — error `#A84B4B` → `#603D3B`, success `#3E6B4F` → `#2A5836`, warning `#8A6313` → `#604D32`. 중간 밝기 subtle 위에서 4.5 를 넘기려면 글자를 거의 흰색(error 74% · warning 62%)으로 옮겨야 했다.
- light: primary `#40598A` · error `#9B4545` · warning `#795B23`. dark: primary `#77ADFF` · error `#FF9898`(base 를 흰색 쪽으로 10%)이고, dark 의 success · warning 은 `base` 그대로 통과해 `text` 를 두지 않는다. high-contrast 는 그대로 통과한다. 고치기 전에는 light 24줄(warning 쉴 때 1.88 등), dark 16줄(error 마우스 올림 2.49 등)이 4.5 아래였다.
- dark 의 상태색 `subtle` 을 바탕으로 쓰는 다른 부품도 짙어진다. Badge(subtle) 의 `active` 글자는 error 1.91 → 3.24, SectionMessage 의 기본 글자는 4.59 → 7.77, Tooltip(error) 의 `base` 글자는 2.49 → 4.21 로 오른다. GlobalBanner 는 그 위에 `<색>.foreground`(어두운 글자)를 써서 error 3.09 → 1.83 으로 내려간다 — 고치기 전에도 4.5 아래였고 light 는 1.40 이다.
- solid · gradient 변형과 disabled 버튼은 바뀌지 않는다.
- Storybook `ARCHETYPE/Components/Atoms/Button` 의 「Page Text Contrast」(light · dark · high-contrast)가 화면 바탕과 카드 바탕 위에 그린 글자를 쉴 때와 마우스를 올린 뒤 잰다. soft 도 같은 자리에서 잰다.
