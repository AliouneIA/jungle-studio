---
description: Écrit HANDOFF.md (6 sections) pour qu'une nouvelle session reprenne le travail sans perte de contexte
argument-hint: "[note optionnelle à inclure]"
---

Écris (ou réécris entièrement) le fichier `HANDOFF.md` à la racine du dépôt. Il sert de passage de témoin : une nouvelle session Claude, sans aucun souvenir de celle-ci, doit pouvoir reprendre le travail en lisant uniquement ce fichier.

Note de l'utilisateur à intégrer (peut être vide) : $ARGUMENTS

## Avant d'écrire, collecte les faits (ne te fie pas à ta mémoire seule)
- `git status --short`, `git branch --show-current`, `git log --oneline -5`
- `git diff --stat` (et `git diff --cached --stat`) pour la liste exacte des fichiers modifiés
- Résultat du dernier build / lint / test lancé dans cette session, avec l'erreur exacte s'il y en a une

## Format obligatoire
- Supprime la ligne `<!-- HANDOFF:VIDE -->` et le commentaire d'aide du modèle.
- En-tête : `# HANDOFF — <titre de la tâche>` puis une ligne `> Dernière mise à jour : <date heure> · Branche : <branche> · Dernier commit : <hash court>`.
- Exactement ces 6 sections, dans cet ordre :
  1. `## 1. L'objectif` — ce que l'utilisateur veut, et le critère de "terminé".
  2. `## 2. L'état actuel` — ce qui marche, ce qui est cassé, ce qui est en cours ; état du build/tests.
  3. `## 3. Les fichiers sur lesquels je travaille` — chemins exacts + rôle de chacun (+ lignes/fonctions clés).
  4. `## 4. Les changements que j'ai faits` — par fichier : quoi et pourquoi ; préciser commité / non commité.
  5. `## 5. La liste des tentatives ratées` — chaque piste abandonnée, pourquoi elle a échoué, ce qu'il ne faut PAS refaire. Ne l'omets jamais : c'est la section qui évite de tourner en rond. Écris "Aucune" si vraiment aucune.
  6. `## 6. Les prochaines étapes précises` — liste numérotée d'actions concrètes et vérifiables (fichier, fonction, commande), la première étant faisable immédiatement.

## Règles
- Français, factuel, sans formules de politesse. Environ 1 500 mots maximum.
- Chemins relatifs à la racine du dépôt, entre backticks.
- Aucun secret (clé API, token, mot de passe, contenu de `.env`) : nomme la variable, jamais sa valeur.
- N'invente rien : si une info est inconnue, écris "Inconnu — à vérifier".

## Après l'écriture
1. Commite le fichier : `git add HANDOFF.md && git commit -m "docs: update handoff"` (ne pousse que si la session a déjà une branche de travail poussée).
2. Réponds à l'utilisateur en 2 lignes max : le nombre de mots du handoff et la première prochaine étape. Rappelle-lui qu'il peut ouvrir une nouvelle session et taper `/reprise`.
