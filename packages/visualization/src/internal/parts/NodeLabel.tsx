import { NodeLabel as Raw } from '../../atoms/NodeLabel';
import { wrappable } from './wrappable';

/** 원형 `NodeLabel` 의 대리 부품 — 가이드에 `NodeLabel` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const NodeLabel = /* @__PURE__ */ wrappable('NodeLabel', () => Raw);
