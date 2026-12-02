import { BandEdge as Raw } from '../../atoms/BandEdge';
import { wrappable } from './wrappable';

/** 원형 `BandEdge` 의 대리 부품 — 가이드에 `BandEdge` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const BandEdge = /* @__PURE__ */ wrappable('BandEdge', () => Raw);
