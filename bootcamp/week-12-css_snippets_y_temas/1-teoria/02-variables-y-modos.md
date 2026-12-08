# Variables, color y modo claro u oscuro

## Declarar y usar una variable

Una variable se **declara** con `--nombre: valor;` dentro de una regla y se **usa** con `var(--nombre)`:

```css
body {
  --vault-accent: #a882ff;
}

h1 {
  border-bottom: 2px solid var(--vault-accent);
}
```

Un segundo argumento da un valor de respaldo: `var(--vault-accent, #a882ff)`. Suena prudente, pero **esconde los errores**: si escribes mal el nombre, el respaldo se aplica y no notas nada. Para variables propias, no lo pongas y comprueba los nombres desde la terminal.

## Las variables de Obsidian que más vas a tocar

| Familia | Variables | Qué controlan |
|---|---|---|
| Títulos | `--h1-color` … `--h6-color`, `--h1-size` … | color y tamaño por nivel |
| Enlaces | `--link-color`, `--link-color-hover` | color de los enlaces internos |
| Tags | `--tag-color`, `--tag-background` | texto y fondo de un tag |
| Fondo y texto | `--background-primary`, `--background-secondary`, `--text-normal`, `--text-muted` | el lienzo, los paneles y el texto |
| Ancho de línea | `--file-line-width` | ancho del texto con **Readable line length** activado |
| Acento | `--accent-h`, `--accent-s`, `--accent-l` | tono, saturación y luminosidad del color de acento |

El acento se describe en HSL: cambiar solo `--accent-h` (de 0 a 360) cambia el color sin tocar su brillo. Desde la interfaz, **Settings → Appearance → Accent color** guarda tu elección en `appearance.json`, algo como `"accentColor": "#a882ff"`.

## Modo claro y modo oscuro

Obsidian pone en `body` la clase `theme-dark` o `theme-light` según **Settings → Appearance → Base color scheme** (**Dark**, **Light** o **Adapt to system**). Eso permite dar un valor distinto a cada modo:

```css
.theme-dark {
  --background-primary: #0d1117;
}

.theme-light {
  --background-primary: #ffffff;
}
```

En disco, el esquema es la clave `theme` de `appearance.json`: `"obsidian"` es el oscuro y, algo como, `"moonstone"` el claro; `"system"` sigue al sistema operativo. Si defines un color de fondo solo en un modo, en el otro conservas el de Obsidian y el resultado puede ser texto ilegible: define **los dos**.

## Variables propias

Tus variables conviene prefijarlas (`--vault-`) para no pisar las de Obsidian ni las de un plugin. La idea es una **paleta**: declaras cada color una vez y los demás archivos la usan.

```css
body {
  --vault-accent: #a882ff;
  --link-color: var(--vault-link);
}
```

Cambiar `--vault-accent` cambia todos los sitios que lo usan. Una variable usada y no declarada no da error: la propiedad queda sin valor y vuelve al de Obsidian. `vaultcheck css` te lo cuenta: `declares` lista lo que declara el archivo y `uses`, lo que lee.

## Contraste

Texto y fondo necesitan contraste suficiente. La pauta WCAG AA pide una relación de **4.5 a 1** para texto normal. Un gris medio sobre gris oscuro puede parecer elegante y ser ilegible a media luz; antes de dar por buena una paleta, mira los dos modos y comprueba el contraste con un verificador como [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/).

## Lo esencial

- `--nombre` declara, `var(--nombre)` usa.
- `.theme-dark` y `.theme-light` dan un valor distinto a cada modo: define los dos.
- Una paleta propia (`--vault-*`) declarada una vez evita repetir colores.
- Un nombre mal escrito no da error; se detecta comparando `declares` y `uses`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — CSS en Obsidian: reglas, variables y snippets](01-css-en-obsidian.md) | [Teoría — Selectores, cssclasses y callouts propios](03-selectores-clases-y-callouts.md) → |

[↑ Semana 12](../README.md)
