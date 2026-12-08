# Encabezados, bloques y alias

Un enlace a una nota entera obliga a buscar dentro de ella. Obsidian permite apuntar más fino: a un encabezado o a un solo bloque.

![Tres niveles de enlace: a la nota entera, a un encabezado con almohadilla y a un bloque con almohadilla y acento circunflejo](../0-assets/02-niveles-de-enlace.svg)

## Enlace a un encabezado

`[[Luna#Qué buscar]]` abre la nota **Luna** y salta al encabezado **Qué buscar**.

- Al escribir `[[Luna#`, Obsidian lista los encabezados de esa nota.
- `[[#Qué buscar]]` (sin nombre de nota) enlaza a un encabezado de la **misma** nota: útil para índices al principio de una nota larga.
- Con encabezados anidados, `[[Luna#Observación#Qué buscar]]` desambigua cuando dos secciones tienen el mismo título.
- Si cambias el texto del encabezado, Obsidian **no** actualiza los enlaces que apuntaban a él. Cambia títulos de secciones con cuidado y revisa con `vaultcheck broken-links --strict`.

## Enlace a un bloque

Un **bloque** es un párrafo, un elemento de lista, una cita o una tabla. Para enlazarlo, el bloque necesita un **identificador**: `^` seguido de letras, números o guiones, al final del bloque y separado por un espacio:

~~~markdown
El cráter Tycho tiene rayos brillantes que cruzan media cara visible. ^tycho
~~~

Y se enlaza con `#^`:

~~~markdown
Ver [[Luna#^tycho]].
~~~

No hace falta escribir el identificador a mano: escribe `[[Luna#^` y Obsidian busca en el texto de todos los bloques de Luna. Al elegir uno, **añade el identificador al bloque** (algo como `^a1b2c3`) y completa el enlace. Si prefieres identificadores legibles (`^tycho`), escríbelos tú antes de enlazar.

Para un bloque que es una lista o una tabla, el identificador va en una línea propia justo después, separado por una línea en blanco.

Los identificadores de bloque **viajan con el bloque**: si mueves el párrafo a otro sitio de la nota, el enlace sigue funcionando. Si lo mueves a otra nota, no.

## Alias

Una nota tiene un solo nombre de archivo, pero a veces la llamas de varias formas: `Pléyades`, `M45`, `Siete Hermanas`. Los **aliases** son nombres alternativos que Obsidian reconoce:

~~~markdown
---
aliases:
  - M45
  - Siete Hermanas
---
# Pléyades
~~~

El bloque entre `---` al principio de la nota es el **frontmatter**, donde viven las **properties** (semana 04). `aliases` es una property especial:

- El quick switcher y el buscador de `[[` encuentran la nota escribiendo `M45`.
- Al elegir el alias, Obsidian escribe `[[Pléyades|M45]]`: el enlace va al archivo y muestra el alias.
- Las **unlinked mentions** (teoría 03) también buscan los aliases.

Para añadir uno sin escribir YAML: paleta (`Ctrl+P`) → **Add file property** → `aliases`, y escribe cada alias.

## Cuándo usar cada nivel

| Necesitas | Usa |
|---|---|
| Remitir al concepto en general | `[[Nota]]` |
| Remitir a una parte concreta de una nota larga | `[[Nota#Encabezado]]` |
| Citar una afirmación exacta, o incrustarla en otra nota | `[[Nota#^id]]` / `![[Nota#^id]]` |
| Escribir el concepto con otra palabra en tu frase | `[[Nota\|otra palabra]]` o un alias |

## Ideas clave

- `#` apunta a un encabezado; `#^` a un bloque con identificador.
- Obsidian crea el identificador del bloque al enlazarlo desde `[[Nota#^`.
- `aliases` en el frontmatter da a una nota otros nombres que Obsidian reconoce.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Enlaces internos](01-enlaces-internos.md) | [Teoría — Backlinks y menciones](03-backlinks-y-menciones.md) → |

[↑ Semana 03](../README.md)
