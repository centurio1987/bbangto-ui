import React, { type ReactNode } from 'react';
import { Canvas } from '../atoms/Canvas';
import type { CanvasProps } from '../atoms/Canvas';
import { Edge } from '../internal/parts/Edge';
import { vvar } from '../tokens/contract';
import { groupVizBoxes } from '../internal/templateBoxes';

export interface SequenceParticipantSpec {
  id: string;
  x: number;
  width: number;
  name: string;
  fill?: string;
  stroke?: string;
}

export type SequenceMessageKind = 'sync' | 'async' | 'return' | 'create' | 'destroy';

export interface SequenceMessageSpec {
  id: string;
  from: string;
  to: string;
  y: number;
  label?: string;
  kind?: SequenceMessageKind;
}

export interface UMLSequenceDiagramData {
  participants: SequenceParticipantSpec[];
  messages: SequenceMessageSpec[];
}

export interface UMLSequenceDiagramProps extends Omit<CanvasProps, 'data' | 'children'> {
  children?: ReactNode;
  data?: UMLSequenceDiagramData;
  lifelineHeight?: number;
}

const HEAD_HEIGHT = 40;
const HEAD_Y = 10;
const LIFELINE_START_Y = HEAD_Y + HEAD_HEIGHT;

interface LifelineProps {
  participant: SequenceParticipantSpec;
  lifelineHeight: number;
}

function Lifeline({ participant, lifelineHeight }: LifelineProps) {
  const { x, width, name, fill, stroke } = participant;
  const cx = x + width / 2;
  // 머리 바탕은 파일럿 Lifeline 원자와 같은 캔버스 바탕이다. 이름 글자(edge.stroke)는 가이드가
  // 캔버스 위에서 읽히게 고른 색이라, 팔레트 면 위에 두면 가이드에 따라 바탕에 묻힌다(KAN-056 검토 항목 4).
  const headFill = fill ?? vvar('canvas', 'bg');
  const headStroke = stroke ?? vvar('edge', 'stroke');
  const nameFill = fill === undefined ? vvar('on', 'canvas', 'bg') : headStroke;

  return (
    <g data-bbangto-viz-lifeline data-bbangto-viz-lifeline-id={participant.id}>
      {/* header box */}
      <rect
        x={x}
        y={HEAD_Y}
        width={width}
        height={HEAD_HEIGHT}
        rx={4}
        style={{ fill: headFill, stroke: headStroke, strokeWidth: 1.5 }}
      />
      <text
        x={cx}
        y={HEAD_Y + HEAD_HEIGHT / 2 + 5}
        textAnchor="middle"
        fontSize={12}
        style={{ fill: nameFill }}
      >
        {name}
      </text>
      {/* dashed lifeline */}
      <line
        x1={cx}
        y1={LIFELINE_START_Y}
        x2={cx}
        y2={LIFELINE_START_Y + lifelineHeight}
        style={{ stroke: headStroke, strokeWidth: 1.5, strokeDasharray: '6 4' }}
      />
    </g>
  );
}

/**
 * @vizType VT-108 UML Sequence Diagram · A. 엔지니어링/소프트웨어 · dataShape: process, temporal · 구조: sequential, relational
 * @useWhen API·시나리오의 시간순 상호작용을 설계할 때
 * @useWhen 참여자 간 메시지 순서를 명세할 때
 * @avoidWhen 정적 클래스 구조는 Class(VT-101) 사용
 * @avoidWhen 상태 전이는 State(VT-107) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function UMLSequenceDiagram({
  children,
  data,
  lifelineHeight = 300,
  viewBox,
  width = '100%',
  height = '100%',
  title = 'UML Sequence Diagram',
  ...props
}: UMLSequenceDiagramProps) {
  if (children) {
    return (
      <Canvas data-viz-notation viewBox={viewBox} width={width} height={height} title={title} {...props}>
        {children}
      </Canvas>
    );
  }

  const participants = data?.participants ?? [];
  const messages = data?.messages ?? [];

  const participantMap = new Map(participants.map((p) => [p.id, p]));

  const autoViewBox = viewBox ?? (() => {
    if (!participants.length) return '0 0 600 400';
    const maxX = Math.max(...participants.map((p) => p.x + p.width)) + 20;
    const maxY = LIFELINE_START_Y + lifelineHeight + 20;
    return `0 0 ${maxX} ${maxY}`;
  })();

  // 참여자 머리 상자를 노드 위치 목록에 올린다 — 끼워 넣은(`as="group"`) 그림에서 바깥 Edge 가 `그룹id/참여자id` 로
  // 머리에 닿는다(KAN-080). 안의 메시지는 점으로 그리므로 이 목록을 보지 않는다.
  const heads = participants.map((p) => ({ id: p.id, x: p.x, y: HEAD_Y, width: p.width, height: HEAD_HEIGHT }));

  return (
    <Canvas data-viz-notation data={{ nodes: heads }} viewBox={autoViewBox} width={width} height={height} title={title} {...props}>
      {participants.map((p) => (
        <Lifeline key={p.id} participant={p} lifelineHeight={lifelineHeight} />
      ))}
      {messages.map((msg) => {
        const fromP = participantMap.get(msg.from);
        const toP = participantMap.get(msg.to);
        if (!fromP || !toP) return null;

        const fromX = fromP.x + fromP.width / 2;
        const toX = toP.x + toP.width / 2;
        const y = msg.y;

        const isReturn = msg.kind === 'return';
        const dasharray = isReturn ? '5 3' : undefined;

        return (
          <React.Fragment key={msg.id}>
            <Edge
              id={msg.id}
              from={{ x: fromX, y }}
              to={{ x: toX, y }}
              routing="straight"
              markerEnd="arrow"
              strokeDasharray={dasharray}
              strokeWidth={1.5}
            />
            {msg.label && (
              <text
                x={(fromX + toX) / 2}
                y={y - 4}
                textAnchor="middle"
                fontSize={10}
                style={{ fill: vvar('boundary', 'labelColor') }}
              >
                {msg.label}
              </text>
            )}
          </React.Fragment>
        );
      })}
    </Canvas>
  );
}

UMLSequenceDiagram.displayName = 'UMLSequenceDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
UMLSequenceDiagram.vizBoxes = groupVizBoxes(UMLSequenceDiagram);
