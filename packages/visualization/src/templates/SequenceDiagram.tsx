import React, { type ReactNode } from 'react';
import { Canvas } from '../atoms/Canvas';
import type { CanvasProps } from '../atoms/Canvas';
import { Edge } from '../internal/parts/Edge';
import { Lifeline } from '../internal/parts/Lifeline';
import { Boundary } from '../internal/parts/Boundary';
import { EdgeLabel } from '../internal/parts/EdgeLabel';
import { vvar } from '../tokens/contract';
import { groupVizBoxes } from '../internal/templateBoxes';

export type SeqMessageKind = 'sync' | 'async' | 'return' | 'create' | 'destroy';
export type SeqFragmentKind = 'loop' | 'alt' | 'opt' | 'ref' | 'par';

export interface SeqParticipantSpec {
  id: string;
  x: number;
  width?: number;
  name: string;
  fill?: string;
  stroke?: string;
}

export interface SeqMessageSpec {
  id: string;
  from: string;
  to: string;
  y: number;
  label?: string;
  kind?: SeqMessageKind;
}

export interface SeqActivationSpec {
  participantId: string;
  startY: number;
  endY: number;
  width?: number;
}

export interface SeqFragmentSpec {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  kind: SeqFragmentKind;
  guard?: string;
}

export interface SequenceDiagramData {
  participants: SeqParticipantSpec[];
  messages: SeqMessageSpec[];
  activations?: SeqActivationSpec[];
  fragments?: SeqFragmentSpec[];
}

export interface SequenceDiagramProps extends Omit<CanvasProps, 'data' | 'children'> {
  children?: ReactNode;
  data?: SequenceDiagramData;
  lifelineHeight?: number;
  lifelineY?: number;
  monoFont?: boolean;
}

const HEAD_HEIGHT = 36;
/**
 * 메시지 이름 상자 아래 끝과 화살표 사이(KAN-090). 화살표 굵기 1.5 의 위쪽 가장자리(0.75)를 넘지 않으면서, 가이드 없이 그린 글자
 * 가운데가 예전(글자 바닥을 화살표 위 5px 에 둠)과 2px 안에 들도록 Storybook 「Message Label Wrapper Gate」에서 잰 값으로 골랐다.
 */
const MESSAGE_LABEL_GAP = 1;

