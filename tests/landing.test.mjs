import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { stateIds, states } from "../docs/agentglyph.mjs";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("the landing uses the published renderer and complete state catalog", async () => {
  const [built, demo, script] = await Promise.all([
    read("../index.mjs"),
    read("../docs/agentglyph.mjs"),
    read("../docs/glyph.js"),
  ]);
  assert.equal(demo, built);
  assert.equal(stateIds.length, 22);
  assert.equal(new Set(stateIds).size, stateIds.length);
  assert.deepEqual(
    states.map(([id]) => id),
    stateIds,
  );
  assert.match(script, /sequence\s*=\s*\[\.\.\.stateIds\]/);
});

test("agent-first onboarding and release documentation stay synchronized", async () => {
  const [manifest, html, script, guide, instructions, rootInstructions] =
    await Promise.all([
      read("../package.json"),
      read("../docs/index.html"),
      read("../docs/glyph.js"),
      read("../docs/guide.md"),
      read("../docs/AGENTS.md"),
      read("../AGENTS.md"),
    ]);
  const { version } = JSON.parse(manifest);
  assert.ok(html.includes(version));
  assert.ok(script.includes(`@denkschuldt/agent-glyph@${version}`));
  assert.ok(guide.includes(version));
  assert.equal(instructions, rootInstructions);
  assert.ok(html.indexOf('id="copy-prompt"') < html.indexOf('id="copy-install"'));
  assert.match(html, /prefers-reduced-motion: reduce/);
});
