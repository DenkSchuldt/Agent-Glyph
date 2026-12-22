import { build } from "esbuild";
import { fileURLToPath } from "node:url";

const cwd = fileURLToPath(new URL("../", import.meta.url));
await build({
  absWorkingDir: cwd,
  entryPoints: ["src/geometry.ts", "src/frame.ts", "src/options.ts"],
  outdir: "tests/generated",
  outExtension: { ".js": ".mjs" },
  platform: "node",
  format: "esm",
  bundle: true,
});