/**
 * @vizType VT-108 UML Sequence Diagram · A. 엔지니어링/소프트웨어 · dataShape: process, temporal · 구조: sequential, relational
 * @useWhen API·시나리오의 시간순 상호작용을 설계할 때
 * @useWhen 참여자 간 메시지 순서를 명세할 때
 * @avoidWhen 정적 클래스 구조는 Class(VT-101) 사용
 * @avoidWhen 상태 전이는 State(VT-107) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function SequenceDiagram({
  children,
  data,
  lifelineHeight = 300,
  lifelineY = 10,
  monoFont = false,
  viewBox,
  width = '100%',
  height = '100%',
  title = 'Sequence Diagram',
  ...props
}: SequenceDiagramProps) {
  if (children) {
    return (
      <Canvas data-viz-notation viewBox={viewBox} width={width} height={height} title={title} {...props}>
        {children}
      </Canvas>
    );
  }

  const participants = data?.participants ?? [];
  const messages = data?.messages ?? [];
  const activations = data?.activations ?? [];
  const fragments = data?.fragments ?? [];

  const participantMap = new Map(participants.map((p) => [p.id, p]));

  const autoViewBox = viewBox ?? (() => {
    if (!participants.length) return '0 0 600 400';
    const maxX = Math.max(...participants.map((p) => p.x + (p.width ?? 80))) + 20;
    const maxY = lifelineY + HEAD_HEIGHT + lifelineHeight + 20;
    return `0 0 ${maxX} ${maxY}`;
  })();

  // 참여자 머리 상자를 노드 위치 목록에 올린다 — 끼워 넣은(`as="group"`) 그림에서 바깥 Edge 가 `그룹id/참여자id` 로
  // 머리에 닿는다(KAN-080). 안의 메시지는 점으로 그리므로 이 목록을 보지 않는다.
  const heads = participants.map((p) => ({ id: p.id, x: p.x, y: lifelineY, width: p.width ?? 80, height: HEAD_HEIGHT }));

  return (
    <Canvas data-viz-notation data={{ nodes: heads }} viewBox={autoViewBox} width={width} height={height} title={title} {...props}>
      {/* Fragments (behind lifelines) */}
      {fragments.map((f) => (
        <Boundary
          key={f.id}
          x={f.x}
          y={f.y}
          width={f.width}
          height={f.height}
          label={`${f.kind}${f.guard ? ` [${f.guard}]` : ''}`}
          dashPattern="4 3"
          strokeWidth={1.5}
        />
      ))}

      {/* Lifelines */}
      {participants.map((p) => {
        const headWidth = p.width ?? 80;
        return (
          <Lifeline
            key={p.id}
            x={p.x + headWidth / 2}
            y={lifelineY}
            height={HEAD_HEIGHT + lifelineHeight}
            label={p.name}
            headWidth={headWidth}
            headHeight={HEAD_HEIGHT}
            // 지정한 색이 있을 때만 넘긴다 — 넘기지 않으면 Lifeline 이 캔버스 머리와 그 위 글자색을 쓴다(KAN-075).
            headFill={p.fill}
            stroke={p.stroke}
            labelFontFamily={monoFont ? vvar('typography', 'monoFont') : undefined}
          />
        );
      })}

      {/* Activation bars */}
      {activations.map((act, i) => {
        const p = participantMap.get(act.participantId);
        if (!p) return null;
        const cx = p.x + (p.width ?? 80) / 2;
        const barW = act.width ?? 10;
        return (
          <rect
            key={i}
            data-bbangto-viz-activation
            x={cx - barW / 2}
            y={act.startY}
            width={barW}
            height={act.endY - act.startY}
            style={{ fill: vvar('canvas', 'bg'), stroke: vvar('edge', 'stroke'), strokeWidth: 1.5 }}
          />
        );
      })}

      {/* Messages */}
      {messages.map((msg) => {
        const fromP = participantMap.get(msg.from);
        const toP = participantMap.get(msg.to);
        if (!fromP || !toP) return null;

        const fromX = fromP.x + (fromP.width ?? 80) / 2;
        const toX = toP.x + (toP.width ?? 80) / 2;
        const y = msg.y;
        const isReturn = msg.kind === 'return';
        const isAsync = msg.kind === 'async';

        return (
          <React.Fragment key={msg.id}>
            <Edge
              id={msg.id}
              from={{ x: fromX, y }}
              to={{ x: toX, y }}
              routing="straight"
              markerEnd={isAsync ? 'arrowOpen' : 'arrow'}
              strokeDasharray={isReturn ? '5 3' : undefined}
              strokeWidth={1.5}
            />
            {/* 메시지 이름 — 연결선 라벨 원형으로 그려 가이드의 라벨 장식이 닿는다(KAN-090). 상자 아래 끝을 화살표 위
                MESSAGE_LABEL_GAP 에 두어(anchor="bottom") 가이드가 글자 크기 · 여백을 키워도 상자가 위로만 커져 화살표와 겹치지
                않는다. 가이드가 없으면 바탕 없이(bgFill="none") 지금 글자 크기 · 서체 · 글자색 그대로다. */}
            {msg.label && (
              <EdgeLabel
                x={(fromX + toX) / 2}
                y={y - MESSAGE_LABEL_GAP}
                anchor="bottom"
                label={msg.label}
                fontSize={10}
                fontFamily={monoFont ? vvar('typography', 'monoFont') : vvar('typography', 'titleFont')}
                fill={vvar('boundary', 'labelColor')}
                bgFill="none"
              />
            )}
          </React.Fragment>
        );
      })}
    </Canvas>
  );
}

SequenceDiagram.displayName = 'SequenceDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
SequenceDiagram.vizBoxes = groupVizBoxes(SequenceDiagram);
