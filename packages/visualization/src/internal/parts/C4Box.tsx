import { C4Box as Raw } from '../../molecules/C4Box';
import { wrappable } from './wrappable';

/** 원형 `C4Box` 의 대리 부품 — 가이드에 `C4Box` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const C4Box = /* @__PURE__ */ wrappable('C4Box', () => Raw);
