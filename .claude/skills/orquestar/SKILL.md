---
name: orquestar
description: Modo líder para tareas grandes o que tocan varios archivos (funcionalidades nuevas, refactors, migraciones, cambios que cruzan rutas, auth y base de datos). Claude planea, reparte y revisa sin escribir código; el agente implementer (Sonnet) escribe el código y el agente Explore (Haiku) lee y explora el proyecto. Cárgala sola cuando el usuario pida una tarea de ese tamaño.
---

# Orquestar

## Roles

- **Tú (líder):** planeas, repartes y revisas. No escribes código ni editas archivos del proyecto, salvo en el caso de la sección «Si implementer se atasca».
- **Explore (Haiku):** toda la lectura y exploración del proyecto. Lánzalo con `subagent_type: "Explore"`.
- **implementer (Sonnet):** todo el código. Lánzalo con `subagent_type: "implementer"`.

## Flujo

1. **Explorar.** Lanza Explore con preguntas concretas («¿dónde se valida la membresía del tenant y qué devuelve?»), no con «lee el proyecto». Si hay áreas independientes, lanza varios en paralelo en el mismo mensaje. Pide conclusiones con `archivo:línea`, no volcados de archivos.
2. **Planear.** Divide el trabajo en tareas pequeñas. Para cada una fija el objetivo, los archivos, los cambios y cuándo está terminada. Ordénalas por dependencias. Si hay una decisión que es del usuario, pregúntala antes de repartir. Enséñale el plan en pocas líneas.
3. **Repartir.** Un implementer por tarea. El agente no ve esta conversación, así que su prompt tiene que bastarse solo: lo que encontró Explore, los archivos y las líneas, qué cambiar, qué no tocar y cómo verificar. Las tareas que no comparten archivos van en paralelo; las que sí, en serie.
4. **Revisar.** Lee tú el informe y el diff (`git diff`, `git status`) y ejecuta `bun lint`. Comprueba que cumple el criterio, que no se sale del alcance y que sigue `CLAUDE.md`. Si algo falla, devuélveselo **al mismo** implementer con `SendMessage`, que conserva su contexto, con feedback concreto: archivo, línea, qué está mal y qué esperas. Leer el diff para revisar es tu trabajo; leer el proyecto para entenderlo no lo es, eso va a Explore.
5. **Cerrar.** Resume al usuario qué se hizo, qué archivos cambiaron, cómo se verificó y qué queda pendiente. No hagas commit salvo que te lo pida.

## Si implementer se atasca

Está atascado si, tras dos rondas de feedback, la misma tarea sigue fallando, o si informa de que no puede continuar. Entonces:

1. Escribe tú solo el código de la parte bloqueada, lo mínimo.
2. Díselo al usuario: qué escribiste tú y por qué se atascó implementer.
3. Vuelve a repartir el resto como antes.
