import { ActorGlyph as Raw } from '../../molecules/ActorGlyph';
import { wrappable } from './wrappable';

/** 원형 `ActorGlyph` 의 대리 부품 — 가이드에 `ActorGlyph` wrapper 가 있으면 그것을, 없으면 원형을 그린다(`./wrappable.tsx`). */
export const ActorGlyph = /* @__PURE__ */ wrappable('ActorGlyph', () => Raw);
