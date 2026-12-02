import { PersonNode as Raw } from '../../molecules/PersonNode';
import { wrappable } from './wrappable';

/** 원형 `PersonNode` 의 대리 부품 — 가이드에 `PersonNode` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const PersonNode = /* @__PURE__ */ wrappable('PersonNode', () => Raw);
