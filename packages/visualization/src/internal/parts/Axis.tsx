import { Axis as Raw } from '../../atoms/Axis';
import { wrappable } from './wrappable';

/** 원형 `Axis` 의 대리 부품 — 가이드에 `Axis` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const Axis = /* @__PURE__ */ wrappable('Axis', () => Raw);
