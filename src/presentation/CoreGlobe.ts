// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

/**
 * A small network wrapped around a sphere: the TANGLE core. Points are spread
 * evenly (Fibonacci sphere) and each one links to its nearest neighbours, so
 * the globe reads as a living web rather than a geographic sphere.
 */

export interface GlobePoint {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface Globe {
  readonly points: readonly GlobePoint[];
  /** Pairs of point indexes, each listed once. */
  readonly edges: readonly (readonly [number, number])[];
}

export interface ProjectedPoint {
  readonly x: number;
  readonly y: number;
  /** -1 at the back of the globe, 1 at the front. */
  readonly depth: number;
}

export function createGlobe(pointCount = 48, neighbours = 3): Globe {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const points = Array.from({ length: pointCount }, (_, index) => {
    const y = 1 - (index / (pointCount - 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const angle = golden * index;
    return { x: Math.cos(angle) * ring, y, z: Math.sin(angle) * ring };
  });

  const keys = new Set<string>();
  const edges: [number, number][] = [];
  points.forEach((point, index) => {
    points
      .map((other, otherIndex) => ({
        otherIndex,
        distance: Math.hypot(point.x - other.x, point.y - other.y, point.z - other.z),
      }))
      .filter(({ otherIndex }) => otherIndex !== index)
      .sort((first, second) => first.distance - second.distance)
      .slice(0, neighbours)
      .forEach(({ otherIndex }) => {
        const pair: [number, number] = index < otherIndex ? [index, otherIndex] : [otherIndex, index];
        const key = pair.join("-");
        if (!keys.has(key)) {
          keys.add(key);
          edges.push(pair);
        }
      });
  });

  return { points, edges };
}

/**
 * Rotates the globe around its vertical axis, tilts it towards the viewer and
 * projects it orthographically onto a circle of the given radius.
 */
export function projectGlobe(
  globe: Globe,
  rotation: number,
  radius: number,
  tilt = 0.38,
): ProjectedPoint[] {
  const cosR = Math.cos(rotation);
  const sinR = Math.sin(rotation);
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);
  return globe.points.map((point) => {
    const x = point.x * cosR + point.z * sinR;
    const z1 = -point.x * sinR + point.z * cosR;
    const y = point.y * cosT - z1 * sinT;
    const z = point.y * sinT + z1 * cosT;
    return { x: x * radius, y: y * radius, depth: z };
  });
}
