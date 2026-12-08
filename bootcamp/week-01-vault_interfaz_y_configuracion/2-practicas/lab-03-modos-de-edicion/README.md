# Lab 03 — Modos de edición

⏱ Duración estimada: ~90 min

## Objetivo

Distinguir **Live Preview**, **Source mode** y **Reading view**, comprobar que los tres muestran el mismo archivo y escribir tus primeras marcas de Markdown.

## Contexto

- Los tres modos y cómo alternarlos están en la [teoría 04](../../1-teoria/04-interfaz-y-modos-de-edicion.md).
- El vault `starter/` trae la nota **Guía de modos** con varias marcas de formato.
- Para probar que un modo no cambia el archivo usarás `sha256sum`: calcula una huella del contenido; si un solo carácter cambia, la huella cambia.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-01-vault_interfaz_y_configuracion/2-practicas/lab-03-modos-de-edicion
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian, abre la carpeta `starter` de este lab con **Manage vaults…** → **Open folder as vault**. Abre la nota **Guía de modos**.

2. Toma la huella del archivo antes de tocar nada:
   ```bash
   sha256sum "starter/Guía de modos.md" | cut -c1-16
   ```
   ```
   8d7243ad738deeea
   ```
   Solo se muestran los primeros 16 caracteres; bastan para comparar.

3. **Live Preview.** Es el modo en el que se abre la nota. Fíjate en que no ves los `**` de **negrita**. Haz clic justo dentro de la palabra *negrita*: en esa línea aparecen las marcas `**negrita**`. Mueve el cursor a otra línea y vuelven a ocultarse. Haz lo mismo sobre `[[Otra nota]]` y sobre la cita.

4. **Source mode.** Abre la paleta (`Ctrl+P` / `Cmd+P`), escribe `source` y ejecuta **Toggle Live Preview/Source mode**. Ahora ves todas las marcas en todas las líneas: `#`, `**`, `==`, `- [ ]`, `>`. Así es exactamente el archivo en disco. Compruébalo:
   ```bash
   head -3 "starter/Guía de modos.md"
   ```
   ```
   # Guía de modos

   Esta nota tiene **negrita**, *cursiva* y ==resaltado==, para que veas cómo cambia cada marca según el modo.
   ```
   Vuelve a Live Preview ejecutando el mismo comando.

5. **Reading view.** Pulsa `Ctrl+E` (`Cmd+E`). La nota se ve renderizada y no puedes escribir. Haz clic en **Otra nota**: el enlace te lleva a esa nota. Vuelve con `Alt+←` (`Cmd+Alt+←` en macOS). Pulsa `Ctrl+E` otra vez para volver a editar.

6. **Las tareas son texto.** En Live Preview, marca la casilla de **Una tarea sin terminar** con un clic. Mira el archivo:
   ```bash
   grep -n "tarea" "starter/Guía de modos.md"
   ```
   ```
   9:- [x] Una tarea sin terminar
   10:- [x] Una tarea terminada
   ```
   El clic cambió `[ ]` por `[x]` en el archivo. Desmárcala con otro clic para dejarla como estaba.

7. Compara la huella:
   ```bash
   sha256sum "starter/Guía de modos.md" | cut -c1-16
   ```
   ```
   8d7243ad738deeea
   ```
   Igual que en el paso 2: cambiaste tres veces de modo y el archivo es el mismo. Si te sale otra huella, algo se escribió en la nota (por ejemplo, la tarea quedó marcada): revisa el paso 6.

8. **Escribe Markdown.** Ve al final de la nota en Live Preview y escribe, línea por línea (no lo pegues: fíjate en cómo Obsidian aplica cada marca al escribirla):
   ```markdown
   ## Lo que aprendí

   El modo **no cambia** el archivo, solo cómo lo veo.

   1. Live Preview para escribir
   2. Source mode para revisar marcas
   3. Reading view para leer
   ```
   Al escribir `1.` y un espacio, Obsidian continúa la lista numerada sola al pulsar `Enter`. Pulsa `Enter` dos veces seguidas para salir de la lista.

   Comprueba el final del archivo:
   ```bash
   tail -7 "starter/Guía de modos.md"
   ```
   ```
   ## Lo que aprendí

   El modo **no cambia** el archivo, solo cómo lo veo.

   1. Live Preview para escribir
   2. Source mode para revisar marcas
   3. Reading view para leer
   ```

9. **Modo por defecto.** Abre **Settings** (`Ctrl+,`), escribe `default view` en el buscador y cambia **Default view for new tabs** a **Reading view**. En la terminal:
   ```bash
   jq . starter/.obsidian/app.json
   ```
   ```
   {
     "defaultViewMode": "preview"
   }
   ```
   Abre **Otra nota** con `Ctrl+clic`: se abre en lectura. Ahora busca `editing mode` en **Settings** y cambia **Default editing mode** a **Source mode**:
   ```bash
   jq . starter/.obsidian/app.json
   ```
   ```
   {
     "defaultViewMode": "preview",
     "livePreview": false
   }
   ```
   Deja los dos ajustes como estaban (**Editing view** y **Live Preview**) y comprueba que las claves vuelven a sus valores por defecto:
   ```bash
   jq -c . starter/.obsidian/app.json
   ```
   Algo como `{"defaultViewMode":"source","livePreview":true}`: algunas versiones borran la clave al volver al valor por defecto y otras la dejan con ese valor. Las dos formas son equivalentes.

## Criterios de éxito

- [ ] La huella del paso 7 coincide con la del paso 2.
- [ ] `tail -7` muestra la sección **Lo que aprendí** completa (paso 8).
- [ ] `app.json` mostró `defaultViewMode` y `livePreview` al cambiar esos ajustes (paso 9).
- [ ] Puedes explicar para qué sirve cada modo.

## Reto extra

En Source mode, escribe al final `%%Esto no se ve al leer%%` y cambia a Reading view. ¿Qué pasa con ese texto? ¿Sigue en el archivo? Compruébalo con `tail -1`. (Lo estudiarás en la semana 02.)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Recorrer la interfaz](../lab-02-recorrer-la-interfaz/README.md) | [Lab 04 — Ajustes y archivos JSON](../lab-04-ajustes-y-archivos-json/README.md) → |

[↑ Semana 01](../../README.md)
