---
name: deploy-check
description: Checklist qualité avant déploiement de Jungle Studio (build, lint, responsive, assets, variables d'environnement, fonctionnalités critiques). Utiliser avant de dire « prêt à déployer », « tu peux push », ou quand l'utilisateur demande si c'est prêt.
---

Lis `.agent/workflows/deploy.md` et vérifie chaque point.

Exécute réellement les vérifications au lieu de les faire « mentalement » :

```bash
cd frontend && npm run lint && npm run build
```

Vérifie aussi `git status` et `git diff --stat` pour lister les fichiers modifiés, et qu'aucun `.env` ni clé n'est suivi par Git.
Si un point échoue, ne dis pas « c'est prêt » : propose la correction.
