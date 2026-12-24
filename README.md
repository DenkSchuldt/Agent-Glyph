# AgentGlyph

Framework-agnostic, animated SVG state indicators for AI agents. Express 22 lifecycle states with smooth, interruptible transitions, from a compact 24 px status icon to a larger companion. Zero runtime dependencies.

<p align="center">
  <img src="docs/transitions.gif" width="100%" alt="AgentGlyph smoothly transforms through Idle, Thinking, Searching, Reading, Planning, Delegating, Building, Verifying, Responding and Success." />
</p>

The preview uses the real AgentGlyph renderer in a single continuous sequence.

## Installation

```sh
npm install @denkschuldt/agent-glyph
```

AgentGlyph works with vanilla JavaScript, TypeScript and any UI framework. It requires a browser DOM to mount, but importing it is safe in server-rendered applications.

## Usage

```js
import { createAgentGlyph } from '@denkschuldt/agent-glyph';

const host = document.querySelector('#agent');
if (!host) throw new Error('Missing agent host');

const glyph = createAgentGlyph(host, {
  state: 'idle', size: 80
});

// Call when your application's actual state changes:
glyph.setState('thinking');

// Later, when a textual response begins:
// glyph.setState('responding');

// When the host is removed:
// glyph.destroy();
```

No React dependency. In React, mount one instance with a DOM ref and an effect, update it with `setState` when your application's state changes, and call `destroy` in cleanup.

## States

`idle`, `thinking`, `reading`, `searching`, `planning`, `building`,
`executing`, `responding`, `waiting`, `success`, `error`, `cancelled`,
`delegating`, `verifying`, `debugging`, `retrying`, `approval`,
`analyzing`, `summarizing`, `listening`, `speaking`, `connecting`.

## Agent-first onboarding

Ask your coding agent to install AgentGlyph, read [AGENTS.md](AGENTS.md), and integrate one persistent glyph using your existing lifecycle events. Map only states your application actually observes, respect reduced motion, and clean up the instance when its host unmounts.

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
