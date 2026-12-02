import { MilestoneMarker as Raw } from '../../atoms/MilestoneMarker';
import { wrappable } from './wrappable';

/** 원형 `MilestoneMarker` 의 대리 부품 — 가이드에 `MilestoneMarker` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const MilestoneMarker = /* @__PURE__ */ wrappable('MilestoneMarker', () => Raw);
