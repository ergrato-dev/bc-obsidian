# Lab 05 — Workspaces

⏱ Duración estimada: ~90 min

## Objetivo

Guardar dos distribuciones de la ventana de Obsidian, una para escribir y otra para revisar, cambiar entre ellas con un comando y saber qué archivo de `.obsidian/` guarda cada cosa y cuál se versiona.

## Contexto

- `workspace.json` frente a `workspaces.json` en la [teoría 04](../../1-teoria/04-workspaces.md).
- `starter/` es un vault pequeño con Home, un MOC, cuatro notas del dominio y dos daily notes. Daily notes ya apunta a `journal/`.
- Un *workspace* guarda qué notas están abiertas, cómo está dividida la zona central y qué paneles laterales se ven. No guarda el contenido de las notas.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-06-daily_notes_templates_y_workspaces/2-practicas/lab-05-workspaces
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-06-daily_notes_templates_y_workspaces/2-practicas/lab-05-workspaces/starter`).

2. **Activar Workspaces.** **Settings → Core plugins → Workspaces**: activa el interruptor. Viene desactivado en un vault nuevo.
   ```bash
   jq .workspaces starter/.obsidian/core-plugins.json
   ```
   ```
   true
   ```

3. **Preparar la distribución "Escritura".** Una sola nota y nada alrededor:
   1. `Ctrl+P` (`Cmd+P` en macOS) → **Daily notes: Open today's daily note**.
   2. Clic derecho sobre la pestaña de la nota → **Close others**.
   3. `Ctrl+P` → **Toggle left sidebar**; si la barra derecha está abierta, `Ctrl+P` → **Toggle right sidebar**.

4. **Guardarla.** `Ctrl+P` → **Manage workspace layouts** → escribe `Escritura` → **Save**.
   ```bash
   jq -r '.workspaces | keys[]' starter/.obsidian/workspaces.json
   ```
   ```
   Escritura
   ```

5. **Preparar y guardar "Revisión".** Varias notas a la vista para comparar:
   1. Abre **Home** (`Ctrl+O` → `Home`). Clic derecho sobre su pestaña → **Split right**.
   2. En la mitad derecha, `Ctrl+O` → **Mapa del cielo**.
   3. `Ctrl+P` → **Toggle left sidebar** y elige **Files** arriba de la barra.
   4. `Ctrl+P` → **Backlinks: Show backlinks**: el panel se abre en la barra derecha.
   5. `Ctrl+P` → **Manage workspace layouts** → `Revisión` → **Save**.

   ```bash
   jq -r '.workspaces | keys[]' starter/.obsidian/workspaces.json
   jq -r '.workspaces["Revisión"].main | .. | .file? // empty' starter/.obsidian/workspaces.json
   ```
   ```
   Escritura
   Revisión
   Home.md
   maps/Mapa del cielo.md
   ```
   Cada layout guarda las rutas de las notas abiertas, no su texto.

6. **Cambiar de una a otra.** `Ctrl+P` → **Manage workspace layouts** → clic en **Escritura** (cargar). La ventana vuelve a una sola nota sin barras. Carga **Revisión** y vuelven la división y los paneles.
   ```bash
   jq -r .active starter/.obsidian/workspaces.json
   ```
   ```
   Revisión
   ```

7. **El otro archivo: `workspace.json`.** Abre **Júpiter** y **Luna** en pestañas nuevas, sin guardar ningún layout.
   ```bash
   jq -r '.lastOpenFiles[:2][]' starter/.obsidian/workspace.json
   ```
   Algo como:
   ```
   domain/Luna.md
   domain/Júpiter.md
   ```
   `workspace.json` (en singular) es el estado **de ahora**: Obsidian lo reescribe cada vez que abres o mueves algo. `workspaces.json` (en plural) solo cambia cuando guardas o borras un layout.

8. **Qué se versiona.**
   ```bash
   cat starter/.gitignore
   ```
   ```
   .obsidian/workspace.json
   .obsidian/workspace-mobile.json
   ```
   El estado de ahora se ignora: cambia a cada clic y sería distinto en cada equipo, así que solo generaría conflictos en Git. Tus layouts guardados (`workspaces.json`) sí se versionan: son configuración que quieres conservar.

9. **Actualizar y borrar.** Crea un layout de prueba: abre solo **Home** y guárdalo como `Prueba`. Después `Ctrl+P` → **Manage workspace layouts** → junto a **Prueba**, **Delete layout** (icono ✕). Para actualizar **Escritura**, cárgala, cambia lo que quieras (por ejemplo, abre el panel **Outline** con `Ctrl+P` → **Outline: Show outline**) y guárdala otra vez con el mismo nombre.
   ```bash
   jq -r '.workspaces | keys[]' starter/.obsidian/workspaces.json
   ```
   ```
   Escritura
   Revisión
   ```

## Criterios de éxito

- [ ] Workspaces está activado (paso 2).
- [ ] `workspaces.json` tiene **Escritura** y **Revisión**, y nada más (pasos 4, 5 y 9).
- [ ] **Revisión** guarda Home y Mapa del cielo en la zona central (paso 5).
- [ ] Puedes explicar qué guarda `workspace.json`, qué guarda `workspaces.json` y por qué solo uno va a Git (pasos 7 y 8).

## Reto extra

En **Settings → Hotkeys**, busca `Manage workspace layouts` y asígnale `Alt+W` (`Option+W` en macOS). Diseña un tercer layout, **Captura**, pensado para tu propio dominio: ¿qué notas y paneles necesitas a la vista cuando procesas el inbox?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Un diario conectado al dominio](../lab-04-diario-conectado/README.md) | [Proyecto — Diario, plantillas y workspaces](../../3-proyecto/README.md) → |

[↑ Semana 06](../../README.md)
