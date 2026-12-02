import { DecisionNode as Raw } from '../../molecules/DecisionNode';
import { wrappable } from './wrappable';

/** 원형 `DecisionNode` 의 대리 부품 — 가이드에 `DecisionNode` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const DecisionNode = /* @__PURE__ */ wrappable('DecisionNode', () => Raw);
