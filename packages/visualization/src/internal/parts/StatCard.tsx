import { StatCard as Raw } from '../../molecules/StatCard';
import { wrappable } from './wrappable';

/** 원형 `StatCard` 의 대리 부품 — 가이드에 `StatCard` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const StatCard = /* @__PURE__ */ wrappable('StatCard', () => Raw);
