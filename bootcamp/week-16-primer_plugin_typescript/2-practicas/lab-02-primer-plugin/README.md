# Lab 02 — Tu primer plugin

⏱ Duración estimada: ~90 min

## Objetivo

Compilar un plugin mínimo con pnpm, TypeScript y esbuild, instalarlo en un vault, activarlo en Obsidian y ver su ciclo de vida (`onload`, `onunload`) en la consola. Cada paso lo compruebas en disco.

## Contexto

- Qué archivos forman un plugin y cuándo los lee Obsidian: [teoría 01](../../1-teoria/01-que-es-un-plugin.md). Para qué sirve cada herramienta: [teoría 03](../../1-teoria/03-del-codigo-al-plugin.md).
- `starter/` es el vault de astronomía (8 notas en `domain/`) con el código del plugin en `.obsidian/plugins/hello-vault/`: `manifest.json`, `package.json` **sin dependencias**, `pnpm-workspace.yaml`, `tsconfig.json`, `esbuild.config.mjs` y `src/main.ts`. Código y plugin compilado comparten carpeta ([teoría 01](../../1-teoria/01-que-es-un-plugin.md), *Dónde vive el código*).
- Trabajas sobre una **copia** llamada `trabajo/`, que git ignora. Los labs 03 y 04 parten del resultado de este.
- Dos sitios: el **laboratorio** (compila y comprueba) y **Obsidian** en tu equipo (carga el plugin). Los comandos del laboratorio se ejecutan desde la raíz del repositorio.

## Instrucciones

