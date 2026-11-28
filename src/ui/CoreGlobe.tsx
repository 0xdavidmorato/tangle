// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.
"use client";

import { useEffect, useRef } from "react";
import { createGlobe, projectGlobe, type ProjectedPoint } from "../presentation";

const globe = createGlobe();
/** Radians per second: one full turn roughly every 30 seconds. */
const SPEED = 0.21;
const INITIAL_ROTATION = 0.6;

const fixed = (value: number) => value.toFixed(2);

function edgePaths(points: readonly ProjectedPoint[], cx: number, cy: number) {
  let back = "";
  let front = "";
  for (const [first, second] of globe.edges) {
    const a = points[first]!;
    const b = points[second]!;
    const segment = `M${fixed(cx + a.x)} ${fixed(cy + a.y)}L${fixed(cx + b.x)} ${fixed(cy + b.y)}`;
    if (a.depth + b.depth >= 0) front += segment;
    else back += segment;
  }
  return { back, front };
}

const pointRadius = (depth: number) => fixed(1 + (depth + 1) * 0.85);
const pointOpacity = (depth: number) => fixed(0.25 + (depth + 1) * 0.375);

interface CoreGlobeProps {
  readonly cx: number;
  readonly cy: number;
  readonly radius: number;
  readonly motionEnabled: boolean;
}

/**
 * The TANGLE core: a slowly turning globe of linked points. The first frame is
 * rendered on the server; while motion is enabled, each animation frame moves
 * the SVG elements directly instead of re-rendering React.
 */
export function CoreGlobe({ cx, cy, radius, motionEnabled }: CoreGlobeProps) {
  const backRef = useRef<SVGPathElement>(null);
  const frontRef = useRef<SVGPathElement>(null);
  const pointsRef = useRef<SVGGElement>(null);
  const rotationRef = useRef(INITIAL_ROTATION);

  useEffect(() => {
    if (!motionEnabled) return;
    let frame = 0;
    let previous = performance.now();
    const step = (now: number) => {
      rotationRef.current += ((now - previous) / 1000) * SPEED;
      previous = now;
      const projected = projectGlobe(globe, rotationRef.current, radius);
      const paths = edgePaths(projected, cx, cy);
      backRef.current?.setAttribute("d", paths.back);
      frontRef.current?.setAttribute("d", paths.front);
      const circles = pointsRef.current?.children;
      projected.forEach((point, index) => {
        const circle = circles?.[index];
        if (!circle) return;
        circle.setAttribute("cx", fixed(cx + point.x));
        circle.setAttribute("cy", fixed(cy + point.y));
        circle.setAttribute("r", pointRadius(point.depth));
        circle.setAttribute("opacity", pointOpacity(point.depth));
      });
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [motionEnabled, cx, cy, radius]);

  const initial = projectGlobe(globe, INITIAL_ROTATION, radius);
  const paths = edgePaths(initial, cx, cy);

  return (
    <g className="core-globe" aria-hidden="true">
      <path ref={backRef} d={paths.back} className="core-globe-edge is-back" />
      <path ref={frontRef} d={paths.front} className="core-globe-edge is-front" />
      <g ref={pointsRef}>
        {initial.map((point, index) => (
          <circle
            key={index}
            cx={fixed(cx + point.x)}
            cy={fixed(cy + point.y)}
            r={pointRadius(point.depth)}
            opacity={pointOpacity(point.depth)}
            className="core-globe-point"
          />
        ))}
      </g>
    </g>
  );
}
