import { Tag as Raw } from '../../atoms/Tag';
import { wrappable } from './wrappable';

/** 원형 `Tag` 의 대리 부품 — 가이드에 `Tag` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const Tag = /* @__PURE__ */ wrappable('Tag', () => Raw);
