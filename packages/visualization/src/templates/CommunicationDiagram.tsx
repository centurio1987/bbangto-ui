import { type ReactNode } from 'react';
import { Canvas } from '../atoms/Canvas';
import type { CanvasProps } from '../atoms/Canvas';
import { Edge } from '../internal/parts/Edge';
import { EdgeLabel } from '../internal/parts/EdgeLabel';
import { ClassBox } from '../internal/parts/ClassBox';
import { vvar } from '../tokens/contract';
import { resolveLabelFont } from '../tokens/labelFont';
import { groupVizBoxes } from '../internal/templateBoxes';

/** 메시지를 주고받는 객체 — 「이름 : 클래스」 상자 */
export interface CommunicationObjectSpec {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  /** 객체 이름. 비우면 「: 클래스」 */
  name?: string;
  classifier: string;
  fill?: string;
  stroke?: string;
}

/** 링크 위 메시지 하나 — 번호(순서 · 중첩)와 글, 방향 */
export interface CommunicationMessageSpec {
  /** 순서 번호 — 「1」 · 「1.1」 · 「2」 */
  order: string;
  label: string;
  /** forward(기본) 는 링크의 from → to, backward 는 to → from */
  direction?: 'forward' | 'backward';
}

/** 객체 사이 링크 — 방향 없는 선이고, 그 위에 메시지를 번호순으로 단다 */
export interface CommunicationLinkSpec {
  id: string;
  from: string;
  to: string;
  messages?: CommunicationMessageSpec[];
}

export interface CommunicationDiagramData {
  objects: CommunicationObjectSpec[];
  links?: CommunicationLinkSpec[];
}

export interface CommunicationDiagramProps extends Omit<CanvasProps, 'data' | 'children'> {
  children?: ReactNode;
  data?: CommunicationDiagramData;
}

/** 메시지 화살표 반 길이 · 링크에서 메시지까지 · 메시지 사이 간격(가로 링크는 위로, 세로 링크는 링크를 따라) */
const ARROW_HALF = 16;
const FIRST_GAP = 14;
const STEP_ACROSS = 28;
const STEP_ALONG = 40;
const FONT = 10;
/** 메시지 라벨 상자의 기본 안쪽 여백 — EdgeLabel 원형의 기본값과 같다. 가이드가 여백을 바꾸면 글자만 그만큼 화살표에서 멀어진다 */
const LABEL_PAD = 3;

