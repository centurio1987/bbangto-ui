---
card: KAN-080-RN47PY
title: P 계열 2차(P5~P11) 해소 — 유형 템플릿의 조립 가능성
created: 2026-12-03
branch: main
worktree: /home/centurio/bbangto-ui
base: 1cb172c
status: 검토 대기
merged: bb389ebc0521
---

# KAN-080-RN47PY 검토 요청 — P 계열 2차(P5~P11) 해소 — 유형 템플릿의 조립 가능성

카드: [KAN-080-RN47PY.md](../cards/KAN-080-RN47PY.md)

> 이 문서는 **검토를 위해 만든 문서**다. 수행 내역은 카드 실행 문서에 있고, 시작 전
> 계획은 배치 문서에 있다. 여기 있는 것은 "지금 이 브랜치를 무엇으로 판정하는가" 뿐이다.

## 1. 검토 대상

| 항목 | 값 |
|---|---|
| 브랜치 | `main` — **머지됨**(카드 브랜치 `KAN-080-RN47PY` 의 끝 `bb389ebc0521` 을 main 에 병합), 대상은 아래 고정 범위 |
| 워크트리 | `/home/centurio/bbangto-ui` |
| 베이스 | `1cb172c` |
| 변경 훑기 | `git diff 1cb172c..bb389ebc0521` |

**커밋 22건**

```text
e67e098 kanban: KAN-080-RN47PY 검토 1번 의견 반영 기록 · 새 카드로 넘긴 셋 적어 둠
7420d6b fix(visualization): 끼워 넣은 샘플 도식의 깨진 곳 — 그룹 상자 · 경계 이름표 · 배치 (KAN-080 검토 1번)
4082068 kanban: KAN-080-RN47PY 검토 판정 반영 — 항목 2~6 승인, 1번 추가 의견(샘플 도식이 깨져 있음)
edf3700 kanban: KAN-080-RN47PY S11 끝 · 검토로 옮김 — 검토서(판단 항목 6)와 첨부 그림
680e0f4 docs(visualization): README 「바뀐 동작」 절 — 글자 폭 · 가이드 wrapper · 템플릿 끼워 넣기 (KAN-080 S11)
86b3206 KAN-080-RN47PY S11: 소비자 모양 예시 스토리와 묶음 3 변경셋
3aeb5ce KAN-080-RN47PY S10: 템플릿 vizBoxes 로 바깥 Edge 가 그룹 · 안 노드에 닿는다
fd9f0b4 KAN-080-RN47PY S9: Canvas 가 as="group" 으로 바깥 Canvas 안의 <g> 를 그린다
c331eb2 KAN-080-RN47PY S8: 끼워 넣기 시험(빨강)과 묶음 3 착수 판단
bbb321c KAN-080-RN47PY S7: 가이드 wrapper 를 켠 그림을 확인하고 겹침을 고친다 · 묶음 2 닫음
7499449 KAN-080-RN47PY S6: 템플릿 · 분자 · Edge 가 이름으로 가이드 wrapper 를 찾는다
ff576b0 KAN-080-RN47PY S5: 가이드 wrapper 경유 시험(빨강)과 묶음 2 착수 판단
e2e0c04 kanban: KAN-080-RN47PY S4 완료 · 묶음 1 닫음
ebf1b59 feat(visualization): 내용으로 크기를 정하는 노드(AutoSizeNode)와 Canvas 의 vizBoxes 등록 (KAN-080 S4)
ab8c6fb kanban: KAN-080-RN47PY S3 완료
e0634c4 feat(visualization): Provider 가 글자 폭 측정기(measureText)를 받아 라벨 부품에 내린다 (KAN-080 S3)
98110bb kanban: KAN-080-RN47PY S2 완료
a0baf96 feat(visualization): 글자 폭 어림을 geometry/text.ts 하나로 모으고 한글 · 한자 · 가나를 1em 으로 센다 (KAN-080 S2)
798f1d0 kanban: KAN-080-RN47PY S1 완료
4423a59 test(visualization): 글자 폭 어림이 한글 · 한자 · 가나를 1em 으로 세는지 — 시험 먼저 (KAN-080 S1)
36843ff kanban: init 을 다시 불러 빠진 환경을 채움 — .gitignore 에 실행 표시(run.json), .gitattributes 병합 정책, 요청서 폴더
5edcc1e kanban: KAN-080-RN47PY 진행 중으로 이동 — 「순차 진행」, 묶음 1 시작
```

**변경 파일 210개 (+7097 −493)**

