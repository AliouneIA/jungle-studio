#!/usr/bin/env bash
# Hook SessionStart : injecte HANDOFF.md dans le contexte de la nouvelle session
# s'il contient un vrai passage de témoin (et non le modèle vide).
set -euo pipefail

handoff="${CLAUDE_PROJECT_DIR:-$(pwd)}/HANDOFF.md"

[ -f "$handoff" ] || exit 0
grep -q 'HANDOFF:VIDE' "$handoff" && exit 0

echo "=== HANDOFF.md laissé par la session précédente ==="
echo "Lis-le avant tout. Vérifie qu'il correspond à l'état git réel, respecte la section 5 (tentatives ratées), puis propose la prochaine étape de la section 6."
echo
cat "$handoff"
