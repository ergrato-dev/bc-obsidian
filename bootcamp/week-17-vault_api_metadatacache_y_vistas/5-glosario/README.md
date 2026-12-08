# Glosario — Semana 17

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| `TFile` / `TFolder` | Objetos con los que Obsidian representa cada archivo y carpeta del vault | `file.basename` → `Júpiter` |
| `cachedRead` | Lee una nota desde la memoria de Obsidian si puede; para mostrar o contar | `await vault.cachedRead(file)` |
| `vault.process` | Cambia una nota leyendo y escribiendo en un solo paso | `process(file, (t) => t + "\n- [ ] Revisar")` |
| `FileManager` | Operaciones que entienden el vault: renombrar con enlaces, frontmatter, papelera | `fileManager.renameFile(file, "archive/x.md")` |
| `processFrontMatter` | Cambia el frontmatter como objeto sin escribir YAML a mano | `(fm) => { fm.status = "review"; }` |
| MetadataCache | Lo que Obsidian sabe de cada nota tras analizarla: properties, tags, enlaces, encabezados | `app.metadataCache.getFileCache(file)` |
| `CachedMetadata` | El objeto de una nota en el cache; cada clave solo aparece si la nota la tiene | `cache?.headings ?? []` |
| `resolvedLinks` | Mapa del vault: para cada nota, a qué archivos enlaza y cuántas veces | `resolvedLinks["Home.md"]` |
| Backlink | Enlace entrante; se calcula recorriendo `resolvedLinks` | 4 backlinks de **Pléyades** |
| Evento | Aviso con nombre al que un plugin se suscribe con `on` | `workspace.on("file-open", ...)` |
| `registerEvent` | Guarda una suscripción para soltarla al desactivar el plugin | `this.registerEvent(vault.on("create", ...))` |
| Fuga (*leak*) | Suscripción o memoria que sigue viva después de descargar el plugin | Tres avisos **New:** por una nota |
| Hoja (`WorkspaceLeaf`) | Hueco del workspace (una pestaña) que muestra una vista | `workspace.getRightLeaf(false)` |
| `ItemView` | Clase base de una vista propia: tipo, título, icono, `onOpen` y `onClose` | `class NotePanelView extends ItemView` |
| XSS | Ejecutar código ajeno al insertar texto como HTML | `innerHTML` con `<img onerror=...>` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | [Semana 18 — Editor, CodeMirror 6 y post processors](../../week-18-editor_codemirror_y_postprocessors/README.md) → |

[↑ Semana 17](../README.md)
