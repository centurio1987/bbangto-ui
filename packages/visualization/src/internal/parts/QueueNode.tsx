import { QueueNode as Raw } from '../../molecules/QueueNode';
import { wrappable } from './wrappable';

/** 원형 `QueueNode` 의 대리 부품 — 가이드에 `QueueNode` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const QueueNode = /* @__PURE__ */ wrappable('QueueNode', () => Raw);
