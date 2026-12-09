---
'@centurio1987/bbangto-ui-foundations': patch
---

확장 foundation 76개의 outline · ghost · link · neon 버튼 글자를 화면 바탕 · 카드 바탕 · 마우스 올림 바탕 위에서 모두 4.5 이상으로 맞춘다(KAN-093).

- 고치기 전에는 76개 모두 한 곳 이상 4.5 아래였다(error 76 · success 75 · warning 75 · primary 53).
- 바탕(`base`)은 그대로 두고 화면 위 글자 `text` 를 더한다. `base` 를 화면에서 먼 쪽(밝은 화면이면 검정, 어두운 화면이면 흰색)으로 조금씩 옮겨 통과하는 첫 값이다. 예: amber-light 의 노랑 `#fcd535` 글자 1.31 → `#836F1C` 4.53. 모두 `text` 279개다(브랜드 프리셋 74종 274 · amber 2종 5).
- `subtle` 은 바꾸지 않았다.
- 새 시험 `src/pageTextContrast.test.ts` 가 76개 전부를 잰다. 계산 스크립트와 값 표는 저장소의 `KANBAN/docs/page-text-contrast/` 에 있다.
