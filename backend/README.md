# T.A.R.A. — backend (défi CESI « Détecte l'IA »)

## Lancer
```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # puis renseigner OPENROUTER_API_KEY
uvicorn main:app --reload --port 8000
pytest                      # 18 tests, sans appel réseau
```
Sans clé API, le backend fonctionne quand même en **mode dégradé** (questions scriptées, verdict par règles).

## API
| Route | Corps | Réponse |
|---|---|---|
| `POST /api/detective/start` | — | `session_id`, `first_question`, `max_turns` |
| `POST /api/detective/answer` | `session_id`, `answer`, `signals{paste_detected, keystroke_count, response_time_ms}` | réplique + `next_question`, ou au dernier tour `verdict` (`HUMAN`/`AI`/`UNCERTAIN`), `confidence`, `evidence[]`, `limitations` |
| `POST /api/detective/quit` | `session_id` | fin sans verdict |
| `GET /health` | — | état + `llm_configured` |

Champs utiles au thème du front : `turn` / `max_turns` (progression), `status`, `degraded`, `rule_score` (0-100).

## Garde-fous
- Le **backend** compte les tours et force le verdict (`MAX_TURNS`, 5 à 8).
- Délai **mesuré côté serveur** ; mots/caractères recalculés ; collage et frappes venant du navigateur = indices faibles.
- Verdict du LLM **validé et calibré** : confiance ≤ 90, indices invérifiables supprimés, « humain » refusé si les signaux disent le contraire, tentative d'injection signalée.
- Un tour qui échoue n'est pas enregistré (pas de double comptage au retry).
- Sessions avec expiration, limite de requêtes par IP, CORS configurable.
