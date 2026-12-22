import { arc, line, point, CYAN } from "../geometry.js";
import type { Pose } from "../types.js";

export const idle: Pose = ({ wave, turn, stroke, dot }) => {
  stroke(arc(15 + wave * 1.3, 0, Math.PI * 2), 1.2, 0.85);
  stroke(arc(27, turn * 0.15, 5.65 + turn * 0.15), 0.5, 0.48);
  dot(50, 50, 1.4, 0.65 + wave * 0.16);
};

export const waiting: Pose = ({ time, stroke, dot }) => {
  stroke(arc(24, -2.8, -0.5), 1, 0.68);
  stroke(arc(24, 0.6, 2.4), 0.8, 0.65);
  for (let i = 0; i < 3; i++)
    dot(38 + i * 12, 50, 2.6, 0.45 + 0.55 * Math.sin(time * 2.2 + i * 0.7) ** 2);
};

export const approval: Pose = ({ time, stroke, dot }) => {
  stroke(
    line(point(50, 30), point(70, 50), point(50, 70), point(30, 50), point(50, 30)),
    1.3,
    0.72 + 0.22 * Math.sin(time * 2) ** 2,
  );
  stroke(arc(29, -2.2, -1.1), 0.9, 0.5);
  dot(50, 50, 1.6, 0.55);
};

export const success: Pose = ({ stroke }) => {
  stroke(arc(27, 0, Math.PI * 2), 1.3, 0.8);
  stroke(line(point(36, 50), point(46, 60), point(66, 38)), 2.9);
};

export const error: Pose = ({ stroke, dot }) => {
  stroke(arc(26, -2.9, -0.4), 0.9, 0.52);
  stroke(line(point(49, 30), point(51, 30), point(50, 57)), 2.8);
  dot(50, 66, 3, 0.88);
};

export const cancelled: Pose = ({ stroke }) => {
  stroke(line(point(38, 50), point(62, 50)), 2.3, 0.78, CYAN);
};
