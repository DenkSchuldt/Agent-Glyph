# AgentGlyph 1.0.0

Native SVG lifecycle animations for AI agents. All 22 states, zero runtime dependencies, no required UI framework.

## Start with your coding agent

Visit the interactive playground, customize your glyph, then copy the integration prompt under Get started. Give the prompt to your coding agent. It will install the stable package, read the [integration guide](./AGENTS.md), mount one persistent glyph, map actual lifecycle events, respect reduced motion and validate the integration.

## Manual installation

For a direct integration:

```sh
npm install @denkschuldt/agent-glyph
```

```js
import { createAgentGlyph } from "@denkschuldt/agent-glyph";

const host = document.querySelector("#agent");
if (!host) throw new Error("Missing agent host");
const glyph = createAgentGlyph(host, { state: "idle", size: 80 });
// When your application's actual state changes:
glyph.setState("thinking");
// When the host is removed: glyph.destroy();
```

Use `configure` to adjust options and `pause` / `resume` to control motion. The default motion setting follows the user's system preference. Provide readable status text and clean up on unmount. Never infer hidden model cognition.

The [npm package](https://www.npmjs.com/package/@denkschuldt/agent-glyph) and [GitHub repository](https://github.com/DenkSchuldt/Agent-Glyph) are the canonical release and source.
