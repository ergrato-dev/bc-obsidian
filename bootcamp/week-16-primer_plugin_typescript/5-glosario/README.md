# Glosario — Semana 16

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Plugin | Carpeta en `.obsidian/plugins/ID/` con `manifest.json` y `main.js` que Obsidian carga al activarla | `.obsidian/plugins/vault-companion/` |
| manifest.json | Tarjeta de identidad del plugin: id, nombre, versión y versión mínima de Obsidian | `"minAppVersion": "1.15.0"` |
| onload / onunload | Métodos que Obsidian llama al activar y al desactivar el plugin | `async onload() { await this.loadSettings(); }` |
| TypeScript | JavaScript con tipos que `tsc` comprueba antes de ejecutar | `const total: number = 4;` |
| interface | Descripción de la forma de un objeto: qué propiedades y de qué tipo | `interface Note { title: string }` |
| async / await | Forma de esperar el resultado de una operación que tarda (una `Promise`) | `const data = await this.loadData();` |
| Lockfile | Archivo que fija cada dependencia, y las de las dependencias, con su hash | `pnpm-lock.yaml` con `--frozen-lockfile` |
| esbuild | Empaquetador: junta los módulos en un `main.js` y borra los tipos | `pnpm build` |
| external | Módulo que esbuild deja fuera de `main.js` porque lo pone Obsidian | `external: ["obsidian", …]` |
| Comando | Acción con id y nombre que aparece en la paleta y admite atajo | `vault-companion:new-inbox-note` |
| checkCallback | Callback de comando que primero responde si está disponible y luego actúa | `if (!file) return false;` |
| Notice | Aviso temporal arriba a la derecha | `new Notice("Obsidian URI copied")` |
| data.json | Archivo donde `saveData` guarda los ajustes del plugin | `{"inboxFolder":"inbox", …}` |
| PluginSettingTab | Clase de la pestaña del plugin en **Settings**; `display()` la dibuja | `new Setting(containerEl).setName("Inbox folder")` |
| Harness | Programa que ejecuta el plugin en Node con un Obsidian falso para comprobarlo | `node scripts/plugin-harness.cjs PLUGIN VAULT info` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | — |

[↑ Semana 16](../README.md)
