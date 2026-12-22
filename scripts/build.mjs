import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const cwd = root;
rmSync(new URL("../types/", import.meta.url), { recursive: true, force: true });
execFileSync(
  process.execPath,
  ["node_modules/typescript/bin/tsc", "--project", "tsconfig.json"],
  { cwd, stdio: "inherit" },
);
await build({
  absWorkingDir: root,
  entryPoints: ["src/index.ts"],
  outfile: "index.mjs",
  format: "esm",
  platform: "browser",
  target: "es2022",
  bundle: true,
  minify: true,
  legalComments: "none",
});
