# /brag — Jungle Studio

**What it is:** Jungle Studio is an internal platform that brings several LLMs together: in **Fusion** mode, one question goes to Claude, Gemini and GPT. They cross-analyze each other's answers, refine them, and a "Master" AI writes the fact-checked synthesis.
**For whom:** the team, to get one answer that several AIs have reviewed, instead of a single model's opinion.
**What sets it apart:** the AIs proofread each other (Analyse initiale → Cross-analyse → Affinement → Fact-Check & Synthèse).
**Visual hook:** the three real AI logos converging into the `fusion.png` atom.
**Real UI shown:** the `ChatInput` bar in Fusion mode (rotating border, globe, master selector, "Message pour Fusion..."), the "FUSION EN COURS..." thinking state, `FusionOrb`, the `FusionExchangePanel` triangle and its "Progression" column.
**Tone:** `polished` (the app's beige and taupe "Blanc Méribel" theme, Avenir Light, uppercase text with wide tracking).
**Share caption:** "Une question, trois IA qui se relisent, une seule synthèse."

## Identity (taken from `frontend/app/globals.css`)
- Background `#EAE1D3`, text `#5C4B40`, accents `#c1b2a2` and `#8C847B`, white sidebar.
- Font: Avenir Light (`public/fonts/Avenir-Light.ttf`); titles `font-light uppercase tracking-[0.3em]`.
- CSS compiled with the project's own Tailwind v4 from `globals.css`; markup copied from `ChatInput.tsx`, `FusionExchangePanel.tsx` and `FusionOrb.tsx`.

## Privacy
The question typed in the video is fictional ("Quel prix pour notre nouvelle offre ?"). No database data, no keys, no URLs.

## Music
120 BPM (1 beat = 0.5 s, 1 bar = 2 s), D major, warm pad + plucks + soft kick and hats. Every cut falls on a beat; the sound effects are tuned to the chord.

## Storyboard (20 s, 1920×1080, 30 fps)
| # | Time | Scene | Read text |
|---|---|---|---|
| 1 Hook | 0.0–3.0 | Beige background. Claude, Gemini and GPT nodes (the exchange panel's style) pop in one per beat, then converge at 1.5 s into the glowing fusion atom. | "Trois IA." then "Une seule réponse." |
| 2 Reveal | 3.0–6.0 | Taupe background: the circuit tree grows, wordmark JUNGLE STUDIO with wide tracking, subtitle. | "JUNGLE STUDIO" / "AI Fusion Core" |
| 3 Highlight 1 | 6.0–11.0 | Real Fusion bar (enlarged): question typed in, click Send at 9.0, switch to "FUSION EN COURS...", FusionOrb lights up top right. | "Posez une question." |
| 4 Highlight 2 | 11.0–16.0 | Triangle diagram: arrows drawn on, then the 4 phases turn green on the beats (11.5 / 12.5 / 13.5 / 14.5); the MASTER IA node appears at 14.5. | "Elles se relisent entre elles." |
| 5 Punchline | 16.0–18.0 | Beige, large type. | "Les IA débattent. Vous décidez." |
| 6 Outro | 18.0–20.0 | Taupe, tree logo + JUNGLE STUDIO, fade out on the last beat. | "JUNGLE STUDIO" |
