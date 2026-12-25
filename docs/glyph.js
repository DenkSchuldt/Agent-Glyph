import { createAgentGlyph, states, stateIds } from "./agentglyph.mjs";
const $ = (q) => document.querySelector(q),
  stage = $("#stage"),
  host = $("#glyph-host");
let current = "thinking",
  paused = false,
  auto = false,
  timer;
const sequence = [...stateIds];
$("#state-count").textContent = states.length + " states";
let config = {
  state: current,
  size: 80,
  speed: 1,
  strokeWidth: 1,
  glow: 0.72,
  transitionMs: 680,
  motion: "auto",
  color: "#8bebff",
};
const glyph = createAgentGlyph(host, config);
const buttons = states.map(([id, name]) => {
  const b = document.createElement("button");
  b.className = "state";
  b.textContent = name;
  b.dataset.state = id;
  b.setAttribute("aria-pressed", String(id === current));
  b.addEventListener("click", () => {
    stopAuto();
    select(id);
  });
  $("#states").append(b);
  return b;
});
function select(id) {
  current = id;
  config.state = id;
  glyph.setState(id);
  const [, title, description] = states.find((row) => row[0] === id);
  $("#state-name").textContent = title;
  $("#state-description").textContent = description;
  buttons.forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.state === id)),
  );
  stage.dataset.tone =
    id === "error" ? "error" : id === "waiting" || id === "approval" ? "amber" : "cyan";
  $("#phase").textContent =
    (auto ? "Playing" : "State") +
    " · " +
    (sequence.indexOf(id) + 1) +
    " / " +
    sequence.length;
  updateCode();
}
function refreshConfig() {
  glyph.configure(config);
  $("#size-label").textContent = config.size + " × " + config.size + " px";
  $("#size-value").textContent = config.size + " px";
  $("#speed-value").textContent = config.speed.toFixed(2) + "×";
  $("#stroke-value").textContent = config.strokeWidth.toFixed(2) + "×";
  $("#glow-value").textContent = config.glow.toFixed(2);
  document
    .querySelectorAll("[data-size]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(Number(b.dataset.size) === config.size)),
    );
  $(".preview").style.minHeight = config.size > 160 ? "480px" : "";
  updateCode();
}
function stopAuto() {
  auto = false;
  clearInterval(timer);
  $("#autoplay").textContent = "Play sequence";
  $("#autoplay").setAttribute("aria-pressed", "false");
  $("#phase").textContent =
    "State · " + (sequence.indexOf(current) + 1) + " / " + sequence.length;
}
$("#autoplay").addEventListener("click", () => {
  if (auto) {
    stopAuto();
    return;
  }
  if (paused) {
    paused = false;
    glyph.resume();
    $("#pause").textContent = "Pause";
    $("#pause").setAttribute("aria-pressed", "false");
  }
  auto = true;
  $("#autoplay").textContent = "Stop sequence";
  $("#autoplay").setAttribute("aria-pressed", "true");
  let i = 0;
  select(sequence[i]);
  timer = setInterval(() => {
    i = (i + 1) % sequence.length;
    select(sequence[i]);
  }, 1800);
});
$("#pause").addEventListener("click", () => {
  paused = !paused;
  paused ? glyph.pause() : glyph.resume();
  $("#pause").textContent = paused ? "Resume" : "Pause";
  $("#pause").setAttribute("aria-pressed", String(paused));
  if (paused) stopAuto();
});
document.querySelectorAll("[data-size]").forEach((b) =>
  b.addEventListener("click", () => {
    config.size = Number(b.dataset.size);
    $("#size").value = config.size;
    refreshConfig();
  }),
);
for (const [id, key] of [
  ["size", "size"],
  ["speed", "speed"],
  ["stroke", "strokeWidth"],
  ["glow", "glow"],
  ["duration", "transitionMs"],
]) {
  $("#" + id).addEventListener("input", (event) => {
    config[key] = Number(event.target.value);
    if (id === "duration")
      $("#duration-value").textContent = config.transitionMs + " ms";
    refreshConfig();
  });
}
$("#color").addEventListener("input", (event) => {
  config.color = event.target.value;
  refreshConfig();
});
$("#motion").addEventListener("change", (event) => {
  config.motion = event.target.value;
  refreshConfig();
});
$("#reset").addEventListener("click", () => {
  config = {
    ...config,
    size: 80,
    speed: 1,
    strokeWidth: 1,
    glow: 0.72,
    transitionMs: 680,
    motion: "auto",
    color: "#8bebff",
  };
  for (const [id, key] of [
    ["size", "size"],
    ["speed", "speed"],
    ["stroke", "strokeWidth"],
    ["glow", "glow"],
    ["duration", "transitionMs"],
    ["motion", "motion"],
    ["color", "color"],
  ])
    $("#" + id).value = config[key];
  $("#duration-value").textContent = "680 ms";
  refreshConfig();
});
function snippet() {
  return (
    "import { createAgentGlyph } from '@denkschuldt/agent-glyph';\n\nconst host = document.querySelector('#agent');\nif (!host) throw new Error('Missing agent host');\n\nconst glyph = createAgentGlyph(\n  host,\n  " +
    JSON.stringify(config, null, 2).replace(/\n/g, "\n  ") +
    "\n);\n\n// Connect to your actual agent events.\nglyph.setState('responding');\n// On unmount: glyph.destroy();"
  );
}
function prompt() {
  return (
    "Integrate AgentGlyph 1.0.0 into my existing agent UI. Install the published package @denkschuldt/agent-glyph@1.0.0 using the project's package manager. Read the bundled AGENTS.md (https://github.com/DenkSchuldt/Agent-Glyph/blob/main/AGENTS.md) for event-to-state mappings and API. Reuse the app's actual lifecycle events and map only states that are observed. Mount one persistent SVG glyph; do not introduce a framework, animation dependency, additional AI API or telemetry. Preserve the existing layout, respect reduced motion, provide an accessible text status, and call destroy on unmount. Use these exact options:\n" +
    JSON.stringify(config, null, 2) +
    "\nValidate rapid state changes, mobile sizing, text and voice states if present, accessibility and cleanup. Show me the working integration and tell me which lifecycle events are mapped."
  );
}
function updateCode() {
  $("#code").textContent = snippet();
  $("#agent-prompt").textContent = prompt();
}
async function copy(text, btn) {
  const prior = btn.textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = "Copied!";
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    document.body.append(el);
    el.select();
    const ok = document.execCommand("copy");
    el.remove();
    btn.textContent = ok ? "Copied!" : "Select and copy the text";
  }
  setTimeout(() => (btn.textContent = prior), 1600);
}
$("#copy-code").addEventListener("click", (e) => copy(snippet(), e.currentTarget));
$("#copy-prompt").addEventListener("click", (e) => copy(prompt(), e.currentTarget));
$("#copy-install").addEventListener("click", (e) =>
  copy("npm install @denkschuldt/agent-glyph", e.currentTarget),
);
$("#theme").addEventListener("click", () => {
  const light = document.body.classList.toggle("light");
  $("#theme").textContent = light ? "Dark preview" : "Light preview";
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopAuto();
});
select("thinking");
refreshConfig();
const veil = $(".entry-veil");
veil?.addEventListener(
  "animationend",
  (event) => {
    if (event.target === veil) veil.remove();
  },
  { once: true },
);