| 파일 | 상태 | 추가 | 삭제 |
|---|:--:|---:|---:|
| `.changeset/kan-080-embed-group.md` | M | 17 | 0 |
| `.changeset/kan-080-guide-wrappers-in-templates.md` | M | 16 | 0 |
| `.changeset/kan-080-text-width-and-auto-size.md` | M | 15 | 0 |
| `.gitattributes` | M | 7 | 0 |
| `.gitignore` | M | 3 | 0 |
| `.kanban/archive.jsonl` | M | 2 | 0 |
| `.kanban/log.md` | M | 2 | 2 |
| `.kanban/reviews/KAN-080-RN47PY.events.jsonl` | M | 19 | 0 |
| `.kanban/reviews/KAN-080-RN47PY.review.json` | M | 21 | 0 |
| `.kanban/state.json` | M | 25 | 26 |
| `KANBAN.board.html` | M | 2 | 2 |
| `KANBAN.md` | M | 13 | 12 |
| `KANBAN/batches/KAN-080-RN47PY.batch1.md` | M | 1 | 0 |
| `KANBAN/batches/KAN-080-RN47PY.batch2.md` | M | 1 | 0 |
| `KANBAN/batches/KAN-080-RN47PY.batch3.md` | M | 6 | 0 |
| `KANBAN/cards/KAN-080-RN47PY.md` | M | 49 | 11 |
| `KANBAN/requests/backlog/.gitkeep` | M | 0 | 0 |
| `KANBAN/requests/doing/.gitkeep` | M | 0 | 0 |
| `KANBAN/requests/done/.gitkeep` | M | 0 | 0 |
| `KANBAN/requests/review/.gitkeep` | M | 0 | 0 |
| `KANBAN/requests/todo/.gitkeep` | M | 0 | 0 |
| `KANBAN/reviews/KAN-080-RN47PY.assets/0a3281e7db36.narrow.png` | B | 0 | 0 |
| `KANBAN/reviews/KAN-080-RN47PY.assets/0a3281e7db36.png` | B | 0 | 0 |
| `KANBAN/reviews/KAN-080-RN47PY.assets/2d00bf140b63.png` | B | 0 | 0 |
| `KANBAN/reviews/KAN-080-RN47PY.assets/78d9c443c615.narrow.png` | B | 0 | 0 |
| `KANBAN/reviews/KAN-080-RN47PY.assets/78d9c443c615.png` | B | 0 | 0 |
| `KANBAN/reviews/KAN-080-RN47PY.assets/810c9c00c80d.png` | B | 0 | 0 |
| `KANBAN/reviews/KAN-080-RN47PY.assets/ab653413fb6e.png` | B | 0 | 0 |
| `KANBAN/reviews/KAN-080-RN47PY.assets/fc54f963146f.narrow.png` | B | 0 | 0 |
| `KANBAN/reviews/KAN-080-RN47PY.assets/fc54f963146f.png` | B | 0 | 0 |
| `KANBAN/reviews/KAN-080-RN47PY.review.html` | M | 2700 | 0 |
| `KANBAN/reviews/KAN-080-RN47PY.review.md` | M | 513 | 0 |
| `apps/storybook/src/stories/ExtendWhenMissing.stories.tsx` | M | 6 | 3 |
| `apps/storybook/src/stories/VizStyleGuideBentoStat01.stories.tsx` | M | 3 | 2 |
| `apps/storybook/src/stories/visualization/Atoms.stories.tsx` | M | 5 | 13 |
| `apps/storybook/src/stories/visualization/DiagramExamples.stories.tsx` | M | 2 | 1 |
| `apps/storybook/src/stories/visualization/DiagramsP3.stories.tsx` | M | 3 | 2 |
| `apps/storybook/src/stories/visualization/Embedding.stories.tsx` | M | 172 | 0 |
| `apps/storybook/src/stories/visualization/G1Templates.stories.tsx` | M | 7 | 6 |
| `apps/storybook/src/stories/visualization/G2Templates.stories.tsx` | M | 7 | 6 |
| `apps/storybook/src/stories/visualization/G4Templates.stories.tsx` | M | 5 | 4 |
| `apps/storybook/src/stories/visualization/Headless.stories.tsx` | M | 2 | 1 |
| `apps/storybook/src/stories/visualization/Molecules.stories.tsx` | M | 73 | 5 |
| `apps/storybook/src/stories/visualization/Structure.stories.tsx` | M | 3 | 2 |
| `apps/storybook/src/stories/visualization/TextWidth.stories.tsx` | M | 114 | 0 |
| `apps/storybook/src/stories/visualization/TokenWiringGate.stories.tsx` | M | 5 | 4 |
| `apps/storybook/src/stories/visualization/_wrapperDecor.ts` | M | 20 | 0 |
| `packages/visualization-style-guide-catalog/src/_nodeUnderlay.tsx` | M | 33 | 0 |
| `packages/visualization-style-guide-catalog/src/bauhausGeometric.tsx` | M | 2 | 0 |
| `packages/visualization-style-guide-catalog/src/bentoStat.tsx` | M | 2 | 0 |
| `packages/visualization-style-guide-catalog/src/blueprintTechnical.tsx` | M | 3 | 1 |
| `packages/visualization-style-guide-catalog/src/colorfulFlat.tsx` | M | 2 | 0 |
| `packages/visualization-style-guide-catalog/src/dopamineMax.tsx` | M | 2 | 0 |
| `packages/visualization-style-guide-catalog/src/glitchDuotone.tsx` | M | 2 | 0 |
| `packages/visualization-style-guide-catalog/src/inkLineDuotone.tsx` | M | 1 | 1 |
| `packages/visualization-style-guide-catalog/src/memphisPattern.tsx` | M | 2 | 0 |
| `packages/visualization-style-guide-catalog/src/neobrutalist.tsx` | M | 2 | 0 |
| `packages/visualization-style-guide-catalog/src/organicBlob.tsx` | M | 2 | 0 |
| `packages/visualization-style-guide-catalog/src/risoPrint.tsx` | M | 2 | 0 |
| `packages/visualization-style-guide-catalog/src/ukiyoeFlat.tsx` | M | 2 | 0 |
| `packages/visualization-style-guide-catalog/src/wrapperText.test.ts` | M | 27 | 0 |
| `packages/visualization-style-guide-catalog/src/wrapperUnderlay.test.ts` | M | 104 | 0 |
| `packages/visualization/README.md` | M | 57 | 0 |
| `packages/visualization/src/atoms/Boundary.tsx` | M | 24 | 19 |
| `packages/visualization/src/atoms/Canvas.tsx` | M | 135 | 34 |
| `packages/visualization/src/atoms/Edge.tsx` | M | 6 | 3 |
| `packages/visualization/src/atoms/EdgeLabel.tsx` | M | 20 | 11 |
| `packages/visualization/src/atoms/MilestoneMarker.tsx` | M | 3 | 1 |
| `packages/visualization/src/atoms/NodeLabel.test.tsx` | M | 21 | 0 |
| `packages/visualization/src/atoms/NodeLabel.tsx` | M | 14 | 8 |
| `packages/visualization/src/atoms/index.ts` | M | 1 | 1 |
| `packages/visualization/src/atoms/textMeasure.test.tsx` | M | 111 | 0 |
| `packages/visualization/src/geometry/index.ts` | M | 1 | 0 |
| `packages/visualization/src/geometry/nodeSize.test.ts` | M | 107 | 0 |
| `packages/visualization/src/geometry/nodeSize.ts` | M | 131 | 0 |
| `packages/visualization/src/geometry/text.test.ts` | M | 133 | 0 |
| `packages/visualization/src/geometry/text.ts` | M | 104 | 10 |
| `packages/visualization/src/index.ts` | M | 1 | 0 |
| `packages/visualization/src/internal/fitViewBox.test.ts` | M | 20 | 0 |
| `packages/visualization/src/internal/fitViewBox.ts` | M | 10 | 0 |
| `packages/visualization/src/internal/parts/ActorGlyph.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/AutoSizeNode.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/Axis.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/BandEdge.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/Boundary.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/C4Box.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/CalloutLeader.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/ClassBox.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/ContainerNode.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/DatabaseNode.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/DecisionNode.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/Edge.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/EdgeLabel.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/EntityTable.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/ExternalNode.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/GridLayer.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/IconBadge.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/IndexBadge.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/IsoPrism.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/Lane.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/LegendBlock.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/Lifeline.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/MilestoneMarker.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/MockupNode.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/Node.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/NodeLabel.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/PersonNode.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/PictographUnit.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/ProcessNode.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/ProportionBlock.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/PyramidLayer.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/QueueNode.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/RingSegment.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/StatCard.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/StatNumber.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/StateNode.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/StepConnector.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/Tag.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/VsDivider.tsx` | M | 5 | 0 |
| `packages/visualization/src/internal/parts/parts.test.tsx` | M | 78 | 0 |
| `packages/visualization/src/internal/parts/wrappable.tsx` | M | 30 | 0 |
| `packages/visualization/src/internal/templateBoxes.ts` | M | 76 | 0 |
| `packages/visualization/src/internal/testing/templateCases.tsx` | M | 644 | 0 |
| `packages/visualization/src/molecules/AutoSizeNode.test.tsx` | M | 91 | 0 |
| `packages/visualization/src/molecules/AutoSizeNode.tsx` | M | 87 | 0 |
| `packages/visualization/src/molecules/C4Box.tsx` | M | 3 | 3 |
| `packages/visualization/src/molecules/ContainerNode.tsx` | M | 3 | 3 |
| `packages/visualization/src/molecules/DatabaseNode.tsx` | M | 3 | 3 |
| `packages/visualization/src/molecules/DecisionNode.tsx` | M | 3 | 3 |
| `packages/visualization/src/molecules/ExternalNode.tsx` | M | 3 | 3 |
| `packages/visualization/src/molecules/LegendBlock.tsx` | M | 4 | 4 |
| `packages/visualization/src/molecules/PersonNode.tsx` | M | 3 | 3 |
| `packages/visualization/src/molecules/ProcessNode.tsx` | M | 3 | 3 |
| `packages/visualization/src/molecules/QueueNode.tsx` | M | 3 | 3 |
| `packages/visualization/src/molecules/StatCard.tsx` | M | 1 | 1 |
| `packages/visualization/src/molecules/StepConnector.tsx` | M | 1 | 1 |
| `packages/visualization/src/molecules/index.ts` | M | 2 | 0 |
| `packages/visualization/src/patterns/AnnotatedIllustration.tsx` | M | 1 | 1 |
| `packages/visualization/src/patterns/Comparison.tsx` | M | 3 | 3 |
| `packages/visualization/src/patterns/Cycle.tsx` | M | 4 | 4 |
| `packages/visualization/src/patterns/GeoMap.tsx` | M | 3 | 2 |
| `packages/visualization/src/patterns/Hierarchy.tsx` | M | 4 | 4 |
| `packages/visualization/src/patterns/Pathways.tsx` | M | 3 | 3 |
| `packages/visualization/src/patterns/ProcessSteps.tsx` | M | 3 | 3 |
| `packages/visualization/src/patterns/Sketchnote.tsx` | M | 3 | 3 |
| `packages/visualization/src/patterns/Statistics.tsx` | M | 4 | 4 |
| `packages/visualization/src/patterns/TimelineRoadmap.tsx` | M | 2 | 2 |
| `packages/visualization/src/styleGuide/VisualizationStyleGuideProvider.tsx` | M | 15 | 2 |
| `packages/visualization/src/templates/ActivityDiagram.tsx` | M | 8 | 5 |
| `packages/visualization/src/templates/ArchiMateDiagram.tsx` | M | 61 | 41 |
| `packages/visualization/src/templates/ArchiMateViewpointDiagram.tsx` | M | 7 | 4 |
| `packages/visualization/src/templates/ArchitectureDiagram.tsx` | M | 13 | 12 |
| `packages/visualization/src/templates/AreaChart.tsx` | M | 2 | 1 |
| `packages/visualization/src/templates/BPMNCollaborationDiagram.tsx` | M | 8 | 4 |
| `packages/visualization/src/templates/BPMNDiagram.tsx` | M | 8 | 4 |
| `packages/visualization/src/templates/BarChart.tsx` | M | 2 | 1 |
| `packages/visualization/src/templates/BlockDiagram.tsx` | M | 7 | 3 |
| `packages/visualization/src/templates/Boxplot.tsx` | M | 2 | 1 |
| `packages/visualization/src/templates/C4CodeDiagram.tsx` | M | 10 | 10 |
| `packages/visualization/src/templates/C4ComponentDiagram.tsx` | M | 10 | 10 |
| `packages/visualization/src/templates/C4ContainerDiagram.tsx` | M | 14 | 14 |
| `packages/visualization/src/templates/C4ContextDiagram.tsx` | M | 12 | 12 |
| `packages/visualization/src/templates/C4DeploymentDiagram.tsx` | M | 6 | 2 |
| `packages/visualization/src/templates/C4DynamicDiagram.tsx` | M | 10 | 6 |
| `packages/visualization/src/templates/C4SystemLandscapeDiagram.tsx` | M | 11 | 7 |
| `packages/visualization/src/templates/ClassDiagram.tsx` | M | 6 | 2 |
| `packages/visualization/src/templates/CommunicationDiagram.tsx` | M | 5 | 2 |
| `packages/visualization/src/templates/ConceptMap.tsx` | M | 7 | 4 |
| `packages/visualization/src/templates/DMNDiagram.tsx` | M | 6 | 3 |
| `packages/visualization/src/templates/DataFlowDiagram.tsx` | M | 8 | 5 |
| `packages/visualization/src/templates/DataLineage.tsx` | M | 6 | 3 |
| `packages/visualization/src/templates/DotPlot.tsx` | M | 2 | 1 |
| `packages/visualization/src/templates/ERDiagram.tsx` | M | 6 | 2 |
| `packages/visualization/src/templates/Flowchart.tsx` | M | 8 | 4 |
| `packages/visualization/src/templates/GanttChart.tsx` | M | 2 | 1 |
| `packages/visualization/src/templates/Histogram.tsx` | M | 2 | 1 |
| `packages/visualization/src/templates/IsometricScene.tsx` | M | 1 | 1 |
| `packages/visualization/src/templates/KanbanBoard.tsx` | M | 3 | 3 |
| `packages/visualization/src/templates/LineChart.tsx` | M | 2 | 1 |
| `packages/visualization/src/templates/Mindmap.tsx` | M | 6 | 3 |
| `packages/visualization/src/templates/NetworkGraph.tsx` | M | 6 | 3 |
| `packages/visualization/src/templates/NetworkTopology.tsx` | M | 9 | 4 |
| `packages/visualization/src/templates/ObjectDiagram.tsx` | M | 6 | 2 |
| `packages/visualization/src/templates/PacketDiagram.tsx` | M | 2 | 1 |
| `packages/visualization/src/templates/QuadrantChart.tsx` | M | 1 | 1 |
| `packages/visualization/src/templates/RadialGauge.tsx` | M | 1 | 1 |
| `packages/visualization/src/templates/RequirementDiagram.tsx` | M | 4 | 1 |
| `packages/visualization/src/templates/SankeyDiagram.tsx` | M | 1 | 1 |
| `packages/visualization/src/templates/ScatterPlot.tsx` | M | 2 | 1 |
| `packages/visualization/src/templates/ScreenFlow.tsx` | M | 6 | 3 |
| `packages/visualization/src/templates/SequenceDiagram.tsx` | M | 21 | 15 |
| `packages/visualization/src/templates/SitemapTree.tsx` | M | 2 | 2 |
| `packages/visualization/src/templates/StackedBarChart.tsx` | M | 2 | 1 |
| `packages/visualization/src/templates/StateDiagram.tsx` | M | 6 | 2 |
| `packages/visualization/src/templates/SysMLBlockDiagram.tsx` | M | 5 | 2 |
| `packages/visualization/src/templates/TimelineDiagram.tsx` | M | 2 | 2 |
| `packages/visualization/src/templates/UMLComponentDiagram.tsx` | M | 9 | 4 |
| `packages/visualization/src/templates/UMLDeploymentDiagram.tsx` | M | 10 | 5 |
| `packages/visualization/src/templates/UMLPackageDiagram.tsx` | M | 6 | 3 |
| `packages/visualization/src/templates/UMLSequenceDiagram.tsx` | M | 9 | 2 |
| `packages/visualization/src/templates/UseCaseDiagram.tsx` | M | 9 | 6 |
| `packages/visualization/src/templates/UserJourneyGantt.tsx` | M | 2 | 1 |
| `packages/visualization/src/templates/UserJourneyMap.tsx` | M | 1 | 1 |
| `packages/visualization/src/templates/ViewpointFrame.tsx` | M | 1 | 1 |
| `packages/visualization/src/templates/WaterfallChart.tsx` | M | 2 | 1 |
| `packages/visualization/src/templates/WorkBreakdownStructure.tsx` | M | 2 | 2 |
| `packages/visualization/src/templates/ZenUMLDiagram.tsx` | M | 3 | 0 |
| `packages/visualization/src/templates/embedGroup.test.tsx` | M | 235 | 0 |
| `packages/visualization/src/templates/wrapperRouting.test.tsx` | M | 265 | 0 |
| `packages/visualization/tsup.config.ts` | M | 2 | 0 |

