"""
T.A.R.A. — banque de questions.

Chaque question appartient à un « slot » du plan d'interrogatoire (voir
build_plan). Le LLM adapte la question du slot au contexte ; si le LLM est
indisponible, le backend pose directement la première question du slot.

`objective` et `signals` sont internes : ils ne sont jamais envoyés au LLM
ni au visiteur (voir public_texts).
"""

QUESTIONS = [
    {
        "id": 1,
        "slot": "opening",
        "question": (
            "Voyageur, nous sommes en 2046. Si tu pouvais retourner en 2006 "
            "pour une seule journée, quelle serait la toute première chose "
            "que tu ferais ?"
        ),
        "objective": "Spontanéité et raisonnement personnel ; fournit un détail pour le rappel.",
        "signals": ["spécificité", "point de vue personnel"],
    },
    {
        "id": 2,
        "slot": "perception",
        "question": (
            "Avant de monter dans la machine, vérification de l'environnement : "
            "qu'y a-t-il par terre, autour de toi, en ce moment précis ?"
        ),
        "objective": "Une IA collée ne voit pas la pièce : elle invente ou esquive.",
        "signals": ["détail concret", "esquive", "invention générique"],
    },
    {
        "id": 3,
        "slot": "perception",
        "question": (
            "Sans bouger : cite deux objets que tu pourrais attraper de ta main "
            "gauche, là, maintenant."
        ),
        "objective": "Variante de perception locale.",
        "signals": ["détail concret"],
    },
    {
        "id": 4,
        "slot": "anecdote",
        "question": (
            "Raconte-moi une petite situation qui t'a fait rire ou surpris "
            "récemment. Un détail précis, pas une morale."
        ),
        "objective": "Anecdote personnelle récente, détails vérifiables par cohérence.",
        "signals": ["spécificité", "détails personnels"],
    },
    {
        "id": 5,
        "slot": "constraint",
        "question": (
            "Décris l'humanité de 2046 avec exactement trois emojis de fruits, "
            "puis justifie ton choix en une seule phrase."
        ),
        "objective": "Test de respect d'une consigne absurde.",
        "signals": ["respect de la consigne", "créativité"],
    },
    {
        "id": 6,
        "slot": "constraint",
        "question": (
            "Résume ton voyage idéal dans le temps en exactement sept mots. "
            "Ni plus, ni moins."
        ),
        "objective": "Contrainte stricte de longueur.",
        "signals": ["respect de la consigne"],
    },
    {
        "id": 7,
        "slot": "callback",
        "question": (
            "Reprenons ta toute première réponse : peux-tu la résumer en une "
            "phrase, avec tes propres mots, sans la recopier ?"
        ),
        "objective": "Mémoire conversationnelle (le LLM cite le vrai détail du tour 1).",
        "signals": ["cohérence", "mémoire"],
    },
    {
        "id": 8,
        "slot": "free",
        "question": (
            "Si tu pouvais effacer une invention apparue entre 2006 et 2046, "
            "laquelle et pourquoi ?"
        ),
        "objective": "Opinion et argumentation.",
        "signals": ["opinion", "originalité"],
    },
    {
        "id": 9,
        "slot": "free",
        "question": (
            "La machine tombe en panne : te voilà coincé en 2035. Quelle est "
            "ta première décision ?"
        ),
        "objective": "Improvisation.",
        "signals": ["créativité", "adaptabilité"],
    },
    {
        "id": 10,
        "slot": "final",
        "question": (
            "Dernière question, voyageur : pourquoi devrais-je croire que ces "
            "réponses sont vraiment les tiennes ?"
        ),
        "objective": "Justification finale.",
        "signals": ["argumentation", "cohérence"],
    },
]


def build_plan(max_turns: int) -> list[str]:
    """Slot de la question attendue à chaque tour (index 0 = question 1)."""
    plan = ["opening", "perception", "anecdote"]
    plan += ["free"] * max(0, max_turns - 6)
    if max_turns >= 6:
        plan.append("constraint")
    plan += ["callback", "final"]
    return plan[:max_turns]


def questions_for_slot(slot: str) -> list[str]:
    return [q["question"] for q in QUESTIONS if q["slot"] == slot]


def public_texts() -> list[str]:
    """Textes seuls (sans objectifs ni signaux internes)."""
    return [q["question"] for q in QUESTIONS]
