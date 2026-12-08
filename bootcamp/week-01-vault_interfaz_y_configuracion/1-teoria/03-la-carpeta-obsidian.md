# La carpeta `.obsidian`: la configuración es texto

## Qué hay dentro

Cada vault guarda su configuración en la subcarpeta oculta `.obsidian/`. Son archivos **JSON** (texto con pares `"clave": valor` entre llaves) que Obsidian escribe cada vez que cambias un ajuste.

![Árbol de un vault: notas y carpetas visibles, y la carpeta oculta .obsidian con app.json, appearance.json, core-plugins.json y workspace.json](../0-assets/02-anatomia-del-vault.svg)

| Archivo | Qué guarda | ¿Se versiona con Git? |
|---|---|---|
| `app.json` | Ajustes de **Editor** y **Files and links**: dónde se crean las notas, los adjuntos, qué pasa al borrar | Sí |
| `appearance.json` | Ajustes de **Appearance**: esquema de color, tema, CSS snippets activos | Sí |
| `core-plugins.json` | Qué core plugins están activados | Sí |
| `workspace.json` | Estado de la ventana: pestañas abiertas, tamaño de los paneles, última nota | **No**: cambia cada vez que haces clic |
| `hotkeys.json`, `graph.json`, `types.json`… | Atajos, ajustes del grafo, tipos de properties. Aparecen cuando cambias algo de eso | Sí |
| `plugins/`, `themes/`, `snippets/` | Plugins de la comunidad, temas y CSS propios (semanas 09 a 12) | Depende (semana 13) |

## Solo se guarda lo que cambias

Obsidian **no escribe los valores por defecto**. Un vault recién creado tiene un `app.json` vacío:

```json
{}
```

Si cambias **Settings → Files and links → Default location for new notes** a **In the folder specified below** y escribes `inbox`, el archivo pasa a tener:

```json
{
  "newFileLocation": "folder",
  "newFileFolderPath": "inbox"
}
```

Consecuencia práctica: si una clave **no aparece** en el JSON, el ajuste tiene su valor por defecto. Para saber qué escribe cada ajuste, cámbialo y mira el archivo. Es lo que harás en el lab 04 con `jq`, una herramienta de terminal que lee JSON:

```bash
jq . .obsidian/app.json            # todo el archivo, con formato
jq -r .newFileFolderPath .obsidian/app.json   # un solo valor
```

`jq` imprime `null` cuando la clave no existe.

## Ajustes que usarás desde el primer día

| Ajuste en la interfaz | Clave en `app.json` | Valor | Para qué |
|---|---|---|---|
| **Files and links → Default location for new notes** | `newFileLocation` | `"root"`, `"current"` o `"folder"` | Que las notas nuevas no se amontonen en la raíz |
| **Files and links → Folder to create new notes in** | `newFileFolderPath` | ruta, p. ej. `"inbox"` | Carpeta de captura |
| **Files and links → Default location for new attachments** | `attachmentFolderPath` | `"/"` (raíz), `"attachments"`, `"./"` (junto a la nota) | Que imágenes y PDF no ensucien tus carpetas de notas |
| **Files and links → Automatically update internal links** | `alwaysUpdateLinks` | `true` | Renombrar una nota sin romper los enlaces que apuntan a ella |
| **Files and links → Deleted files** | `trashOption` | `"system"`, `"local"`, `"none"` | `"local"` manda lo borrado a `.trash/` dentro del vault: recuperable y visible para Git |

Y en `appearance.json`, **Appearance → Base color scheme** escribe `"theme": "obsidian"` (oscuro), `"moonstone"` (claro) o `"system"` (sigue al sistema operativo).

## Editar el JSON a mano: sí, pero con la app cerrada

Puedes cambiar un ajuste editando el JSON con otro editor. Dos reglas:

1. **Cierra el vault antes** o recarga sin guardar: Obsidian tiene los ajustes en memoria y, si cambias algo en la interfaz después, sobrescribe tu edición. Tras editar, ejecuta en la paleta (`Ctrl+P` / `Cmd+P`) el comando **Reload app without saving**.
2. **Valida el JSON** con `jq . archivo` antes de abrir Obsidian. Un JSON con una coma de más hace que Obsidian ignore el archivo entero y use valores por defecto, sin avisarte. El lab 05 parte de un vault así.

## La configuración viaja con el vault

Como `.obsidian/` está dentro de la carpeta, copiar el vault a otro equipo copia también su configuración. Dos vaults en el mismo equipo pueden tener ajustes completamente distintos. Desde **Settings → Files and links → Override config folder** puedes usar otro nombre de carpeta (por ejemplo, una por dispositivo); en el bootcamp se usa siempre `.obsidian`.

## Ideas clave

- La configuración del vault es JSON dentro de `.obsidian/`, y solo contiene lo que cambiaste.
- `workspace.json` no se versiona: describe tu ventana, no tu vault.
- Un JSON inválido se ignora en silencio: valídalo con `jq`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Instalación y vaults](02-instalacion-y-vaults.md) | [Teoría — La interfaz y los modos de edición](04-interfaz-y-modos-de-edicion.md) → |

[↑ Semana 01](../README.md)
