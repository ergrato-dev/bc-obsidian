# Workspaces: distribuciones de la ventana

## Qué es un workspace

Cada tarea pide una ventana distinta. Para escribir quieres una sola nota y nada alrededor. Para revisar quieres dos notas lado a lado, el árbol de archivos a la izquierda y los backlinks a la derecha. Montar cada distribución a mano cada vez es lento.

Un **workspace** (en la interfaz, *workspace layout*) es una distribución guardada con nombre. El core plugin **Workspaces**, desactivado por defecto, la guarda y la recupera:

- **Qué notas están abiertas**, en qué pestañas y en qué divisiones de la zona central.
- **Qué paneles laterales** se ven (Files, Backlinks, Outline…), con su ancho, y si cada barra está abierta o plegada.

No guarda el contenido de las notas: guarda sus rutas.

## Guardar y cargar

Todo pasa por un comando: `Ctrl+P` → **Manage workspace layouts**.

| Para… | Haz… |
|---|---|
| Guardar la ventana actual | Escribe un nombre → **Save** |
| Actualizar un layout | Guárdalo otra vez con el mismo nombre |
| Cargar un layout | Clic en su nombre |
| Borrar un layout | **Delete layout** (✕) junto a su nombre |

Asignarle un atajo en **Settings → Hotkeys** convierte el cambio de distribución en una tecla.

## Dos archivos con nombres casi iguales

![workspace.json, que cambia a cada clic, queda fuera de Git por el .gitignore; workspaces.json, con los layouts guardados Escritura y Revisión, se versiona junto al resto de .obsidian](../0-assets/03-workspace-y-workspaces.svg)

| Archivo | Guarda | Cambia | ¿Git? |
|---|---|---|---|
| `.obsidian/workspace.json` | El estado **actual** de la ventana y `lastOpenFiles` (las notas recientes) | A cada clic: abrir, cerrar, mover paneles | **No**: está en `.gitignore` desde la semana 01 |
| `.obsidian/workspace-mobile.json` | Lo mismo, en el móvil | A cada toque | **No** |
| `.obsidian/workspaces.json` | Los **layouts guardados** y cuál está activo | Solo al guardar, cargar o borrar un layout | **Sí** |

`workspace.json` en singular es el estado de este equipo en este momento. Si lo versionaras, cada sesión generaría un cambio, y dos equipos sincronizados por Git tendrían conflictos en un archivo que a nadie le importa. `workspaces.json` en plural es configuración que decidiste tú, como `app.json` o `templates.json`: va a Git con el vault.

Su forma, resumida:

~~~json
{
  "workspaces": {
    "Escritura": { "main": { ... }, "left": { ... }, "right": { ... } },
    "Revisión":  { "main": { ... }, "left": { ... }, "right": { ... } }
  },
  "active": "Revisión"
}
~~~

`main` es la zona central, `left` y `right` son las barras laterales. Dentro hay un árbol de divisiones, grupos de pestañas y hojas (`leaf`), cada una con el tipo de vista y, si es una nota, su ruta en `file`. Puedes consultarlo con `jq`:

~~~bash
jq -r '.workspaces | keys[]' .obsidian/workspaces.json
~~~

## Cuándo usarlos

- **Escritura**: la daily note o la nota en la que trabajas, barras plegadas.
- **Revisión**: Home y un MOC lado a lado, Files y Backlinks visibles, para procesar el inbox o revisar notas en `draft`.
- **Estudio**: una nota del dominio y su fuente o un PDF de `attachments/` en división vertical.

Dos o tres layouts bastan. Si guardas uno por cada combinación posible, volverás a perder tiempo eligiendo.

Un layout guarda rutas. Si renombras o borras una nota que estaba abierta en un layout, al cargarlo esa pestaña queda vacía: vuelve a guardarlo con la nota correcta.

## Ideas clave

- Un workspace guarda la distribución de la ventana con nombre, no el contenido de las notas.
- `workspace.json` es el estado de ahora y se ignora en Git; `workspaces.json` son tus layouts y se versiona.
- Pocos layouts, uno por tarea, con un atajo para cambiar entre ellos.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Plantillas por tipo de nota](03-plantillas-por-tipo.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 06](../README.md)
