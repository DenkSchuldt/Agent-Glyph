import type { Point, RGB } from "./types.js";

export const SAMPLES = 27;
export const MAX_STROKES = 12;
export const MAX_DOTS = 8;
export const CENTER: Point = [50, 50];
export const CYAN: RGB = [139, 235, 255];
export const AMBER: RGB = [255, 194, 100];
export const ERROR: RGB = [255, 120, 103];
export const MUTED: RGB = [93, 142, 165];

export const point = (x: number, y: number): Point => [x, y];
export const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));
export const lerp = (from: number, to: number, progress: number): number =>
  from + (to - from) * progress;

export function polar(radius: number, angle: number, x = 50, y = 50): Point {
  return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
}

export function arc(
  radius: number,
  start: number,
  end: number,
  x = 50,
  y = 50,
): Point[] {
  return Array.from({ length: SAMPLES }, (_, index) =>
    polar(radius, lerp(start, end, index / (SAMPLES - 1)), x, y),
  );
}

/** Normalize geometry by distance so unrelated paths share matching point counts. */
export function sample(points: readonly Point[]): readonly Point[] {
  if (points.length === 0) throw new RangeError("A stroke requires at least one point");
  if (points.length === SAMPLES) return points;

  const distances = [0];
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i];
    const [previousX, previousY] = points[i - 1];
    distances.push(distances[i - 1] + Math.hypot(x - previousX, y - previousY));
  }
  const total = distances[distances.length - 1];
  if (total === 0) return Array.from({ length: SAMPLES }, () => points[0]);

  return Array.from({ length: SAMPLES }, (_, index) => {
    const distance = (index * total) / (SAMPLES - 1);
    let segment = 1;
    while (segment < distances.length - 1 && distances[segment] < distance) segment++;
    const progress =
      (distance - distances[segment - 1]) /
      (distances[segment] - distances[segment - 1] || 1);
    return point(
      lerp(points[segment - 1][0], points[segment][0], progress),
      lerp(points[segment - 1][1], points[segment][1], progress),
    );
  });
}

export const line = (...points: Point[]): readonly Point[] => sample(points);
export const rect = (
  x: number,
  y: number,
  width: number,
  height: number,
): readonly Point[] =>
  line(
    point(x, y),
    point(x + width, y),
    point(x + width, y + height),
    point(x, y + height),
    point(x, y),
  );

export const mixColor = (a: RGB, b: RGB, progress: number): RGB => [
  Math.round(lerp(a[0], b[0], progress)),
  Math.round(lerp(a[1], b[1], progress)),
  Math.round(lerp(a[2], b[2], progress)),
];

export const cssColor = (color: RGB): string => `rgb(${color.join(",")})`;
