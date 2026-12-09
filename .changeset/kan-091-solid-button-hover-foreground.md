---
'@centurio1987/bbangto-ui-core': patch
---

색을 채운(solid) Button 에 마우스를 올려도 글자색이 그 색의 foreground 그대로 남는다(KAN-091).

- 고치기 전에는 마우스를 올렸을 때의 글자색이 기본 글자색(`foreground.base`)으로 남아 있어서, solid 버튼에 마우스를 올리면 글자가 그 색으로 바뀌었다. 기본 테마에서는 primary · error · success 의 흰 글자(`rgb(255, 255, 255)`)가 진한 글자(`rgb(28, 27, 24)`)로 바뀌었다. 기본 테마의 warning 과 neutral 은 글자색 토큰이 기본 글자색과 같은 값이라 차이가 보이지 않았다.
- 이제 바탕만 그 색의 hover 토큰으로 짙어지고 글자색은 그대로다. gradient 변형이 이미 그렇게 하고 있었다.
- outline · ghost · soft · gradient · link · neon 변형과 disabled · loading 버튼은 바뀌지 않는다.
- Storybook `ARCHETYPE/Components/Atoms/Button` 의 「Solid Hover Keeps Foreground」가 solid 다섯 색에 마우스를 올려 색 전환이 끝난 뒤의 글자색을 견준다.
