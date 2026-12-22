import {
  AMBER,
  CENTER,
  CYAN,
  ERROR,
  MAX_DOTS,
  MAX_STROKES,
  MUTED,
  arc,
  lerp,
  mixColor,
  polar,
  sample,
} from "./geometry.js";
import { poses } from "./poses/index.js";
import type { AgentGlyphState } from "./states.js";
import type { Dot, Frame, Point, RGB, Stroke } from "./types.js";

const emptyStroke: Stroke = {
  points: sample([CENTER]),
  width: 0.5,
  opacity: 0,
  color: CYAN,
};
const emptyDot: Dot = { x: 50, y: 50, radius: 0, opacity: 0, color: CYAN };

export function createFrame(state: AgentGlyphState, time: number, size: number): Frame {
  const strokes: Stroke[] = [];
  const dots: Dot[] = [];
  const turn = time * 0.65;
  const tone =
    state === "error"
      ? ERROR
      : state === "waiting" || state === "approval"
        ? AMBER
        : state === "cancelled"
          ? MUTED
          : CYAN;
  const outerOpacity = state === "cancelled" ? 0.37 : 1;
  const stroke = (
    points: readonly Point[],
    width = 1.25,
    opacity = 1,
    color: RGB = tone,
  ) => {
    strokes.push({ points: sample(points), width, opacity, color });
  };
  const dot = (x: number, y: number, radius = 2.2, opacity = 1, color: RGB = tone) => {
    dots.push({ x, y, radius, opacity, color });
  };

  stroke(arc(45, -2.92 + turn * 0.17, -0.72 + turn * 0.17), 1.05, 0.95 * outerOpacity);
  stroke(arc(45, 0.1 + turn * 0.17, 2.55 + turn * 0.17), 0.65, 0.72 * outerOpacity);
  stroke(arc(41, turn * 0.22 + 0.7, turn * 0.22 + 3.45), 0.48, 0.37 * outerOpacity);
  for (let i = 0; i < 3; i++) {
    const position = polar(45, turn * 0.23 + i * 2.094 - 1.4);
    dot(...position, 1.35 + 0.18 * Math.sin(time * 2 + i), 0.8 * outerOpacity);
  }

  poses[state]({ time, wave: Math.sin(time * 2.8), turn, stroke, dot });

  while (strokes.length < MAX_STROKES) strokes.push(emptyStroke);
  while (dots.length < MAX_DOTS) dots.push(emptyDot);

  if (size <= 24) {
    strokes[2] = { ...strokes[2], opacity: 0 };
    for (let i = 0; i < 3; i++) dots[i] = { ...dots[i], opacity: 0 };
  }

  return { strokes: strokes.slice(0, MAX_STROKES), dots: dots.slice(0, MAX_DOTS) };
}

function blendStroke(from: Stroke, to: Stroke, progress: number): Stroke {
  const start = from.opacity === 0 ? to.points : from.points;
  const end = to.opacity === 0 ? start : to.points;
  return {
    points: start.map(([x, y], index) => [
      lerp(x, end[index][0], progress),
      lerp(y, end[index][1], progress),
    ]),
    width: lerp(from.width, to.width, progress),
    opacity: lerp(from.opacity, to.opacity, progress),
    color: mixColor(from.color, to.color, progress),
  };
}

function blendDot(from: Dot, to: Dot, progress: number): Dot {
  return {
    x: lerp(
      from.opacity === 0 ? to.x : from.x,
      to.opacity === 0 ? from.x : to.x,
      progress,
    ),
    y: lerp(
      from.opacity === 0 ? to.y : from.y,
      to.opacity === 0 ? from.y : to.y,
      progress,
    ),
    radius: lerp(from.radius, to.radius, progress),
    opacity: lerp(from.opacity, to.opacity, progress),
    color: mixColor(from.color, to.color, progress),
  };
}

export function blendFrames(from: Frame, to: Frame, progress: number): Frame {
  return {
    strokes: from.strokes.map((stroke, i) =>
      blendStroke(stroke, to.strokes[i], progress),
    ),
    dots: from.dots.map((dot, i) => blendDot(dot, to.dots[i], progress)),
  };
}
