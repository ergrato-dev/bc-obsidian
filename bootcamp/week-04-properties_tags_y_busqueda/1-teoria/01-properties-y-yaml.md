# Properties y YAML

## Datos con nombre dentro de la nota

El texto de una nota dice cosas a una persona. Las **properties** dicen cosas a Obsidian: datos con nombre (`type`, `status`, `created`) que se pueden filtrar, ordenar y consultar. Viven al principio de la nota, en el **frontmatter**: un bloque escrito en **YAML** entre dos líneas `---`.

![Anatomía del frontmatter: las líneas de tres guiones delimitan el bloque; cada línea es una property con nombre, dos puntos y valor; las listas van con guiones sangrados](../0-assets/01-anatomia-del-frontmatter.svg)

~~~yaml
---
type: concept
status: draft
created: 2026-12-07
rating: 4
reviewed: false
tags:
  - type/concept
  - topic/instruments
related:
  - "[[Telescopio refractor]]"
---
~~~

## Reglas de YAML que importan

| Regla | Bien | Mal |
|---|---|---|
| El bloque empieza en la **primera línea** del archivo | `---` en la línea 1 | una línea en blanco antes |
| `nombre: valor`, con **espacio** después de los dos puntos | `status: draft` | `status:draft` |
| Listas: un elemento por línea, `- ` con dos espacios de sangría | `  - astronomía` | tabuladores |
| Un valor con `:` o que empieza por `[`, `{`, `#` o `*` va **entre comillas** | `title: "Nota: borrador"` | `title: Nota: borrador` |
| Los enlaces van **entre comillas** | `"[[Luna]]"` | `[[Luna]]` (YAML lo lee como una lista dentro de otra) |
| Fechas en formato **ISO** | `2026-12-07` | `07/12/2026` |
| Nombres sin espacios ni tildes | `source_url` | `URL de la fuente` |

Si el YAML tiene un error, Obsidian no muestra las properties de esa nota y avisa de que el frontmatter no es válido. Los datos siguen en el archivo; solo dejan de contar.

## Tipos de property

Cada **nombre** de property tiene un **tipo** para todo el vault. Lo eliges una vez (en el icono a la izquierda del nombre) y Obsidian lo guarda en `.obsidian/types.json`:

| Tipo | Valor en YAML | Para qué |
|---|---|---|
| **Text** | `status: draft` | Una palabra o frase |
| **List** | `- valor` en varias líneas | Varios valores: autores, temas, notas relacionadas |
| **Number** | `rating: 4` | Cantidades, puntuaciones |
| **Checkbox** | `reviewed: true` | Sí / no |
| **Date** | `created: 2026-12-07` | Fechas |
| **Date & time** | `observed: 2026-12-07T21:30` | Fecha con hora |
| **Tags** | (solo `tags`) | Etiquetas de la nota |

~~~json
{
  "types": {
    "created": "date",
    "rating": "number",
    "related": "multitext"
  }
}
~~~

(`multitext` es el nombre interno del tipo **List**.)

El tipo cambia cómo se edita la property (un calendario para `Date`, una casilla para `Checkbox`) y cómo se compara al buscar o filtrar: `rating: 10` es mayor que `rating: 9` como número, pero menor como texto.

## Properties con significado especial

| Property | Qué hace |
|---|---|
| `tags` | Etiquetas de la nota (teoría 03) |
| `aliases` | Nombres alternativos (semana 03) |
| `cssclasses` | Clases CSS para dar estilo a esa nota (semana 12) |

## Diseñar tus properties

- **Pocas y útiles.** Cada property debe responder a una pregunta que vas a hacer: "¿qué notas están en borrador?" → `status`.
- **Valores cerrados** cuando se pueda: `status` solo admite `draft`, `review` o `done`. Un valor mal escrito (`Draft`, `borrador`) es una nota que ninguna consulta encuentra.
- **Mismo nombre en todas las notas.** `created` en unas y `date` en otras parte tus datos en dos.

## Ideas clave

- Frontmatter = YAML entre `---` en la primera línea; cada línea, `nombre: valor`.
- El tipo es por nombre de property y se guarda en `types.json`.
- Enlaces entre comillas; fechas en ISO; valores cerrados para lo que vas a filtrar.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 04 — Properties, tags y búsqueda](../README.md) | [Teoría — Trabajar con properties en Obsidian](02-trabajar-con-properties.md) → |

[↑ Semana 04](../README.md)
