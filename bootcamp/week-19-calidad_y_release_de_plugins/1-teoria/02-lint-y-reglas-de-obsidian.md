# Lint y las reglas de Obsidian

`tsc` comprueba que los tipos encajan. No te dice que dejaste un `console.log`, que una promesa queda sin esperar o que escribes texto de una nota en `innerHTML`. Eso lo encuentra un **linter**: un programa que lee tu código sin ejecutarlo y lo compara con una lista de reglas.

## ESLint y eslint-plugin-obsidianmd

**ESLint** es el linter de JavaScript y TypeScript. Por sí solo trae reglas generales; las específicas llegan con plugins de ESLint:

| Paquete | Qué aporta |
|---|---|
| `eslint` | El programa y las reglas básicas de JavaScript |
| `typescript-eslint` | Que ESLint entienda TypeScript, y reglas que usan los tipos (`no-floating-promises`, `no-unsafe-assignment`) |
| `eslint-plugin-obsidianmd` | Las reglas del equipo de Obsidian, las mismas que aplica la revisión automática del directorio de plugins |

`eslint-plugin-obsidianmd` trae una configuración `recommended` que ya incluye las otras dos. Tu `eslint.config.mjs` solo la activa, dice qué archivos ignorar y le da a ESLint el proyecto de TypeScript para las reglas que necesitan tipos:

```js
import { defineConfig, globalIgnores } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";

export default defineConfig([
  globalIgnores(["node_modules", "main.js", "esbuild.config.mjs"]),
  ...obsidianmd.configs.recommended,
  {
    languageOptions: {
      parserOptions: { projectService: { allowDefaultProject: ["eslint.config.*"] } },
    },
  },
]);
```

El script es `"lint": "eslint ."`, desde la carpeta del plugin y no solo `src`: la configuración también revisa `manifest.json`, `package.json` y `LICENSE`, y con `eslint src` esas reglas no se ejecutan nunca.

## Cómo leer un hallazgo

```text
src/main.ts
  8:5  error  [no-console] Avoid unnecessary logging to console. See https://docs.obsidian.md/...  obsidianmd/rule-custom-message
```

Archivo, línea y columna, gravedad, mensaje y, al final, la **regla**. Con el nombre de la regla buscas su documentación y decides:

- **Arreglarlo**, casi siempre. Un `error` hace que `pnpm lint` termine con código 1 (y que falle la CI).
- **Desactivar la regla para unos archivos**, cuando no aplica allí y sabes por qué. Por ejemplo, `test()` de `node:test` devuelve una promesa que el runner espera solo; `no-floating-promises` no tiene sentido en `*.test.ts`. Se desactiva en un bloque con `files` y un comentario que lo explica, nunca para todo el proyecto.
- Un `warning` no rompe el lint, pero se lee: es una recomendación con motivo.

Algunas reglas saben arreglarse solas: `eslint --fix` aplica esos cambios. Revísalos con `git diff` antes de guardarlos.

## Qué reglas importan para un plugin

| Regla | Qué evita |
|---|---|
| `no-console` (mensaje propio de Obsidian) | Llenar la consola de quien usa tu plugin. `console.debug` sí se permite: solo se ve con el nivel *Verbose* |
| `no-floating-promises` | Una promesa sin `await` ni `void`: su error se pierde en silencio |
| `no-unsafe-assignment` | Que un `any` (por ejemplo, lo que devuelve `loadData()`) entre en tu código sin tipo |
| `no-base-to-string` | Convertir un objeto en texto: `String({})` da `[object Object]` |
| `no-unsanitized/property` y `no-inner-html` | Escribir en `innerHTML`: la puerta del ataque de la semana 18 |
| `prefer-window-timers` | `setTimeout` sin `window.`: falla en ventanas emergentes de Obsidian |
| `validate-manifest` | Un `manifest.json` que el directorio rechazaría: sin `author`, con "Obsidian" o "Plugin" en el nombre o la descripción |

`lint` y `tsc` se complementan: `tsc` dice si el programa es coherente, `lint` si sigue las reglas del ecosistema. Ninguno sustituye a los tests, que dicen si hace lo que debe.

## Dependencias de desarrollo y avisos de peers

Las tres versiones van exactas en `devDependencies`, como todas las del bootcamp. ESLint 10 es reciente y tres paquetes que trae `eslint-plugin-obsidianmd` aún no lo declaran: pnpm avisa con `Issues with peer dependencies found`. El propio README del plugin lo documenta y el lint funciona; lo compruebas, no lo ignoras sin leerlo.

[Lab 02](../2-practicas/lab-02-lint-con-eslint/README.md): pasas el lint a `hello-vault` y arreglas lo que encuentra, incluido un `innerHTML` provocado.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Tests y lógica pura](01-tests-y-logica-pura.md) | [Teoría — Versiones, manifest y versions.json](03-versiones-y-manifest.md) → |

[↑ Semana 19](../README.md)
