# Reaccionar a cambios: eventos

Un comando se ejecuta cuando la persona lo pide. Un panel que muestra la nota activa tiene que enterarse **solo** de que cambió la nota o sus metadatos. Para eso Obsidian emite **eventos**: avisos con nombre a los que tu plugin se suscribe con `on`.

## Quién avisa de qué

| Fuente | Evento | Cuándo | Recibe |
|---|---|---|---|
| `app.vault` | `create` | Se crea un archivo (también al cargar el vault) | `file` |
| `app.vault` | `modify` | Se escribe un archivo | `file` |
| `app.vault` | `delete` | Se borra | `file` |
| `app.vault` | `rename` | Se renombra o mueve | `file`, `oldPath` |
| `app.metadataCache` | `changed` | Terminó de analizar una nota cambiada | `file`, `data`, `cache` |
| `app.metadataCache` | `resolved` | Terminó de resolver los enlaces de todo el vault | — |
| `app.workspace` | `file-open` | Se abre una nota en la zona principal | `file` o `null` |
| `app.workspace` | `active-leaf-change` | Cambia la pestaña activa (también al pulsar un panel) | `leaf` o `null` |
| `app.workspace` | `layout-change` | Se abre, cierra o mueve un panel | — |

![Al guardar una nota: la Vault escribe y emite modify; el MetadataCache la analiza y emite changed; tu vista se redibuja con el cache ya al día](../0-assets/03-de-guardar-a-redibujar.svg)

El orden importa: `modify` llega **antes** de que el cache esté al día. Si en `modify` llamas a `getFileCache`, lees el frontmatter viejo. Para datos del cache, `changed`.

## registerEvent: suscribirse y soltar

```ts
this.registerEvent(
  this.app.workspace.on("file-open", (file) => {
    console.log("abierta:", file?.path);
  }),
);
```

`on` devuelve una **referencia** al evento (`EventRef`). `registerEvent` la guarda en el plugin y, cuando lo desactivas, **suelta** la suscripción.

Sin `registerEvent`, la función sigue suscrita aunque el plugin esté desactivado. Cada vez que lo reactivas para probar un cambio, se suma otra: a la tercera recarga, cada `file-open` ejecuta tres versiones de tu código, dos de ellas viejas. Es una **fuga** (*leak*): memoria que no se libera y comportamiento que no entiendes. La misma familia: `registerDomEvent` para eventos del DOM (`click` en `document`) y `registerInterval` para `window.setInterval`.

La regla: **toda suscripción que hagas en `onload` pasa por un `register…`**.

## onLayoutReady: no confundir la carga con un cambio

Al abrir el vault, Obsidian lee cada archivo y emite `create` por cada uno. Un plugin que en `create` hace algo ("añadir frontmatter a toda nota nueva") lo haría con **todas** las notas en cada arranque. Se suscribe cuando el vault ya está listo:

```ts
this.app.workspace.onLayoutReady(() => {
  this.registerEvent(this.app.vault.on("create", (file) => { /* solo notas creadas de verdad */ }));
});
```

## debounce: una vez, no veinte

Mientras escribes, Obsidian guarda cada dos segundos y emite `changed` cada vez. Si tu reacción cuesta (recorrer el vault, redibujar), agrúpala:

```ts
import { debounce } from "obsidian";

const refresh = debounce(() => this.refreshPanels(), 300, true);
this.registerEvent(this.app.metadataCache.on("changed", () => refresh()));
```

`debounce(fn, 300, true)` devuelve una función que espera 300 ms sin llamadas antes de ejecutar `fn`; el `true` reinicia la espera con cada llamada. Veinte `changed` seguidos, un solo redibujado.

## Filtrar

Los eventos llegan por **todas** las notas. Compara rutas antes de trabajar:

```ts
this.app.metadataCache.on("changed", (file) => {
  if (file.path !== this.app.workspace.getActiveFile()?.path) return;
  // solo la nota activa
});
```

Compara `path`, no los objetos: dos `TFile` distintos en memoria pueden representar el mismo archivo en algunos momentos (por ejemplo, justo después de renombrar).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — El MetadataCache: lo que Obsidian ya sabe de cada nota](02-el-metadatacache.md) | [Teoría — Vistas: tu propio panel en el workspace](04-vistas.md) → |

[↑ Semana 17](../README.md)
