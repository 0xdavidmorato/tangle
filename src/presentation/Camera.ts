// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

import type { LayoutPoint } from "./RadialLayout";
import { networkCenter } from "./RadialLayout";

/** A rectangle in network coordinates that the renderer should show. */
export interface CameraFrame {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

interface PositionedClusterNode extends LayoutPoint {
  readonly id: string;
  readonly clusterId: string;
}

interface PositionedCluster extends LayoutPoint {
  readonly id: string;
}

export interface CameraInput {
  readonly level: 0 | 1 | 2;
  readonly activeClusterId: string | null;
  /** Kept for callers; every screen now frames the current level. */
  readonly compact?: boolean;
  readonly nodes: readonly PositionedClusterNode[];
  readonly clusters: readonly PositionedCluster[];
  readonly excludedClusterIds?: readonly string[];
}

/** The whole network, including labels, halos and margins. */
export const fullNetworkFrame: CameraFrame = { x: -65, y: -25, width: 1170, height: 700 };

const MIN_COMPACT_WIDTH = 440;

function canonical(value: number) {
  return Number(value.toFixed(2));
}

function boundsOf(
  points: readonly LayoutPoint[],
  padding: { readonly x: number; readonly top: number; readonly bottom: number },
): CameraFrame {
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const x = Math.min(...xs) - padding.x;
  const y = Math.min(...ys) - padding.top;
  return {
    x,
    y,
    width: Math.max(...xs) + padding.x - x,
    height: Math.max(...ys) + padding.bottom - y,
  };
}

/**
 * Grows the frame around its centre until it matches the stage aspect ratio
 * (width / height), so the network fills the space it is given.
 */
export function fitFrameToAspect(frame: CameraFrame, aspect: number): CameraFrame {
  if (!Number.isFinite(aspect) || aspect <= 0) return frame;
  const centerX = frame.x + frame.width / 2;
  const centerY = frame.y + frame.height / 2;
  const width = Math.max(frame.width, frame.height * aspect);
  const height = width / aspect;
  return {
    x: canonical(centerX - width / 2),
    y: canonical(centerY - height / 2),
    width: canonical(width),
    height: canonical(height),
  };
}

/**
 * Frames the level the participant is looking at: the pillars around the core
 * in the overview, or the open pillar with the core when a pillar is open.
 * Tighter frames keep labels readable on every screen size, while the core
 * keeps the whole network as reference.
 */
export function createCameraFrame(input: CameraInput): CameraFrame {
  const excluded = new Set(input.excludedClusterIds ?? []);
  const activeHub = input.level === 2
    ? input.clusters.find((cluster) => cluster.id === input.activeClusterId && !excluded.has(cluster.id))
    : undefined;

  const frame = activeHub
    ? boundsOf(
      [
        networkCenter,
        activeHub,
        ...input.nodes.filter((node) => node.clusterId === activeHub.id),
      ],
      { x: 150, top: 55, bottom: 60 },
    )
    : boundsOf(
      [networkCenter, ...input.clusters.filter((cluster) => !excluded.has(cluster.id))],
      { x: 125, top: 70, bottom: 85 },
    );

  if (frame.width >= MIN_COMPACT_WIDTH) return frame;
  const grow = (MIN_COMPACT_WIDTH - frame.width) / 2;
  return { ...frame, x: frame.x - grow, width: MIN_COMPACT_WIDTH };
}

export function interpolateFrame(from: CameraFrame, to: CameraFrame, progress: number): CameraFrame {
  const mix = (a: number, b: number) => a + (b - a) * progress;
  return {
    x: mix(from.x, to.x),
    y: mix(from.y, to.y),
    width: mix(from.width, to.width),
    height: mix(from.height, to.height),
  };
}
