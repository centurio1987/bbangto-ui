import { DatabaseNode as Raw } from '../../molecules/DatabaseNode';
import { wrappable } from './wrappable';

/** 원형 `DatabaseNode` 의 대리 부품 — 가이드에 `DatabaseNode` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const DatabaseNode = /* @__PURE__ */ wrappable('DatabaseNode', () => Raw);
