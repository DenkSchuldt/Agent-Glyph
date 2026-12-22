import type { AgentGlyphState } from "./states.js";

export type Point = readonly [x: number, y: number];
export type RGB = readonly [red: number, green: number, blue: number];

export interface Stroke {
  readonly points: readonly Point[];
  readonly width: number;
  readonly opacity: number;
  readonly color: RGB;
}

export interface Dot {
  readonly x: number;
  readonly y: number;
  readonly radius: number;
  readonly opacity: number;
  readonly color: RGB;
}

export interface Frame {
  readonly strokes: readonly Stroke[];
  readonly dots: readonly Dot[];
}

export interface AgentGlyphOptions {
  state?: AgentGlyphState;
  size?: number;
  speed?: number;
  strokeWidth?: number;
  glow?: number;
  transitionMs?: number;
  color?: string;
  waitColor?: string;
  errorColor?: string;
  motion?: "auto" | "on" | "off";
  label?: string;
}

export type ResolvedOptions = Required<AgentGlyphOptions>;

export interface AgentGlyph {
  readonly element: SVGSVGElement;
  readonly state: AgentGlyphState;
  readonly paused: boolean;
  readonly isTransitioning: boolean;
  setState(state: AgentGlyphState, label?: string): void;
  configure(options: AgentGlyphOptions): void;
  pause(): void;
  resume(): void;
  destroy(): void;
}

export interface PoseContext {
  readonly time: number;
  readonly wave: number;
  readonly turn: number;
  stroke(points: readonly Point[], width?: number, opacity?: number, color?: RGB): void;
  dot(x: number, y: number, radius?: number, opacity?: number, color?: RGB): void;
}

export type Pose = (context: PoseContext) => void;
