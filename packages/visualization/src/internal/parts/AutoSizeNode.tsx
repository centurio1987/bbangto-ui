import { AutoSizeNode as Raw } from '../../molecules/AutoSizeNode';
import { wrappable } from './wrappable';

/** 원형 `AutoSizeNode` 의 대리 부품 — 가이드에 `AutoSizeNode` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const AutoSizeNode = /* @__PURE__ */ wrappable('AutoSizeNode', () => Raw);
