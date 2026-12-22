import { blendFrames, createFrame } from "./frame.js";
import { clamp } from "./geometry.js";
import { resolveOptions, themeFrame } from "./options.js";
import { createRenderer } from "./renderer.js";
import { isState, stateLabel } from "./states.js";
import type { AgentGlyphState } from "./states.js";
import type { AgentGlyph, AgentGlyphOptions } from "./types.js";

export { stateIds, states } from "./states.js";
export type { AgentGlyphState } from "./states.js";
export type { AgentGlyph, AgentGlyphOptions } from "./types.js";

/** Mount a framework-independent SVG. The host owns the instance's lifecycle. */
export function createAgentGlyph(
  host: Element,
  options: AgentGlyphOptions = {},
): AgentGlyph {
  const doc = host?.ownerDocument;
  const ownerWindow = doc?.defaultView;
  if (!doc || !ownerWindow)
    throw new TypeError("AgentGlyph requires a DOM host element");
  const win = ownerWindow;

  let config = resolveOptions(options);
  let state = config.state;
  const renderer = createRenderer(host);
  const { element } = renderer;
  const media = win.matchMedia("(prefers-reduced-motion: reduce)");

  let paused = false;
  let destroyed = false;
  let animationFrame = 0;
  let elapsed = 0;
  let lastFrameAt = 0;
  let transitionAt: number | null = null;
  let current = frameFor(state, 0);
  let previous = current;

  function frameFor(id: AgentGlyphState, time: number) {
    return themeFrame(createFrame(id, time, config.size), config);
  }

  function reduced(): boolean {
    return config.motion === "off" || (config.motion === "auto" && media.matches);
  }

  function syncLabel() {
    element.setAttribute("aria-label", config.label || stateLabel(state));
    element.dataset.state = state;
  }

  function draw() {
    renderer.draw(current, config);
  }

  function stop() {
    if (animationFrame) {
      win.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
  }

  function settle() {
    transitionAt = null;
    current = frameFor(state, elapsed);
    draw();
  }

  function canAnimate(): boolean {
    return !paused && !reduced() && !doc.hidden && !destroyed;
  }

  function schedule() {
    if (!animationFrame && canAnimate())
      animationFrame = win.requestAnimationFrame(loop);
  }

  function start() {
    if (!animationFrame && canAnimate()) {
      lastFrameAt = win.performance.now();
      schedule();
    }
  }

  function loop(now: number) {
    animationFrame = 0;
    if (!canAnimate()) return;
    elapsed += clamp((now - lastFrameAt) / 1000, 0, 0.06) * config.speed;
    lastFrameAt = now;
    const target = frameFor(state, elapsed);
    if (transitionAt === null) {
      current = target;
    } else {
      const progress = clamp(
        (now - transitionAt) / Math.max(1, config.transitionMs),
        0,
        1,
      );
      const eased = progress * progress * (3 - 2 * progress);
      current = blendFrames(previous, target, eased);
      if (progress === 1) transitionAt = null;
    }
    draw();
    schedule();
  }

  function setState(next: AgentGlyphState, label?: string) {
    if (destroyed) return;
    if (!isState(next)) throw new RangeError("Unknown AgentGlyph state: " + next);
    if (label !== undefined) config.label = label;
    else if (next !== state) config.label = "";
    if (next === state) {
      syncLabel();
      return;
    }
    previous = current;
    state = next;
    config.state = next;
    elapsed = 0;
    transitionAt = win.performance.now();
    syncLabel();
    if (paused || reduced() || config.transitionMs === 0) settle();
    else start();
  }

  function configure(options: AgentGlyphOptions) {
    if (destroyed) return;
    const next = resolveOptions(options, config);
    config = next;
    if (next.state !== state) setState(next.state, options.label);
    renderer.applyStyle(config);
    syncLabel();
    if (reduced() || paused || config.transitionMs === 0) {
      stop();
      settle();
      if (!reduced() && !paused) start();
    } else {
      if (transitionAt === null) {
        current = frameFor(state, elapsed);
        draw();
      }
      start();
    }
  }

  function pause() {
    if (destroyed) return;
    paused = true;
    stop();
  }

  function resume() {
    if (destroyed) return;
    paused = false;
    if (reduced()) settle();
    else start();
  }

  function onVisibilityChange() {
    if (doc.hidden) stop();
    else start();
  }

  function onMotionChange() {
    if (reduced()) {
      stop();
      settle();
    } else start();
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    stop();
    doc.removeEventListener("visibilitychange", onVisibilityChange);
    media.removeEventListener?.("change", onMotionChange);
    renderer.destroy();
  }

  renderer.applyStyle(config);
  syncLabel();
  settle();
  doc.addEventListener("visibilitychange", onVisibilityChange);
  media.addEventListener?.("change", onMotionChange);
  start();

  return {
    element,
    get state() {
      return state;
    },
    get paused() {
      return paused;
    },
    get isTransitioning() {
      return transitionAt !== null;
    },
    setState,
    configure,
    pause,
    resume,
    destroy,
  };
}
