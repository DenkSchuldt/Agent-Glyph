import { AMBER, CYAN, ERROR, MUTED, clamp } from "./geometry.js";
import { isState } from "./states.js";
import type { AgentGlyphOptions, Frame, ResolvedOptions, RGB } from "./types.js";

export const defaults: Readonly<ResolvedOptions> = Object.freeze({
  state: "idle",
  size: 80,
  speed: 1,
  strokeWidth: 1,
  glow: 0.72,
  transitionMs: 680,
  motion: "auto",
  color: "#8bebff",
  waitColor: "#ffc264",
  errorColor: "#ff7867",
  label: "",
});

function number(value: number, fallback: number, min: number, max: number): number {
  return Number.isFinite(value) ? clamp(value, min, max) : fallback;
}

function validColor(value: string, fallback: string): string {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
}

export function resolveOptions(
  options: AgentGlyphOptions = {},
  previous = defaults,
): ResolvedOptions {
  const next = { ...previous, ...options };
  if (!isState(next.state))
    throw new RangeError("Unknown AgentGlyph state: " + next.state);
  return {
    ...next,
    size: number(next.size, defaults.size, 16, 800),
    speed: number(next.speed, defaults.speed, 0.25, 3),
    strokeWidth: number(next.strokeWidth, defaults.strokeWidth, 0.5, 2.5),
    glow: number(next.glow, defaults.glow, 0, 2),
    transitionMs: number(next.transitionMs, defaults.transitionMs, 0, 2500),
    motion: ["auto", "on", "off"].includes(next.motion) ? next.motion : "auto",
    color: validColor(next.color, defaults.color),
    waitColor: validColor(next.waitColor, defaults.waitColor),
    errorColor: validColor(next.errorColor, defaults.errorColor),
  };
}

function parseColor(hex: string): RGB {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

function sameColor(a: RGB, b: RGB): boolean {
  return a.every((value, index) => value === b[index]);
}

export function themeFrame(frame: Frame, options: ResolvedOptions): Frame {
  const cyan = parseColor(options.color);
  const amber = parseColor(options.waitColor);
  const error = parseColor(options.errorColor);
  const muted: RGB = [
    Math.round(cyan[0] * 0.46),
    Math.round(cyan[1] * 0.46),
    Math.round(cyan[2] * 0.46),
  ];
  const tone = (color: RGB): RGB => {
    if (sameColor(color, CYAN)) return cyan;
    if (sameColor(color, AMBER)) return amber;
    if (sameColor(color, ERROR)) return error;
    if (sameColor(color, MUTED)) return muted;
    return color;
  };
  return {
    strokes: frame.strokes.map((stroke) => ({ ...stroke, color: tone(stroke.color) })),
    dots: frame.dots.map((dot) => ({ ...dot, color: tone(dot.color) })),
  };
}
