# JavaScript y TypeScript mínimos

Obsidian ejecuta **JavaScript**. Tú escribes **TypeScript**: JavaScript con **tipos**, anotaciones que dicen qué forma tiene cada valor. Un compilador (`tsc`) lee los tipos y te avisa de errores **antes** de ejecutar nada; después los tipos se borran y queda JavaScript. Esto es lo mínimo para leer y escribir un plugin.

## Valores, variables y tipos

```ts
const vault = "astronomia";        // string (texto)
let total = 8;                     // number; let se puede reasignar, const no
const publicada: boolean = false;  // el tipo también se puede escribir
const tags: string[] = ["type/object", "status/done"];   // array de strings
```

Usa `const` siempre que puedas. TypeScript **deduce** el tipo de lo que asignas: no hace falta escribir `: number` en `total`, pero si después haces `total = "ocho"`, `tsc` se queja.

## Objetos e interfaces

Un **objeto** agrupa valores con nombre. Una **interface** describe la forma que deben tener:

```ts
interface Note {
  title: string;
  status: "draft" | "review" | "done";   // solo uno de estos tres textos
  links: string[];
}

const luna: Note = { title: "Luna", status: "done", links: [] };
luna.status = "terminada";   // error: no es draft, review ni done
```

`"draft" | "review" | "done"` es una **unión de literales**: el mismo control que las properties tipadas de la semana 04, pero en el código.

## Funciones

```ts
function describe(note: Note): string {
  return `${note.title} (${note.status})`;
}

const isDone = (note: Note) => note.status === "done";   // función flecha
```

Los parámetros llevan tipo; el `: string` del final es el tipo de lo que **devuelve**. Las comillas invertidas (`` ` ``) forman una **plantilla de texto**: `${...}` inserta un valor. La **función flecha** `(x) => ...` es la forma corta: la verás en cada comando de Obsidian.

Los arrays traen funciones que reciben otra función:

```ts
notes.filter((n) => n.status === "done").map((n) => n.title);   // títulos terminados
```

## Clases y herencia

Una **clase** es un molde de objetos con datos (**propiedades**) y acciones (**métodos**). `this` es el objeto concreto:

```ts
class Vault {
  name: string;
  constructor(name: string) { this.name = name; }
  summary(): string { return `Vault ${this.name}`; }
}

class AstroVault extends Vault {
  summary(): string { return super.summary() + " de astronomía"; }
}
```

`extends` hereda todo de la clase madre; `super.summary()` llama a la versión de la madre. Tu plugin es exactamente esto: `class VaultCompanion extends Plugin`.

## Módulos: import y export

Cada archivo es un **módulo**. Lo que lleva `export` se puede usar desde otro con `import`:

```ts
// settings.ts
export const DEFAULT_SETTINGS = { inboxFolder: "inbox" };

// main.ts
import { Plugin } from "obsidian";
import { DEFAULT_SETTINGS } from "./settings";
```

`"obsidian"` (sin `./`) es un **paquete** instalado con pnpm; `"./settings"` es un archivo tuyo. `export default` marca lo principal del módulo: Obsidian busca la clase exportada así en `main.js`. Para importar **solo un tipo** se escribe `import type`: se borra al compilar.

## Esperar: async y await

Leer un archivo o guardar ajustes **tarda**. Esas funciones devuelven una **Promise**: la promesa de un valor que llegará. `await` espera a que llegue, y solo se puede usar dentro de una función `async`:

```ts
async onload() {
  const data = await this.loadData();   // espera a leer data.json
  console.log(data);
}
```

Sin `await`, `data` sería la promesa, no los datos. Para esperar varias cosas a la vez, `await Promise.all([a(), b()])`. Un error dentro de una función `async` se captura con `try { ... } catch (error) { ... }`.

## Comprobar y ejecutar

| Herramienta | Qué hace con tu `.ts` |
|---|---|
| `tsc` | Comprueba los tipos. Con `noEmit` no genera archivos: solo dice si hay errores |
| `node archivo.ts` | Node 24 borra los tipos y ejecuta (lab 01). No comprueba nada |
| `esbuild` | Borra los tipos y junta todos los módulos en un `main.js` (teoría 03). Tampoco comprueba |

Por eso el script `build` del plugin es `tsc && node esbuild.config.mjs production`: primero los tipos, y solo si están bien, el empaquetado. Un error de `tsc` es un aviso gratis: el mismo fallo en Obsidian sería un plugin que no carga.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Qué es un plugin de Obsidian](01-que-es-un-plugin.md) | [Teoría — Del código al plugin: pnpm, TypeScript y esbuild](03-del-codigo-al-plugin.md) → |

[↑ Semana 16](../README.md)
