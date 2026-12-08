# La interfaz y los modos de edición

## Zonas de la ventana

![Zonas de la ventana de Obsidian: ribbon, barra lateral izquierda, área de edición con pestañas y paneles divididos, barra lateral derecha y barra de estado](../0-assets/03-zonas-de-la-interfaz.svg)

| Zona | Qué contiene | Cómo se muestra u oculta |
|---|---|---|
| **Ribbon** | Columna de iconos para acciones frecuentes (grafo, canvas, plantillas…) | **Settings → Interface → Show ribbon**. Desde 1.15.1 los vaults nuevos lo traen oculto |
| **Left sidebar** | Pestañas **Files** (explorador), **Search** y **Bookmarks** | Comando **Toggle left sidebar** o el icono de la esquina superior izquierda |
| **Área de edición** | Las notas abiertas, en **pestañas**; puedes dividirla en paneles (**split**) | Clic derecho en una pestaña → **Split right** / **Split down** |
| **Right sidebar** | **Backlinks**, **Outgoing links**, **Tags**, **Outline** y otras vistas | Comando **Toggle right sidebar** |
| **Status bar** | Conteo de palabras y caracteres, estado de sincronización | Siempre visible en escritorio |

Cada vista de las barras laterales se puede arrastrar a otra zona. Lo que acomodes se guarda en `workspace.json` (por eso no se versiona).

## Tres atajos para moverte sin ratón

| Atajo (Windows/Linux · macOS) | Qué abre | Para qué |
|---|---|---|
| `Ctrl+P` · `Cmd+P` | **Command palette** | Ejecutar cualquier comando por su nombre: todo lo que hace Obsidian es un comando |
| `Ctrl+O` · `Cmd+O` | **Quick switcher** | Abrir una nota escribiendo parte de su nombre; si no existe, `Enter` la crea |
| `Ctrl+,` · `Cmd+,` | **Settings** | Ajustes. Desde 1.13 tienen buscador: escribe el nombre del ajuste arriba |

La paleta muestra al lado de cada comando su atajo, si lo tiene. Es la forma más rápida de aprenderlos.

## Modos de edición

Una nota se ve de dos formas: **editando** o **leyendo**. Y la edición tiene dos variantes:

| Modo | Qué ves | Cuándo usarlo |
|---|---|---|
| **Live Preview** (edición) | El formato aplicado mientras escribes; las marcas Markdown aparecen solo en la línea del cursor | Escribir a diario. Es el modo por defecto |
| **Source mode** (edición) | El texto plano, con todas las marcas visibles (`**`, `#`, `[[ ]]`) | Revisar exactamente qué hay en el archivo o depurar un formato que no sale |
| **Reading view** (lectura) | La nota renderizada, sin poder editar | Leer, revisar, presentar |

- Alternar edición/lectura: `Ctrl+E` (`Cmd+E`) o el icono de libro/lápiz arriba a la derecha de la nota.
- Alternar Live Preview/Source mode: comando **Toggle Live Preview/Source mode** en la paleta.
- Modo por defecto para pestañas nuevas: **Settings → Editor → Default view for new tabs** (y **Default editing mode** para elegir entre Live Preview y Source mode).

Lo importante: **los tres modos muestran el mismo archivo**. Cambiar de modo nunca cambia el contenido del `.md`; solo cambia cómo lo ves.

## El explorador de archivos es el disco

La pestaña **Files** muestra las carpetas y archivos del vault tal como están en el disco (sin las carpetas ocultas como `.obsidian/`). Crear, renombrar, mover o borrar aquí es crear, renombrar, mover o borrar en el disco:

- **Nueva nota**: icono de lápiz arriba del explorador, o `Ctrl+N` (`Cmd+N`). Se crea donde diga **Default location for new notes**.
- **Nueva carpeta**: icono de carpeta con `+`.
- **Renombrar**: clic derecho → **Rename**, o `F2`. También puedes cambiar el título grande de la nota (*inline title*): es el nombre del archivo.
- **Mover**: arrastra la nota a otra carpeta.

Con **Automatically update internal links** activado, renombrar o mover reescribe los enlaces que apuntan a esa nota en todo el vault.

## Ideas clave

- Todo es un comando: si no sabes dónde está algo, búscalo en `Ctrl+P`.
- Live Preview, Source mode y Reading view son tres vistas del mismo archivo.
- El explorador opera sobre el disco: renombrar una nota renombra el archivo.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — La carpeta `.obsidian`: la configuración es texto](03-la-carpeta-obsidian.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 01](../README.md)
