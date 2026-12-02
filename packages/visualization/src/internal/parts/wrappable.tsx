import React, { forwardRef, type ComponentType } from 'react';
import { useVizWrapperComponent } from '../../styleGuide/VisualizationStyleGuideProvider';

/**
 * 대리 부품 — 템플릿 · 패턴 · 분자 · 원자가 원형(atoms · molecules 의 공개 컴포넌트)을 그릴 때 이 폴더의 같은 이름 파일을
 * 부른다(KAN-080 S6, 상류 이슈 P5). 대리 부품은 가이드의 `wrapperComponents` 에서 제 이름을 찾아, 있으면 그 wrapper 를,
 * 없으면 원형을 같은 props 로 그린다. 그래서 가이드에 등록한 wrapper 가 템플릿 그림에도 나온다.
 *
 * 원형 export 는 그대로 원형이다. 원형이 스스로 wrapper 를 찾으면, 원형을 감싸 그리는 wrapper 가 자기를 다시 부르게 된다.
 * wrapper 가 없으면(Provider 밖 · wrapper 없는 가이드) 대리 부품은 DOM 을 더하지 않으므로 그림은 원형과 같다.
 *
 * 원형 하나에 파일 하나다. 한 모듈이 원형 전부를 import 하면 그 모듈을 부르는 분자와 서로 import 하는 고리가 생기고,
 * 빌드(tsup 분할)가 고리를 한 덩어리로 묶어 템플릿 하나를 가져와도 분자 전부가 딸려 온다(foundations 의 번들 크기 게이트 —
 * BarChart 하나에 60357B, 상한 13824B). 원형은 함수로 늦게 꺼내고, 호출에는 `@__PURE__` 를 달아 안 쓰는 대리 부품을 번들러가
 * 지우게 한다. 이 폴더는 공개 export 가 아니다. 새 원형을 atoms · molecules 의 index 에 내면 여기에도 파일을 더한다
 * (`templates/wrapperRouting.test.tsx` 의 정적 검사가 잡는다).
 */

type LooseProps = Record<string, unknown>;

export function wrappable<C>(name: string, raw: () => C): C {
  const Part = forwardRef<unknown, LooseProps>(function VizPart(props, ref) {
    const Use = useVizWrapperComponent<LooseProps>(name, raw() as unknown as ComponentType<LooseProps>);
    return React.createElement(Use, ref === null ? props : { ...props, ref });
  });
  Part.displayName = name;
  // Canvas 는 직접 자식 타입의 정적 함수 vizBoxes 로 상자를 registry 에 올린다(AutoSizeNode). 대리 부품도 원형의 것을 보인다.
  Object.defineProperty(Part, 'vizBoxes', { get: () => (raw() as { vizBoxes?: unknown }).vizBoxes });
  return Part as unknown as C;
}
