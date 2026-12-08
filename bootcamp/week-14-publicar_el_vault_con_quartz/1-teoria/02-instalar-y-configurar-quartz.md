# Instalar y configurar Quartz

Instalar Quartz bien significa que dentro de seis meses, o en el equipo de otra persona, salga **el mismo sitio**. Configurarlo bien significa saber qué cambia respecto a lo que Quartz hace por defecto, porque algunos valores por defecto no los elegirías tú.

## Instalación reproducible

La documentación oficial propone `npx quartz create` y `npm`. Este bootcamp no usa npm, y además `quartz create` ejecuta npm por dentro y modifica los archivos del proyecto. Por eso `scripts/quartz.sh` hace tres cosas más simples:

1. **Clona la etiqueta** `v5.3.1` y comprueba que su commit es `5a740b3a…`. Si alguien moviera la etiqueta a otro código, el script se detiene.
2. **Copia el lockfile** `lab/quartz/pnpm-lock.yaml`, que fija la versión exacta de cada dependencia (y su hash).
3. **Instala con** `pnpm install --frozen-lockfile`, que falla si el lockfile no coincide en vez de elegir versiones por su cuenta.

Hay un archivo más, `pnpm-workspace.yaml`. Dos dependencias traen scripts de instalación (`esbuild` y `@parcel/watcher`); pnpm no los ejecuta sin permiso y termina con error. Ninguno hace falta, así que el archivo los declara **ignorados a propósito**.

## El archivo de configuración

Quartz se configura en un YAML con dos bloques que importan:

```yaml
extends: default
configuration:
  pageTitle: Astronomía observacional
  baseUrl: usuario.github.io/astronomia
plugins:
  - source: "@quartz-community/explicit-publish"
    enabled: true
```

- `extends: default` significa «parte de la configuración por defecto y aplícame solo estas diferencias». Sin él tendrías que copiar unas 270 líneas. Es una función marcada como experimental en 5.3.1, por eso los labs fijan la versión.
- `configuration` son los ajustes del sitio. `plugins` activa, desactiva y configura cada pieza de la lección anterior.
- En los labs el archivo vive en `publish/quartz.config.yaml`, dentro del vault, y se pasa con `--config`. Así viaja con el vault y entra en git.

## Los ajustes que sí tocas

| Clave | Qué hace | Valor por defecto que debes cambiar |
|---|---|---|
| `pageTitle`, `pageTitleSuffix` | Título del sitio y sufijo de cada pestaña | `Quartz 5` |
| `locale` | Idioma y formato de fechas | `en-US` |
| `baseUrl` | Dirección pública, **sin** `https://` ni barra final; si el sitio vive en una subcarpeta, con ella | `quartz.jzhao.xyz` |
| `analytics` | Servicio de estadísticas de visitas | **Plausible activado** |
| `fonts.fontOrigin` y `theme.cdnCaching` | De dónde salen las fuentes | **Google Fonts**, desde el navegador de cada visita |
| `slugs.stripDiacritics` | Quita acentos de las direcciones | Desactivado |
| `ignorePatterns` | Archivos y carpetas que Quartz ignora | `private`, `templates`, `.obsidian` |

Los tres valores en negrita son los que más sorprenden: sin tocarlos, tu sitio **mide a sus visitas** con un servicio de terceros y **carga fuentes desde Google**, lo que le cuenta a Google quién visita tu sitio. Se desactivan con `analytics: null` y con `fontOrigin: selfHosted` más `cdnCaching: false` (Quartz descarga las fuentes al compilar y las sirve él mismo).

Una trampa más: `ignorePatterns` **reemplaza** la lista por defecto, no la amplía. Si añades `journal`, repite `private`, `templates` y `.obsidian`.

## Dos reglas de Quartz que debes conocer

- **La portada es `index`.** Quartz busca la nota `index`, y tu portada se llama `Home`. Se arregla con una property: `permalink: index` publica esa nota en la raíz. Sin ella, la dirección `/` da 404.
- **Quartz respeta los `.gitignore`**, también los de las carpetas por encima del vault. Un vault dentro de una carpeta que el repositorio ignora compila con 0 notas, por eso `quartz.sh` compila una copia fuera del repositorio.

## Plugins: orden y layout

Cada plugin tiene `source` (su nombre), `enabled`, a veces `options` y, si pinta algo en la página, `layout` (en qué columna y con qué prioridad). Los de la configuración por defecto son paquetes de npm que ya instaló pnpm; no se descarga nada más al compilar. Activar o apagar uno es cambiar `enabled`. Por ejemplo, para quitar el grafo bastaría `enabled: false` en `@quartz-community/graph`.

## Comprueba lo que has entendido

- ¿Por qué `--frozen-lockfile` y no un `pnpm install` normal?
- ¿Qué dos cosas hace un sitio con la configuración por defecto que quizá no quieras?
- ¿Qué pasa con `private` si escribes `ignorePatterns: [journal]`?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Del vault a un sitio estático](01-del-vault-a-un-sitio-estatico.md) | [Teoría — Qué se publica y qué no](03-que-se-publica-y-que-no.md) → |

[↑ Semana 14](../README.md)
