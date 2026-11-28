// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

import type {
  PresentationCluster,
  PresentationNode,
} from "./PresentationState";

export interface LayoutPoint {
  readonly x: number;
  readonly y: number;
}

export interface RadialNode extends PresentationNode, LayoutPoint {
  readonly clusterIndex: number;
  readonly nodeIndex: number;
  readonly colorIndex: number;
  /** Labels sit beside the Node, on the side facing away from its pillar hub. */
  readonly labelPlacement: LabelPlacement;
}

export type LabelPlacement = "above" | "below" | "left" | "right";

/** Font size of content Node labels, in network units. */
export const NODE_LABEL_SIZE = 13;
const NODE_ORB_RADIUS = 15;
const LABEL_GAP = 7;
/** Average glyph width, as a share of the font size, for label boxes. */
const GLYPH_WIDTH = 0.56;

export interface LabelBox {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
  /** Where the renderer anchors the text, relative to the Node centre. */
  readonly anchor: { readonly x: number; readonly y: number; readonly textAnchor: "start" | "middle" | "end" };
}

function placementFor(dx: number, dy: number): LabelPlacement {
  if (Math.abs(dx) >= Math.abs(dy) * 0.8) return dx >= 0 ? "right" : "left";
  return dy < 0 ? "above" : "below";
}

/**
 * The box a Node label occupies. The renderer and the layout tests share it,
 * so the tests check exactly what is drawn.
 */
export function getLabelBox(node: LayoutPoint & { readonly name: string; readonly labelPlacement: LabelPlacement }): LabelBox {
  const width = node.name.length * NODE_LABEL_SIZE * GLYPH_WIDTH;
  const height = NODE_LABEL_SIZE * 1.15;
  const offset = NODE_ORB_RADIUS + LABEL_GAP;
  const baseline = NODE_LABEL_SIZE * 0.36;
  switch (node.labelPlacement) {
    case "right":
      return { left: node.x + offset, right: node.x + offset + width, top: node.y - height / 2, bottom: node.y + height / 2, anchor: { x: offset, y: baseline, textAnchor: "start" } };
    case "left":
      return { left: node.x - offset - width, right: node.x - offset, top: node.y - height / 2, bottom: node.y + height / 2, anchor: { x: -offset, y: baseline, textAnchor: "end" } };
    case "above":
      return { left: node.x - width / 2, right: node.x + width / 2, top: node.y - offset - height, bottom: node.y - offset, anchor: { x: 0, y: -offset - height * 0.25, textAnchor: "middle" } };
    default:
      return { left: node.x - width / 2, right: node.x + width / 2, top: node.y + offset, bottom: node.y + offset + height, anchor: { x: 0, y: offset + height * 0.8, textAnchor: "middle" } };
  }
}

export interface RadialCluster extends LayoutPoint {
  readonly id: string;
  readonly name: string;
  readonly colorIndex: number;
}

export const networkCenter: LayoutPoint = { x: 520, y: 330 };

interface ClusterVisual {
  readonly x: number;
  readonly y: number;
  readonly colorIndex: number;
}

const clusterVisuals: Readonly<Record<string, ClusterVisual>> = {
  "boa-empresa": { x: 260, y: 225, colorIndex: 0 },
  "bom-negocio": { x: 780, y: 225, colorIndex: 1 },
  "bom-funcionario": { x: 780, y: 435, colorIndex: 2 },
  "bom-ordenado": { x: 520, y: 540, colorIndex: 3 },
  "boas-praticas": { x: 260, y: 435, colorIndex: 4 },
  "boas-pessoas": { x: 520, y: 120, colorIndex: 5 },
  "interligacoes": { x: 520, y: 495, colorIndex: 6 },
};

const fallbackClusterVisual: ClusterVisual = {
  x: networkCenter.x,
  y: networkCenter.y,
  colorIndex: 6,
};

interface FanOverride {
  /** Angle, in radians, that the pillar's content Nodes fan across. */
  readonly spread?: number;
  /** Distance from the hub, plus a stagger (it can be negative) for every second Node. */
  readonly radius: number;
  readonly stagger: number;
}

/**
 * Pillars whose position or label lengths need a custom fan. Each value keeps
 * Nodes outside the hub, inside the frame and with no label touching another
 * Node or label of the same pillar (see the layout tests).
 */
