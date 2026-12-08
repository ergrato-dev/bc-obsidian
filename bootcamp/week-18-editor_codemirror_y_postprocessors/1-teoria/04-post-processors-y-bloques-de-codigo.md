# Post processors y bloques de código

El editor es la mitad de Obsidian. La otra es la **vista de lectura**: el Markdown convertido en HTML. Los post processors son tu gancho para cambiar ese HTML, y los bloques de código propios, la forma de que una nota le pida algo a tu plugin.

## Del Markdown al HTML

![El Markdown de la nota se divide en secciones; cada una se convierte en HTML, los bloques de código con lenguaje registrado van a su processor, y después pasan los post processors antes de mostrarse](../0-assets/04-del-markdown-al-html.svg)

Obsidian no convierte la nota entera de una vez. La divide en **secciones** (un párrafo, una lista, un bloque de código) y convierte cada una por separado. Si editas un párrafo, solo esa sección se vuelve a generar. Después de convertir una sección, Obsidian llama a los post processors registrados con su elemento HTML.

## registerMarkdownPostProcessor

```ts
this.registerMarkdownPostProcessor((el, ctx) => {
  for (const a of Array.from(el.querySelectorAll<HTMLAnchorElement>("a.external-link"))) {
    a.title = new URL(a.href).hostname;
  }
});
```

- `el` es el HTML de **una sección**, no de la nota: no asumas que ahí están los encabezados ni el resto del texto.
- `ctx.sourcePath` es la ruta de la nota; `ctx.frontmatter`, su frontmatter; `ctx.getSectionInfo(el)` da las líneas de Markdown de donde salió la sección (puede ser `null`).
- Se ejecuta en **Reading view**, en los embeds (`![[nota]]`) y en las ventanas emergentes de **Page preview**. No en Live Preview: ahí el texto es CodeMirror.

## Bloques de código propios

Un bloque con lenguaje, ````companion-list`, en Obsidian se ve como código. Si tu plugin registra ese lenguaje, el bloque es tuyo:

```ts
this.registerMarkdownCodeBlockProcessor("companion-list", (source, el, ctx) => {
  // source: el texto entre las vallas, sin ellas
  // el: un <div class="block-language-companion-list"> vacío para dibujar
  el.createEl("p", { text: `${source.split("\n").length} lines` });
});
```

A diferencia del post processor general, este **sí funciona en Live Preview**: el bloque se dibuja cuando el cursor está fuera y vuelve a ser texto al hacer clic dentro. Es el mecanismo de Dataview (````dataview`), de Tasks (````tasks`) y de Bases (````base`).

El contenido del bloque lo escribe quien edita la nota: tú, pero también una nota descargada de internet o sincronizada con otra persona. Trátalo como **entrada no confiable**. Construye el HTML con `createEl` y `text`, nunca con `innerHTML`: `<img src=x onerror="…">` dentro de un `innerHTML` ejecuta JavaScript con acceso a todo tu vault.

## MarkdownRenderChild: limpiar al irse

Un bloque puede necesitar recursos: un temporizador, una suscripción a eventos. El problema es saber cuándo soltarlos: la sección desaparece al cambiar de nota, al editarla o al cerrar la pestaña. `MarkdownRenderChild` resuelve eso: es un `Component` (como tu plugin) atado a la sección.

```ts
class Timer extends MarkdownRenderChild {
  onload(): void {
    this.registerInterval(window.setInterval(() => this.tick(), 1000));
  }
  tick(): void {
    this.containerEl.setText(new Date().toLocaleTimeString());
  }
}
// En el processor:
ctx.addChild(new Timer(el));
```

`ctx.addChild` hace que Obsidian llame a `onload` al mostrarse y a `onunload` al desaparecer, y todo lo registrado con `register*` se suelta solo. Sin `addChild`, cada vez que la sección se vuelve a dibujar queda un temporizador más vivo.

## Dónde actúa cada pieza

| Pieza | Live Preview | Source mode | Reading view |
|---|---|---|---|
| Comandos de `Editor` | ✅ | ✅ | — |
| Extensiones de CodeMirror | ✅ | ✅ | — |
| `registerMarkdownCodeBlockProcessor` | ✅ (cursor fuera) | — | ✅ |
| `registerMarkdownPostProcessor` | Solo en lo que se dibuja como HTML (embeds) | — | ✅ |

## Para practicar

[Lab 04](../2-practicas/lab-04-bloques-de-codigo/README.md): dos bloques propios y un post processor. [Lab 05](../2-practicas/lab-05-depurar-el-editor/README.md): cinco errores de esta semana, uno de seguridad.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Decoraciones y view plugins](03-decoraciones-y-view-plugins.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 18](../README.md)
