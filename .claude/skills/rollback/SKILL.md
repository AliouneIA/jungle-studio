---
name: rollback
description: Procédure d'annulation sécurisée quand une modification a cassé Jungle Studio.
disable-model-invocation: true
---

Lis `.agent/workflows/rollback.md` et applique-le.

N'exécute **aucune** commande Git (`git restore`, `git checkout`, `git reset`) sans le « GO » explicite de l'utilisateur. Commence par `git log --oneline -10` et `git diff --stat` pour le diagnostic.
