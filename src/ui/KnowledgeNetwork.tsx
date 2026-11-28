// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.
"use client";

import { useEffect, useRef, useState } from "react";

import type {
  AssessmentProgressSummary,
  NodeAssessmentProgress,
} from "../assessment";
import type {
  LayoutPoint,
  PresentationCluster,
  PresentationConnection,
  PresentationNode,
} from "../presentation";
import {
  createCameraFrame,
  createClusterLinks,
  fitFrameToAspect,
  interpolateFrame,
  type CameraFrame,
  createCurvedPath,
  createRadialClusterLayout,
  createRadialLayout,
  getLabelBox,
  NODE_LABEL_SIZE,
  networkCenter,
} from "../presentation";
import { NodeIcon } from "./NodeIcon";

interface KnowledgeNetworkProps {
  readonly nodes: readonly PresentationNode[];
  readonly clusters: readonly PresentationCluster[];
  readonly connections: readonly PresentationConnection[];
  readonly level: 0 | 1 | 2;
  readonly activeClusterId: string | null;
  readonly assessmentByNodeId: Readonly<Record<string, NodeAssessmentProgress>>;
  readonly assessmentByClusterId: Readonly<Record<string, AssessmentProgressSummary>>;
  readonly onCoreFocus: () => void;
  readonly onClusterFocus: (clusterId: string) => void;
  readonly onFocus: (nodeId: string, trigger: SVGGElement) => void;
  readonly compact?: boolean;
  readonly motionEnabled?: boolean;
}

const CAMERA_DURATION = 750;

function easeInOut(progress: number) {
  return progress < 0.5 ? 2 * progress * progress : 1 - (-2 * progress + 2) ** 2 / 2;
}

function sameFrame(first: CameraFrame, second: CameraFrame) {
  return Math.abs(first.x - second.x) < 0.01 && Math.abs(first.y - second.y) < 0.01
    && Math.abs(first.width - second.width) < 0.01 && Math.abs(first.height - second.height) < 0.01;
}

/**
 * Frames the network inside the stage the SVG occupies. The target frame comes
 * from the Presentation camera; moving towards it is purely visual.
 */
function useCamera(target: CameraFrame, motionEnabled: boolean) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [aspect, setAspect] = useState<number | null>(null);
  const goal = aspect ? fitFrameToAspect(target, aspect) : target;
  const [frame, setFrame] = useState<CameraFrame>(goal);
  // With motion paused the camera shows the goal at once; the animated frame
  // catches up on the next animation frame so re-enabling motion never jumps.
  const displayed = motionEnabled ? frame : goal;
  const displayedRef = useRef(displayed);

  useEffect(() => {
    displayedRef.current = displayed;
  });

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry!.contentRect;
      if (width > 0 && height > 0) setAspect(width / height);
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const from = displayedRef.current;
    const started = performance.now();
    const duration = motionEnabled && !sameFrame(from, goal) ? CAMERA_DURATION : 0;
    let animation = 0;
    const step = (now: number) => {
      const progress = duration === 0 ? 1 : Math.min(1, (now - started) / duration);
      setFrame(progress === 1 ? goal : interpolateFrame(from, goal, easeInOut(progress)));
      if (progress < 1) animation = requestAnimationFrame(step);
    };
    animation = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animation);
    // The goal is compared by value; a new object with the same frame is not a change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goal.x, goal.y, goal.width, goal.height, motionEnabled]);

  const viewBox = [displayed.x, displayed.y, displayed.width, displayed.height]
    .map((value) => Number(value.toFixed(2)))
    .join(" ");
  // Derived during render, so it reads "moving" from the moment the goal changes.
  const cameraState = sameFrame(displayed, goal) ? "settled" : "moving";
  return { svgRef, viewBox, cameraState };
}

const palette = ["cyan", "gold", "orange", "violet", "green", "rose", "coral"];

const interconnectionsClusterId = "interligacoes";

