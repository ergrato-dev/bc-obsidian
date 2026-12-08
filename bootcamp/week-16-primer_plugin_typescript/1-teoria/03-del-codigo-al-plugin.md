# Del código al plugin: pnpm, TypeScript y esbuild

Obsidian quiere un `main.js`. Tú tienes `src/main.ts` y `src/settings.ts`. Entre los dos hay tres herramientas, todas dentro del laboratorio: **pnpm** trae las dependencias, **TypeScript** comprueba los tipos y **esbuild** empaqueta. Esta teoría explica cada archivo de `.obsidian/plugins/vault-companion/`, donde viven a la vez el código y el plugin compilado.

![De src/main.ts a main.js en la misma carpeta del plugin: pnpm instala, tsc comprueba, esbuild empaqueta dejando fuera obsidian](../0-assets/02-del-codigo-al-plugin.svg)

## pnpm y package.json

`package.json` describe el proyecto: nombre, scripts y dependencias.

```json
{
  "scripts": {
    "build": "tsc && node esbuild.config.mjs production",
    "dev": "node esbuild.config.mjs"
  },
  "devDependencies": {
    "esbuild": "0.28.1",
    "obsidian": "1.14.4",
    "typescript": "5.9.3"
  }
}
```

- **`devDependencies`**: herramientas para **construir** el plugin. Ninguna viaja dentro de `main.js` (salvo el código que importes de ellas). Las tres van con versión exacta, sin `^` ni `~`: `pnpm add -D --save-exact paquete@versión` las escribe así.
- **`pnpm-lock.yaml`**: el **lockfile**. Fija también las dependencias de tus dependencias (el paquete `obsidian` trae `moment`, por ejemplo) con su hash. `pnpm install --frozen-lockfile` instala exactamente eso o falla: así el autograding y tu compañero compilan con lo mismo que tú. Va a git; `node_modules/` no.
- **`pnpm-workspace.yaml`**: la configuración de pnpm del proyecto. `allowBuilds: esbuild: false` dice que el script de instalación de esbuild (que solo comprueba su binario) no hace falta; sin esa línea, pnpm 11 se detiene con `ERR_PNPM_IGNORED_BUILDS`.
- **`pnpm build`** ejecuta el script `build`; **`pnpm dev`**, el `dev`.

En el laboratorio, pnpm solo acepta versiones con 7 días o más publicadas (`minimumReleaseAge`), la misma regla de `docs/stack-versions.md`.

## El paquete obsidian: solo tipos

El paquete `obsidian` **no contiene la app**: contiene `obsidian.d.ts`, la descripción en TypeScript de todo lo que Obsidian ofrece a un plugin (`Plugin`, `Notice`, `Setting`, `TFile`…). Sirve para que `tsc` y tu editor sepan qué existe y qué tipos recibe cada función. El código real lo pone Obsidian cuando carga tu plugin.

Sus versiones siguen las de Obsidian. El bootcamp fija **1.14.4** porque la siguiente, 1.16.0, tiene menos de 7 días: tu plugin usa solo API que ya existía en la 1.14, y `minAppVersion: "1.15.0"` en `manifest.json` dice a Obsidian que no lo cargue en versiones anteriores a la del bootcamp.

## TypeScript y tsconfig.json

`tsconfig.json` le dice a `tsc` cómo comprobar:

| Opción | Para qué |
|---|---|
| `"strict": true` | Activa todas las comprobaciones estrictas. La más útil: un valor que puede ser `null` (como la nota activa) no se usa sin comprobarlo antes |
| `"noEmit": true` | `tsc` solo comprueba; el JavaScript lo genera esbuild |
| `"module": "ESNext"`, `"moduleResolution": "bundler"` | Imports como los entiende esbuild: `"./settings"` sin extensión |
| `"lib": ["ES2022", "DOM"]` | Qué existe en el entorno: JavaScript moderno y el navegador (Obsidian es una app web dentro de Electron) |
| `"skipLibCheck": true` | No revisa los `.d.ts` de los paquetes, solo tu código |

¿Por qué TypeScript **5.9.3** y no la 6? En TypeScript 6, `esModuleInterop` pasa a estar siempre activo y, con él, `moment()` tal como lo declara `obsidian.d.ts` deja de ser invocable: `error TS2349: This expression is not callable`. Es un buen recordatorio de por qué se fijan versiones: actualizar una herramienta puede romper código que no cambió.

## esbuild: un solo main.js

Obsidian carga **un archivo**. Tu código está repartido en módulos, así que esbuild los **empaqueta** (*bundle*): sigue cada `import`, junta todo en `main.js` y borra los tipos. `esbuild.config.mjs` (JavaScript que ejecuta Node) lo configura:

```js
const context = await esbuild.context({
  entryPoints: ["src/main.ts"],
  bundle: true,
  format: "cjs",
  target: "es2022",
  external: ["obsidian", "electron", "@codemirror/*", "@lezer/*"],
  outfile: "main.js",
});
```

- **`format: "cjs"`**: CommonJS, el formato con `require()` y `module.exports` que espera Obsidian.
- **`external`**: lo que **no** se empaqueta porque lo pone Obsidian. Si quitas `"obsidian"`, esbuild intenta meter el paquete dentro de `main.js`, no encuentra código (solo hay tipos) y falla con `Could not resolve "obsidian"`. En `main.js` queda un `require("obsidian")` que Obsidian resuelve al cargar.
- **`outfile`**: `main.js` en la misma carpeta, junto a `manifest.json`: el plugin queda instalado al compilar.

Con `production`, esbuild compila una vez y **minifica** (quita espacios, acorta nombres). Sin él, `pnpm dev` queda **vigilando**: cada vez que guardas un `.ts`, recompila en milisegundos y deja un *source map* para que los errores de la consola señalen tu línea de TypeScript. `pnpm dev` no pasa por `tsc`: mira los errores de tipos en tu editor o con `pnpm build` antes de cada commit.

## Ver el cambio en Obsidian

Obsidian lee `main.js` al **activar** el plugin. Tras recompilar, desactiva y activa su interruptor en **Settings → Community plugins**, o ejecuta **Reload app without saving** desde la paleta (`Ctrl+P`, `Cmd+P` en macOS). Si la carpeta del plugin es nueva, pulsa el icono de recargar de **Installed plugins** para que aparezca en la lista.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — JavaScript y TypeScript mínimos](02-javascript-y-typescript-minimos.md) | [Teoría — Comandos, avisos e iconos](04-comandos-y-la-interfaz.md) → |

[↑ Semana 16](../README.md)
