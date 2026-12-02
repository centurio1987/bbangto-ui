import { EntityTable as Raw } from '../../molecules/EntityTable';
import { wrappable } from './wrappable';

/** 원형 `EntityTable` 의 대리 부품 — 가이드에 `EntityTable` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const EntityTable = /* @__PURE__ */ wrappable('EntityTable', () => Raw);
