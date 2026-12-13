#!/usr/bin/env node
// Hook PreToolUse : bloque les modifications dangereuses avant qu'elles soient écrites.
// Code de sortie 2 = action refusée, le message est renvoyé à Claude.
import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
const t = input.tool_input || {};
const file = (t.file_path || "").replace(/\\/g, "/");
const text = [t.content, t.new_string, ...(t.edits || []).map((e) => e.new_string)]
  .filter(Boolean)
  .join("\n");

const block = (msg) => {
  process.stderr.write(`Bloqué par .claude/hooks/protect.mjs : ${msg}\n`);
  process.exit(2);
};

// 1. Fichiers .env : jamais sans validation explicite (directives/project_rules.md)
if (/(^|\/)\.env(\.|$)/.test(file) && !file.endsWith(".env.example")) {
  block("modification d'un fichier .env. Demande d'abord une validation explicite à l'utilisateur, qui fera la modification lui-même.");
}

// 2. Fichiers de verrouillage : gérés par npm, pas à la main
if (/(^|\/)(package-lock\.json|deno\.lock)$/.test(file)) {
  block("édition manuelle d'un fichier de verrouillage. Utilise npm install à la place.");
}

// 3. Clé service_role interdite côté front
if (/(^|\/)(frontend|src)\//.test(file) && /service_role/i.test(text)) {
  block("la clé service_role ne doit jamais apparaître dans le code front (frontend/ ou src/).");
}

// 4. Pas de base64 dans les métadonnées auth Supabase (erreur HTTP 431)
if (/(updateUser|signUp)\s*\(/.test(text) && /(readAsDataURL|["'`]data:image)/.test(text)) {
  block("image base64 dans les métadonnées auth Supabase (voir .agent/rules/reglemetadonnee.md). Upload dans Storage et stocke seulement l'URL.");
}

process.exit(0);
