import { StatNumber as Raw } from '../../atoms/StatNumber';
import { wrappable } from './wrappable';

/** 원형 `StatNumber` 의 대리 부품 — 가이드에 `StatNumber` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const StatNumber = /* @__PURE__ */ wrappable('StatNumber', () => Raw);
