import { ProcessNode as Raw } from '../../molecules/ProcessNode';
import { wrappable } from './wrappable';

/** 원형 `ProcessNode` 의 대리 부품 — 가이드에 `ProcessNode` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const ProcessNode = /* @__PURE__ */ wrappable('ProcessNode', () => Raw);
