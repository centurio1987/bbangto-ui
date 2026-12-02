import { Node, vvar, type NodeProps } from '@centurio1987/bbangto-ui-visualization';

/**
 * 바탕 받침 — Node wrapper 가 실 노드 밑에 장식을 깔 때, 장식과 실 노드 사이에 둔다(KAN-080 S7).
 *
 * 템플릿 · 분자는 노드 면을 반투명하게 칠하기도 한다(C4Box 의 c4 bgTint 는 알파 0.02~0.05, ArchiMate 는 fill-opacity).
 * 그 위 글자색은 「캔버스 바탕 위에 그 면을 얹은 색」을 기준으로 정해져 있다. 그런데 실 노드 밑에 그림자 · 고스트 · 얼룩을
 * 깔면 장식이 반투명한 면을 뚫고 비쳐 글자가 묻힌다 — colorful-flat 의 C4 상자에서 글자 대비가 12.7 에서 1.0 으로 떨어졌다.
 *
 * 받침은 실 노드와 같은 도형을 캔버스 바탕색으로 불투명하게 칠한다. 그러면 장식은 노드 밖으로 비어져 나온 곳만 보이고,
 * 면 안은 글자색을 정한 전제대로 바탕 위의 그 면이 된다. 면이 불투명한 노드에서는 그림이 달라지지 않는다.
 * 뿌리를 `isolation: isolate` 로 따로 섞는다 — riso-print 는 모티프 CSS 로 모든 도형에 `mix-blend-mode: multiply` 를 거는데,
 * 받침도 그 도형이라 그대로 두면 아래 장식과 곱해져 가리지 못한다(받침을 넣어도 상자 안이 분홍으로 남았다).
 * 밑에 아무것도 깔지 않는 wrapper 에는 두지 않는다 — 노드 뒤의 격자 · 경계 면을 괜히 가리게 된다.
 * 구조는 `wrapperUnderlay.test.ts` 가 가이드마다 확인한다.
 */
export function NodeUnderlay(props: NodeProps) {
  return (
    <Node
      {...props}
      id={undefined}
      fill={vvar('canvas', 'bg')}
      stroke="none"
      strokeWidth={0}
      strokeDasharray={undefined}
      style={{ ...props.style, fillOpacity: 1, isolation: 'isolate' }}
      aria-hidden="true"
      data-viz-wrapper-underlay=""
    >
      {null}
    </Node>
  );
}