/** Bow each link away from the core so lines never cross the TANGLE centre. */
function outwardBend(source: LayoutPoint, target: LayoutPoint) {
  const midpointX = (source.x + target.x) / 2;
  const midpointY = (source.y + target.y) / 2;
  const normalX = -(target.y - source.y);
  const normalY = target.x - source.x;
  const outward = (midpointX - networkCenter.x) * normalX + (midpointY - networkCenter.y) * normalY;
  const distanceToCore = Math.hypot(midpointX - networkCenter.x, midpointY - networkCenter.y);
  const magnitude = distanceToCore < 80 ? 0.26 : 0.1;
  return outward >= 0 ? magnitude : -magnitude;
}

interface CoreWordProps {
  readonly value: string;
  readonly startDelay: number;
  readonly className: string;
}

function CoreWord({ value, startDelay, className }: CoreWordProps) {
  return (
    <g className={`core-word ${className}`} aria-hidden="true">
      <text className="core-title">
        <textPath href="#core-word-arc" startOffset="50%" textAnchor="middle">
          {Array.from(value).map((letter, index) => (
            <tspan key={`${letter}-${index}`} opacity="0">
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                keyTimes="0;0.06;0.82;1"
                dur="15s"
                begin={`${(startDelay + index * 0.085).toFixed(3)}s`}
                repeatCount="indefinite"
              />
              {letter}
            </tspan>
          ))}
        </textPath>
      </text>
    </g>
  );
}

