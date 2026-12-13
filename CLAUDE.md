# Jungle Studio — instructions pour Claude Code

Plateforme interne qui réunit plusieurs LLM (chat fusion, deep research, studio image/vidéo, présentations, canvas).

## Stack
- `frontend/` : Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4, Framer Motion, lucide-react, three.js. Déployé sur Netlify (`frontend/netlify.toml`).
- `supabase/` : migrations SQL (`supabase/migrations/`) et Edge Functions Deno (`supabase/functions/`).
- Auth, base de données et stockage : Supabase.

## Commandes (dans `frontend/`)
- `npm run dev` : serveur local
- `npm run lint` : ESLint
- `npm run build` : build de production (vérifie aussi TypeScript)

## Règles du projet (à respecter en permanence)
@.agent/rules/langue.md
@.agent/rules/reglemetadonnee.md
@directives/project_rules.md

## Workflows
Les procédures de `.agent/workflows/` sont disponibles comme skills : `/debug-jungle`, `/new-feature`, `/deploy-check`, `/rollback`, `/audit-site`, et `/supabase-migration` pour les changements de base.

## Pédagogie
L'utilisateur apprend : explique toujours le *pourquoi* de chaque action, avec une analogie courte pour chaque nouveau concept.
