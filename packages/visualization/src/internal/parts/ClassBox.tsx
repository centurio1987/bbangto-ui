import { ClassBox as Raw } from '../../molecules/ClassBox';
import { wrappable } from './wrappable';

/** 원형 `ClassBox` 의 대리 부품 — 가이드에 `ClassBox` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const ClassBox = /* @__PURE__ */ wrappable('ClassBox', () => Raw);
