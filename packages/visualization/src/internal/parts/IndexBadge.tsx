import { IndexBadge as Raw } from '../../atoms/IndexBadge';
import { wrappable } from './wrappable';

/** 원형 `IndexBadge` 의 대리 부품 — 가이드에 `IndexBadge` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const IndexBadge = /* @__PURE__ */ wrappable('IndexBadge', () => Raw);
