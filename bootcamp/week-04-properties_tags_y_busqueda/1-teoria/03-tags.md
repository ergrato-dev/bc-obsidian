# Tags

## Qué es un tag

Un **tag** es una etiqueta que agrupa notas. Se escribe de dos formas, equivalentes para Obsidian:

| Dónde | Cómo |
|---|---|
| En el texto | `#type/concept` en cualquier línea (no al principio con espacio: `# Título` es un encabezado) |
| En la property `tags` | `tags:` con una lista, **sin** `#`: `- type/concept` |

Reglas del nombre:

- Sin espacios: `#cielo-oscuro`, `#cielo_oscuro` o `#CieloOscuro`.
- Al menos un carácter que no sea número: `#2026` no es tag; `#y2026` sí.
- No distingue mayúsculas: `#Luna` y `#luna` son el mismo tag (se muestra como lo escribiste la primera vez).
- Letras, números, `_`, `-` y `/`. Las tildes y la ñ funcionan, pero en el bootcamp los tags son técnicos y van en inglés.

## Tags anidados

La `/` crea **jerarquía**: `#type/concept`, `#type/instrument`, `#topic/planets`. Buscar `tag:#type` encuentra todas las notas con cualquier tag que empiece por `type/`. La vista **Tags** (core plugin **Tags view**, comando **Tags view: Show tags**) los muestra como un árbol con el número de notas de cada uno.

Un vocabulario de tags con prefijos fijos (`type/`, `status/`, `topic/`) evita la deriva: si cada vez inventas un tag nuevo, terminas con `#planeta`, `#planetas` y `#planets` para lo mismo.

## Tags, enlaces y properties: cuándo usar cada uno

Los tres sirven para relacionar notas. La diferencia está en qué expresan:

![Árbol de decisión: enlace si apunta a una nota con contenido propio, property si es un dato para filtrar u ordenar, tag si solo agrupa por tema](../0-assets/02-tag-enlace-o-property.svg)

| Herramienta | Expresa | Ejemplo | Úsala cuando |
|---|---|---|---|
| **Enlace** | Una relación con **otra nota concreta** | `[[Telescopio refractor]]` | El destino tiene contenido propio que vale la pena leer |
| **Tag** | Pertenencia a un **grupo** | `#topic/planets` | Quieres agrupar notas, pero el grupo no necesita una nota propia |
| **Property** | Un **dato con nombre** | `status: draft`, `rating: 4` | Vas a filtrar, ordenar o comparar por ese dato |

Señales de que elegiste mal:

- Un tag con una sola nota: probablemente es un enlace o sobra.
- Un tag que necesita explicación: crea una nota y enlázala.
- Un tag como `#borrador` que cambia con el tiempo: es una property (`status: draft`), porque tiene valores que se excluyen entre sí.

En este bootcamp: **`type` y `status` son properties** (valores cerrados, uno por nota), los **tags** agrupan por tema con prefijo, y las **relaciones entre conceptos** son enlaces.

## Tags en el texto frente a tags en la property

| | En el texto | En `tags:` |
|---|---|---|
| Dónde se ve | Donde lo escribes, con contexto | Arriba, junto a las otras properties |
| Para qué | Marcar un **párrafo** concreto (`#pending` junto a una duda) | Clasificar la **nota entera** |

Obsidian los trata igual al buscar y en la vista Tags.

## Ideas clave

- `#tag` en el texto o `tags:` en el frontmatter, sin `#`.
- `/` crea jerarquía; buscar el padre encuentra a los hijos.
- Enlace para notas concretas, tag para grupos, property para datos que vas a filtrar.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Trabajar con properties en Obsidian](02-trabajar-con-properties.md) | [Teoría — Búsqueda](04-busqueda.md) → |

[↑ Semana 04](../README.md)