**롤백 태그 14개**

```text
kan/KAN-080-RN47PY/S1
kan/KAN-080-RN47PY/S10
kan/KAN-080-RN47PY/S11
kan/KAN-080-RN47PY/S2
kan/KAN-080-RN47PY/S3
kan/KAN-080-RN47PY/S4
kan/KAN-080-RN47PY/S5
kan/KAN-080-RN47PY/S6
kan/KAN-080-RN47PY/S7
kan/KAN-080-RN47PY/S8
kan/KAN-080-RN47PY/S9
kan/KAN-080-RN47PY/batch1
kan/KAN-080-RN47PY/batch2
kan/KAN-080-RN47PY/batch3
```

## 2. 검증 — 기준과 실행 결과

<!-- 기준은 카드 실행 문서 「검증」 절의 사본이다. 원본은 KANBAN/cards/KAN-080-RN47PY.md 이므로
     기준이 바뀌면 그쪽을 고치고 review-init --refresh 로 이 항만 다시 만든다.
     결과는 작업한 쪽이 이미 돌린 것이다 — 검토자에게 다시 돌리라고 시키지 않는다.
     **다시 돌려 아래와 다르게 나오면 그 자체가 반려할 이유다.** -->

**기준**

- 품질 게이트 다섯이 초록이다: `pnpm typecheck` · `pnpm build` · `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pnpm test`(이 머신은 한국어 언어 설정이라 Calendar 스토리 7건이 글자를 못 찾는다 — HANDOFF.md) · `pnpm --filter storybook build` · `pnpm test:unit`.
- 서버 렌더 시험 세 벌이 템플릿 전부에서 초록이다: 선언 필드(`templates/edgeLabels.test.tsx`, KAN-082 에서 이어받음) · wrapper 경유(S5) · 끼워 넣기(S8).
- 브라우저 폭 시험(S1): 한글 · 라틴 · 섞인 표본에서 어림이 `getComputedTextLength` 로 잰 실제 폭 이상이다.
- 정적 검사 둘: 글자 수 × 상수로 폭을 세는 곳이 `geometry/text.ts` 밖에 없다(S2). 템플릿 · 분자 · Edge 가 원형을 직접 그리는 곳이 없다(S5).
- 소비자 모양 예시 스토리(S11) play: 바깥 Edge 가 끼워 넣은 템플릿 안 노드에 닿고, 크기 노드의 글자가 노드 상자 안에 있다.
- 묶음마다 `QUALITY_CHECKLIST.md` 의 해당 절을 그 묶음 마지막 단계의 커밋 메시지에 붙이고, 검토서 2항에 게이트 실행 결과를 싣는다.

