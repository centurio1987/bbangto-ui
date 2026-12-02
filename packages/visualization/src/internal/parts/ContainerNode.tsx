import { ContainerNode as Raw } from '../../molecules/ContainerNode';
import { wrappable } from './wrappable';

/** 원형 `ContainerNode` 의 대리 부품 — 가이드에 `ContainerNode` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const ContainerNode = /* @__PURE__ */ wrappable('ContainerNode', () => Raw);
