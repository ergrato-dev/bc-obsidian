# Qué es un plugin de Obsidian

Desde la semana 09 instalas community plugins: Dataview, Templater, Tasks. Esta semana escribes uno. Antes de tocar código conviene ver qué es un plugin **en disco** y **en el tiempo**: qué archivos lee Obsidian y en qué orden llama a tu código.

## Cuatro archivos en una carpeta

Un plugin instalado es una carpeta dentro del vault:

```text
.obsidian/plugins/vault-companion/
├── manifest.json   # quién es: id, nombre, versión, versión mínima de Obsidian
├── main.js         # el código, en JavaScript
├── styles.css      # opcional: estilos propios
├── data.json       # lo crea el plugin al guardar sus ajustes
└── src/, package.json…  # el código fuente, si lo desarrollas tú (abajo)
```

- **`manifest.json`** es la tarjeta de identidad. El `id` debe coincidir con el nombre de la carpeta y no cambiar nunca: es la clave con la que Obsidian guarda si el plugin está activado, sus atajos y sus datos.
- **`main.js`** es lo único que Obsidian ejecuta. Tú no lo escribes a mano: lo **genera** un compilador a partir de tu código en TypeScript (teoría 03).
- **`data.json`** no existe hasta que el plugin guarda algo con `saveData()` (teoría 05).

Que un plugin esté **activado** se guarda aparte, en `.obsidian/community-plugins.json`: una lista de ids. Es el mismo archivo que viste con Dataview.

## El ciclo de vida: onload y onunload

![Ciclo de vida de un plugin: Obsidian lee manifest.json, carga main.js, crea el objeto, llama a onload; al desactivar llama a onunload y deshace lo registrado](../0-assets/01-ciclo-de-vida-de-un-plugin.svg)

Al arrancar el vault (o al activar el interruptor en **Settings → Community plugins**), Obsidian:

1. Lee `community-plugins.json` y, por cada id, su `manifest.json`.
2. Comprueba `minAppVersion`: si tu Obsidian es más viejo, no carga el plugin.
3. Ejecuta `main.js`, toma la **clase** que exporta y crea un objeto con ella.
4. Llama a su método **`onload()`**. Ahí el plugin se presenta: registra comandos, iconos, una pestaña de ajustes, eventos.

Al desactivarlo (o al cerrar el vault), Obsidian llama a **`onunload()`** y, además, **deshace todo lo que se registró con los métodos de `Plugin`**: quita los comandos de la paleta, el icono de la cinta, la pestaña de ajustes. Por eso la regla de oro es registrar siempre con `this.addCommand`, `this.addRibbonIcon`, `this.registerEvent`… y nunca a mano: lo que registras a mano sigue vivo tras desactivar el plugin, y al activarlo otra vez se duplica.

```ts
import { Plugin } from "obsidian";

export default class HelloVault extends Plugin {
  async onload() {
    console.log("hello-vault: onload");
  }
  onunload() {
    console.log("hello-vault: onunload");
  }
}
```

`extends Plugin` dice que tu clase **hereda** todo lo de la clase `Plugin` de Obsidian (`this.app`, `this.addCommand`, `this.loadData`…) y solo añade lo tuyo. `this.app` es la puerta a todo Obsidian: `this.app.vault` (archivos), `this.app.workspace` (pestañas y nota activa).

## Un plugin puede hacer todo

Un plugin **no está aislado**: corre dentro de Obsidian con los mismos permisos que la app. Puede leer y borrar cualquier archivo del vault (y fuera de él en el escritorio), conectarse a internet y ejecutar programas. Por eso Obsidian arranca en **Restricted mode** y te pide confirmar antes de activar community plugins.

Consecuencias prácticas para esta semana:

- **Tu plugin es código de confianza** solo si sabes qué hace cada línea y cada dependencia. Por eso las versiones van fijadas y con 7 días o más (`docs/stack-versions.md`).
- **Prueba en un vault de prácticas** (`trabajo/`), nunca primero en el tuyo. Un error en `onload()` puede dejar el plugin a medias; un bucle puede crear cientos de notas.
- **No guardes secretos en `data.json`**: va a git con el resto de `.obsidian/`.

## Dónde vive el código de tu plugin

El código fuente (`src/*.ts`, `package.json`, lockfile) vive **en la misma carpeta del plugin**, `.obsidian/plugins/vault-companion/`, que es el flujo que recomienda la documentación de Obsidian. Al compilar, `main.js` aparece al lado de `manifest.json`, justo donde Obsidian lo busca.

¿Por qué ahí y no en una carpeta visible como `api/`? Por `node_modules/`: las herramientas de compilación son cientos de archivos, con `README.md` incluidos. Obsidian **indexa todo** lo que hay en el vault, también lo que pones en **Excluded files** (eso solo lo oculta de la búsqueda y el grafo): esos README contarían como notas y ralentizarían el vault. Las carpetas que empiezan por punto, como `.obsidian/`, Obsidian no las indexa, y Quartz tampoco las publica.

En git van el código, `manifest.json` y el lockfile; `node_modules/` y `main.js` no, porque se regeneran.

## Cómo se comprueba sin Obsidian

El autograding no puede abrir Obsidian. `scripts/plugin-harness.cjs` carga tu `main.js` en Node con un módulo `obsidian` **falso**, llama a `onload()`, ejecuta tus comandos y tus ajustes, y anota lo que el plugin intentó hacer (notas creadas, avisos, texto insertado, datos guardados), sin escribir nada en disco. Lo usarás en los labs para ver tu plugin desde fuera:

```bash
node scripts/plugin-harness.cjs VAULT/.obsidian/plugins/hello-vault VAULT info
```

Imita solo la parte de la API que usa el bootcamp: no sustituye a probar en Obsidian, pero detecta en un segundo lo que falta.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 16 — Primer plugin en TypeScript](../README.md) | [Teoría — JavaScript y TypeScript mínimos](02-javascript-y-typescript-minimos.md) → |

[↑ Semana 16](../README.md)
