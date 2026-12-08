# Backlinks y menciones

## Un enlace se ve desde los dos lados

Cuando la nota A enlaza a B, para A es un **enlace saliente** (*outgoing link*) y para B es un **backlink**. Tú solo escribiste el enlace en A; Obsidian calcula el backlink en B. No hay que mantener listas de "notas relacionadas" a mano.

![Backlinks: Plan de observación y Binoculares enlazan a Luna; el panel Backlinks de Luna las lista sin que Luna tenga ningún enlace escrito](../0-assets/03-backlinks.svg)

## El panel Backlinks

En la barra lateral derecha, la vista **Backlinks** muestra para la nota activa dos listas:

| Lista | Qué contiene | Qué haces con ella |
|---|---|---|
| **Linked mentions** | Notas con un enlace explícito a esta, con la frase donde aparece | Ver en qué contexto se usa el concepto |
| **Unlinked mentions** | Notas que escriben el **nombre** (o un alias) de esta nota sin enlazarla | Convertirlas en enlaces con **Link** |

Si no ves la vista, abre la paleta (`Ctrl+P`) y ejecuta **Backlinks: Show backlinks**. También puedes mostrar los backlinks **al final de la propia nota**: comando **Backlinks: Toggle backlinks in document**.

Las **unlinked mentions** son una herramienta de mantenimiento: después de escribir varias notas, revisa las menciones sin enlazar de tus conceptos centrales y decide cuáles merecen enlace. No todas: si una nota menciona "Luna" de pasada, no hace falta.

## El panel Outgoing links

La vista **Outgoing links** muestra lo contrario: a qué notas apunta la nota activa, y sus propias **unlinked mentions** (nombres de otras notas que aparecen en el texto sin enlace). Abre con **Outgoing links: Show outgoing links**.

## Notas huérfanas

Una **nota huérfana** no tiene enlaces de entrada ni de salida. No aparece en ningún backlink ni en ningún recorrido: solo la encuentras si recuerdas su nombre o la buscas. En un vault sano son la excepción (una nota recién capturada en `inbox/`, por ejemplo).

Para encontrarlas:

- En el grafo (teoría 04), activa **Orphans** en los filtros: aparecen como puntos sueltos.
- Desde el laboratorio: `vaultcheck orphans RUTA_DEL_VAULT`.

## Enlaces sin resolver

Un enlace a una nota que no existe se cuenta como **unresolved**. En el grafo aparece como un nodo gris (si **Existing files only** está desactivado). Son pendientes, no errores, mientras los tengas controlados; `vaultcheck broken-links` los lista.

## Cómo enlazar bien

- **Enlaza en la frase**, no en una lista al final: "La [[Luna]] es el mejor primer objetivo" da contexto en el panel de backlinks; "Relacionado: [[Luna]]" no.
- **Enlaza conceptos, no palabras sueltas.** Si cada sustantivo es un enlace, ninguno destaca.
- **Un enlace por concepto y nota** basta: la primera vez que aparece.
- **Enlaza hacia notas que existen o que vas a escribir**: un enlace sin resolver que nunca completas es ruido.

## Ideas clave

- Escribes enlaces; Obsidian calcula los backlinks.
- Linked mentions = enlaces; unlinked mentions = nombres sin enlazar que puedes convertir.
- Una nota huérfana existe pero nadie llega a ella.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Encabezados, bloques y alias](02-encabezados-bloques-y-alias.md) | [Teoría — Graph view](04-graph-view.md) → |

[↑ Semana 03](../README.md)
