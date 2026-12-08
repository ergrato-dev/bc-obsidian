# Instalación y vaults

## Instalar una versión concreta

El bootcamp usa **Obsidian 1.15.0** como versión mínima. Los pasos exactos por sistema operativo están en [docs/setup-entorno.md](../../../docs/setup-entorno.md). Dos detalles que conviene entender:

- **Instalador y app no son lo mismo.** El instalador (`.exe`, `.dmg`, `.deb`) trae una versión de Electron y una versión de la app. Después, Obsidian descarga actualizaciones de la app por su cuenta (**Settings → General → Automatic updates**). Por eso puedes instalar 1.15.0 y ver 1.15.1 al día siguiente.
- **Nunca uses versiones Catalyst** (beta para quienes pagan una licencia de apoyo) en el bootcamp: los ejemplos están probados con la versión pública.

Dónde ver la versión: **Settings → General**, sección **App**, línea `Current version`.

## Crear o abrir un vault

Cuando abres Obsidian sin ningún vault aparece el **selector de vaults** con tres opciones:

| Opción | Qué hace | Cuándo usarla |
|---|---|---|
| **Create new vault** | Crea una carpeta nueva con el nombre que escribes, dentro de la ubicación que eliges | Empezar desde cero |
| **Open folder as vault** | Convierte una carpeta existente en vault | Abrir el vault de un lab o del proyecto, o una carpeta con notas que ya tienes |
| **Open vault from Obsidian Sync** | Descarga un vault de tu cuenta de Sync | Solo con suscripción a Sync |

En el bootcamp casi siempre usarás **Open folder as vault**: cada lab y cada proyecto trae una carpeta `starter/` que abres como vault.

Para volver al selector con un vault abierto: icono de vault abajo a la izquierda (o comando **Open another vault** en la paleta, `Ctrl+P` / `Cmd+P`). Ahí también está **Manage vaults…**, que lista los vaults conocidos.

## Qué pasa cuando abres una carpeta como vault

1. Obsidian crea dentro de la carpeta una subcarpeta oculta **`.obsidian/`** con la configuración de ese vault (archivo 03 de esta teoría).
2. Indexa todos los archivos: lee las notas, sus enlaces y sus properties para poder buscarlos rápido. El índice vive en la caché de la app, no en el vault.
3. Guarda la ruta del vault en un **registro global** de la app, para que aparezca la próxima vez en el selector.

Ese registro es un archivo `obsidian.json` fuera de cualquier vault:

| Sistema | Ruta del registro |
|---|---|
| Windows | `%APPDATA%\obsidian\obsidian.json` |
| macOS | `~/Library/Application Support/obsidian/obsidian.json` |
| Linux | `~/.config/obsidian/obsidian.json` |

Quitar un vault del selector (**Manage vaults… → … → Remove from list**) solo lo borra de ese registro: **la carpeta y tus notas siguen en el disco**.

## Reglas para no romper un vault

- **No anides vaults.** Un vault dentro de otro hace que el de fuera indexe también las notas del de dentro, con enlaces que se resuelven al vault equivocado. Cada lab del bootcamp abre su propia carpeta `starter/`, nunca la raíz del repositorio.
- **No pongas un vault dentro de una carpeta que otro programa sincroniza a la vez** (OneDrive, Dropbox, iCloud) mientras aprendes: si dos programas escriben el mismo archivo, aparecen copias en conflicto. Lo estudiarás con detalle en la semana 13.
- **En Windows con WSL**, el vault va en tu carpeta de Windows (`C:\Users\...`), no en `\\wsl$\`: Obsidian no detecta al instante los cambios que haces desde Linux en rutas `\\wsl$`.

## Ideas clave

- **Open folder as vault** es la puerta de entrada de cada lab.
- Obsidian guarda la configuración del vault dentro del vault (`.obsidian/`) y la lista de vaults fuera (`obsidian.json`).
- Quitar un vault de la lista no borra nada; borrar la carpeta sí.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Qué es Obsidian y qué significa local-first](01-que-es-obsidian-y-local-first.md) | [Teoría — La carpeta `.obsidian`: la configuración es texto](03-la-carpeta-obsidian.md) → |

[↑ Semana 01](../README.md)
