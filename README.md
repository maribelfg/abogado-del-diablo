# El abogado del diablo

Una skill para tu agente que ataca tu idea, tu spec o tu PRD **antes** de que lo presentes. Lo hace desde tres
personajes: 💼 la CEO con prisas, 🛠️ el dev pesimista y 🙋 la usuaria perdida. Te dice qué te van a preguntar, qué
no responde tu documento y qué tres preguntas prepararía primero. No te da las respuestas: esas las piensas tú.

Es el **día 17 del calendario de adviento de [Cardan School](https://www.cardanschool.com/adviento?utm_source=abogado-del-diablo&utm_medium=readme&utm_campaign=adviento-2026)**.

## Cómo se usa

Pega esto en tu agente (Claude Code, Codex, Antigravity…) o en tu asistente (Claude, ChatGPT…):

> Instala el abogado del diablo siguiendo github.com/CardanSchool/abogado-del-diablo

Te la instala y la prueba contigo. A partir de ahí, cuando tengas algo que presentar:

> Abogado del diablo con esta spec: …

Si le dices quién va a estar en la reunión, cambia los personajes por esa gente. Para verla en acción sin nada tuyo,
pásala por [`ejemplo/spec.md`](ejemplo/spec.md): un modo oscuro con más agujeros que un queso.

## Qué hay

| Archivo | Qué es |
|---|---|
| `AGENTS.md` | Las instrucciones que sigue tu agente para instalarla |
| `skill/abogado-del-diablo/SKILL.md` | La skill. Es lo único que se instala |
| `ejemplo/spec.md` | Una spec de ejemplo para probarla |
| `test/` | Los tests: `npm test`, sin dependencias (Node 18 o superior) |

## Tu privacidad

La skill trabaja con tu documento en tu agente y no lo sube ni lo comparte. No se inventa datos: cada pregunta sale
de lo que dice (o no dice) tu texto.

## Mejóralo tú

Es de código abierto. Pega en tu asistente «Quiero proponer una mejora a El abogado del diablo» y te ayuda a preparar
el *pull request* paso a paso, sin enviar nada sin tu OK. Ideas: más personajes (legal, ventas, soporte), un modo
«reunión de 5 minutos», otros idiomas. Lo que se acepta, en [`CONTRIBUTING.md`](CONTRIBUTING.md).

Licencia MIT.
