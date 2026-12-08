---
description: Reprend le travail à partir de HANDOFF.md laissé par la session précédente
---

1. Lis `HANDOFF.md` à la racine du dépôt. S'il contient encore `<!-- HANDOFF:VIDE -->`, dis-le à l'utilisateur en une ligne et arrête-toi : il n'y a rien à reprendre.
2. Vérifie que le handoff correspond à la réalité avant d'agir :
   - `git branch --show-current` et `git log --oneline -5` → la branche et le dernier commit annoncés correspondent-ils ?
   - Ouvre les fichiers listés en section 3 et confirme que les changements de la section 4 sont bien présents.
   - Signale tout écart (fichier absent, changement manquant, branche différente).
3. Relis la section 5 (tentatives ratées) : ces pistes sont interdites sauf si l'utilisateur dit le contraire.
4. Résume à l'utilisateur en 5 lignes max : objectif, état actuel, écarts éventuels, et la prochaine étape que tu vas exécuter (la n°1 de la section 6).
5. Attends son "GO" avant de modifier du code, puis exécute les prochaines étapes dans l'ordre.
