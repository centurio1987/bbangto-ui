import React, { type ReactNode } from 'react';
import { Canvas } from '../atoms/Canvas';
import type { CanvasProps } from '../atoms/Canvas';
import { Edge } from '../internal/parts/Edge';
import { Lifeline } from '../internal/parts/Lifeline';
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
      {/* 생명선은 원형 Lifeline(대리 부품)으로 그려 가이드의 Lifeline wrapper 를 거친다(KAN-086). 머리 상자 위치 · 크기와 점선의
          끝은 그 전과 같다. 이름 색 규칙도 그대로 둔다 — 면을 주면 이름은 테두리 색이다. 원형은 면만 주면 연결선 색을 쓰므로
          테두리를 준 경우에만 그 색을 넘긴다. */}
      {participants.map((p) => (
        <Lifeline
          key={p.id}
          data-bbangto-viz-lifeline-id={p.id}
          x={p.x + p.width / 2}
          y={HEAD_Y}
          height={HEAD_HEIGHT + lifelineHeight}
          label={p.name}
          headWidth={p.width}
          headHeight={HEAD_HEIGHT}
          headFill={p.fill}
          stroke={p.stroke}
          labelColor={p.fill !== undefined && p.stroke !== undefined ? p.stroke : undefined}
        />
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