export function KnowledgeNetwork({
  nodes,
  clusters,
  connections,
  level,
  activeClusterId,
  assessmentByNodeId,
  assessmentByClusterId,
  onCoreFocus,
  onClusterFocus,
  onFocus,
  compact = false,
  motionEnabled = true,
}: KnowledgeNetworkProps) {
  const positionedNodes = createRadialLayout(nodes, clusters);
  const positionedClusters = createRadialClusterLayout(clusters);
  const clusterPositions = new Map(
    positionedClusters.map((cluster) => [cluster.id, cluster]),
  );
  const { svgRef, viewBox, cameraState } = useCamera(
    createCameraFrame({
      level,
      activeClusterId,
      compact,
      nodes: positionedNodes,
      clusters: positionedClusters,
      excludedClusterIds: [interconnectionsClusterId],
    }),
    motionEnabled,
  );
  const clusterLinks = createClusterLinks(
    { nodes, connections },
    [interconnectionsClusterId],
  );
  const focusedNode = nodes.find((node) => node.emphasis === "primary");
  const nodePositions = new Map(positionedNodes.map((node) => [node.id, node]));
  // Interligações has no place in the constellation: its relations start at
  // the TANGLE core. Content Nodes are only drawn once their level is open.
  function endpointFor(nodeId: string): LayoutPoint | null {
    const node = nodePositions.get(nodeId);
    if (!node) return null;
    if (node.clusterId === interconnectionsClusterId) return networkCenter;
    return level > 1 ? node : clusterPositions.get(node.clusterId) ?? null;
  }
  const clusterRoots = clusters.map((cluster, index) => ({
    cluster,
    root: positionedClusters[index]!,
  })).filter(({ cluster }) => cluster.id !== "interligacoes");

  return (
    <div className="network-shell">
      <svg
        ref={svgRef}
        className="knowledge-network"
        viewBox={viewBox}
        data-camera={cameraState}
        role="group"
        aria-labelledby="network-title network-description"
      >
        <title id="network-title">Rede de conhecimento TANGLE</title>
        <desc id="network-description">
          Explore os conceitos e as influências entre os pilares da organização.
        </desc>
        <defs>
          <radialGradient id="core-gradient">
            <stop offset="0%" stopColor="#2eefff" stopOpacity="0.75" />
            <stop offset="68%" stopColor="#0b7891" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#04151e" stopOpacity="0" />
          </radialGradient>
          <filter id="core-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="atmosphere-gradient">
            <stop offset="0%" stopColor="#167b97" stopOpacity="0.22" />
            <stop offset="48%" stopColor="#0d405c" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#020814" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="core-word-tangle-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d9ffff" />
            <stop offset="52%" stopColor="#58eff7" />
            <stop offset="100%" stopColor="#9effff" />
          </linearGradient>
          <linearGradient id="core-word-emaranhado-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff0a8" />
            <stop offset="55%" stopColor="#ffc75c" />
            <stop offset="100%" stopColor="#ffe2a0" />
          </linearGradient>
          <linearGradient id="core-word-teia-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffd3ef" />
            <stop offset="52%" stopColor="#ee78cf" />
            <stop offset="100%" stopColor="#d7b5ff" />
          </linearGradient>
          <path id="core-word-arc" d="M 471 339 Q 520 308 569 339" />
        </defs>

        <ellipse
          cx={networkCenter.x}
          cy={networkCenter.y}
          rx="490"
          ry="300"
          fill="url(#atmosphere-gradient)"
          className="network-atmosphere"
          aria-hidden="true"
        />

        <g className="ambient-particles" aria-hidden="true">
          {Array.from({ length: 42 }, (_, index) => {
            const source = {
              x: (index * 83 + 47) % 980,
              y: (index * 137 + 31) % 710,
            };
            const target = {
              x: ((index + 7) * 83 + 47) % 980,
              y: ((index + 5) * 137 + 31) % 710,
            };
            return (
              <path
                key={`mesh-${index}`}
                d={createCurvedPath(source, target, index % 2 ? 0.035 : -0.035)}
                className="ambient-filament"
              />
            );
          })}
          {Array.from({ length: 64 }, (_, index) => (
            <circle
              key={index}
              cx={(index * 83 + 47) % 980}
              cy={(index * 137 + 31) % 710}
              r={(index % 3) * 0.45 + 0.55}
              style={{ animationDelay: `${(index % 9) * -0.7}s` }}
            />
          ))}
        </g>

        {level > 0 ? <g className="cluster-structure">
          {clusterRoots.map(({ cluster, root }, clusterIndex) => {
            const tone = palette[root.colorIndex];
            const corePath = createCurvedPath(networkCenter, root, 0.045);
            const outwardAngle = Math.atan2(
              root.y - networkCenter.y,
              root.x - networkCenter.x,
            );

            return (
              <g key={cluster.id}>
                <circle
                  cx={root.x}
                  cy={root.y}
                  r="66"
                  className={`cluster-halo tone-${tone}`}
                />
                <path
                  d={corePath}
                  className={`core-filament tone-${tone}`}
                />
                <path
                  d={createCurvedPath(networkCenter, root, -0.035)}
                  className={`core-filament is-echo tone-${tone}`}
                />
                <path
                  d={corePath}
                  className={`energy-trail is-core tone-${tone}`}
                  style={{
                    animationDelay: `${clusterIndex * -0.58}s`,
                    animationDuration: `${3.1 + clusterIndex * 0.22}s`,
                  }}
                />

                <g className="cluster-micro-network">
                  {Array.from({ length: 8 }, (_, microIndex) => {
                    const spread = (microIndex / 7 - 0.5) * 1.7;
                    const distance = 48 + (microIndex % 3) * 15;
                    const point = {
                      x: Number(
                        (
                          root.x +
                          Math.cos(outwardAngle + spread) * distance
                        ).toFixed(4),
                      ),
                      y: Number(
                        (
                          root.y +
                          Math.sin(outwardAngle + spread) * distance
                        ).toFixed(4),
                      ),
                    };
                    return (
                      <g key={`micro-${cluster.id}-${microIndex}`}>
                        <path
                          d={createCurvedPath(
                            root,
                            point,
                            microIndex % 2 ? 0.07 : -0.07,
                          )}
                          className={`micro-filament tone-${tone}`}
                        />
                        <circle
                          cx={point.x}
                          cy={point.y}
                          r={microIndex % 3 === 0 ? 1.8 : 1.15}
                          className={`micro-node tone-${tone}`}
                        />
                      </g>
                    );
                  })}
                </g>

                {cluster.nodeIds.map((nodeId, index) => {
                  const node = positionedNodes.find(
                    (candidate) => candidate.id === nodeId,
                  );
                  const path = node
                    ? createCurvedPath(
                        root,
                        node,
                        index % 2 === 0 ? 0.09 : -0.09,
                      )
                    : "";
                  return node ? (
                    <g key={`cluster-${node.id}`}>
                      <path
                        d={path}
                        className={`cluster-link tone-${palette[node.colorIndex]}`}
                      />
                      <path
                        d={path}
                        className={`energy-trail is-satellite tone-${palette[node.colorIndex]}`}
                        style={{
                          animationDelay: `${index * -0.72}s`,
                          animationDuration: `${2.7 + index * 0.36}s`,
                        }}
                      />
                    </g>
                  ) : null;
                })}
              </g>
            );
          })}
        </g> : null}

        {level > 0 ? <g className="domain-connections">
          {clusterLinks.map((link) => {
            const source = clusterPositions.get(link.sourceClusterId);
            const target = clusterPositions.get(link.targetClusterId);
            if (!source || !target) return null;

            const path = createCurvedPath(source, target, outwardBend(source, target));
            return (
              <g key={link.id}>
                <path
                  d={path}
                  className={`domain-link is-${link.emphasis}`}
                  style={{
                    strokeWidth: 0.8 + link.intensity * 1.1,
                    opacity:
                      link.emphasis === "primary"
                        ? 0.35
                        : focusedNode
                          ? 0.06 + link.priority * 0.08
                          : 0.12 + link.priority * 0.2,
                  }}
                />
                <path
                  d={path}
                  className={`energy-trail is-domain is-${link.emphasis} ${focusedNode ? "is-receding" : ""}`}
                  style={{
                    animationDuration: `${4.8 - link.intensity * 1.8}s`,
                  }}
                />
              </g>
            );
          })}
        </g> : null}

        {focusedNode ? <g className="focus-connections" aria-hidden="true">
          {connections
            .filter((connection) => connection.emphasis === "primary")
            .map((connection) => {
              const source = endpointFor(connection.sourceNodeId);
              const target = endpointFor(connection.targetNodeId);
              if (!source || !target) return null;
              const path = createCurvedPath(source, target, outwardBend(source, target));
              return (
                <g key={connection.id}>
                  <path d={path} className="focus-link" style={{ strokeWidth: 1.2 + connection.intensity * 1.6 }} />
                  <path d={path} className="energy-trail is-domain is-primary" style={{ animationDuration: `${4.4 - connection.intensity * 1.6}s` }} />
                </g>
              );
            })}
        </g> : null}

        {/* The group floats as one; the alternating words are decorative and
            sit beside the button so they never change its accessible text. */}
        <g className="tangle-core-group">
          <g
            className="tangle-core"
            role="button"
            tabIndex={0}
            aria-label="TANGLE: mostrar os pilares principais"
            onClick={onCoreFocus}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onCoreFocus();
              }
            }}
          >
            <circle cx={networkCenter.x} cy={networkCenter.y} r="110" fill="url(#core-gradient)" />
            <circle cx={networkCenter.x} cy={networkCenter.y} r="66" className="core-pulse-ring ring-one" />
            <circle cx={networkCenter.x} cy={networkCenter.y} r="82" className="core-pulse-ring ring-two" />
            <circle
              cx={networkCenter.x}
              cy={networkCenter.y}
              r="54"
              className="core-orb"
              filter="url(#core-glow)"
            />
          </g>
          <g className="core-words" aria-hidden="true">
            <CoreWord value="TANGLE" startDelay={0} className="core-word-tangle" />
            <CoreWord value="EMARANHADO" startDelay={4.35} className="core-word-emaranhado" />
            <CoreWord value="TEIA" startDelay={9.45} className="core-word-teia" />
          </g>
        </g>

        {level > 0 ? <g className="cluster-hubs">
          {positionedClusters
            .filter((cluster) => cluster.id !== "interligacoes")
            .map((cluster) => {
            const progress = assessmentByClusterId[cluster.id];
            const inwardX = networkCenter.x - cluster.x;
            const inwardY = networkCenter.y - cluster.y;
            const length = Math.hypot(inwardX, inwardY) || 1;
            const labelX = (inwardX / length) * 52;
            const labelY = (inwardY / length) * 52 + 4;

            return (
              <g
                key={cluster.id}
                className={`cluster-hub tone-${palette[cluster.colorIndex]} ${activeClusterId === cluster.id ? "is-active" : ""}`}
                transform={`translate(${cluster.x} ${cluster.y})`}
                role="button"
                tabIndex={0}
                aria-label={`${cluster.name} ${progress?.passedCount ?? 0}/${progress?.totalCount ?? 0} aprovados: mostrar conceitos`}
                onClick={() => onClusterFocus(cluster.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onClusterFocus(cluster.id);
                  }
                }}
              >
                <circle r="43" className="cluster-hub-aura" />
                <circle r="29" className="cluster-hub-orb" />
                <NodeIcon
                  clusterIndex={cluster.colorIndex}
                  nodeIndex={0}
                  size={24}
                />
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor={
                    labelX > 8 ? "start" : labelX < -8 ? "end" : "middle"
                  }
                  className="cluster-label"
                >
                  {cluster.name}
                </text>
                <text
                  x={labelX}
                  y={labelY + 17}
                  textAnchor={
                    labelX > 8 ? "start" : labelX < -8 ? "end" : "middle"
                  }
                  className="cluster-progress"
                  aria-hidden="true"
                >
                  {/* Leading space keeps the name and progress as separate words in the text alternative. */}
                  {` ${progress?.passedCount ?? 0}/${progress?.totalCount ?? 0} aprovados`}
                </text>
              </g>
            );
            })}
        </g> : null}

        {level > 1 ? <g className="knowledge-nodes">
          {positionedNodes
            .filter((node) => node.clusterId !== "interligacoes")
            .map((node) => {
            const assessment = assessmentByNodeId[node.id];
            const learningState = assessment?.isPassed
              ? "passed"
              : assessment?.isRead
                ? "read"
                : "unread";
            const learningLabel = assessment?.isPassed
              ? "teste aprovado"
              : assessment?.isRead
                ? "conteúdo lido; teste por concluir"
                : "conteúdo por ler";
            const isPrimary = node.emphasis === "primary";
            const { clusterIndex, nodeIndex } = node;
            const radius = isPrimary ? 23 : 15;
            const label = getLabelBox(node);
            return (
              <g
                key={node.id}
                className={`network-node is-${node.emphasis} is-learning-${learningState} ${node.clusterId === activeClusterId ? "is-cluster-active" : "is-cluster-context"} ${node.isJourneyCurrent ? "is-journey-current" : ""} ${node.functionalState === "completed" ? "is-completed" : ""} tone-${palette[node.colorIndex]}`}
                transform={`translate(${node.x} ${node.y})`}
                role="button"
                tabIndex={node.functionalState === "locked" ? -1 : 0}
                aria-label={`Explorar ${node.name}: ${learningLabel}`}
                aria-disabled={node.functionalState === "locked"}
                onClick={(event) => onFocus(node.id, event.currentTarget)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onFocus(node.id, event.currentTarget);
                  }
                }}
              >
                <circle
                  r={radius + 11}
                  className="node-aura"
                  style={{ animationDelay: `${(clusterIndex + nodeIndex) * -0.38}s` }}
                />
                {node.isJourneyCurrent ? (
                  <circle r={radius + 17} className="journey-ring" />
                ) : null}
                <circle r={radius} className="node-orb" />
                {learningState === "passed" ? <>
                  <circle cx={radius * 0.74} cy={-radius * 0.74} r="6" className="node-progress-badge is-passed" aria-hidden="true" />
                  <text x={radius * 0.74} y={-radius * 0.74 + 3.1} textAnchor="middle" className="node-progress-check" aria-hidden="true">✓</text>
                </> : learningState === "read" ? (
                  <circle cx={radius * 0.74} cy={-radius * 0.74} r="4" className="node-progress-badge is-read" aria-hidden="true" />
                ) : null}
                <NodeIcon
                  clusterIndex={clusterIndex}
                  nodeIndex={nodeIndex + 1}
                  size={radius * 0.92}
                />
                <text
                  x={label.anchor.x + (node.labelPlacement === "right" ? radius - 15 : node.labelPlacement === "left" ? 15 - radius : 0)}
                  y={label.anchor.y + (node.labelPlacement === "below" ? radius - 15 : node.labelPlacement === "above" ? 15 - radius : 0)}
                  textAnchor={label.anchor.textAnchor}
                  fontSize={NODE_LABEL_SIZE}
                  className="node-label"
                >
                  {node.name}
                </text>
              </g>
            );
            })}
        </g> : null}
      </svg>
    </div>
  );
}
