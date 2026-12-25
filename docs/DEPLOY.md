# AgentGlyph landing

This directory contains the interactive, static playground. It uses the same
renderer distributed by npm, without a runtime CDN or a framework.

## GitHub Pages

In repository Settings → Pages, select **Deploy from a branch**, then
`main` and `/docs`. Save and wait for the Pages deployment.

## Release maintenance

When a new AgentGlyph version is published:

1. Run `npm run build`.
2. Copy `index.mjs` to `docs/agentglyph.mjs` and `AGENTS.md` to
   `docs/AGENTS.md`.
3. Update the version labels and integration prompt in the landing, and the
   installation guide. Its state catalog and playback sequence are generated
   from the renderer's exports.
4. Run `npm run check`, preview the landing and open a pull request.

The docs are not included in the npm tarball.
