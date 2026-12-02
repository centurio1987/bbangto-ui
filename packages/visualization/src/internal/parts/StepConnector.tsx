import { StepConnector as Raw } from '../../molecules/StepConnector';
import { wrappable } from './wrappable';

/** 원형 `StepConnector` 의 대리 부품 — 가이드에 `StepConnector` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const StepConnector = /* @__PURE__ */ wrappable('StepConnector', () => Raw);
