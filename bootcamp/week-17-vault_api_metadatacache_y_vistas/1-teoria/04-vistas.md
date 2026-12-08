# Vistas: tu propio panel en el workspace

Los paneles de Obsidian (el explorador, **Backlinks**, **Outline**, una nota abierta) son **vistas**. Tu plugin puede registrar las suyas y abrirlas en cualquier sitio del **workspace**, igual que las de Obsidian.

## Hojas y vistas

![El workspace se divide en zona principal y dos barras laterales; cada una contiene hojas (WorkspaceLeaf) y cada hoja muestra una vista: una nota, el explorador o tu NotePanelView](../0-assets/04-workspace-hojas-y-vistas.svg)

- El **workspace** es toda la ventana: la zona principal y las barras laterales izquierda y derecha.
- Una **hoja** (`WorkspaceLeaf`) es un hueco: una pestaña. Se crean, se mueven y se cierran.
- Una **vista** (`View`) es lo que se dibuja dentro de una hoja. Cada tipo de vista tiene un nombre único: `markdown`, `file-explorer`, `backlink`... y el tuyo.

Obsidian guarda qué tipo hay en cada hoja en `.obsidian/workspace.json`: al reabrir el vault, tu panel vuelve a su sitio.

## Una clase ItemView

```ts
import { ItemView } from "obsidian";

export const VIEW_TYPE_PANEL = "vault-companion-panel";

export class NotePanelView extends ItemView {
  getViewType(): string {
    return VIEW_TYPE_PANEL;          // el nombre único del tipo
  }
  getDisplayText(): string {
    return "Note panel";             // el título de la pestaña
  }
  getIcon(): string {
    return "info";                   // icono de Lucide, como en addRibbonIcon
  }
  async onOpen(): Promise<void> {
    this.contentEl.empty();
    this.contentEl.createEl("h4", { text: "Hola" });
  }
  async onClose(): Promise<void> {
    this.contentEl.empty();
  }
}
```

Las tres primeras son la identidad. `onOpen` se ejecuta al mostrarse la hoja; `onClose`, al cerrarla. Sin `getIcon`, la pestaña sale con el icono genérico de documento.

## Construir el contenido sin HTML

`this.contentEl` es el elemento donde dibujas. Obsidian añade a todo elemento unos ayudantes:

| Ayudante | Hace |
|---|---|
| `el.createEl("ul", { text, cls })` | Crea un hijo, con texto y clase CSS, y lo devuelve |
| `el.createDiv()`, `el.createSpan()` | Atajos de `createEl("div")` y `createEl("span")` |
| `el.empty()` | Borra todos los hijos |
| `el.setText("...")` | Reemplaza el contenido por ese texto |

`text` siempre se trata como **texto**, nunca como HTML. Con `el.innerHTML = "<li>" + titulo + "</li>"`, una nota con un encabezado `<img src=x onerror="...">` ejecutaría código dentro de Obsidian, con los permisos de la semana 16 (leer todo tu disco). Las normas de revisión de plugins de Obsidian rechazan `innerHTML` con contenido del vault: usa `createEl`.

## Registrar y abrir

```ts
// en onload()
this.registerView(VIEW_TYPE_PANEL, (leaf) => new NotePanelView(leaf));
```

`registerView` no abre nada: enseña a Obsidian a **fabricar** la vista cuando una hoja la pida. Para abrirla:

```ts
async activatePanel(): Promise<void> {
  const { workspace } = this.app;
  let leaf = workspace.getLeavesOfType(VIEW_TYPE_PANEL)[0];   // ¿ya hay una?
  if (!leaf) {
    const right = workspace.getRightLeaf(false);              // hoja nueva en la barra derecha
    if (!right) return;
    await right.setViewState({ type: VIEW_TYPE_PANEL, active: true });
    leaf = right;
  }
  await workspace.revealLeaf(leaf);                           // la muestra, aunque la barra esté plegada
}
```

Sin la primera comprobación, cada ejecución del comando abre **otro** panel igual. `setViewState` pide a la hoja el tipo de vista: si el texto no coincide **exactamente** con el de `registerView`, la hoja queda vacía, sin error.

## Desactivar el plugin

No cierres tus hojas en `onunload` (`detachLeavesOfType`): Obsidian las conserva para reabrirlas en su sitio cuando el plugin vuelva. Mientras está desactivado, la hoja muestra un aviso de que la vista ya no está disponible.

## Actualizar la vista desde el plugin

Desde el 1.7.2, Obsidian **difiere** las vistas de pestañas que no se ven: hasta que las muestras, `leaf.view` no es tu clase sino una vista de reserva. Antes de llamar a tus métodos, compruébalo:

```ts
for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_PANEL)) {
  if (leaf.view instanceof NotePanelView) leaf.view.render();
}
```

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Reaccionar a cambios: eventos](03-eventos.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 17](../README.md)
