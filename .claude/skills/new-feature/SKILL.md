---
name: new-feature
description: Créer une nouvelle fonctionnalité Jungle Studio (page, composant, hook ou logique Supabase) en suivant le cadrage, l'architecture validée, les standards Tailwind/Framer Motion/lucide-react et la checklist responsive. Utiliser quand l'utilisateur demande d'ajouter une feature, un onglet, une page ou un composant.
argument-hint: "[nom de la feature]"
---

Feature demandée : $ARGUMENTS

Lis `.agent/workflows/new.md` et applique-le étape par étape. Attends le « GO » de l'utilisateur après l'étape 2 (architecture).

Rappels spécifiques au dépôt :
- Le code Next.js est dans `frontend/` (`frontend/app`, `frontend/components`, `frontend/hooks`).
- Les appels Supabase passent par un hook, jamais directement dans l'UI.
- Si la base change, utilise la skill `/supabase-migration`.
