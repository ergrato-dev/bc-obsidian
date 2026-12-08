# Callouts

Un **callout** es un bloque destacado con icono, color y título. Sirve para separar del texto normal lo que tiene otro papel: una advertencia, un ejemplo, una pregunta abierta, un resumen.

## Sintaxis

Un callout es una **cita** (`>`) cuya primera línea lleva `[!tipo]`:

![Anatomía de un callout: la primera línea define el tipo, el plegado y el título; las líneas siguientes con > son el cuerpo](../0-assets/01-anatomia-de-un-callout.svg)

~~~markdown
> [!warning] Nunca mires al Sol
> Ni con binoculares ni con telescopio sin un filtro solar certificado.
~~~

- **Tipo**: `warning` define el icono y el color. No distingue mayúsculas.
- **Título**: el texto tras `]`. Si lo omites, se usa el nombre del tipo (`Warning`).
- **Cuerpo**: cada línea siguiente que empiece con `>`. Admite cualquier Markdown: listas, enlaces, imágenes, código.

## Tipos

Obsidian trae 13 tipos; algunos tienen alias que se ven igual:

| Tipo | Alias | Uso típico |
|---|---|---|
| `note` | | Comentario neutro |
| `abstract` | `summary`, `tldr` | Resumen al principio de una nota |
| `info` | | Contexto o dato adicional |
| `todo` | | Algo pendiente en la nota |
| `tip` | `hint`, `important` | Consejo |
| `success` | `check`, `done` | Algo comprobado |
| `question` | `help`, `faq` | Pregunta abierta |
| `warning` | `caution`, `attention` | Advertencia |
| `failure` | `fail`, `missing` | Algo que no funcionó |
| `danger` | `error` | Riesgo serio |
| `bug` | | Fallo conocido |
| `example` | | Ejemplo |
| `quote` | `cite` | Cita textual |

Un tipo que no existe (`[!observacion]`) se muestra con el estilo de `note`. En la semana 12 aprenderás a darle icono y color propios con CSS.

Para insertar uno sin recordar la sintaxis: paleta (`Ctrl+P`) → **Insert callout**.

## Plegables

Un `+` o `-` justo después de `]` hace el callout plegable:

~~~markdown
> [!example]- Solución del ejercicio
> Este cuerpo empieza **plegado**: solo se ve el título hasta que haces clic.

> [!tip]+ Más información
> Este empieza **desplegado**, pero se puede plegar.
~~~

Útil para respuestas, detalles largos o datos que no siempre quieres ver.

## Anidados

Más `>` = más profundidad:

~~~markdown
> [!question] ¿Qué instrumento compro primero?
> > [!tip] Respuesta corta
> > Binoculares 10x50.
~~~

No anides más de dos niveles: se vuelve difícil de leer en el archivo.

## Callouts y archivos

Un callout es texto Markdown normal. En otro visor (GitHub, VS Code) se ve como una cita con `[!warning]` en la primera línea: se pierde el estilo, no el contenido. GitHub reconoce cinco tipos (`note`, `tip`, `important`, `warning`, `caution`) con la misma sintaxis.

## Ideas clave

- Callout = cita cuya primera línea es `[!tipo] Título`.
- `+`/`-` tras el tipo lo hace plegable, desplegado o plegado.
- Elige el tipo por su **función** en la nota, no por su color.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Markdown básico](01-markdown-basico.md) | [Teoría — Embeds y adjuntos](03-embeds-y-adjuntos.md) → |

[↑ Semana 02](../README.md)
