# Lab 01 — TypeScript mínimo

⏱ Duración estimada: ~90 min

## Objetivo

Leer y escribir el TypeScript que necesita un plugin, sin Obsidian todavía: tipos e interfaces, funciones, clases con `extends`, módulos y `async`/`await`. Cada archivo lo compruebas con `tsc` y lo ejecutas con Node.

## Contexto

- Lo que vas a escribir está explicado en la [teoría 02](../../1-teoria/02-javascript-y-typescript-minimos.md).
- `starter/` es un proyecto pequeño, no un vault: `package.json` con TypeScript 5.9.3 fijado, su lockfile, `tsconfig.json` y cuatro archivos en `src/` que se apoyan en `src/notes.ts` (cuatro notas de astronomía como datos).
- Todo ocurre en el **laboratorio**. Node 24 ejecuta un `.ts` quitándole los tipos, sin comprobarlos: por eso `tsconfig.json` pide imports con extensión `.ts` e `import type` para lo que solo es un tipo.
- Trabajas sobre una **copia** llamada `trabajo/`, que git ignora.
- Un editor de código (VS Code, por ejemplo) con la carpeta `trabajo` abierta te marca los errores mientras escribes. No es obligatorio: `tsc` dice lo mismo.

## Instrucciones

0. En la terminal de tu equipo, en la raíz del repositorio, entra al laboratorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor, haz la copia de trabajo e instala TypeScript desde el lockfile:
   ```bash
   L=bootcamp/week-16-primer_plugin_typescript/2-practicas/lab-01-typescript-minimo
   cp -a $L/starter $L/trabajo
   cd $L/trabajo
   pnpm install --frozen-lockfile
   ```
   Algo como (antes salen líneas de progreso; el tiempo varía):
   ```text
   ✓ Lockfile passes supply-chain policies (1 entry in 642ms)

   devDependencies:
   + typescript 5.9.3

   Done in 736ms using pnpm v11.28.12
   ```
   `--frozen-lockfile` instala exactamente lo que dice `pnpm-lock.yaml` y falla si no coincide con `package.json` ([teoría 03](../../1-teoria/03-del-codigo-al-plugin.md)).

1. **Los tipos de las notas.** Abre `src/notes.ts`. La `interface Note` dice que toda nota tiene `title` (texto), `type` y `status` (solo ciertos textos) y `links` (lista de textos). `export` permite usarla desde los otros archivos.

2. **Deja que tsc encuentre los errores.** `src/01-tipos.ts` tiene tres a propósito. Compruébalo:
   ```bash
   pnpm exec tsc
   echo "exit=$?"
   ```
   Salida:
   ```text
   src/01-tipos.ts(4,7): error TS2322: Type 'string' is not assignable to type 'number'.
   src/01-tipos.ts(6,7): error TS2741: Property 'status' is missing in type '{ title: string; type: "object"; links: string[]; }' but required in type 'Note'.
   src/01-tipos.ts(12,23): error TS2551: Property 'titel' does not exist on type 'Note'. Did you mean 'title'?
   exit=2
   ```
   Cada línea dice archivo, `(línea,columna)` y qué falla. Antes de arreglarlos, ejecuta el archivo:
   ```bash
   node src/01-tipos.ts
   ```
   Salida:
   ```text
   undefined tiene 1 enlace(s); total: 4
   ```
   Node no se queja: borra los tipos y ejecuta. El error de `titel` se convierte en un `undefined` silencioso. Eso es lo que te ahorra `tsc`.

3. **Arregla los tres.** En `src/01-tipos.ts`: `total` es un número (`4`, sin comillas); a `saturn` le falta `status: "draft",`; y la propiedad se llama `title`. Comprueba:
   ```bash
   pnpm exec tsc && node src/01-tipos.ts
   ```
   Salida:
   ```text
   Saturno tiene 1 enlace(s); total: 4
   ```
   Prueba a poner `status: "terminada"` y vuelve a ejecutar `tsc`: el error te lista los tres valores válidos. Déjalo en `"draft"`.

4. **TODO 1 y 2 de `src/02-funciones.ts`.** `describe` devuelve una frase con una plantilla de texto; `countByStatus` recorre la lista y suma uno por status:
   ```ts
   function describe(note: Note): string {
     return `${note.title} (${note.type}, ${note.status}) → ${note.links.length} enlace(s)`;
   }

   function countByStatus(list: Note[]): Record<string, number> {
     const counts: Record<string, number> = {};
     for (const note of list) {
       counts[note.status] = (counts[note.status] ?? 0) + 1;
     }
     return counts;
   }
   ```
   `Record<string, number>` es un objeto de claves de texto y valores numéricos. `?? 0` da `0` si la clave aún no existe.

