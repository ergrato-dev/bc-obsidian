# Versiones, manifest y versions.json

Publicar un plugin es prometer algo: que quien lo instale reciba un `main.js` que funciona con su Obsidian, y que cuando salga otro sepa qué cambió. Esa promesa vive en tres archivos y en una etiqueta de git.

## manifest.json

Es lo primero que Obsidian lee de un plugin. Los campos que importan al publicar:

| Campo | Regla |
|---|---|
| `id` | Único en todo el directorio, minúsculas y guiones, sin `obsidian` y sin terminar en `plugin`. Igual al nombre de la carpeta. **No cambia nunca**: es la carpeta y la clave de los datos de quien lo usa |
| `name` | Corto, en inglés, sin "Obsidian" ni "Plugin" |
| `version` | `x.y.z`, sin `v` |
| `minAppVersion` | La versión de Obsidian más antigua con la que funciona |
| `description` | Una frase sobre qué hace, sin "Obsidian" |
| `author` | Obligatorio |
| `isDesktopOnly` | `true` si usas Node o Electron (`fs`, `path`): en el móvil no existen |

El lint revisa parte de estas reglas (`validate-manifest`), no todas: en el lab 03 verás que un `id` con `obsidian` o una `version` como `v0.1.1` pasan el lint. Por eso compruebas lo demás con `jq`.

## Versionado semántico

`MAYOR.MENOR.PARCHE`. Cada número dice algo a quien actualiza:

| Cambio | Sube | Ejemplo |
|---|---|---|
| Arreglo sin cambios visibles en el uso | parche | `0.1.0` → `0.1.1`: Toggle task acepta `[X]` |
| Algo nuevo que no rompe lo anterior | menor | `0.1.1` → `0.2.0`: un comando nuevo |
| Algo que obliga a cambiar cómo se usa | mayor | `1.4.2` → `2.0.0`: cambia el formato de los ajustes |

Al subir uno se ponen a cero los de la derecha. Mientras la mayor es `0`, el plugin está en desarrollo y todo puede cambiar; `1.0.0` es la primera versión que prometes estable.

## Cómo encuentra Obsidian tu versión

![Obsidian busca el plugin en el directorio, lee manifest.json de la rama principal del repositorio y versions.json si la app es antigua, y descarga main.js y manifest.json de la release de GitHub cuya etiqueta es igual a version](../0-assets/02-como-obsidian-instala.svg)

1. El directorio de la comunidad guarda el repositorio de GitHub de cada plugin.
2. Obsidian lee `manifest.json` de la **rama principal** de ese repositorio para saber la versión actual.
3. Si tu Obsidian es más antiguo que `minAppVersion`, consulta `versions.json` (versión del plugin → `minAppVersion`) y elige la versión más reciente que sí funciona con él.
4. Descarga `main.js`, `manifest.json` y `styles.css` (si existe) de la **release de GitHub cuya etiqueta es exactamente esa versión**: `1.0.0`, no `v1.0.0`.

Si la etiqueta, el manifest y la release no coinciden, Obsidian no encuentra los archivos y la instalación falla.

`versions.json` solo es imprescindible cuando cambias `minAppVersion`. La plantilla oficial de plugins, y este bootcamp, añaden cada versión al publicarla: así el archivo es también un historial y una comprobación sencilla (`versions.json[version] == minAppVersion`).

## Tres archivos, un número

La versión aparece en `package.json`, `manifest.json` y `versions.json`, y además en la etiqueta. Editarla a mano en cuatro sitios es la forma segura de equivocarse. La plantilla oficial lo resuelve así:

- `package.json` es la fuente: `pnpm version patch` (o `minor`, `major`) la sube.
- El script `"version"` de `package.json` se ejecuta justo después y llama a `version-bump.mjs`, que copia la versión a `manifest.json` y la añade a `versions.json`.
- `pnpm version` crea el commit y la etiqueta. Con `--tag-version-prefix=""` la etiqueta es `0.2.0`, sin la `v` que pone por defecto.

```bash
pnpm version minor --tag-version-prefix="" --message "chore: versión %s"
```

## Etiquetas de git

Una **etiqueta** es un nombre fijo para un commit. Las ramas avanzan; las etiquetas no. `git tag -a 1.0.0 -m "…"` crea una etiqueta *anotada* (con autor, fecha y mensaje), la que recomiendan Obsidian y GitHub para releases. `git show 1.0.0:ruta/manifest.json` muestra el archivo tal como estaba en esa etiqueta: así compruebas que lo publicado dice lo que crees.

Las etiquetas no se suben con `git push` a secas: se suben con `git push origin 1.0.0` (o `--tags`).

[Lab 03](../2-practicas/lab-03-versiones-y-manifest/README.md): rompes el manifest a propósito, creas `versions.json` y publicas dos versiones con `pnpm version`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Lint y las reglas de Obsidian](02-lint-y-reglas-de-obsidian.md) | [Teoría — CI, release y publicación](04-ci-y-release.md) → |

[↑ Semana 19](../README.md)