**실행 결과**

```text
2026-12-04 검토 1번 의견을 반영한 뒤(커밋 7420d6b) 다시 돌린 결과
$ pnpm typecheck — 종료코드 0
$ pnpm build  (끝에서 번들 크기 게이트)
      Tests  23 passed (23) — 종료코드 0 · visualization 전체 230910B / 상한 231424B
$ pnpm test:unit
packages/hooks test:       Tests  115 passed (115)
packages/foundations test:       Tests  143 passed (143)
packages/visualization test:       Tests  761 passed (761)
packages/style-guide-catalog test:       Tests  116 passed (116)
.../visualization-style-guide-catalog test:       Tests  147 passed (147)
— 종료코드 0
$ pnpm --filter storybook build
Storybook build completed successfully — 종료코드 0
$ LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pnpm test
한 번에 돌리면 1334 passed · 1 failed — TemplateStyleMatrix 의 Expanded Matrix 가 60초 제한을 넘김(67초 · 66초).
그때 이 컴퓨터에는 다른 작업이 함께 돌고 있었다(load average 20 안팎, 코어 12). 고치기 전 코드도 같은 부하에서 91초 걸렸다.
$ LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 vitest --run --shard=1/4 … 4/4  (같은 시험을 넷으로 나눔, 60초 제한 그대로)
      Tests  351 passed · 347 passed · 324 passed · 313 passed = 1335, 파일 201개 — 종료코드 0 넷
서버 렌더 견줌: 재료 100건 가운데 이름표가 있는 경계를 그리는 11건만 다르고, 차이는 이름표 밑 선뿐이다.
시각화 스토리 훑기: 329개 가운데 328개 확인(label-contrast-gate 는 훑는 도구의 15초 제한에 걸려 못 봄). 빈 곳에서 끝나는 선은 예시 스토리 하나였고 지금은 없다.
접근성: 배치를 바꾼 예시 스토리를 정적 Storybook 으로 띄워 axe-core 4.12.1 을 다시 돌림 — 위반 0건, 통과 14건.
```

