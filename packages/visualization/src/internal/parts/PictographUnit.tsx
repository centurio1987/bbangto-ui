import { PictographUnit as Raw } from '../../atoms/PictographUnit';
import { wrappable } from './wrappable';

/** 원형 `PictographUnit` 의 대리 부품 — 가이드에 `PictographUnit` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const PictographUnit = /* @__PURE__ */ wrappable('PictographUnit', () => Raw);
