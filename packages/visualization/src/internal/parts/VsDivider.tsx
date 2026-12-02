import { VsDivider as Raw } from '../../atoms/VsDivider';
import { wrappable } from './wrappable';

/** 원형 `VsDivider` 의 대리 부품 — 가이드에 `VsDivider` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const VsDivider = /* @__PURE__ */ wrappable('VsDivider', () => Raw);