## 3. 판단 항목 — 스크립트가 판정할 수 없는 것

<!-- 스크립트가 판정할 수 없는 것만 적는다 — 값의 진위, 선택지 중 하나를 고른 근거,
     범위를 정한 기준. 2항에서 이미 돌아간 검증을 여기 옮겨 적지 않는다.
     한 줄 형식: 체크박스 하나에 의견 하나 — "<주제> — <지금 고른 값과 그 근거>".
     **의견마다 상세가 따라붙고, 상세는 조각 둘이다** — `**배경**` 과 `**정할 것**` 이
     각각 단독 줄이다(없거나 하나뿐이면 종료코드 12). 검토자는 이 카드를 수행하지
     않았으므로 내부 기호(`L10`·`P5`·`S8`)만 던지면 판정할 재료가 없고, 재료가 있어도
     줄글 한 덩이면 필요한 부분만 골라 읽지 못한다.
       **보기** — 그림이 설명보다 먼저다. `- 종류: 동작|설계|결과물` 과 `- ![캡션](경로)`, 그릴 것이
         없으면 `- 종류: 없음 — <이유>`. 그림은 `review-attach` 로 붙인다(SKILL.md 5.6).
       **배경** — 무엇이 문제인가. `- ` 목록으로, 항목 하나에 사실 하나. 기호를 풀어 쓰고
         항목 끝에 `원문: 파일:줄` 이나 링크를 건다. ①②… 로 늘어놓을 것은 항목으로 가른다.
         목록이 없으면 종료코드 12 — 줄글은 화면에서 한 문단으로 붙는다.
       **정할 것** — 정할 것 한 줄. 그 아래 갈래마다 대가와 결과를 표로 단다:
         | 선택지 | 대가 | 그러면 어떻게 되는가 |
       추천은 선택지 셀 맨 앞의 `**추천** ` 접두다. 「~가 맞는가」로만 묻더라도 아니라고 답할 때
         갈 길(고친다 · 뺀다 · 미룬다)이 있으면 그 길을 갈래로 적는다 — 화면에서 표 없는 항목은
         「승인」 · 「직접 적기」 둘뿐이다. 정말 동의만 구하는 항목이면 표를 비운다.
     **말투와 낱말(SKILL.md 5.10).** 주제 · 배경 · 정할 것은 존댓말(합쇼체 — 「~합니다」 ·
     「~할까요?」)로 쓰고, 이 스킬 안에서만 통하는 낱말과 잘 쓰이지 않는 한자어를 쓰지 않는다 — 목록은 manage-kanban 의
     assets/writing/words.md 이고, 쓰면 경고가 뜬다. 여러 낱말로 된 약속된 용어(「기획 결정」 등)는
     「」로 감싸 앞뒤 글과 구분한다.
     **올리기 전에 둘을 본다.** ① 이 의견이 카드 의도(원문·목적·이유·목표)와 이어지는가
     — 이어지지 않으면 올리지 않는다. 문제를 위한 문제는 판단 항목이 아니라 별도 카드다.
     ② 지시 원본보다 낮은 레이어로 내려가지 않았는가 — 유저가 제품 관점으로 지시했는데
     플래그 이름·함수 이름을 묻고 있으면 서술을 고칠 것이 아니라 올릴 것이 아니다.
     (SKILL.md 5.6 「판단 항목에 무엇을 올리는가」)
     비어 있으면 "기계가 다 판정했고 사람이 정할 것이 없다"는 뜻이다. 그 판단도
     작업한 쪽이 하는 것이지 검토자가 빈칸을 보고 추측할 일이 아니다.
     **넘겨받은 절(3-0, `--inherit`)이 있으면 그것이 먼저 온다** — 다른 검토서에서 넘어온 의견이고,
     판정은 그것을 넘겨받은 이 문서 하나에서만 내려진다. -->

