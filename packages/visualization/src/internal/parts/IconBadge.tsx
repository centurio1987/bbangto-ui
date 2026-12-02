import { IconBadge as Raw } from '../../atoms/IconBadge';
import { wrappable } from './wrappable';

/** 원형 `IconBadge` 의 대리 부품 — 가이드에 `IconBadge` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const IconBadge = /* @__PURE__ */ wrappable('IconBadge', () => Raw);
