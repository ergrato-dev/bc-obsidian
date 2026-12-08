# El MetadataCache: lo que Obsidian ya sabe de cada nota

Para saber qué tags tiene una nota podrías leer el texto y buscar `#` con una expresión regular. Te equivocarías con los `#` de los encabezados, de los bloques de código y de las URLs. Obsidian ya hizo ese trabajo: al abrir el vault analiza cada nota y guarda el resultado en **`this.app.metadataCache`**. Es lo que usan el panel de backlinks, el grafo, Bases y Dataview.

## getFileCache

```ts
const cache = this.app.metadataCache.getFileCache(file);
```

Devuelve un objeto **`CachedMetadata`**, o `null` si Obsidian aún no ha analizado esa nota (recién creada, o el vault todavía cargando). Cada clave aparece **solo si la nota tiene algo de ese tipo**:

| Clave | Contiene | Ejemplo |
|---|---|---|
| `frontmatter` | Las properties, como objeto | `{ type: "object", status: "draft" }` |
| `tags` | Tags **del texto**, con `#` | `[{ tag: "#observacion" }]` |
| `links` | Enlaces del texto | `[{ link: "Luna", original: "[[Luna]]" }]` |
| `embeds` | Embebidos `![[...]]` | `[{ link: "luna-llena.png" }]` |
| `frontmatterLinks` | Enlaces escritos en properties | `[{ key: "related", link: "Luna" }]` |
| `headings` | Encabezados con su nivel | `[{ heading: "Qué buscar", level: 2 }]` |

Cada elemento trae además `position`: línea y columna donde está. La salida de `vaultcheck cache` (labs 02 y 05) imita estas claves sin `position`.

Por eso el código defensivo usa `?.` (encadenamiento opcional: si lo de la izquierda es `null` o `undefined`, el resultado es `undefined` en vez de un error) y `??` (valor alternativo):

```ts
const status = cache?.frontmatter?.status;      // undefined si no hay cache, frontmatter o status
const headings = cache?.headings ?? [];         // [] en una nota sin encabezados
```

Sin ellos, la primera nota sin frontmatter rompe tu plugin con `Cannot read properties of undefined`.

## Todos los tags

Los tags de la property `tags` están en `frontmatter.tags` (sin `#`); los del texto, en `tags` (con `#`). **`getAllTags(cache)`** junta los dos, todos con `#`:

```ts
import { getAllTags } from "obsidian";
const tags = getAllTags(cache) ?? [];   // ["#type/object", "#observacion", ...]
```

Puede repetir un tag que esté en los dos sitios: si necesitas cada uno una vez, `new Set(tags)`.

## El mapa de enlaces

Además del cache por nota, el MetadataCache mantiene el **grafo** del vault en dos objetos:

![resolvedLinks es un mapa de origen a destinos con el número de enlaces; los backlinks de una nota se obtienen recorriéndolo al revés](../0-assets/02-resolved-links.svg)

```ts
const { resolvedLinks, unresolvedLinks } = this.app.metadataCache;
resolvedLinks["domain/Júpiter.md"];
// { "domain/Binoculares 10x50.md": 1, "domain/Telescopio refractor.md": 1 }
```

- **`resolvedLinks[origen][destino]`**: cuántas veces `origen` enlaza a `destino`. Las claves son **rutas completas**: Obsidian ya resolvió `[[Júpiter]]` al archivo concreto.
- **`unresolvedLinks[origen][texto]`**: enlaces que no llevan a ningún archivo, con el texto tal cual (`"Nota que no existe"`).

Los **backlinks** no se guardan en ningún sitio: se calculan recorriendo el mapa entero y quedándose con los orígenes que tienen a esta nota entre sus destinos:

```ts
const backlinks = Object.entries(resolvedLinks)
  .filter(([source, targets]) => source !== file.path && targets[file.path])
  .map(([source]) => source);
```

`Object.entries` convierte el objeto en una lista de pares `[clave, valor]`; `filter` y `map` son los de la semana 16. El panel **Backlinks** de Obsidian hace lo mismo.

## Resolver un enlace

Si tienes el texto de un enlace y quieres el archivo:

```ts
const dest = this.app.metadataCache.getFirstLinkpathDest("Luna", file.path); // TFile | null
```

El segundo argumento es la nota desde la que se enlaza: con dos notas llamadas igual, Obsidian prefiere la más cercana.

## El cache se queda atrás un instante

Cuando guardas una nota, Obsidian escribe el archivo y **después** la vuelve a analizar. Durante unos milisegundos, `getFileCache` devuelve los datos viejos. Si tu plugin reacciona a un cambio, escucha el evento del MetadataCache (`changed`), no el de la Vault (`modify`): [teoría 03](03-eventos.md).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — La Vault API: archivos como objetos](01-la-vault-api.md) | [Teoría — Reaccionar a cambios: eventos](03-eventos.md) → |

[↑ Semana 17](../README.md)
