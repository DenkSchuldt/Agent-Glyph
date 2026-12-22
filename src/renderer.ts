import { MAX_DOTS, MAX_STROKES, cssColor } from "./geometry.js";
import type { Frame, ResolvedOptions } from "./types.js";

const SVG_NS = "http://www.w3.org/2000/svg";

export function createRenderer(host: Element) {
  const doc = host.ownerDocument;
  const element = doc.createElementNS(SVG_NS, "svg");
  element.setAttribute("viewBox", "0 0 100 100");
  element.setAttribute("role", "img");
  element.style.display = "block";
  element.style.overflow = "visible";

  const paths = Array.from({ length: MAX_STROKES }, () => {
    const path = doc.createElementNS(SVG_NS, "path");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    element.append(path);
    return path;
  });
  const circles = Array.from({ length: MAX_DOTS }, () => {
    const circle = doc.createElementNS(SVG_NS, "circle");
    element.append(circle);
    return circle;
  });

  host.append(element);

  function draw(frame: Frame, options: ResolvedOptions) {
    frame.strokes.forEach((stroke, i) => {
      const path = paths[i];
      path.setAttribute(
        "d",
        stroke.points
          .map(
            (point, index) =>
              (index ? "L" : "M") + point.map((value) => value.toFixed(2)).join(" "),
          )
          .join(" "),
      );
      path.setAttribute("stroke", cssColor(stroke.color));
      const detailScale = options.size <= 24 ? 1.6 : 1;
      path.setAttribute(
        "stroke-width",
        String(Math.max(0.5, stroke.width * detailScale * options.strokeWidth)),
      );
      path.setAttribute("opacity", stroke.opacity.toFixed(3));
    });
    frame.dots.forEach((dot, i) => {
      const circle = circles[i];
      circle.setAttribute("cx", dot.x.toFixed(2));
      circle.setAttribute("cy", dot.y.toFixed(2));
      circle.setAttribute("r", Math.max(0, dot.radius).toFixed(2));
      circle.setAttribute("fill", cssColor(dot.color));
      circle.setAttribute("opacity", dot.opacity.toFixed(3));
    });
  }

  function applyStyle(options: ResolvedOptions) {
    element.style.width = options.size + "px";
    element.style.height = options.size + "px";
    const blur = (options.size * 0.035 * options.glow).toFixed(2);
    element.style.filter =
      options.glow > 0 ? `drop-shadow(0 0 ${blur}px ${options.color}66)` : "none";
  }

  return { element, draw, applyStyle, destroy: () => element.remove() };
}
