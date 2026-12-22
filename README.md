# AgentGlyph

Framework-agnostic SVG state transitions for AI agents. Release candidate 1.0.0-rc.2. Not yet published to the npm registry. Package name: `@denkschuldt/agent-glyph`.

<p align="center">
  <img src="docs/transitions.gif" width="360" alt="AgentGlyph smoothly transforms through Idle, Thinking, Searching, Reading, Planning, Delegating, Building, Verifying, Responding and Success." />
</p>

The preview uses the real AgentGlyph renderer in a single continuous sequence.

## Install the candidate locally

From a checkout of this repository, run `npm ci` and `npm pack` to build the local tarball. In your consuming project, install it with:
```sh
npm install ./denkschuldt-agent-glyph-1.0.0-rc.2.tgz
```

Once the owner publishes the release candidate to npm (tag: next), install with `npm install @denkschuldt/agent-glyph@next`. The untagged command is reserved for the stable release.

## Usage

```js
import { createAgentGlyph } from '@denkschuldt/agent-glyph';

const host = document.querySelector('#agent');
if (!host) throw new Error('Missing agent host');

const glyph = createAgentGlyph(host, {
  state: 'idle', size: 80
});

glyph.setState('listening');
glyph.setState('thinking');
glyph.setState('responding');
glyph.destroy(); // on unmount
```

No React dependency. For React use a DOM ref and effect, call destroy in cleanup, and setState from the application's real state. Importing the module on the server is safe; mount only in a browser.

## Options

size (16–800 px), speed (0.25–3), strokeWidth (0.5–2.5), glow (0–2), transitionMs (0–2500), color/waitColor/errorColor (6-digit hex), motion ('auto' default, 'off' or 'on'), label (custom accessible name). configure updates options, pause/resume control movement, destroy removes the SVG and cleans up listeners.

Use real lifecycle events; the library does not infer internal model cognition or send telemetry. Respect reduced motion (motion: 'auto'). Provide an adjacent human-readable status and accessible live region when useful; do not announce animation frames. See AGENTS.md for mappings and integration checks.

## Development

The source is TypeScript with strict compiler checks. Geometry, state poses,
frame interpolation, options, rendering and the lifecycle are separate modules.

```sh
npm ci
npm run check
npm pack --dry-run
```

The single bundled ESM file is generated from the source; edit src instead.
