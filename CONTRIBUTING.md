# Proponer una mejora

El abogado del diablo es de código abierto y se puede mejorar con un *pull request*. Si no lo has hecho nunca, pega en
tu asistente «Quiero proponer una mejora a El abogado del diablo»: `AGENTS.md` le dice cómo prepararlo contigo, paso
a paso, sin enviar nada sin tu OK.

## Qué se acepta

- **Arreglos:** algo que sale mal (preguntas que no salen del documento, un agente que no la instala bien). Cuenta cómo pasó.
- **Mejoras de la skill:** más personajes, un modo más corto, mejores preguntas, otros idiomas.
- **Textos más claros** en `AGENTS.md` o en el README, y agentes que las instrucciones no prevén.

## Qué no

- Que la skill dé veredictos, ponga nota a las ideas o se invente datos.
- Que suba o comparta los documentos de nadie.
- Dependencias: ni en la skill ni en los tests.
- Documentos reales en el ejemplo: se inventan.

## Cómo

1. Una copia del repo en tu cuenta (*fork*) y una rama con un nombre que diga el cambio.
2. El cambio y, antes de enviarlo, `npm test` (sin dependencias, Node 18 o superior).
3. El *pull request*, con qué cambia y por qué.

Los revisa Cardan School. Un fallo de seguridad no va en un *pull request* ni en un issue: mira `SECURITY.md`.