/**
 * @vizType VT-108 UML Sequence Diagram · A. 엔지니어링/소프트웨어 · dataShape: process, temporal · 구조: sequential, relational
 * @useWhen API·시나리오의 시간순 상호작용을 설계할 때
 * @useWhen 참여자 간 메시지 순서를 명세할 때
 * @avoidWhen 정적 클래스 구조는 Class(VT-101) 사용
 * @avoidWhen 상태 전이는 State(VT-107) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function CommunicationDiagram({
  children,
  data,
  viewBox,
  width = '100%',
  height = '100%',
  title = 'Communication Diagram',
  ...props
}: CommunicationDiagramProps) {
  if (children) {
    return (
      <Canvas data-viz-notation viewBox={viewBox} width={width} height={height} title={title} {...props}>
        {children}
      </Canvas>
    );
  }

  const objects = data?.objects ?? [];
  const links = data?.links ?? [];
  const allNodes = objects.map((o) => ({ id: o.id, x: o.x, y: o.y, width: o.width, height: o.height }));
  const byId = new Map(objects.map((o) => [o.id, o]));

  const autoViewBox = viewBox ?? (() => {
    if (!allNodes.length) return '0 0 600 400';
    const maxX = Math.max(...allNodes.map((n) => n.x + n.width)) + 20;
    const maxY = Math.max(...allNodes.map((n) => n.y + n.height)) + 20;
    return `0 0 ${maxX} ${maxY}`;
  })();

  const ink = vvar('on', 'canvas', 'bg');

  return (
    <Canvas data-viz-notation data={{ nodes: allNodes }} viewBox={autoViewBox} width={width} height={height} title={title} {...props}>
      {objects.map((o) => (
        // 이름 칸 하나인 상자 — 속성 · 연산이 없어 ClassBox 가 빈 칸을 그리지 않는다
        <ClassBox
          key={o.id}
          id={o.id}
          x={o.x}
          y={o.y}
          width={o.width}
          height={o.height}
          name={o.name ? `${o.name} : ${o.classifier}` : `: ${o.classifier}`}
          fill={o.fill}
          stroke={o.stroke}
        />
      ))}
      {links.map((l) => {
        const a = byId.get(l.from);
        const b = byId.get(l.to);
        const msgs = l.messages ?? [];
        // 메시지 자리 — 두 객체 가운데를 잇는 방향 d 와, 그 옆(가로 링크는 위, 세로 링크는 왼쪽) 방향 p
        let place: ((i: number) => { x: number; y: number }) | null = null;
        let d = { x: 1, y: 0 };
        let p = { x: 0, y: -1 };
        let horizontal = true;
        if (a && b) {
          const ac = { x: a.x + a.width / 2, y: a.y + a.height / 2 };
          const bc = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
          const len = Math.hypot(bc.x - ac.x, bc.y - ac.y) || 1;
          d = { x: (bc.x - ac.x) / len, y: (bc.y - ac.y) / len };
          p = { x: d.y, y: -d.x };
          if (p.y > 1e-6 || (Math.abs(p.y) <= 1e-6 && p.x > 0)) p = { x: -p.x, y: -p.y };
          const mid = { x: (ac.x + bc.x) / 2, y: (ac.y + bc.y) / 2 };
          horizontal = Math.abs(d.x) >= Math.abs(d.y);
          // 가로 링크: 글이 화살표 위에 가운데 맞춤이라 메시지를 위로(링크에서 멀어지게) 쌓는다.
          // 세로 링크: 글이 화살표 왼쪽으로 길게 나가므로 옆으로 쌓으면 글끼리 겹친다 — 링크를 따라 위아래로 쌓는다.
          const n = msgs.length;
          // 삼항 안에 화살표 함수 둘을 두면 Storybook 문서 플러그인의 파서가 반환 형식 표기로 잘못 읽는다 — if 로 가른다
          if (horizontal) {
            place = (i) => ({ x: mid.x + p.x * (FIRST_GAP + i * STEP_ACROSS), y: mid.y + p.y * (FIRST_GAP + i * STEP_ACROSS) });
          } else {
            place = (i) => {
              const along = (i - (n - 1) / 2) * STEP_ALONG;
              return { x: mid.x + p.x * FIRST_GAP + d.x * along, y: mid.y + p.y * FIRST_GAP + d.y * along };
            };
          }
        }
        return (
          <g key={l.id}>
            <Edge from={l.from} to={l.to} markerEnd="none" strokeWidth={1.5} data-bbangto-viz-communication-link={l.id} />
            {place &&
              msgs.map((m, i) => {
                const base = place!(i);
                const s = m.direction === 'backward' ? -1 : 1;
                const from = { x: base.x - d.x * ARROW_HALF * s, y: base.y - d.y * ARROW_HALF * s };
                const to = { x: base.x + d.x * ARROW_HALF * s, y: base.y + d.y * ARROW_HALF * s };
                const text = `${m.order}: ${m.label}`;
                // 가로 링크는 화살표 위에 가운데 맞춤, 세로 링크는 화살표 왼쪽에 끝 맞춤. 연결선 라벨 원형으로 그려 가이드의 라벨
                // 장식이 닿는다(KAN-090). 상자의 화살표 쪽 끝을 기준점에 두어(가로는 아래 끝, 세로는 오른쪽 끝) 가이드가 글자 크기 ·
                // 여백을 키워도 상자가 화살표와 겹치지 않는다. 가이드가 없으면 바탕 없이 예전 글자 위치(가로는 글자 가운데가 화살표
                // 위 10px, 세로는 글자 끝이 화살표 왼쪽 8px — 기본 여백 3 을 더한 값)에 그대로 놓인다.
                const tx = horizontal ? base.x : base.x + p.x * (8 - LABEL_PAD);
                const ty = horizontal ? base.y + p.y * (10 - FONT / 2 - LABEL_PAD) : base.y;
                return (
                  <g key={`${l.id}-${m.order}`} data-bbangto-viz-message={m.order}>
                    <Edge from={from} to={to} routing="straight" markerEnd="arrow" strokeWidth={1.2} strokeDasharray="none" />
                    <EdgeLabel
                      x={tx}
                      y={ty}
                      anchor={horizontal ? 'bottom' : 'right'}
                      label={text}
                      fontSize={FONT}
                      fontFamily={resolveLabelFont(text)}
                      fill={ink}
                      bgFill="none"
                    />
                  </g>
                );
              })}
          </g>
        );
      })}
    </Canvas>
  );
}

CommunicationDiagram.displayName = 'CommunicationDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
CommunicationDiagram.vizBoxes = groupVizBoxes(CommunicationDiagram);
