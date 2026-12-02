import { Boundary as Raw } from '../../atoms/Boundary';
import { wrappable } from './wrappable';

/** 원형 `Boundary` 의 대리 부품 — 가이드에 `Boundary` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const Boundary = /* @__PURE__ */ wrappable('Boundary', () => Raw);
