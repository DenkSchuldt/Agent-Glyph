import { arc, line, point, polar, CENTER } from "../geometry.js";
import type { Pose } from "../types.js";

export const thinking: Pose = ({ time, stroke, dot }) => {
  const nodes = [
    point(33, 27),
    point(66, 34),
    point(46, 49),
    point(29, 68),
    point(69, 68),
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 2],
    [2, 3],
    [2, 4],
    [3, 4],
    [1, 4],
  ];
  const cycle = time * 0.8;
  edges.forEach(([a, b], i) => {
    const pulse = 0.5 + 0.5 * Math.sin((cycle - i * 0.29) * Math.PI * 2);
    stroke(line(nodes[a], nodes[b]), 0.7 + 1.1 * pulse, 0.24 + 0.66 * pulse);
  });
  nodes.forEach(([x, y], i) => {
    const pulse = 0.5 + 0.5 * Math.sin((cycle - i * 0.17) * Math.PI * 2);
    dot(x, y, 1.7 + 1.3 * pulse, 0.62 + 0.38 * pulse);
  });
};

export const reading: Pose = ({ time, stroke, dot }) => {
  for (let i = 0; i < 3; i++) {
    const y = 37 + i * 13,
      k = (time * 0.7 + i * 0.33) % 1;
    stroke(
      line(point(27, y), point(73, y)),
      i === Math.floor((time * 0.7) % 3) ? 1.8 : 0.85,
      0.86,
    );
    if (i === Math.floor((time * 0.7) % 3)) {
      dot(27 + 46 * k, y, 2.3);
    }
  }
};

export const searching: Pose = ({ turn, stroke, dot }) => {
  stroke(arc(14, 0, Math.PI * 2), 0.7, 0.58);
  stroke(arc(29, 0, Math.PI * 2), 0.65, 0.5);
  stroke(line(CENTER, polar(32, turn * 2.5)), 1.8);
  dot(50, 50, 2.5);
  dot(...polar(29, turn * 2.5), 1.3, 0.8);
};

export const planning: Pose = ({ time, stroke, dot }) => {
  const q = [
    point(50, 28),
    point(33, 49),
    point(67, 49),
    point(24, 73),
    point(42, 73),
    point(58, 73),
    point(76, 73),
  ];
  stroke(line(q[0], point(50, 39), point(33, 39), q[1]), 1.2);
  stroke(line(point(50, 39), point(67, 39), q[2]), 1.2);
  stroke(line(q[1], point(33, 60), point(24, 60), q[3]), 0.9);
  stroke(line(point(33, 60), point(42, 60), q[4]), 0.9);
  stroke(line(q[2], point(67, 60), point(58, 60), q[5]), 0.9);
  stroke(line(point(67, 60), point(76, 60), q[6]), 0.9);
  dot(...q[0], 2.7, 0.88);
  dot(...q[1], 2, 0.9);
  dot(...q[2], 2, 0.9);
  dot(...q[3], 1.8, 0.6 + 0.35 * Math.sin(time * 3) ** 2);
  dot(...q[6], 1.8, 0.6 + 0.35 * Math.cos(time * 3) ** 2);
};

export const analyzing: Pose = ({ time, stroke, dot }) => {
  for (let i = 0; i < 3; i++) {
    stroke(line(point(29, 50), point(70, 31 + i * 19)), 0.9 + i * 0.2, 0.72 + i * 0.08);
    dot(
      29 + 41 * ((time * 0.6 + i * 0.25) % 1),
      50 + (31 + i * 19 - 50) * ((time * 0.6 + i * 0.25) % 1),
      1.5,
      0.8,
    );
  }
  dot(29, 50, 2.6);
};

export const summarizing: Pose = ({ stroke, dot }) => {
  for (let i = 0; i < 3; i++)
    stroke(line(point(23, 32 + i * 18), point(48, 50)), 0.9, 0.8);
  stroke(line(point(53, 50), point(75, 50)), 2.8, 0.9);
  dot(48, 50, 1.8);
};
