---
name: supabase-migration
description: Créer une migration SQL Supabase pour Jungle Studio (nouvelle table, colonne, policy RLS, bucket de stockage).
disable-model-invocation: true
argument-hint: "[description du changement]"
---

Changement demandé : $ARGUMENTS

1. **Explorer l'état réel** : lis les migrations existantes dans `supabase/migrations/` et `JUNGLE_STUDIO_SCHEMA_DUMP.sql`. Si le MCP `supabase` est connecté (lecture seule), vérifie les tables avec lui. Ne suppose jamais qu'une table ou colonne existe.
2. **Écrire le fichier** `supabase/migrations/<AAAAMMJJHHMMSS>_<nom_en_snake_case>.sql` (horodatage UTC actuel) :
   - idempotent quand c'est possible (`if not exists`, `drop policy if exists`) ;
   - `alter table ... enable row level security;` sur toute nouvelle table, avec des policies explicites ;
   - jamais de données en base64 dans `auth.users.raw_user_meta_data`.
3. **Présenter le SQL** à l'utilisateur et expliquer chaque bloc. **Ne pas l'appliquer** : toute modification de base doit être validée avant (directives/project_rules.md). L'utilisateur l'applique avec `supabase db push` ou dans le SQL Editor.
