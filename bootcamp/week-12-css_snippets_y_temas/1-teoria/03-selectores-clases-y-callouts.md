# Selectores, cssclasses y callouts propios

## Elegir elementos

Un **selector** dice a qué elementos se aplica una regla:

| Selector | Elige | Ejemplo |
|---|---|---|
| `h1` | un tipo de elemento | todos los títulos de nivel 1 |
| `.ficha` | los que tienen la clase `ficha` | las notas marcadas como ficha |
| `[data-callout="observation"]` | los que tienen ese atributo | un tipo de callout |
| `.ficha table` | descendientes | las tablas dentro de una ficha |
| `a, p` | varios a la vez | enlaces y párrafos |
| `a:hover` | un estado | el enlace bajo el cursor |

Se pueden combinar: `.callout[data-callout="observation"]` es un elemento con clase `callout` **y** ese atributo.

## Averiguar qué selector usar

No lo adivines: pregúntaselo a Obsidian. En el escritorio, **`Ctrl+Shift+I`** (`Cmd+Option+I` en macOS) abre las herramientas de desarrollo; en la pestaña **Elements**, el icono de selector te deja pinchar un elemento de la pantalla y ver su HTML con sus clases. Verás que la **vista de lectura** y el **editor** usan clases distintas: un selector que funciona en una puede no funcionar en la otra.

## cssclasses: una clase por nota

La property `cssclasses` (semana 04) añade clases CSS a la nota entera. Es la forma de decir «esta nota es una ficha» sin tocar su contenido:

```yaml
---
type: object
cssclasses:
  - ficha
---
```

```css
.ficha table {
  border-left: 4px solid var(--vault-accent);
}
```

El nombre de la clase tiene que ser **idéntico** en la nota y en el CSS. Una errata (`fichas` frente a `ficha`) no da error: la nota no recibe estilo. `vaultcheck cssclasses VAULT` imprime `nota<TAB>clase` para cada una y, con `vaultcheck css`, comparas con lo que define el CSS. Si usas una plantilla de Templater por tipo de nota (semana 10), pon `cssclasses` en ella y toda nota nueva nace con su clase.

## Un callout propio

Los callouts (semana 02) tienen tipos como `note` o `warning`. Uno propio se define con un atributo:

```css
.callout[data-callout="observation"] {
  --callout-color: #a882ff;
  --callout-icon: lucide-eye;
}
```

Y se usa con `> [!observation] Título`. `--callout-color` acepta un color CSS y `--callout-icon` el nombre de un icono de [lucide.dev](https://lucide.dev); Obsidian incluye una versión concreta de Lucide y un icono más nuevo no aparece. Sin la regla, el tipo desconocido se pinta con el estilo por defecto.

## Tags por jerarquía

Los tags jerárquicos (`#type/object`) se pueden estilar por prefijo con `^=`, «empieza por»:

```css
a.tag[href^="#type/"] {
  color: var(--vault-accent);
}
```

Esto sirve en la vista de lectura, donde un tag es un enlace `a.tag`. El editor dibuja los tags con otro elemento; compruébalo con las herramientas de desarrollo.

## Cuando dos reglas chocan

Si dos reglas llegan al mismo elemento, gana la más **específica** (`.ficha table` gana a `table`); si empatan, gana la que se carga después. Los snippets se cargan después del tema. Evita `!important`: arregla el selector en vez de forzar el valor, porque `!important` solo se vence con otro `!important` y el CSS se vuelve imposible de mantener.

## Lo esencial

- Un selector elige elementos; las herramientas de desarrollo te dicen cuál.
- `cssclasses` marca notas; el nombre debe coincidir letra por letra con el CSS.
- Un callout propio es un atributo `data-callout` más dos variables.
- Ninguno de estos errores da mensaje: se comprueban con `vaultcheck`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Variables, color y modo claro u oscuro](02-variables-y-modos.md) | [Teoría — Temas: una base para todo el vault](04-temas.md) → |

[↑ Semana 12](../README.md)