0. En la terminal de tu equipo, en la raíz del repositorio, entra al laboratorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   L=bootcamp/week-16-primer_plugin_typescript/2-practicas/lab-02-primer-plugin
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   ```
   (sin salida)

1. **Lee la tarjeta de identidad.**
   ```bash
   jq -c '{id, version, minAppVersion}' $P/manifest.json
   ```
   Salida:
   ```text
   {"id":"hello-vault","version":"0.1.0","minAppVersion":"1.15.0"}
   ```
   Abre `$P/src/main.ts` en tu editor: una clase que hereda de `Plugin` y escribe en la consola al cargar y al descargar.

2. **Instala las tres herramientas con versión exacta.**
   ```bash
   pnpm -C $P add -D --save-exact obsidian@1.14.4 typescript@5.9.3 esbuild@0.28.1
   ```
   Algo como (antes salen líneas de progreso):
   ```text
   devDependencies:
   + esbuild 0.28.1 (0.28.2 is available)
   + obsidian 1.14.4
   + typescript 5.9.3 (7.0.2 is available)

   Done in 1.5s using pnpm v11.28.12
   ```
   `is available` no es un error: el bootcamp fija versiones con 7 días o más y anteriores a la última. Comprueba qué quedó escrito:
   ```bash
   jq -c .devDependencies $P/package.json
   ls $P
   ```
   Salida:
   ```text
   {"esbuild":"0.28.1","obsidian":"1.14.4","typescript":"5.9.3"}
   esbuild.config.mjs  manifest.json  node_modules  package.json  pnpm-lock.yaml  pnpm-workspace.yaml  src  tsconfig.json
   ```
   Sin `^` delante: `--save-exact`. `pnpm-lock.yaml` es nuevo: fija también las dependencias de las dependencias.

3. **Compila.**
   ```bash
   pnpm -C $P build
   ```
   Salida:
   ```text
   $ tsc && node esbuild.config.mjs production
   ```
   Nada más: `tsc` no encontró errores y esbuild escribió en silencio. Mira qué escribió:
   ```bash
   ls $P/main.js
   grep -o 'require("obsidian")' $P/main.js
   ```
   Salida:
   ```text
   bootcamp/week-16-primer_plugin_typescript/2-practicas/lab-02-primer-plugin/trabajo/.obsidian/plugins/hello-vault/main.js
   require("obsidian")
   ```
   El plugin ya está **instalado**: carpeta con su id en `.obsidian/plugins/`, con `manifest.json` y `main.js`. `obsidian` no está dentro de `main.js`: se pide con `require` y lo pondrá la app.

4. **Míralo desde fuera, sin Obsidian.** El harness del bootcamp carga `main.js` con un Obsidian falso, llama a `onload()` y a `onunload()` y cuenta lo que registró:
   ```bash
   node scripts/plugin-harness.cjs $P $L/trabajo info
   ```
   Salida:
   ```text
   hello-vault: onload
   hello-vault: onunload
   {"id":"hello-vault","commands":[],"ribbon":[],"settingTabs":0,"settings":[],"settingsData":null,"notices":[]}
   ```
   Las dos primeras líneas son tus `console.log`. El JSON dice que aún no registra nada: ni comandos ni ajustes. Lo arreglas en los labs 03 y 04.

5. **Actívalo en Obsidian.** **Manage vaults…** → **Open folder as vault** → la carpeta `trabajo` de este lab (`bootcamp/week-16-primer_plugin_typescript/2-practicas/lab-02-primer-plugin/trabajo`). Después: **Settings → Community plugins**. Si ves **Turn on community plugins**, púlsalo. En **Installed plugins** pulsa el icono de recargar: aparece **Hello Vault**. Activa su interruptor. Comprueba en el laboratorio:
   ```bash
   jq -c . $L/trabajo/.obsidian/community-plugins.json
   ```
   Salida:
   ```text
   ["hello-vault"]
   ```

6. **El ciclo de vida en la consola.** En Obsidian, `Ctrl+Shift+I` (`Cmd+Option+I` en macOS) → pestaña **Console**. Desactiva y vuelve a activar **Hello Vault** en **Settings → Community plugins**. Verás, entre otros mensajes de Obsidian:
   ```text
   hello-vault: onunload
   hello-vault: onload
   ```
   Escribe `hello` en el filtro de la consola para ver solo los tuyos.

7. **Cambia el código y recárgalo.** En `$P/src/main.ts`, importa `Notice` y muestra un aviso al cargar:
   ```ts
   import { Notice, Plugin } from "obsidian";
   ```
   y dentro de `onload()`, debajo del `console.log`:
   ```ts
   new Notice("Hello Vault loaded");
   ```
   Compila con `pnpm -C $P build` (misma salida que en el paso 3). En Obsidian, desactiva y activa el plugin: arriba a la derecha aparece **Hello Vault loaded**. Obsidian solo lee `main.js` al activar el plugin; compilar no basta.

8. **El modo vigilante.** En el laboratorio:
   ```bash
   pnpm -C $P dev
   ```
   Salida:
   ```text
   $ node esbuild.config.mjs
   [watch] build finished, watching for changes...
   ```
   La terminal queda ocupada. Cambia el texto del aviso a `"Hello Vault is ready"` y guarda: aparecen `[watch] build started (change: "src/main.ts")` y `[watch] build finished`. En Obsidian, `Ctrl+P` → **Reload app without saving**: el aviso nuevo. Para el vigilante con `Ctrl+C`. `pnpm dev` no pasa por `tsc`: antes de dar algo por terminado, `pnpm -C $P build`. Si en tu sistema el vigilante no detecta el cambio, usa `build` cada vez.

9. **Rompe external.** En `$P/esbuild.config.mjs`, borra `"obsidian", ` de la lista `external` y compila:
   ```bash
   pnpm -C $P build
   ```
   Salida (las primeras líneas):
   ```text
   $ tsc && node esbuild.config.mjs production
   ✘ [ERROR] Could not resolve "obsidian"

       src/main.ts:1:31:
         1 │ import { Notice, Plugin } from "obsidian";
   ```
   El paquete `obsidian` solo trae tipos: esbuild no encuentra código que meter en `main.js`. Vuelve a poner `"obsidian", ` al principio de la lista y compila otra vez sin errores.

10. **Por qué el código vive en `.obsidian/`.** Cuenta los archivos Markdown que trajo pnpm y las notas que ve el vault:
    ```bash
    find $P/node_modules -name '*.md' | wc -l
    vaultcheck notes $L/trabajo
    ```
    Salida:
    ```text
    22
    12
    ```
    Esos README y CHANGELOG de los paquetes serían notas para Obsidian si `node_modules/` estuviera en una carpeta visible: Obsidian indexa todo el vault, incluso lo que pones en **Excluded files**. Dentro de `.obsidian/`, como cualquier carpeta que empieza por punto, no los ve: `vaultcheck` (que lee el vault como Obsidian) sigue contando 12 notas.

11. **Para qué sirve cada cosa.** Escribe en `$L/trabajo/inbox/Mi primer plugin.md` (desde Obsidian) una frase por pregunta: ¿qué archivo lee Obsidian para saber que el plugin está activado y cuál para saber su versión? ¿Por qué compilar no basta para ver el cambio? ¿Qué pasaría si `main.js` fuera a git?

## Criterios de éxito

- [ ] `package.json` tiene las tres dependencias sin `^` y existe `pnpm-lock.yaml` (paso 2).
- [ ] `.obsidian/plugins/hello-vault/` tiene `main.js` y `manifest.json`, y `main.js` hace `require("obsidian")` (paso 3).
- [ ] `community-plugins.json` es `["hello-vault"]` (paso 5).
- [ ] La consola de Obsidian muestra `onunload` y `onload` al desactivar y activar (paso 6).
- [ ] El aviso aparece al activar el plugin y cambia tras recompilar y recargar (pasos 7 y 8).
- [ ] Viste el error `Could not resolve "obsidian"` y el plugin vuelve a compilar (paso 9).
- [ ] `vaultcheck notes` cuenta 12 notas aunque `node_modules/` tenga archivos Markdown (paso 10).
- [ ] `inbox/Mi primer plugin.md` responde las tres preguntas (paso 11).

## Si algo falla

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| **Hello Vault** no aparece en **Installed plugins** | Obsidian no ha vuelto a mirar la carpeta | Icono de recargar de **Installed plugins**; si sigue sin salir, comprueba que existen `$P/main.js` y `$P/manifest.json` |
| `ERR_PNPM_IGNORED_BUILDS` | Falta `pnpm-workspace.yaml` | Cópialo de nuevo desde `starter/.obsidian/plugins/hello-vault/` |
| El aviso no cambia | Obsidian sigue con el `main.js` anterior | Desactiva y activa el plugin, o **Reload app without saving** |
| No ves nada en **Console** | El filtro oculta los mensajes o la pestaña no es **Console** | Borra el filtro y escribe `hello` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — TypeScript mínimo](../lab-01-typescript-minimo/README.md) | [Lab 03 — Comandos, avisos e iconos](../lab-03-comandos/README.md) → |

[↑ Semana 16](../../README.md)
