# CI, release y publicación

Tienes lint, tests y build. Falta que se ejecuten **siempre**, no solo cuando te acuerdas, y que la release salga de un proceso que no depende de tu equipo. Eso es **integración continua** (CI): un servidor que, en cada push, clona tu repositorio limpio y ejecuta las comprobaciones.

## Por qué un clon limpio

Tu carpeta tiene cosas que el repositorio no: archivos sin `git add`, un `node_modules` de hace un mes, un `main.js` viejo. "En mi equipo funciona" suele significar "funciona con algo que no está en git". El runner de GitHub Actions empieza de cero: `checkout`, `pnpm install --frozen-lockfile` y los comandos. Si olvidaste un archivo en el commit, la CI falla; tú no lo habrías visto.

## El flujo del plugin

![Un push o un pull request ejecuta el job check (install, lint, test, build); una etiqueta ejecuta check y, si pasa, el job release crea la release de GitHub con main.js y manifest.json](../0-assets/03-flujo-ci-release.svg)

Un solo archivo, `.github/workflows/plugin.yml`, con dos jobs:

- **check**, en cada push a `main`, en cada pull request y en cada etiqueta: instala con el lockfile, `pnpm lint`, `pnpm test` y `pnpm build`. Cualquier paso que termina con código distinto de 0 detiene el job y lo marca en rojo.
- **release**, solo si el push es una etiqueta (`if: startsWith(github.ref, 'refs/tags/')`) y solo **después** de que `check` pase (`needs: check`). Compila, comprueba que la etiqueta coincide con `manifest.json` y crea la release con `gh release create`, adjuntando `main.js` y `manifest.json`.

Sin `needs`, los dos jobs corren a la vez: la release se publicaría aunque los tests fallen.

Como el plugin vive en `.obsidian/plugins/vault-companion/` y no en la raíz, `defaults.run.working-directory` hace que cada `run` se ejecute en esa carpeta.

## Permisos mínimos

Cada job recibe un token, `GITHUB_TOKEN`, con los permisos que declares. Crear una release necesita `contents: write`; leer el código, solo `contents: read`. La regla es la de la semana 14:

```yaml
permissions:
  contents: read        # todo el flujo, por defecto

jobs:
  release:
    permissions:
      contents: write   # solo este job
```

`permissions: write-all` daría a cualquier paso (incluida una acción de terceros comprometida) permiso para cambiar tu repositorio. Y las acciones van con versión exacta (`actions/checkout@v6.1.0`), nunca `@main` ni `@v6`: una etiqueta móvil puede apuntar mañana a otro código.

## Publicar en el directorio de la comunidad

La primera vez, el plugin entra en el directorio desde [community.obsidian.md](https://community.obsidian.md): inicias sesión con tu cuenta de Obsidian, enlazas GitHub y añades el repositorio. Requisitos:

- Un repositorio **propio del plugin**, con `manifest.json`, `README.md` y `LICENSE` en la raíz. El tuyo vive dentro del vault: para publicarlo de verdad lo moverías a su propio repositorio, con el mismo flujo.
- Una release cuya etiqueta coincide con `version`, con `main.js` y `manifest.json` adjuntos.
- Cumplir las [Plugin guidelines](https://docs.obsidian.md/Plugins/Releasing/Plugin+guidelines) y las políticas de desarrollador: la revisión automática pasa el mismo `eslint-plugin-obsidianmd` que ya usas.

Después solo publicas releases nuevas: Obsidian las encuentra en tu repositorio. La guía oficial recomienda además una **atestación de procedencia** (`actions/attest`): una firma que demuestra que `main.js` salió de ese flujo y de ese commit.

## Probar antes de publicar: BRAT

Obsidian no tiene releases beta. El plugin de la comunidad **BRAT** (Beta Reviewer's Auto-update Tool) instala un plugin directamente desde un repositorio de GitHub y lo actualiza con cada release nueva. Es lo que usan los autores para que otras personas prueben una versión antes de enviarla al directorio.

## El flujo completo

1. Cambias código con su test; `pnpm lint`, `pnpm test` y `pnpm build` en tu equipo.
2. Commit y push: la CI repite lo mismo en limpio.
3. `pnpm version` sube la versión, crea el commit y la etiqueta.
4. `git push origin main 1.0.0`: la CI comprueba y publica la release.

[Lab 04](../2-practicas/lab-04-ci-y-release/README.md): escribes el flujo de `hello-vault`, reproduces la CI en un clon limpio y preparas una release. [Lab 05](../2-practicas/lab-05-depurar-una-release/README.md): cinco errores de una release, dos de seguridad.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Versiones, manifest y versions.json](03-versiones-y-manifest.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 19](../README.md)
