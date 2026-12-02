import { StateNode as Raw } from '../../molecules/StateNode';
import { wrappable } from './wrappable';

/** 원형 `StateNode` 의 대리 부품 — 가이드에 `StateNode` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const StateNode = /* @__PURE__ */ wrappable('StateNode', () => Raw);
