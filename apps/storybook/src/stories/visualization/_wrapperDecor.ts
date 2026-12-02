/**
 * 가이드 wrapper 가 덧그리는 노드 — KAN-080 S7.
 *
 * Storybook 은 모든 스토리를 blueprint 가이드로 감싼다(`.storybook/preview.tsx`). KAN-080 부터 템플릿 · 분자가 그리는 Node 도
 * 가이드의 Node wrapper 를 거치는데, blueprint 의 Node wrapper 는 원형 Node 를 두 번 더 그린다
 * (`visualization-style-guide-catalog/src/blueprintTechnical.tsx` 의 BlueprintNode).
 * - 고스트(`data-viz-wrapper-ghost`): 노드 뒤 4px 어긋난 점선 윤곽.
 * - 바탕 받침(`data-viz-wrapper-underlay`): 고스트가 반투명한 면을 뚫고 비치지 않게 캔버스 바탕색으로 깐 같은 도형
 *   (`visualization-style-guide-catalog/src/_nodeUnderlay.tsx`). 밑에 장식을 까는 가이드 11종이 모두 두므로 가이드별 스토리에서도 뺀다.
 * 둘 다 템플릿이 Node 에 넘긴 props(data 속성 포함)를 그대로 받는다. 그래서 템플릿의 노드를 세거나 노드 안 도형을 고를 때는 뺀다.
 */

/** Node 뿌리에 붙여 wrapper 가 덧그린 노드를 뺀다. 예: `[data-bbangto-viz-bpmn-task]${NOT_DECOR}` */
export const NOT_DECOR = ':not([data-viz-wrapper-ghost]):not([data-viz-wrapper-underlay])';

/** wrapper 가 덧그리지 않은, 템플릿이 그린 Node 뿌리. */
export const REAL_NODE = `[data-bbangto-viz-node]${NOT_DECOR}`;

/** 템플릿이 그린 Node 안에서 고른다. 예: `inRealNode('[data-bbangto-viz-node-shape="diamond"]')` */
export const inRealNode = (selector: string): string => `${REAL_NODE} ${selector}`;
