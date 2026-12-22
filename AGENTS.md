# AgentGlyph integration instructions

Version: 1.0.0-rc.2 (local release candidate; npm registry publication not yet confirmed).
Install the downloaded .tgz with npm install ./denkschuldt-agent-glyph-1.0.0-rc.2.tgz. Intended scope: @denkschuldt/agent-glyph. After confirmed registry publication, use npm install @denkschuldt/agent-glyph@next.
Use createAgentGlyph(host, options), retain the instance, call setState on observed transitions, destroy on unmount. Never create a new SVG on every event. React is optional; use an effect and DOM ref if the host project uses React. Keep unrelated UI intact. No network calls or telemetry are required.

## Event to state mapping
- idle: ready/no active work
- thinking: explicit reasoning/processing signal (not inferred hidden thoughts)
- reading: document or file read
- searching: search/retrieval in progress
- planning: explicit plan creation
- building: constructing a deliverable or editing code
- executing: running tool/action
- responding: streaming textual response
- waiting: external result or queued work
- success: confirmed completed run
- error: failed run
- cancelled: user or system cancelled
- delegating: dispatching to workers/subagents
- verifying: checks/tests/validation
- debugging: investigating/fixing a fault
- retrying: actual retry
- approval: waiting for human approval (display name Awaiting approval)
- analyzing: processing evidence
- summarizing: condensing information
- listening: microphone capture
- speaking: voice output playback
- connecting: connection establishment

When only busy is known use waiting (or a generic explicit text label), not fabricated detailed activity. For parallel tasks choose the most relevant foreground state; optionally render independent glyphs. Preserve errors/cancellation; do not claim success until confirmed.

Validate install, initial render, one instance, rapid transitions, reduced motion, mobile sizing, cleanup, and accessible status labels. Do not add a framework or animation dependency solely for this component. Do not publish to npm without owner's authorization.

## Repository workflow

Create a new branch and open a pull request for every change. Never commit directly to `main`.
