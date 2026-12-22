import { arc, clamp, lerp, line, point } from "../geometry.js";
import type { Pose } from "../types.js";

export const responding: Pose = ({ time, stroke, dot }) => {
  // Text streams through a single chat bubble; no audio waveform.
  stroke(
    line(
      point(36, 28),
      point(64, 28),
      point(71, 30),
      point(76, 36),
      point(76, 60),
      point(72, 66),
      point(65, 69),
      point(42, 69),
      point(30, 78),
      point(32, 68),
      point(27, 64),
      point(24, 58),
      point(24, 38),
      point(27, 32),
      point(36, 28),
    ),
    1.55,
    0.93,
  );
  const flow = (time * 0.52) % 1;
  for (let i = 0; i < 3; i++) {
    const y = 39 + i * 10,
      width = [31, 27, 20][i];
    const k = clamp(flow * 4 - i * 0.85, 0.07, 1);
    stroke(
      line(point(34, y), point(34 + width * k, y)),
      i === 2 ? 1.7 : 1.35,
      0.72 + 0.25 * k,
    );
    if (k < 1 && k > 0.08) dot(34 + width * k, y, 1.35, 0.9);
  }
};

export const listening: Pose = ({ time, stroke, dot }) => {
  // Microphone capsule with a pair of inward-travelling acoustic wavefronts.
  const capsule = [
    point(50, 26),
    point(45, 27),
    point(41, 32),
    point(41, 50),
    point(44, 56),
    point(50, 59),
    point(56, 56),
    point(59, 50),
    point(59, 32),
    point(55, 27),
    point(50, 26),
  ];
  stroke(line(...capsule), 1.6, 0.97);
  stroke(arc(16, 0, Math.PI, 50, 48), 1.5, 0.88);
  stroke(line(point(50, 64), point(50, 73)), 1.55, 0.9);
  stroke(line(point(42, 73), point(58, 73)), 1.2, 0.8);
  for (let i = 0; i < 2; i++) {
    const k = (time * 0.48 + i * 0.5) % 1,
      r = lerp(32, 21, k),
      o = Math.sin(Math.PI * k) * 0.82;
    stroke(arc(r, Math.PI * 0.79, Math.PI * 1.21, 50, 43), 0.9, o);
    stroke(arc(r, -Math.PI * 0.21, Math.PI * 0.21, 50, 43), 0.9, o);
  }
  dot(50, 43, 1.4 + 0.5 * Math.sin(time * 4) ** 2, 0.85);
};

export const speaking: Pose = ({ time, stroke }) => {
  // The original responding waveform now correctly represents voice output.
  for (let i = 0; i < 7; i++) {
    const h =
      (4 + 15 * (1 - Math.abs(i - 3) / 3)) *
      (0.68 + 0.32 * Math.sin(time * 5 + i * 0.9) ** 2);
    const x = 29 + 7 * i;
    stroke(line(point(x, 50 - h), point(x, 50 + h)), 1.5, 0.86);
  }
};
