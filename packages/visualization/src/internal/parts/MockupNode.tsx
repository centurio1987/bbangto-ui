import { MockupNode as Raw } from '../../molecules/MockupNode';
import { wrappable } from './wrappable';

/** 원형 `MockupNode` 의 대리 부품 — 가이드에 `MockupNode` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const MockupNode = /* @__PURE__ */ wrappable('MockupNode', () => Raw);
