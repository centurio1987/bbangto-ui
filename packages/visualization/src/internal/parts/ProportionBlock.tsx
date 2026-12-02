import { ProportionBlock as Raw } from '../../atoms/ProportionBlock';
import { wrappable } from './wrappable';

/** 원형 `ProportionBlock` 의 대리 부품 — 가이드에 `ProportionBlock` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const ProportionBlock = /* @__PURE__ */ wrappable('ProportionBlock', () => Raw);