5. **TODO 3: filter y map.** Al final del archivo:
   ```ts
   const toMoon = notes.filter((n) => n.links.includes("Luna")).map((n) => n.title);
   console.log(toMoon);
   ```
   Comprueba y ejecuta:
   ```bash
   pnpm exec tsc && node src/02-funciones.ts
   ```
   Salida:
   ```text
   Luna (object, done) → 1 enlace(s)
   Júpiter (object, review) → 2 enlace(s)
   Escala de Bortle (concept, draft) → 0 enlace(s)
   Telescopio refractor (equipment, done) → 1 enlace(s)
   { done: 2, review: 1, draft: 1 }
   [ 'Júpiter', 'Telescopio refractor' ]
   ```
   Son los **backlinks** de Luna, calculados a mano: lo mismo que hace Obsidian con todo el vault.

6. **Herencia en `src/03-clases.ts`.** Ejecuta primero el archivo sin cambios:
   ```bash
   node src/03-clases.ts
   ```
   Salida:
   ```text
   astronomia: 4 notas
   ```
   `AstroVault` está vacía, pero hereda `summary()` de `Vault`. Ahora sobrescríbelo reutilizando el de la madre:
   ```ts
   class AstroVault extends Vault {
     summary(): string {
       const done = this.notes.filter((n) => n.status === "done").length;
       return `${super.summary()}, ${done} terminadas`;
     }
   }
   ```
   ```bash
   pnpm exec tsc && node src/03-clases.ts
   ```
   Salida:
   ```text
   astronomia: 4 notas, 2 terminadas
   ```
   Tu plugin hará esto mismo: `class HelloVault extends Plugin` hereda `this.app`, `this.addCommand`… y solo escribe `onload()`.

7. **async y await en `src/04-async.ts`.** `loadNote` devuelve una `Promise` que tarda lo que le digas. Rellena los dos TODO:
   ```ts
   async function allAtOnce(): Promise<void> {
     const start = Date.now();
     const [a, b] = await Promise.all([loadNote("Luna", 300), loadNote("Júpiter", 300)]);
     console.log(`A la vez: ${a.title} y ${b.title} en ~${Math.round((Date.now() - start) / 100) * 100} ms`);
   }

   async function missing(): Promise<void> {
     try {
       await loadNote("Plutón", 100);
     } catch (error) {
       console.log(`Error: ${(error as Error).message}`);
     }
   }
   ```
   ```bash
   pnpm exec tsc && node src/04-async.ts
   ```
   Algo como (los milisegundos varían un poco):
   ```text
   Una tras otra: Luna y Júpiter en ~600 ms
   A la vez: Luna y Júpiter en ~300 ms
   Error: No existe la nota Plutón
   ```
   Con dos `await` seguidos, la segunda carga espera a la primera. `Promise.all` lanza las dos y espera a ambas.

8. **Rompe un await.** En la línea `const a = await loadNote("Luna", 300);` de `oneByOne`, borra `await` y ejecuta `pnpm exec tsc`. Salida:
   ```text
   src/04-async.ts(19,35): error TS2339: Property 'title' does not exist on type 'Promise<Note>'.
   ```
   Sin `await`, `a` es la **promesa**, no la nota. Vuelve a poner el `await`. Es el error más común al leer ajustes con `loadData()`.

9. **Para qué sirve cada cosa.** Escribe en `$L/trabajo/respuestas.md` una frase por pregunta: ¿qué error de los del paso 2 habrías tardado más en encontrar sin `tsc`, y por qué? ¿Qué pasa si un plugin usa el resultado de `loadData()` sin `await`?

## Criterios de éxito

- [ ] `pnpm exec tsc` en `trabajo/` termina sin errores (pasos 3 a 8).
- [ ] `node src/01-tipos.ts` imprime `Saturno tiene 1 enlace(s); total: 4` (paso 3).
- [ ] `node src/02-funciones.ts` imprime las cuatro frases, el conteo por status y los backlinks de Luna (pasos 4 y 5).
- [ ] `node src/03-clases.ts` imprime `astronomia: 4 notas, 2 terminadas` (paso 6).
- [ ] `node src/04-async.ts` muestra que `Promise.all` tarda la mitad y captura el error de Plutón (paso 7).
- [ ] `respuestas.md` responde las dos preguntas (paso 9).

## Si algo falla

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| `ERR_PNPM_OUTDATED_LOCKFILE` | Cambiaste `package.json` | Vuelve a copiar `package.json` del starter |
| `ERR_MODULE_NOT_FOUND: Cannot find module '…/src/notes'` al ejecutar con `node` | Import sin `.ts` | Node necesita la extensión: `"./notes.ts"` |
| `The requested module './notes.ts' does not provide an export named 'Note'` (y `TS1484` en `tsc`) | Importaste un tipo sin `import type` | `import type { Note } from "./notes.ts"` |
| `pnpm: command not found` | Estás en la terminal de tu equipo | Entra al laboratorio (paso 0) |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Tu primer plugin](../lab-02-primer-plugin/README.md) → |

[↑ Semana 16](../../README.md)