const fanOverrides: Readonly<Record<string, FanOverride>> = {
  // Close to Bom Negócio and Bom Ordenado, with long labels.
  "bom-funcionario": { spread: 2.95, radius: 116, stagger: 34 },
  // Opens downwards at the bottom edge, so it spreads sideways.
  "bom-ordenado": { spread: 3.05, radius: 112, stagger: -20 },
  // Opens upwards at the top edge: the middle Node stays close (label above)
  // and the others spread wide to each side.
  "boas-pessoas": { spread: 3, radius: 130, stagger: -50 },
  // Fine-tuned so their labels clear the neighbouring pillars' Nodes.
  "boa-empresa": { spread: 1.95, radius: 154, stagger: 14 },
  "bom-negocio": { spread: 2, radius: 160, stagger: 10 },
  // Five Nodes on the left edge: a narrow, deeply staggered fan.
  "boas-praticas": { spread: 1.45, radius: 146, stagger: 42 },
  "interligacoes": { radius: 72, stagger: 0 },
};

export function getClusterVisual(clusterId: string): ClusterVisual {
  return clusterVisuals[clusterId] ?? fallbackClusterVisual;
}

function canonical(value: number): number {
  return Number(value.toFixed(4));
}

export function createRadialLayout(
  nodes: readonly PresentationNode[],
  clusters: readonly PresentationCluster[],
): RadialNode[] {
  const clusterLayout = createRadialClusterLayout(clusters);

  return nodes.map((node) => {
    const clusterIndex = clusters.findIndex(
      (cluster) => cluster.id === node.clusterId,
    );
    const cluster = clusters[clusterIndex];
    const nodeIndex = cluster?.nodeIds.indexOf(node.id) ?? -1;
    const hub = clusterLayout[clusterIndex] ?? networkCenter;
    const clusterAngle = Math.atan2(
      hub.y - networkCenter.y,
      hub.x - networkCenter.x,
    );
    const base = {
      ...node,
      clusterIndex,
      nodeIndex,
      colorIndex: getClusterVisual(node.clusterId).colorIndex,
    };

    const satelliteCount = Math.max(1, cluster?.nodeIds.length ?? 1);
    const fanPosition =
      satelliteCount === 1
        ? 0
        : nodeIndex / (satelliteCount - 1) - 0.5;
    const fan = fanOverrides[cluster?.id ?? ""];
    const fanSpread = fan?.spread
      ?? (satelliteCount >= 5 ? 2 : satelliteCount === 4 ? 1.8 : 1.6);
    const satelliteAngle = clusterAngle + fanPosition * fanSpread;
    const satelliteRadius = fan
      ? fan.radius + (nodeIndex % 2) * fan.stagger
      : 128 + Math.max(0, satelliteCount - 2) * 10 + (nodeIndex % 2) * 11;

    const x = canonical(
      Math.min(960, Math.max(40, hub.x + Math.cos(satelliteAngle) * satelliteRadius)),
    );
    const y = canonical(
      Math.min(650, Math.max(40, hub.y + Math.sin(satelliteAngle) * satelliteRadius)),
    );
    return {
      ...base,
      x,
      y,
      labelPlacement: placementFor(x - hub.x, y - hub.y),
    };
  });
}

export function createRadialClusterLayout(
  clusters: readonly PresentationCluster[],
): RadialCluster[] {
  return clusters.map((cluster) => {
    const placement = getClusterVisual(cluster.id);

    return {
      id: cluster.id,
      name: cluster.name,
      colorIndex: placement.colorIndex,
      x: canonical(placement.x),
      y: canonical(placement.y),
    };
  });
}

export function createCurvedPath(
  source: LayoutPoint,
  target: LayoutPoint,
  bend = 0.12,
): string {
  const midpointX = (source.x + target.x) / 2;
  const midpointY = (source.y + target.y) / 2;
  const normalX = -(target.y - source.y) * bend;
  const normalY = (target.x - source.x) * bend;
  return `M ${canonical(source.x)} ${canonical(source.y)} Q ${canonical(midpointX + normalX)} ${canonical(midpointY + normalY)} ${canonical(target.x)} ${canonical(target.y)}`;
}