**의견마다 선택지를 고르거나 추가 의견을 답니다.** 「정할 것」 표가 있으면 선택지 하나를 고르고, 표가 없으면
그 의견을 승인합니다. 고른 순간 그 항목은 승인이고, 마음에 드는 선택지가 없으면 추가 의견을 적습니다 —
그 항목은 열린 채 남습니다. 의견 하나만 먼저 고를 수도 있습니다. 검토 화면에서는 「제출」 한 번으로 보냅니다.
`<번호>`는 의견 순서이고, 주제의 문구 일부로도 찾습니다.

```
# 고르기 — 갈래 번호(1부터)나 이름. 표가 없는 항목은 --choice 없이(그 의견의 승인)
python3 scripts/kanban.py review-choose <project-root> --card KAN-080-RN47PY --item <번호> --choice <번호|이름>
# 추가 의견
python3 scripts/kanban.py review-note <project-root> --card KAN-080-RN47PY --item <번호> --text "<추가 의견>"
# 반려 · 철회 — 화면에는 없고 명령에만 있습니다
python3 scripts/kanban.py review-judge <project-root> --card KAN-080-RN47PY --item <번호> --verdict 반려|철회
# 추가 의견을 반영하다 새 의견이 생겼으면 (맨 뒤에 붙어 앞 번호가 안 밀립니다)
python3 scripts/kanban.py review-item <project-root> --card KAN-080-RN47PY --add "<주제>
  <상세>"
```

**전체 승인은 살아있는 항목이 전부 승인일 때만 섭니다**(철회는 분모에서 빠집니다). 하나라도
반려·추가 의견·미정이면 4항의 전체 승인도 `→ 완료` 이동도 종료코드 14로 거부됩니다.

