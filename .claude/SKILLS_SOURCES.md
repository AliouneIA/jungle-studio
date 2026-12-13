# Skills et plugins installés

| Nom (image) | Source GitHub | Type | Emplacement |
|---|---|---|---|
| Free LLM API | mnfst/awesome-free-llm-apis | skill | `.claude/skills/free-llm-apis` |
| Strix | usestrix/strix (Apache-2.0) | 9 skills | `.claude/skills/*strix*`, `*security-testing*`, `owasp-top-10-testing`, ... |
| Claude Mem | thedotmack/claude-mem (Apache-2.0) | plugin | activé dans `.claude/settings.json` |
| Agent Reach | Panniantong/Agent-Reach (MIT) | skill (+ CLI à installer) | `.claude/skills/agent-reach` |
| Claude Code Setup | anthropics/claude-plugins-official (Apache-2.0) | plugin | activé dans `.claude/settings.json` |

Outils en ligne de commande requis sur la machine :
- Strix : `pipx install strix-agent` + Docker + `STRIX_LLM` / `LLM_API_KEY`
- Agent Reach : `uv tool install https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip && agent-reach setup`
- Claude Mem : Node/Bun (le plugin démarre son propre service local)
