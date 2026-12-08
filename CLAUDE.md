# Jungle Studio — Instructions pour Claude

**Langue : réponds TOUJOURS en français** (chat, explications, plans, résumés, commentaires de code). Seuls les noms de variables/fonctions et les messages de commit restent en anglais.

Règles projet de référence (à respecter) :
- `directives/project_rules.md` — sécurité, Supabase, ordre de travail
- `.agent/rules/langue.md` — réponses en français, commits en anglais

## Passage de témoin entre sessions (HANDOFF.md)

Une session longue se dégrade : le contexte se remplit, les premières décisions s'oublient. Plutôt que de continuer, on écrit un `HANDOFF.md` et on repart d'une session neuve.

- **Au démarrage** : si `HANDOFF.md` ne contient pas `<!-- HANDOFF:VIDE -->`, il est injecté automatiquement (hook `.claude/hooks/load-handoff.sh`). Lis-le, vérifie qu'il colle à l'état git réel, et propose la prochaine étape. Commande manuelle : `/reprise`.
- **Pour l'écrire** : commande `/handoff`. Format imposé, 6 sections dans cet ordre :
  1. L'objectif
  2. L'état actuel
  3. Les fichiers sur lesquels je travaille
  4. Les changements que j'ai faits
  5. La liste des tentatives ratées
  6. Les prochaines étapes précises
- **Propose `/handoff` de toi-même** quand : la session devient longue (beaucoup de fichiers lus, compaction imminente), tu tournes en rond sur un bug (2 tentatives ratées ou plus), ou l'utilisateur annonce une pause / fin de session.
- **Tâche terminée** : `cp .claude/handoff-template.md HANDOFF.md` (modèle vide) pour que la session suivante ne reprenne pas une tâche close.
