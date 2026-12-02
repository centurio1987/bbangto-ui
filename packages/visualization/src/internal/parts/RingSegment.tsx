import { RingSegment as Raw } from '../../atoms/RingSegment';
import { wrappable } from './wrappable';

/** 원형 `RingSegment` 의 대리 부품 — 가이드에 `RingSegment` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const RingSegment = /* @__PURE__ */ wrappable('RingSegment', () => Raw);
