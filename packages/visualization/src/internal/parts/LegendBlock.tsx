import { LegendBlock as Raw } from '../../molecules/LegendBlock';
import { wrappable } from './wrappable';

/** 원형 `LegendBlock` 의 대리 부품 — 가이드에 `LegendBlock` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const LegendBlock = /* @__PURE__ */ wrappable('LegendBlock', () => Raw);
