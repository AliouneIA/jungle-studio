---
description: Activé via : **@handoff** | **@reprise**  Passage de témoin entre deux sessions IA via HANDOFF.md (même format que la commande Claude Code /handoff).
---

## @handoff — Écrire le passage de témoin
Suis exactement les instructions de `.claude/commands/handoff.md` : collecte l'état git réel, puis réécris `HANDOFF.md` avec les 6 sections dans l'ordre :
1. L'objectif
2. L'état actuel
3. Les fichiers sur lesquels je travaille
4. Les changements que j'ai faits
5. La liste des tentatives ratées
6. Les prochaines étapes précises

## @reprise — Reprendre une session
Suis exactement les instructions de `.claude/commands/reprise.md` : lis `HANDOFF.md`, vérifie qu'il correspond à l'état git, respecte la section 5, propose l'étape 1 de la section 6 et attends mon "GO".
