# Tests y lógica pura

Hasta ahora comprobabas tu plugin a mano: compilar, abrir Obsidian, probar un comando. Funciona con tres comandos; con veinte, cada cambio puede romper algo que no vuelves a probar. Un **test** es código que llama a tu código con una entrada conocida y comprueba la salida. Se ejecuta en un segundo, siempre igual, y te avisa antes que tus usuarios.

## Qué se puede probar fuera de Obsidian

Tu plugin corre dentro de Obsidian: `this.app`, `Notice`, `Editor` y `MetadataCache` solo existen ahí. El paquete `obsidian` que instalaste trae **tipos**, no código: si un test importa `obsidian`, Node no encuentra nada que ejecutar.

La salida es separar el plugin en dos capas:

![El plugin en dos capas: arriba main.ts, editor.ts y codeblock.ts hablan con la API de Obsidian y CodeMirror; abajo logic.ts solo recibe y devuelve datos, y node --test la prueba sin Obsidian](../0-assets/01-logica-pura.svg)

- **Lógica pura**: funciones que reciben texto, números u objetos y devuelven un resultado, sin tocar la API. Decidir el siguiente `status`, leer las líneas de un bloque, encontrar enlaces en un texto.
- **Conexión**: el código que lee de Obsidian (la nota activa, el frontmatter), llama a la lógica y escribe el resultado (un `Notice`, una decoración, una lista).

La conexión es fina y casi no tiene decisiones; la lógica tiene todas las ramas (`if`, expresiones regulares, casos raros). Por eso la lógica es lo que vale la pena probar, y la separas en un archivo sin imports de `obsidian` ni `@codemirror/*`.

## node:test

Node trae su propio runner de tests desde la versión 18: el módulo `node:test`, más `node:assert` para las comprobaciones. No instalas Jest ni Vitest: menos dependencias, menos superficie para un paquete comprometido.

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { toggleTask } from "./text.ts";

test("toggleTask convierte un elemento de lista en tarea", () => {
  assert.equal(toggleTask("- revisar el ocular"), "- [ ] revisar el ocular");
});
```

| Comprobación | Pasa si… |
|---|---|
| `assert.equal(a, b)` | `a === b` |
| `assert.deepEqual(a, b)` | `a` y `b` tienen la misma forma y los mismos valores (arreglos, objetos) |
| `assert.throws(fn, { message })` | `fn()` lanza un error con ese mensaje |
| `assert.ok(x)` | `x` es verdadero. **Cuidado**: el segundo argumento es el mensaje de error, no un valor esperado |

`node --test` busca los archivos `*.test.ts` (y `.js`, `.mjs`…) fuera de `node_modules` y los ejecuta. Node 24 **quita los tipos** de TypeScript al cargar un `.ts`: no compila ni comprueba tipos, solo los borra. Eso tiene tres consecuencias:

- Los imports llevan la extensión: `./text.ts`, no `./text`. Para que `tsc` lo acepte, `tsconfig.json` necesita `allowImportingTsExtensions` (válido porque usas `noEmit`: compila esbuild).
- `tsc` sigue siendo quien revisa los tipos, también de los tests. Para que conozca `node:test` instalas `@types/node` y lo añades a `types`.
- Solo sirve TypeScript que se borra sin más: nada de `enum` ni de `namespace`.

## Rojo, verde y el test que no protege nada

Un test que nunca has visto fallar no demuestra nada. El ciclo es:

1. **Rojo**: escribe el test del comportamiento que quieres; falla, porque el código aún no lo hace.
2. **Verde**: cambia el código lo mínimo para que pase.
3. Repite con el caso siguiente.

Cuando un test falla, `node:test` muestra el nombre del test, `actual` (lo que salió) y `expected` (lo que esperabas). Lee las dos líneas antes de tocar nada: a veces el error está en el test.

¿Cómo sabes si tus tests son buenos? Rompe el código a propósito: cambia un `+` por un `*` en una expresión regular, un `===` por un `!==`. Si los tests siguen en verde, ese error podría llegar a tus usuarios sin que nadie lo note. Esa versión rota se llama **mutante**; si algún test falla, el mutante está **muerto**, y si todos pasan, sigue **vivo** y te falta un test. El autograding de esta semana hace exactamente eso con tu `logic.ts`.

## Qué casos probar

Por cada función: el caso normal, los bordes (vacío, una sola línea, el último elemento), lo que debe rechazar y cada rama del código. Para `nextStatus` eso es `draft`, `review`, `done` (que no avanza), un texto desconocido y algo que no es texto. Cinco líneas que documentan mejor que un comentario qué hace la función.

[Lab 01](../2-practicas/lab-01-tests-con-node-test/README.md): separas la lógica de `hello-vault`, escribes sus tests, ves uno fallar y matas un mutante a mano.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 19 — Calidad y release de plugins](../README.md) | [Teoría — Lint y las reglas de Obsidian](02-lint-y-reglas-de-obsidian.md) → |

[↑ Semana 19](../README.md)