- [ ] 템플릿 끼워 넣기를 지금 방식(위치만 옮기고 크기는 그대로)으로 둘까요
    - **보기**
      - 종류: 동작
      - ![Storybook VISUALIZATION/Embedding 을 정적 빌드로 띄워 찍은 그림 — 순서도와 C4(소프트웨어 구조를 그리는 표기) 맥락도를 한 그림에 넣고 바깥 선 셋으로 이은 상태](KAN-080-RN47PY.assets/810c9c00c80d.png)
    - **배경**
      - 예전에는 템플릿을 다른 그림 안에 넣으면 그림 틀(svg) 안에 틀이 하나 더 생겼고, 바깥 선이 템플릿 안 상자를 찾지 못했습니다. 그래서 소비자는 템플릿을 거의 쓰지 않았습니다. 원문: packages/visualization/src/templates/embedGroup.test.tsx:15
      - 이제 템플릿에 `as="group"` · `id` · `x` · `y` 를 주면 바깥 그림 안의 묶음으로 그려지고, 바깥 선이 `그룹id/노드id` 로 안 상자에 닿습니다. 원문: packages/visualization/README.md:279
      - 묶음은 위치만 옮기고 크기를 바꾸지 않습니다. 템플릿 그림 좌표의 한 단위가 바깥 그림의 한 단위입니다. 원문: packages/visualization/README.md:298
      - 그룹 상자는 템플릿 그림 좌표 범위(viewBox) 전체라서, 범위를 내용보다 넉넉히 주면 그룹으로 가는 선이 빈 곳에서 끝납니다. 위 그림의 「같은 주문」 화살표가 그렇습니다.
      - 이 기능은 그림 바탕(Canvas)의 공개 속성 `as` 로 넣었습니다. 템플릿 69개가 남은 속성을 그림 바탕으로 넘기므로 템플릿 파일을 고치지 않고 모두 같이 바뀝니다. 원문: packages/visualization/src/atoms/Canvas.tsx:30
      - `as` 를 주지 않은 그림은 고치기 전과 결과가 한 글자도 같습니다(재료 100건을 스타일 가이드 있음 · 없음으로 서버에서 그려 견줌). 원문: KANBAN/cards/KAN-080-RN47PY.md:169
    - **정할 것**
      끼워 넣기를 지금 방식으로 둘까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 이대로 둔다 | 끼워 넣을 템플릿은 바깥 그림 단위로 크기를 맞춰 그려야 합니다 | 이 카드가 닫히고 소비자는 바로 템플릿을 끼워 쓸 수 있습니다. 늘이고 줄이기가 필요해지면 새 카드로 다룹니다 |
    | 이 카드에서 늘이고 줄이기까지 더한다 | 상자 위치 · 글자 크기 · 선 굵기를 배율에 맞춰 다시 셈해야 해 단계가 늘어납니다 | 단위가 다른 템플릿도 한 그림에 크기를 맞춰 넣을 수 있습니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] 바깥 선이 안 상자에 닿지 않는 템플릿 32개를 이대로 둘까요
    - **보기**
      - 종류: 설계
      - ![템플릿 69개를 바깥 선이 안 상자에 닿는 것과 닿지 않는 것으로 나눈 그림 — 지금 코드 기준](KAN-080-RN47PY.assets/78d9c443c615.png)
    - **배경**
      - 노드를 선으로 잇는 템플릿 36개와, 그 가운데 시퀀스 도식을 그대로 돌려주는 ZenUMLDiagram 까지 37개가 안 상자를 바깥 그림에 알립니다. 원문: packages/visualization/src/templates/embedGroup.test.tsx:28
      - 계획에서 정한 범위는 36개였습니다. ZenUMLDiagram 은 두 줄로 붙일 수 있어 함께 붙였고, 그 동작을 시험 하나로 확인했습니다. 원문: KANBAN/batches/KAN-080-RN47PY.batch3.md:53
      - 나머지 32개는 끼워 넣을 수는 있지만 바깥 선이 그룹도 안 상자도 찾지 못해, 이으려면 좌표를 줘야 합니다. 원문: packages/visualization/README.md:301
      - 그 32개에는 차트만 있는 것이 아니라, 상자를 그리지만 선을 직접 긋는 도식 8개(SitemapTree · WorkBreakdownStructure · KanbanBoard 등)도 있습니다. 소비자가 이 상자에 선을 잇고 싶어 할 수 있습니다.
      - 붙이면 그만큼 묶은 크기가 늘어, 항목 3 의 크기 상한과 함께 정해야 합니다.
    - **정할 것**
      32개를 이대로 둘까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 이대로 두고 이을 일이 생기면 새 카드로 붙인다 | 그 32개는 당분간 좌표로만 이을 수 있습니다 | 이 카드가 닫힙니다. 범위는 README 와 변경 기록에 적어 두었습니다 |
    | 상자를 그리는 도식 8개에 이 카드에서 붙인다 | 크기 상한을 먼저 다시 재야 합니다(항목 3) | SitemapTree · WorkBreakdownStructure 같은 도식의 상자에도 바깥 선이 닿습니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] visualization 패키지 크기가 상한보다 46B 작은 채로 둘까요
    - **보기**
      - 종류: 동작
      - ![크기 게이트와 같은 식으로 pnpm build 뒤의 visualization 을 묶어 잰 출력 — 이 카드의 마지막 빌드 뒤](KAN-080-RN47PY.assets/fc54f963146f.png)
    - **배경**
      - 크기 게이트는 2026-10-07 에 잰 기준값에 15% 를 더해 상한을 정합니다. visualization 전체의 기준값은 200,547B, 상한은 231,424B 입니다. 원문: bundle-budget.json:27
      - 끼워 넣기를 넣자 처음에는 231,616B 로 상한을 192B 넘었습니다. 원문: KANBAN/cards/KAN-080-RN47PY.md:169
      - 상한은 고치지 않고 코드를 줄였습니다. 새 경고 문구 둘을 기존 경고처럼 짧은 영어로 바꾸고(한글은 묶을 때 글자마다 6B 가 됩니다), 그림 바탕의 제목 처리 중복을 하나로 합쳤습니다. 원문: KANBAN/cards/KAN-080-RN47PY.md:169
      - 지금은 231,378B 로 상한보다 46B 작습니다. 다음 카드가 코드를 조금만 더해도 빌드가 크기 게이트에서 멈춥니다.
      - 상한을 바꾸는 규칙은 「기준값을 다시 재서 고친다」입니다. 지금 크기로 다시 재면 상한은 266,240B 가 됩니다. 원문: bundle-budget.json:2
    - **정할 것**
      기준값을 언제 다시 잴까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 이대로 두고, 상한을 넘는 카드가 그때 다시 잰다 | 다음 카드가 빌드에서 막힌 뒤 다시 재는 일을 맡습니다 | 이 카드는 게이트 규칙을 건드리지 않고 닫힙니다 |
    | 이 카드에서 지금 크기로 다시 잰다 | 상한이 266,240B 로 올라 크기가 늘어나는 것을 그만큼 덜 막습니다 | 다음 카드들이 한동안 크기 게이트에 막히지 않습니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] 스타일 가이드 모양이 닿지 않는 세 곳을 이대로 둘까요
    - **보기**
      - 종류: 설계
      - ![가이드 wrapper 가 닿는 곳과 닿지 않는 곳을 나눈 그림 — 지금 코드 기준](KAN-080-RN47PY.assets/0a3281e7db36.png)
    - **배경**
      - 스타일 가이드가 노드 · 태그 · 연결선 라벨 같은 부품 모양을 바꾸는 장치(wrapper)가 이제 템플릿 안에도 닿습니다. 템플릿 · 패턴 · 분자 · 연결선 80개 파일이 원형 부품을 이 장치를 거쳐 그립니다. 원문: .changeset/kan-080-guide-wrappers-in-templates.md:8
      - 세 곳은 원형 부품을 쓰지 않고 직접 그려서 닿지 않습니다 — SitemapTree 와 WorkBreakdownStructure 의 가지 선, UMLSequenceDiagram 의 생명선입니다. 원문: .changeset/kan-080-guide-wrappers-in-templates.md:10
      - 카탈로그 가이드 30종은 노드 · 태그 · 연결선 라벨만 바꾸므로 지금 그림에는 차이가 없습니다. 원문: KANBAN/cards/KAN-080-RN47PY.md:48
      - 연결선이나 생명선 모양을 바꾸는 가이드를 누가 새로 만들면, 이 세 곳만 예전 모양으로 남습니다.
    - **정할 것**
      세 곳을 이대로 둘까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 이대로 두고 변경 기록에 적어 둔다 | 연결선 · 생명선을 바꾸는 가이드가 생기면 그때 세 곳이 어긋납니다 | 지금 그림은 바뀌지 않고 이 카드가 닫힙니다 |
    | 세 곳을 원형 부품으로 다시 그리는 새 카드를 만든다 | 가지 선 · 생명선 그림이 조금 달라질 수 있어 다시 확인해야 합니다 | 가이드 모양이 어디서나 같게 닿습니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] 가이드가 고른 장식 때문에 글자가 덜 읽히는 두 가이드를 그대로 둘까요
    - **보기**
      - 종류: 결과물
      - ![그대로 둔다 — neon-gradient-dark 가이드로 그린 순서도. 노드 면이 그라데이션이고 글자는 어두운색(이 카드 일곱째 단계에서 찍음)](KAN-080-RN47PY.assets/2d00bf140b63.png)
      - ![그대로 둔다 — memphis-pattern 가이드로 그린 C4(소프트웨어 구조를 그리는 표기) 구조도의 상자. 노드 면의 무늬가 글자 밑으로 지나감(이 카드 일곱째 단계에서 찍음)](KAN-080-RN47PY.assets/ab653413fb6e.png)
    - **배경**
      - 가이드 30종으로 템플릿 6종을 그려 글자 1,380개의 대비를 재고, 가이드 장식을 끈 그림과 견줬습니다. 원문: KANBAN/cards/KAN-080-RN47PY.md:159
      - 장식이 반투명한 상자 면을 뚫고 비쳐 글자가 사라지던 11종은 상자 밑에 바탕을 한 겹 더 깔아 고쳤습니다. 원문: KANBAN/cards/KAN-080-RN47PY.md:159
      - neon-gradient-dark 는 노드 면을 그라데이션으로 바꿔 순서도 · 아키텍처 노드 글자 대비가 7.05 에서 4.28 로 내려갑니다. 보통 크기 글자의 권장 기준(4.5)에 못 미칩니다. 원문: KANBAN/cards/KAN-080-RN47PY.md:159
      - memphis-pattern 은 노드 면에 무늬를 깔아 글자 밑으로 무늬가 지나갑니다. 가이드가 의도한 모습이라 두었습니다. 원문: KANBAN/cards/KAN-080-RN47PY.md:159
      - bento-stat 의 모서리 칩은 실제 노드 뒤에 그려져 늘 가려집니다. 이 카드 전부터 그랬습니다. 원문: KANBAN/cards/KAN-080-RN47PY.md:159
    - **정할 것**
      두 가이드를 그대로 둘까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 그대로 두고 가이드 색은 카탈로그 쪽 새 카드에서 고친다 | neon 노드 글자는 한동안 대비 4.28 로 남습니다 | 이 카드가 닫히고, 가이드 색 조정은 그 카드에서 가이드 전체와 함께 봅니다 |
    | 이 카드에서 neon 노드 글자색을 고친다 | 가이드가 고른 색 조합이 바뀝니다. 고친 뒤 대비는 확인 안 함 | 이 카드 안에서 대비 문제가 닫힙니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._

