import { IsoPrism as Raw } from '../../atoms/IsoPrism';
import { wrappable } from './wrappable';

/** 원형 `IsoPrism` 의 대리 부품 — 가이드에 `IsoPrism` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const IsoPrism = /* @__PURE__ */ wrappable('IsoPrism', () => Raw);
