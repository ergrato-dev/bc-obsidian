# Comandos, avisos e iconos

Un **comando** es una acción con nombre que aparece en la paleta (`Ctrl+P`, `Cmd+P` en macOS) y a la que puedes poner un atajo. Es la forma principal de ofrecer algo desde un plugin: no ocupa sitio en pantalla y funciona con teclado.

## addCommand

```ts
this.addCommand({
  id: "new-inbox-note",
  name: "Create inbox note",
  callback: () => this.createInboxNote(),
});
```

- **`id`**: identificador estable en kebab-case. Obsidian le antepone el id del plugin: el comando completo es `vault-companion:new-inbox-note`, y así aparece en `.obsidian/hotkeys.json` si le asignas un atajo. No repitas el id del plugin dentro: quedaría `vault-companion:vault-companion-new-inbox-note`.
- **`name`**: lo que ves en la paleta. Obsidian también le antepone el nombre del plugin (**Vault Companion: Create inbox note**), así que no lo repitas.
- **Sin atajo por defecto.** Las guías de Obsidian piden no asignar `hotkeys` desde el plugin: chocarían con los de otros plugins o del sistema. Cada persona los elige en **Settings → Hotkeys**.

## Cuatro tipos de callback

![Qué callback elegir: callback si siempre se puede ejecutar; editorCallback si necesita el editor; checkCallback si depende de algo; editorCheckCallback si necesita el editor y además depende de algo](../0-assets/03-que-callback-elegir.svg)

| Callback | Cuándo | Qué recibe |
|---|---|---|
| `callback` | Siempre se puede ejecutar | Nada |
| `editorCallback` | Necesita una nota abierta en edición; Obsidian lo oculta si no la hay | `(editor, view)` |
| `checkCallback` | Solo tiene sentido en ciertas condiciones | `(checking)` |
| `editorCheckCallback` | Las dos cosas | `(checking, editor, view)` |

`checkCallback` se llama **dos veces**. Al abrir la paleta, Obsidian llama con `checking = true` para preguntar "¿estás disponible?": si devuelve `true`, el comando aparece. Al elegirlo, llama con `checking = false`: ahora sí, hazlo.

```ts
checkCallback: (checking: boolean) => {
  const file = this.app.workspace.getActiveFile();
  if (!file) return false;              // sin nota activa, el comando no aparece
  if (!checking) void this.copyUri(file);
  return true;
},
```

Si olvidas el `return true`, la función devuelve `undefined` y Obsidian entiende que **nunca** está disponible: el comando desaparece de la paleta sin ningún error (lo depuras en el lab 05). `void` delante de una función `async` dice "lánzala y no esperes": `checkCallback` no puede ser `async`.

## El editor

`editorCallback` recibe un `Editor`, la nota abierta vista como texto:

```ts
editorCallback: (editor: Editor) => {
  editor.replaceSelection(moment().format("YYYY-MM-DD"));
},
```

`replaceSelection` escribe en el cursor y, si hay texto seleccionado, lo reemplaza. `moment` es la librería de fechas que trae Obsidian (la misma de `Date format` en daily notes y de `tp.date.now` en Templater): se importa desde `"obsidian"` y usa los mismos formatos, `YYYY-MM-DD`, `HH:mm`…

## Archivos: vault y workspace

`this.app.vault` trabaja con **archivos**; `this.app.workspace`, con lo que se ve en **pantalla**.

| Método | Qué hace |
|---|---|
| `vault.getMarkdownFiles()` | Todas las notas `.md` como `TFile` (`path`, `basename`, `extension`) |
| `vault.getAbstractFileByPath(ruta)` | El archivo o carpeta de esa ruta, o `null` si no existe |
| `vault.createFolder(ruta)` | Crea una carpeta; falla si ya existe |
| `vault.create(ruta, texto)` | Crea una nota y devuelve su `TFile`; falla si ya existe |
| `workspace.getActiveFile()` | La nota activa, o `null` |
| `workspace.getLeaf(false).openFile(file)` | Abre la nota en la pestaña actual |

Las rutas son **relativas al vault** y con `/`, también en Windows: `inbox/Captura 2026-12-08 093000.md`. `normalizePath()` limpia lo que escribe una persona (`/inbox//` queda `inbox`). Todo lo que toca disco es `async`: lleva `await`.

La semana 17 sigue por aquí: leer properties y enlaces con el `MetadataCache` y abrir una vista propia.

## Avisos e iconos

```ts
new Notice("Obsidian URI copied");
this.addRibbonIcon("inbox", "Create inbox note", () => this.createInboxNote());
```

- **`Notice`** muestra un aviso arriba a la derecha unos segundos. Úsalo para confirmar una acción o explicar un fallo; no para depurar (para eso, `console.log` y la consola).
- **`addRibbonIcon`** añade un botón a la **cinta** (*ribbon*), la barra vertical de la izquierda. El primer argumento es el nombre de un icono de [Lucide](https://lucide.dev/icons/), el conjunto que usa Obsidian; el segundo, el texto al pasar el ratón.

Un icono ocupa sitio en pantalla para todos: reserva la cinta para lo que se usa a diario y deja el resto en la paleta.

## La consola

**`Ctrl+Shift+I`** (`Cmd+Option+I` en macOS) abre las herramientas de desarrollo que ya usaste con CSS; la pestaña **Console** muestra lo que escribe `console.log` y los errores de tu plugin, con el archivo y la línea. Es lo primero que miras cuando un comando "no hace nada".

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Del código al plugin: pnpm, TypeScript y esbuild](03-del-codigo-al-plugin.md) | [Teoría — Ajustes y datos del plugin](05-ajustes-y-datos.md) → |

[↑ Semana 16](../README.md)
