import { GridLayer as Raw } from '../../atoms/GridLayer';
import { wrappable } from './wrappable';

/** 원형 `GridLayer` 의 대리 부품 — 가이드에 `GridLayer` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const GridLayer = /* @__PURE__ */ wrappable('GridLayer', () => Raw);
