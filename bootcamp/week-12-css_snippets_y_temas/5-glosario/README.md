# Glosario — Semana 12

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| CSS | Lenguaje que dice cómo se ve cada elemento; no cambia el contenido de las notas | `h1 { color: #a882ff; }` |
| Regla | Un selector con sus declaraciones entre llaves | `.ficha table { width: 100%; }` |
| Selector | Parte de la regla que elige a qué elementos se aplica | `a.tag[href^="#type/"]` |
| Declaración | Pareja propiedad y valor que termina en `;` | `border-left: 4px solid red;` |
| Variable CSS | Valor con nombre (`--x`) que se declara una vez y se lee con `var(--x)` | `--vault-accent: #a882ff;` |
| CSS snippet | Archivo `.css` en `.obsidian/snippets/` que se activa por su nombre | `titulos.css` |
| `enabledCssSnippets` | Lista de `appearance.json` con los snippets activos, sin `.css` | `["titulos","clases"]` |
| Tema | Carpeta en `.obsidian/themes/` con `manifest.json` y `theme.css`; hay uno activo por vault | `.obsidian/themes/Astro Night/` |
| `cssTheme` | Clave de `appearance.json` con el nombre de la carpeta del tema activo | `"cssTheme": "Astro Night"` |
| `.theme-dark` y `.theme-light` | Clases que Obsidian pone en `body` según el modo, para dar un valor a cada uno | `.theme-dark { --background-primary: #0d1117; }` |
| `cssclasses` | Property que añade clases CSS a una nota entera | `cssclasses: [ficha]` |
| Callout propio | Tipo de callout definido con `data-callout`, `--callout-color` y `--callout-icon` | `.callout[data-callout="observation"]` |
| Especificidad | Regla de desempate: gana el selector más concreto y, a igualdad, el que se carga después | `.ficha table` gana a `table` |
| Contraste | Relación de luminosidad entre texto y fondo; WCAG AA pide 4.5 o más | `scripts/contraste.sh '#dadada' '#0d1117'` da 13.5 |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | [Semana 13 — Git y sync autohospedado](../../week-13-git_y_sync_autohospedado/README.md) → |

[↑ Semana 12](../README.md)
