#!/usr/bin/env node
// Hook PostToolUse : lance ESLint sur le fichier du frontend qui vient d'être modifié.
// Silencieux si les dépendances ne sont pas installées (npm install dans frontend/).
import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const input = JSON.parse(readFileSync(0, "utf8"));
const file = input.tool_input?.file_path;
const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const front = path.join(root, "frontend");

if (!file || !/\.(ts|tsx|js|jsx|mjs)$/.test(file)) process.exit(0);
const rel = path.relative(front, path.resolve(root, file));
if (rel.startsWith("..") || path.isAbsolute(rel)) process.exit(0);

const eslint = path.join(front, "node_modules", ".bin", process.platform === "win32" ? "eslint.cmd" : "eslint");
if (!existsSync(eslint)) process.exit(0);

const r = spawnSync(eslint, ["--quiet", rel], { cwd: front, encoding: "utf8", shell: process.platform === "win32" });
if (r.status === 1) {
  process.stderr.write(`ESLint a trouvé des erreurs dans ${rel} :\n${r.stdout}`);
  process.exit(2);
}
process.exit(0);
