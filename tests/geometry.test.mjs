import test from "node:test";
import assert from "node:assert/strict";
import { arc, line, sample, polar, SAMPLES } from "./generated/geometry.mjs";
import { createFrame, blendFrames } from "./generated/frame.mjs";
import { resolveOptions, themeFrame } from "./generated/options.mjs";
import { stateIds } from "../index.mjs";

test("geometry normalization preserves endpoints and uniform point counts", () => {
  const result = line([0, 0], [10, 0], [10, 10]);
  assert.equal(result.length, SAMPLES);
  assert.deepEqual(result[0], [0, 0]);
  assert.deepEqual(result.at(-1), [10, 10]);
  assert.deepEqual(result[13], [10, 0]);
  assert.equal(arc(20, 0, Math.PI).length, SAMPLES);
  assert.deepEqual(polar(20, 0), [70, 50]);
  assert.throws(() => sample([]), RangeError);
  assert.deepEqual(sample([[7, 12]])[26], [7, 12]);
});

for (const state of stateIds) {
  test(`${state}: valid, bounded geometry at multiple times and sizes`, () => {
    for (const time of [0, 0.05, 0.7, 1.9, 20]) {
      for (const size of [24, 80, 240]) {
        const frame = createFrame(state, time, size);
        assert.equal(frame.strokes.length, 12);
        assert.equal(frame.dots.length, 8);
        for (const stroke of frame.strokes) {
          assert.equal(stroke.points.length, SAMPLES);
          assert.ok(stroke.opacity >= 0 && stroke.opacity <= 1);
          for (const [x, y] of stroke.points) {
            assert.ok(Number.isFinite(x) && Number.isFinite(y));
            assert.ok(x >= 0 && x <= 100 && y >= 0 && y <= 100);
          }
        }
        for (const dot of frame.dots) {
          assert.ok(Number.isFinite(dot.x) && Number.isFinite(dot.y));
          assert.ok(dot.opacity >= 0 && dot.opacity <= 1);
        }
      }
    }
  });
}

test("every ordered pair of states blends into a valid 20-element frame", () => {
  for (const a of stateIds)
    for (const b of stateIds) {
      const from = createFrame(a, 0.6, 80);
      const to = createFrame(b, 0.8, 80);
      const frame = blendFrames(from, to, 0.5);
      assert.equal(frame.strokes.length + frame.dots.length, 20);
      assert.ok(
        frame.strokes.every((s) =>
          s.points.every((p) => p.every(Number.isFinite)),
        ),
      );
    }
});

test("options have safe bounds and the theme updates all tones", () => {
  const options = resolveOptions({
    size: 999,
    speed: 0,
    strokeWidth: 10,
    glow: -1,
    color: "#112233",
    motion: "off",
  });
  assert.equal(options.size, 800);
  assert.equal(options.speed, 0.25);
  assert.equal(options.strokeWidth, 2.5);
  assert.equal(options.glow, 0);
  const frame = themeFrame(createFrame("thinking", 0, 80), options);
  assert.deepEqual(frame.strokes[0].color, [17, 34, 51]);
  assert.throws(() => resolveOptions({ state: "imaginary" }), RangeError);
});
