import test from "node:test";
import assert from "node:assert/strict";
import { createAgentGlyph, stateIds } from "../index.mjs";

function harness() {
  let timer = 0,
    now = 0;
  const frames = new Map(),
    events = new Map(),
    mediaEvents = new Set();
  const media = {
    matches: false,
    addEventListener(_, fn) {
      mediaEvents.add(fn);
    },
    removeEventListener(_, fn) {
      mediaEvents.delete(fn);
    },
  };
  const doc = {
    hidden: false,
    defaultView: {
      matchMedia: () => media,
      performance: { now: () => now },
      requestAnimationFrame(fn) {
        frames.set(++timer, fn);
        return timer;
      },
      cancelAnimationFrame(id) {
        frames.delete(id);
      },
    },
    addEventListener(name, fn) {
      if (!events.has(name)) events.set(name, new Set());
      events.get(name).add(fn);
    },
    removeEventListener(name, fn) {
      events.get(name)?.delete(fn);
    },
  };
  const element = () => ({
    ownerDocument: doc,
    children: [],
    attributes: {},
    dataset: {},
    style: {},
    append(el) {
      this.children.push(el);
      el.parent = this;
    },
    setAttribute(k, v) {
      this.attributes[k] = String(v);
    },
    remove() {
      this.parent.children.splice(this.parent.children.indexOf(this), 1);
    },
  });
  doc.createElementNS = element;
  const tick = (ms = 16) => {
    now += ms;
    const running = [...frames.values()];
    frames.clear();
    running.forEach((fn) => fn(now));
  };
  return {
    host: element(),
    element,
    doc,
    media,
    frames,
    events,
    mediaEvents,
    tick,
  };
}
test("All 22 distinct states transition on a single persistent SVG", () => {
  const h = harness(),
    a = createAgentGlyph(h.host, { state: "idle" });
  const svg = a.element;
  assert.equal(h.host.children.length, 1);
  for (const id of stateIds) {
    a.setState(id);
    h.tick(800);
    assert.equal(a.state, id);
    assert.equal(a.element, svg);
    assert.equal(svg.dataset.state, id);
    for (const node of svg.children)
      for (const val of Object.values(node.attributes))
        assert.doesNotMatch(val, /NaN|Infinity/);
  }
  a.destroy();
  assert.equal(h.frames.size, 0);
  assert.equal(h.host.children.length, 0);
});
test("Independent instances, configuration, rapid transition, reduced motion, cleanup", () => {
  const h = harness(),
    a = createAgentGlyph(h.host, { state: "thinking" }),
    b = createAgentGlyph(h.element(), { state: "listening" });
  a.setState("planning");
  h.tick(32);
  a.setState("building");
  h.tick(800);
  assert.equal(a.state, "building");
  assert.equal(b.state, "listening");
  a.configure({ size: 160, color: "#ff8800", motion: "off" });
  assert.equal(a.element.style.width, "160px");
  assert.equal(h.frames.size, 1);
  b.pause();
  assert.equal(h.frames.size, 0);
  b.resume();
  assert.equal(h.frames.size, 1);
  a.destroy();
  b.destroy();
  assert.equal(h.frames.size, 0);
  assert.equal(h.mediaEvents.size, 0);
  assert.equal(h.events.get("visibilitychange").size, 0);
});
test("Reject unknown states and honor initial reduced motion", () => {
  const h = harness();
  h.media.matches = true;
  const a = createAgentGlyph(h.host, { state: "idle" });
  assert.equal(h.frames.size, 0);
  a.setState("speaking");
  assert.equal(a.element.dataset.state, "speaking");
  assert.equal(h.frames.size, 0);
  assert.throws(() => a.setState("unknown"), RangeError);
  a.destroy();
});