- [ ] 확인하지 못한 것과 남은 작은 문제를 이 카드 밖으로 넘겨도 될까요
    - **보기**
      - 종류: 없음 — 그림으로 보일 결과가 아니라 확인하지 못한 일과 기록상의 빠짐이라서
    - **배경**
      - 키보드와 화면 낭독기(글을 소리로 읽어 주는 프로그램)로는 확인하지 않았습니다. 새 그림은 끼워 넣은 묶음에 role="group" 과 제목 연결(aria-labelledby)을 달았지만, 낭독기가 그것을 어떻게 읽는지는 확인 안 함입니다. 원문: QUALITY_CHECKLIST.md:19
      - 자동 접근성 검사(axe-core 4.12.1)는 새 예시 스토리 하나에만 돌려 위반 0건이었습니다. 다른 스토리는 Storybook 설정이 접근성 위반을 실패로 치지 않아 게이트가 보지 않습니다. 원문: QUALITY_CHECKLIST.md:20
      - 프로젝트 규칙은 품질 체크리스트를 커밋 메시지에 붙이라고 합니다. 묶음 1(커밋 ebf1b59)과 묶음 3(커밋 86b3206)에는 붙였지만 묶음 2 를 닫은 커밋 bbb321c 에는 빠졌습니다. 원문: CLAUDE.md:26
      - 앞쪽 커밋 다섯(4423a59 · a0baf96 · e0634c4 · ebf1b59 · 680e0f4)은 카드 번호를 「KAN-080 S1」처럼 줄여 적었고(S1: 카드 실행 계획의 첫째 단계), 36843ff 는 칸반 환경을 다시 채운 커밋이라 카드 번호가 없습니다. 모두 이 카드 브랜치의 커밋입니다.
      - 가이드 장식(그림자 · 고스트)이 실제 노드와 같은 노드 표시(data-bbangto-viz-node-id)를 달아, 그 표시로 노드를 세는 코드는 장식까지 셉니다. 세 가이드는 고스트에 노드 글자까지 넘겨 같은 글자를 두 번 그립니다. 지금은 Node 에 글자를 넘기는 템플릿이 없어 그림에 드러나지 않습니다. 원문: KANBAN/cards/KAN-080-RN47PY.md:159
    - **정할 것**
      이 다섯 가지를 어떻게 할까요?

    | 선택지 | 대가 | 그러면 어떻게 되는가 |
    | --- | --- | --- |
    | **추천** 접근성 확인과 장식 노드 표시는 새 카드로 넘기고, 커밋 기록은 그대로 둔다 | 키보드 · 낭독기 확인이 다음 카드까지 미뤄집니다 | 이 카드가 닫힙니다. 커밋 메시지를 고치려면 이력을 다시 써야 해서 그대로 둡니다 |
    | 이 카드에서 키보드 · 낭독기 확인까지 한다 | 사람이 낭독기로 직접 들어 봐야 해서 제가 혼자 끝낼 수 없습니다 | 접근성 항목이 이 카드 안에서 닫힙니다 |

    > **판정** — _아직 없습니다._

    > **추가 의견** — _아직 없습니다._


## 4. 판정

<!-- 문서 하나에 대한 판정이다. **항목별로 갈리는 말은 여기 적지 않는다** — 3항 각 의견의
     「판정」과 「추가 의견」에 적는다. 여기 남는 것은 그 항목들이 전부 승인으로 닫혔다는
     사실 하나뿐이다.
     아래 「판정 이력」은 **덧붙기만 하는 이력**이다. 왕복이 돌면 줄이 쌓이고, 그것이 이 문서가
     무엇을 거쳐 승인에 닿았는지의 전부다 — 지우지 않는다. **판정에는 이유를 적는 칸이 없다** —
     승인은 대체로 덧붙일 말이 없고, 있다면 그것은 문서 전체가 아니라 그 항목에 대한
     말이라 3항의 「추가 의견」이 받는다.
     `review-judge --card KAN-080-RN47PY --verdict 승인` 이 이 판정을 적고
     frontmatter 의 status 도 함께 고친다. 손으로 적어도 되지만, 그때는 수렴 검사를
     안 거치므로 `validate` 가 항목 판정과 어긋난 승인을 error 로 잡는다. -->

**판정**: (아직 없습니다)

**판정 이력**:

- 승인이면 → `apply --op move --id KAN-080-RN47PY --to done` 뒤에 `main` 병합과 워크트리 정리(출력의 `cleanup`)
- 반려면 → `apply --op move --id KAN-080-RN47PY --to doing` 뒤에 `doc-log --entry "<반려 이유>"`.
  검토서는 **지우지도 새로 만들지도 않습니다** — 고친 뒤 그 항목을 `review-judge --verdict 승인` 으로
  바꾸면 같은 문서에서 모든 항목이 승인될 때까지 이어 갑니다. 1·2항이 최신이 아니면 `review-init --refresh` 로 그 두 항만 새로 씁니다.
