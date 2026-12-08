# Temas: una base para todo el vault

## Qué es un tema

Un **tema** es una carpeta en `.obsidian/themes/` con dos archivos:

```text
.obsidian/themes/Astro Night/
├── manifest.json
└── theme.css
```

`theme.css` es CSS igual que un snippet. `manifest.json` es la ficha del tema:

```json
{
  "name": "Astro Night",
  "version": "1.0.0",
  "minAppVersion": "1.15.0",
  "author": "Tu nombre"
}
```

El `name` **tiene que coincidir exactamente** con el nombre de la carpeta. Si cambias el manifest, reinicia Obsidian para que lo lea.

## Activar un tema

**Settings → Appearance → Themes** tiene un desplegable con los temas instalados. Elegir uno escribe su nombre en `appearance.json`:

```json
{
  "cssTheme": "Astro Night"
}
```

Un `cssTheme` vacío o ausente es el tema por defecto de Obsidian. Como pasa con los snippets, un nombre que no corresponde a ninguna carpeta no da error: el tema simplemente no se carga.

Para instalar uno de la comunidad, **Themes → Manage** abre el catálogo; **Install and use** descarga la carpeta, y **Check for updates** busca versiones nuevas (los temas no se actualizan solos). También puedes verlos en [community.obsidian.md](https://community.obsidian.md).

## Tema o snippet

| | Tema | Snippet |
|---|---|---|
| Cuántos activos | **uno** por vault | todos los que quieras |
| Para qué | la base visual: paleta, tipografía, fondos | un ajuste concreto: un callout, una clase |
| Dónde | `themes/NOMBRE/theme.css` + manifest | `snippets/NOMBRE.css` |
| Cómo se elige | `cssTheme` | `enabledCssSnippets` |

![Las cuatro capas del estilo, de abajo arriba: Obsidian, tema, snippets y las clases de la nota](../0-assets/02-capas-del-estilo.svg)

Una regla útil: lo que define **cómo es** tu vault (colores, fuentes, ancho) va en el tema, y lo que **añade** algo puntual va en un snippet. Así, cambiar de tema cambia la base y tus ajustes siguen funcionando, siempre que lean las mismas variables.

## Qué va a git

Todo el aspecto es texto: `appearance.json`, `themes/` y `snippets/` se versionan. Quien clone tu vault ve lo que ves. Lo único que no viaja es `workspace.json`, que es el estado de tus paneles.

## Qué revisar en un tema ajeno

Un tema es solo CSS: **no ejecuta JavaScript**. Aun así, CSS puede hacer cosas que no esperas:

- `@import url("https://…")` y `url("http://…")` hacen que Obsidian pida archivos a un servidor de otra persona cada vez que se pinta la nota: avisa de que abres tu vault y puede rastrearte; sin conexión, la fuente no carga.
- Una regla con `display: none` o `content: "…"` puede ocultar o añadir texto que cambia lo que lees.

Antes de activar un tema descargado, desde la raíz del vault:

```bash
grep -rnE '@import|url\(\s*["'"'"']?https?:' .obsidian/themes .obsidian/snippets
```

Si no imprime nada, no pide nada fuera. Si imprime algo, decide: descargar el recurso y guardarlo dentro del tema (la guía de la documentación sobre cómo incrustar fuentes e imágenes explica cómo) o buscar otro tema. La opción local es la que encaja con un vault local-first.

## Lo esencial

- Un tema es una carpeta con `manifest.json` y `theme.css`; su `name` es el de la carpeta.
- `cssTheme` en `appearance.json` lo activa; hay uno por vault.
- Tema = base, snippets = ajustes, `cssclasses` = marcas en las notas.
- Un tema ajeno se audita con `grep` antes de activarlo.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Selectores, cssclasses y callouts propios](03-selectores-clases-y-callouts.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 12](../README.md)
