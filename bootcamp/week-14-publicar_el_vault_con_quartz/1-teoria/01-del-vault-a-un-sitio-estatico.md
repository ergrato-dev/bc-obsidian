# Del vault a un sitio estático

Tu vault es una carpeta de archivos. Un **sitio estático** también: páginas HTML ya escritas que cualquier servidor entrega tal cual, sin base de datos ni programa corriendo detrás. **Quartz** es el programa que convierte una en otra: lee tus notas, resuelve tus `[[enlaces]]` y deja una carpeta de HTML lista para subir a donde quieras. Esta semana publicas el vault de la semana 13.

## Por qué un sitio estático

- **Es local-first.** El sitio se genera en tu equipo; puedes abrirlo desde la terminal y comprobarlo con `curl`, `grep` y `jq` antes de que lo vea nadie.
- **Es barato y duradero.** Una carpeta de HTML se aloja gratis (GitHub Pages) o en cualquier servidor, y sigue funcionando aunque Quartz desaparezca.
- **Es reproducible.** Mismo vault, misma versión de Quartz y misma configuración dan el mismo sitio.

Obsidian tiene su propio servicio, **Obsidian Publish**, de pago. Aquí solo lo conoces en teoría: los labs usan Quartz, que es libre.

| | Obsidian Publish | Quartz |
|---|---|---|
| Coste | De pago, por sitio | Libre; el alojamiento puede ser gratis |
| Dónde se compila | En los servidores de Obsidian | En tu equipo o en CI |
| Qué publicas | Las notas que marcas en la interfaz | Lo que decide tu configuración |
| Plugins de la comunidad | No se ejecutan | No se ejecutan (lo ves en la lección 4) |

## Qué hace Quartz con tus archivos

![Pipeline de Quartz: vault, filtros, transformadores, emisores y sitio](../0-assets/01-del-vault-al-sitio.svg)

Quartz trabaja en cuatro pasos, y cada uno es un conjunto de **plugins**:

1. **Filtros.** Deciden qué archivos siguen adelante. Lo que un filtro descarta no se convierte ni se indexa. Es el paso más importante para tu privacidad y tiene lección propia (la 3).
2. **Transformadores.** Entienden la sintaxis de Obsidian: frontmatter, enlaces, callouts, etiquetas, alias.
3. **Emisores.** Escriben la salida: una página `.html` por nota, el índice de búsqueda, el `sitemap.xml`, el RSS y la página 404.
4. **Salida.** Una carpeta (en los labs, `sitio/`) con todo lo que hay que subir.

Los pasos no los programas tú: se activan o desactivan en un archivo de configuración, `quartz.config.yaml`.

## Lo que verás en la carpeta de salida

```text
sitio/
├── index.html            ← la portada (viene de una nota con permalink: index)
├── domain/jupiter.html   ← una página por nota, sin la carpeta ni la extensión .md en la dirección
├── static/contentIndex.json   ← texto de todas las páginas, para la búsqueda
├── sitemap.xml · index.xml    ← mapa del sitio y RSS
└── 404.html
```

Dos cosas conviene saber desde ya:

- **Las direcciones salen del nombre del archivo**, en minúsculas y con guiones: `domain/Júpiter.md` es `/domain/jupiter` si activas `stripDiacritics`, o `/domain/júpiter` si no.
- **La búsqueda es un archivo público.** `contentIndex.json` contiene el texto de las páginas publicadas. Si una nota se cuela en el sitio, también se cuela ahí.

## Versiones y herramientas

Quartz va en la versión **5.3.1** (etiqueta `v5.3.1`, commit comprobado por el script). Necesita Node 22.22 o superior; el laboratorio trae **Node 24.22.3** y **pnpm 11.28.12**, ambos con hash comprobado al construir la imagen. Las versiones y sus fechas están en `docs/stack-versions.md`.

```bash
./scripts/quartz.sh setup
```

Ese comando clona Quartz, comprueba el commit e instala sus dependencias con pnpm a partir de un lockfile fijado. Lo usarás en el lab 1.

## Comprueba lo que has entendido

- ¿Qué diferencia hay entre un filtro y un transformador?
- ¿Por qué `contentIndex.json` importa para la privacidad?
- ¿Qué parte del proceso corre en tu equipo con Quartz y en los servidores de Obsidian con Publish?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 14 — Publicar el vault con Quartz](../README.md) | [Teoría — Instalar y configurar Quartz](02-instalar-y-configurar-quartz.md) → |

[↑ Semana 14](../README.md)
