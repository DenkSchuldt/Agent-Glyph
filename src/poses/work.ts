import { arc, line, point, polar, rect, AMBER } from "../geometry.js";
import type { Pose } from "../types.js";

export const building: Pose = ({ time, stroke, dot }) => {
  for (let i = 0; i < 3; i++) {
    const off = (1 - Math.cos(time * 2 + i * 0.9)) * 0.9;
    stroke(
      rect(28 + i * 10 + off, 45 - i * 10 - off, 25, 24),
      0.9 + i * 0.23,
      0.6 + i * 0.19,
    );
  }
  dot(28 + 20 + 25, 45 - 20, 1.7, 0.72 + 0.26 * Math.sin(time * 2) ** 2);
};

export const executing: Pose = ({ time, stroke, dot }) => {
  const h = Array.from({ length: 7 }, (_, i) => polar(29, (Math.PI / 3) * i));
  stroke(line(...h), 0.68, 0.57);
  stroke(line(point(24, 50), point(75, 50)), 1.7);
  stroke(line(point(64, 40), point(75, 50), point(64, 60)), 2.1);
  dot(24 + 51 * ((time * 1.03) % 1), 50, 2.5, 0.8);
};

export const delegating: Pose = ({ time, wave, stroke, dot }) => {
  const v = wave * 1.45;
  stroke(line(point(32, 50), point(56, 50), point(70, 35 - v)), 1.1);
  stroke(line(point(56, 50), point(70, 65 + v)), 1.1);
  dot(32, 50, 3);
  dot(70, 35 - v, 2.6);
  dot(70, 65 + v, 2.6);
  dot(50 + 9 * Math.sin(time * 2), 50, 1.4, 0.65);
};

export const verifying: Pose = ({ turn, stroke }) => {
  stroke(arc(19, turn * 0.2, Math.PI * 2 + turn * 0.2, 47, 46), 1.3);
  stroke(line(point(61, 60), point(72, 71)), 2);
  stroke(line(point(38, 45), point(45, 52), point(56, 40)), 1.6);
};

export const debugging: Pose = ({ wave, turn, stroke, dot }) => {
  stroke(line(point(23, 36), point(40, 50), point(23, 64)), 1.3);
  stroke(line(point(77, 36), point(60, 50), point(77, 64)), 1.3);
  stroke(arc(12, turn, turn + 1.4), 0.9, 0.6, AMBER);
  dot(50, 50, 2.4 + wave * 0.6, 0.8, AMBER);
};

export const retrying: Pose = ({ turn, stroke }) => {
  const a = turn * 1.4,
    tip = polar(25, a + 4.9);
  stroke(arc(25, a, a + 4.9), 1.75);
  stroke(line(polar(20, a + 4.55), tip, polar(30, a + 4.55)), 1.55);
};

export const connecting: Pose = ({ time, wave, stroke, dot }) => {
  const off = wave * 1.5;
  stroke(arc(10, 0, Math.PI * 2, 33 + off, 50), 1.15);
  stroke(arc(10, 0, Math.PI * 2, 67 - off, 50), 1.15);
  stroke(line(point(43 + off, 50), point(57 - off, 50)), 1.8);
  dot(50 + Math.sin(time * 3) * 6, 50, 1.5, 0.9);
};
