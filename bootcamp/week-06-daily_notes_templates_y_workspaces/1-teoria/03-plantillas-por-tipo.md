# Plantillas por tipo de nota

## Una plantilla por cada `type`

En la semana 04 diste a cada nota del dominio una property `type` (`object`, `instrument`, `concept`…). Una plantilla por tipo garantiza que todas las notas de ese tipo **nacen** con las mismas properties y la misma estructura:

| Plantilla | `type` | Secciones |
|---|---|---|
| `templates/Daily.md` | `daily` | Observaciones, Aprendí, Para revisar |
| `templates/Object.md` | `object` | Cómo se observa, Qué buscar |
| `templates/Instrument.md` | `instrument` | Ventajas y límites, Cuidados |
| `templates/Concept.md` | `concept` | Por qué importa al observar |

Sin plantillas, la consistencia depende de tu memoria: una nota dirá `type: instrumento`, otra olvidará `created`, y la búsqueda `[type:instrument]` de tu panel dejará notas fuera sin avisar. Con plantillas, el vault se mantiene coherente aunque escribas deprisa.

Los nombres de las plantillas y los valores de `type` van en inglés, como el resto de nombres técnicos del vault. El texto de las secciones va en español.

## Anatomía de una buena plantilla

~~~markdown
---
type: object
status: draft
created: "{{date}}"
tags: []
---
# {{title}}

%% Qué es, en una frase, y por qué merece la pena buscarlo. %%

## Cómo se observa

%% Con qué instrumento y en qué época del año. Enlaza el instrumento. %%
~~~

- **Properties completas**, con los valores que casi siempre son iguales (`status: draft`) y las variables entre comillas.
- **`tags: []`**: una lista vacía válida. Los tags dependen del tema de cada nota; la plantilla solo deja el hueco.
- **Secciones que guían el pensamiento**, no formularios. "Cómo se observa" te obliga a pensar con qué instrumento; un campo "Instrumento: ___" solo te obliga a rellenar.
- **Comentarios `%% %%` como instrucciones.** No se ven en modo lectura y no los cuenta `vaultcheck`. Se borran cuando la sección está escrita.
- **Sin enlaces vacíos ni texto de relleno.** Un `[[]]` o un "Escribe aquí" que olvidas borrar se queda en la nota para siempre.

Una plantilla demasiado larga es una mala señal: si siempre borras la mitad de las secciones, sobran. Empieza con dos o tres y añade cuando eches algo en falta varias veces.

## Cómo se funden las properties

Insertar una plantilla en una nota que ya tiene properties no las borra:

- Las properties de la plantilla que la nota no tenía **se añaden**.
- Las listas, como `tags`, **se combinan**: la nota conserva sus tags.
- Si la nota ya tenía la misma property con otro valor, puede quedarse el de la plantilla. Revisa el resultado.

Así puedes convertir una captura del inbox en nota del dominio: abres la captura, insertas la plantilla de su tipo, completas las secciones y la mueves a `domain/`. Es el paso **convertir** del procesado del inbox de la semana 05, ahora con menos trabajo manual.

## El flujo con `Ctrl+N`

Tu vault crea las notas nuevas en `inbox/` (semana 05). El flujo completo para una nota del dominio queda así:

1. `Ctrl+N` → título de la nota.
2. `Ctrl+P` → **Templates: Insert template** (o tu atajo) → plantilla del tipo.
3. Escribe las secciones, añade tags y enlaces en frases, borra los comentarios.
4. Clic derecho → **Move file to…** → `domain`.

Para comprobar que no se quedó nada sin sustituir:

~~~bash
grep -rlF '{{' --include=*.md . | grep -v '^./templates/'
~~~

Si imprime algo, hay una nota con una variable que no existe o una plantilla copiada a mano en vez de insertada.

## Las plantillas dentro del vault

Las plantillas son notas, así que Obsidian las indexa: aparecen en la búsqueda, en el **Quick switcher** y en el **Graph view**, y `vaultcheck orphans` las lista como huérfanas, porque nadie las enlaza. Es normal: no son conocimiento, son moldes. Si te molesta verlas, añade `templates` a **Settings → Files and links → Excluded files**: dejan de aparecer en la búsqueda y en el grafo, pero Templates las sigue usando.

## Ideas clave

- Una plantilla por `type` mantiene las properties coherentes y las búsquedas del panel completas.
- Una buena plantilla tiene properties completas, secciones que hacen pensar y ninguna basura que olvidar.
- Insertar en una nota existente añade properties y combina tags: así se convierte una captura.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Plantillas y variables](02-plantillas.md) | [Teoría — Workspaces: distribuciones de la ventana](04-workspaces.md) → |

[↑ Semana 06](../README.md)
