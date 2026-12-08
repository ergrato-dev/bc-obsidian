# Lab 04 — Ajustes y archivos JSON

⏱ Duración estimada: ~90 min

## Objetivo

Relacionar cada ajuste de **Files and links** y **Appearance** con la clave que escribe en `.obsidian/`, y cambiar un ajuste editando el JSON a mano.

## Contexto

- Tabla de ajustes y claves en la [teoría 03](../../1-teoria/03-la-carpeta-obsidian.md).
- `jq` lee JSON: `jq . archivo` muestra todo y `jq -r .clave archivo` un solo valor (`null` si no existe).
- Todos los ajustes los encuentras escribiendo su nombre en el buscador de **Settings**.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-01-vault_interfaz_y_configuracion/2-practicas/lab-04-ajustes-y-archivos-json
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. Abre la carpeta `starter` de este lab como vault (**Manage vaults…** → **Open folder as vault**). En la terminal, mira la configuración inicial:
   ```bash
   jq . starter/.obsidian/app.json starter/.obsidian/appearance.json
   ```
   ```
   {}
   {}
   ```
   Vacíos: todo está en su valor por defecto.

2. **Carpeta de notas nuevas.** En **Files**, crea la carpeta `inbox` (icono **New folder**). Abre **Settings** (`Ctrl+,` / `Cmd+,`), escribe `new notes` en el buscador y en **Default location for new notes** elige **In the folder specified below**. Aparece **Folder to create new notes in**: escribe `inbox` y elígela en la sugerencia.
   ```bash
   jq . starter/.obsidian/app.json
   ```
   ```
   {
     "newFileLocation": "folder",
     "newFileFolderPath": "inbox"
   }
   ```
   Cierra **Settings**, pulsa `Ctrl+N` y titula la nota `Prueba de inbox`:
   ```bash
   ls starter/inbox
   ```
   ```
   'Prueba de inbox.md'
   ```

3. **Carpeta de adjuntos.** Crea la carpeta `attachments`. En **Settings**, busca `attachments` y en **Default location for new attachments** elige **In the folder specified below**; en **Attachment folder path** escribe `attachments`.
   ```bash
   jq -r .attachmentFolderPath starter/.obsidian/app.json
   ```
   ```
   attachments
   ```
   Pruébalo: arrastra cualquier imagen de tu equipo dentro de la nota **Prueba de inbox**. Obsidian la copia al vault y escribe un embed `![[nombre.png]]`:
   ```bash
   ls starter/attachments
   ```
   Algo como `captura.png`: el nombre de tu imagen.

4. **Actualizar enlaces.** Busca `update internal links` y activa **Automatically update internal links**.
   ```bash
   jq .alwaysUpdateLinks starter/.obsidian/app.json
   ```
   ```
   true
   ```
   Pruébalo: en **Notas de prueba** escribe al final `[[Prueba de inbox]]`. Después renombra **Prueba de inbox** a `Inbox probada` (clic derecho → **Rename**). Si Obsidian pregunta si quiere actualizar enlaces, pulsa **Update**:
   ```bash
   tail -1 "starter/Notas de prueba.md"
   ```
   ```
   [[Inbox probada]]
   ```

5. **Papelera del vault.** Busca `deleted files` y en **Deleted files** elige **Move to Obsidian trash (.trash folder)**.
   ```bash
   jq -r .trashOption starter/.obsidian/app.json
   ```
   ```
   local
   ```
   Crea una nota con `Ctrl+N`, titúlala `Para borrar` y bórrala (clic derecho → **Delete**):
   ```bash
   ls -A starter/.trash
   ```
   ```
   'Para borrar.md'
   ```
   `.trash` empieza por punto: Obsidian no la muestra en **Files**, pero la nota sigue ahí y la puedes recuperar moviéndola de vuelta.

6. **Esquema de color.** Busca `base color scheme` y elige **Dark**. Después busca `accent color` y elige un color en **Accent color**.
   ```bash
   jq . starter/.obsidian/appearance.json
   ```
   Algo como:
   ```
   {
     "theme": "obsidian",
     "accentColor": "#a882ff"
   }
   ```
   `obsidian` es el nombre interno del esquema oscuro (`moonstone` el claro, `system` sigue al sistema). El color depende del que elegiste.

7. **Editar el JSON a mano.** El ajuste **Confirm file deletion** no tiene clave aún. Vas a desactivarlo sin la interfaz. En la terminal, escribe la clave con `jq` (crea un archivo temporal y lo reemplaza, porque `jq` no edita en el sitio):
   ```bash
   jq '.promptDelete = false' starter/.obsidian/app.json > /tmp/app.json && mv /tmp/app.json starter/.obsidian/app.json
   jq .promptDelete starter/.obsidian/app.json
   ```
   ```
   false
   ```
   Obsidian todavía tiene el valor viejo en memoria. Abre la paleta (`Ctrl+P`) y ejecuta **Reload app without saving**. Después busca `confirm file deletion` en **Settings**: el interruptor aparece **desactivado**. Crea una nota `Sin confirmar` y bórrala: ya no pregunta.

8. **Lo que no se guarda.** Haz un último cambio de ventana (cierra una pestaña, mueve una barra lateral) y compara qué archivos cambiaron en los últimos 2 minutos:
   ```bash
   find starter/.obsidian -mmin -2 -type f
   ```
   Algo como:
   ```
   starter/.obsidian/workspace.json
   ```
   Mover la ventana solo toca `workspace.json`; tus ajustes no cambian.

## Criterios de éxito

- [ ] `jq . starter/.obsidian/app.json` muestra `newFileLocation`, `newFileFolderPath`, `attachmentFolderPath`, `alwaysUpdateLinks`, `trashOption` y `promptDelete` (pasos 2 a 7).
- [ ] `jq -r .theme starter/.obsidian/appearance.json` imprime `obsidian` (paso 6).
- [ ] `ls -A starter/.trash` lista `Para borrar.md` (paso 5).
- [ ] Desactivaste **Confirm file deletion** sin tocar la interfaz (paso 7).

## Reto extra

Busca `excluded files` en **Settings** y excluye la carpeta `attachments`. ¿Qué clave aparece en `app.json`? ¿Qué deja de mostrar Obsidian en la búsqueda y en el quick switcher?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Modos de edición](../lab-03-modos-de-edicion/README.md) | [Lab 05 — Depurar una config rota](../lab-05-depurar-una-config-rota/README.md) → |

[↑ Semana 01](../../README.md)
