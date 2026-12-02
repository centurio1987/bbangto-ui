import { EdgeLabel as Raw } from '../../atoms/EdgeLabel';
import { wrappable } from './wrappable';

/** 원형 `EdgeLabel` 의 대리 부품 — 가이드에 `EdgeLabel` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const EdgeLabel = /* @__PURE__ */ wrappable('EdgeLabel', () => Raw);
