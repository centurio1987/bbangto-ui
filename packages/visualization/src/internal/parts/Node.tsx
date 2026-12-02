import { Node as Raw } from '../../atoms/Node';
import { wrappable } from './wrappable';

/** 원형 `Node` 의 대리 부품 — 가이드에 `Node` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const Node = /* @__PURE__ */ wrappable('Node', () => Raw);
