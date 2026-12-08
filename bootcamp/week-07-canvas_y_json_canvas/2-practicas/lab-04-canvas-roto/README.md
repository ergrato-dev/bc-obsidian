# Lab 04 — Depurar un canvas roto

⏱ Duración estimada: ~90 min

## Objetivo

Diagnosticar y reparar desde la terminal dos canvas rotos: uno con JSON inválido y otro con JSON válido pero referencias rotas (ids repetidos, rutas que no existen y conexiones a tarjetas que no están).

## Contexto

- Campos obligatorios, ids y rutas en la [teoría 03](../../1-teoria/03-json-canvas.md); editar por fuera en la [teoría 04](../../1-teoria/04-canvas-en-el-vault.md).
- `starter/maps/` trae dos canvas rotos **a propósito**:
  - `Mapa roto.canvas`: le falta una coma.
  - `Equipo roto.canvas`: el JSON es válido, pero tiene cuatro errores de referencias.
- Obsidian no explica qué falla en un canvas: muestra una tarjeta vacía, no dibuja una conexión o no abre el archivo. El diagnóstico se hace en la terminal.
- **No abras estos canvas en Obsidian hasta el paso indicado**: si Obsidian guarda un canvas que no entendió, puedes perder lo que tenía.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-07-canvas_y_json_canvas/2-practicas/lab-04-canvas-roto
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-07-canvas_y_json_canvas/2-practicas/lab-04-canvas-roto/starter`).

2. **Diagnosticar el JSON.**
   ```bash
   jq . "starter/maps/Mapa roto.canvas"
   ```
   ```
   jq: parse error: Expected separator between values at line 5, column 3
   ```
   `jq` se detiene donde **nota** el error: en la línea 5 empieza un valor nuevo sin que nada lo separe del anterior. El error real está justo antes, al final de la línea 4:
   ```bash
   sed -n 4,5p "starter/maps/Mapa roto.canvas"
   ```
   ```
   		{"id":"luna","type":"file","file":"domain/Luna.md","x":0,"y":0,"width":260,"height":120}
   		{"id":"jupiter","type":"file","file":"domain/Júpiter.md","x":400,"y":0,"width":260,"height":120}
   ```
   En una lista JSON, cada elemento va separado del siguiente por una coma. La línea 4 termina en `}` y le falta la `,`.

3. **Reparar el JSON.** Añade la coma al final de la línea 4. Puedes hacerlo con un editor de texto (VS Code, Bloc de notas o TextEdit) o con `sed`, que cambia la línea 4 sin abrir el archivo:
   ```bash
   sed -i '4s/}$/},/' "starter/maps/Mapa roto.canvas"
   jq . "starter/maps/Mapa roto.canvas" > /dev/null && echo "JSON válido"
   jq -c '[.nodes[].id]' "starter/maps/Mapa roto.canvas"
   ```
   ```
   JSON válido
   ["titulo","luna","jupiter"]
   ```
   `4s/}$/},/` significa: en la línea 4, cambia la `}` del final de línea por `},`. Ahora sí, abre `maps/Mapa roto.canvas` en Obsidian: título, **Luna**, **Júpiter** y una flecha **después** entre ellas.

4. **El segundo canvas es JSON válido.**
   ```bash
   jq . "starter/maps/Equipo roto.canvas" > /dev/null && echo "JSON válido"
   ```
   ```
   JSON válido
   ```
   Que `jq` lo acepte solo dice que la sintaxis es correcta. Los tres diagnósticos siguientes comprueban lo que JSON no puede: que los ids y las rutas tengan sentido.

5. **Diagnóstico 1: ids repetidos.** Agrupa todos los ids (de nodos y de conexiones) y muestra los que salen más de una vez:
   ```bash
   jq -r '[.nodes[].id, .edges[].id] | group_by(.) | map(select(length > 1) | .[0]) | .[]' "starter/maps/Equipo roto.canvas"
   ```
   ```
   luna
   ```
   Dos tarjetas se llaman `luna`. Una conexión con `"toNode": "luna"` no sabe a cuál de las dos va.
   ```bash
   jq -c '.nodes[] | select(.id == "luna") | .file' "starter/maps/Equipo roto.canvas"
   ```
   ```
   "domain/Luna.md"
   "domain/Saturno.md"
   ```
   La tarjeta de **Saturno** tiene el id equivocado.

6. **Diagnóstico 2: rutas que no existen.** Recorre las rutas de las tarjetas de archivo y comprueba cada una:
   ```bash
   jq -r '.nodes[] | select(.type == "file") | .file' "starter/maps/Equipo roto.canvas" | while IFS= read -r f; do test -e "starter/$f" || echo "no existe: $f"; done
   ```
   ```
   no existe: Telescopio refractor.md
   no existe: domain/Jupiter.md
   ```
   Dos errores distintos: a la primera le falta la carpeta (en un `.canvas` no hay búsqueda por nombre, la ruta es siempre completa) y a la segunda, la tilde de `Júpiter`.

7. **Diagnóstico 3: conexiones a tarjetas que no están.**
   ```bash
   jq -r '[.nodes[].id] as $ids | .edges[] | . as $e | select((any($ids[]; . == $e.fromNode) and any($ids[]; . == $e.toNode)) | not) | "\(.id): \(.fromNode) -> \(.toNode)"' "starter/maps/Equipo roto.canvas"
   ```
   ```
   e3: refractor -> marte
   ```
   No hay ninguna tarjeta con id `marte`: la conexión **e3** no se dibuja.

8. **Ver los síntomas.** Abre `maps/Equipo roto.canvas` en Obsidian y pulsa `Shift+1`. Busca lo que dijeron los diagnósticos: dos tarjetas vacías con un aviso de archivo no encontrado y una conexión de menos (hay tres en el archivo; **casquetes polares** no aparece). **No muevas nada**, y cierra la pestaña del canvas antes de seguir.

9. **Reparar con jq.** Un solo filtro con cuatro cambios separados por `|`: cambia el id de Saturno, completa las dos rutas y borra la conexión a `marte` (este vault no tiene nota de Marte):
   ```bash
   jq '(.nodes[] | select(.file == "domain/Saturno.md") | .id) = "saturno"
     | (.nodes[] | select(.file == "Telescopio refractor.md") | .file) = "domain/Telescopio refractor.md"
     | (.nodes[] | select(.file == "domain/Jupiter.md") | .file) = "domain/Júpiter.md"
     | del(.edges[] | select(.toNode == "marte"))' "starter/maps/Equipo roto.canvas" > /tmp/c.json && mv /tmp/c.json "starter/maps/Equipo roto.canvas"
   ```
   (sin salida)

10. **Repetir los diagnósticos.**
    ```bash
    jq -r '[.nodes[].id, .edges[].id] | group_by(.) | map(select(length > 1) | .[0]) | .[]' "starter/maps/Equipo roto.canvas"
    jq -r '.nodes[] | select(.type == "file") | .file' "starter/maps/Equipo roto.canvas" | while IFS= read -r f; do test -e "starter/$f" || echo "no existe: $f"; done
    jq -r '[.nodes[].id] as $ids | .edges[] | . as $e | select((any($ids[]; . == $e.fromNode) and any($ids[]; . == $e.toNode)) | not) | "\(.id): \(.fromNode) -> \(.toNode)"' "starter/maps/Equipo roto.canvas"
    jq -c '{nodes: (.nodes | length), edges: (.edges | length)}' "starter/maps/Equipo roto.canvas"
    ```
    ```
    {"nodes":6,"edges":2}
    ```
    Los tres diagnósticos no imprimen nada. Abre el canvas en Obsidian: seis tarjetas con contenido y dos conexiones con etiqueta.

## Criterios de éxito

- [ ] `jq` acepta los dos canvas (pasos 3 y 4).
- [ ] Ningún id repetido, ninguna ruta inexistente y ninguna conexión a un id que falta (paso 10).
- [ ] `Equipo roto.canvas` tiene 6 nodos y 2 conexiones, y Obsidian los muestra todos (paso 10).
- [ ] Puedes explicar por qué un JSON válido aún puede ser un canvas roto (paso 4).

## Reto extra

Guarda los tres diagnósticos en un script `revisar-canvas.sh`, fuera del vault, que reciba la ruta del vault y la del canvas (`"$1"` y `"$2"`) y termine con `exit 1` si alguno imprime algo. Te servirá en el paso 7 del proyecto.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — JSON Canvas a mano](../lab-03-json-canvas-a-mano/README.md) | [Lab 05 — El canvas dentro del vault](../lab-05-canvas-en-el-vault/README.md) → |

[↑ Semana 07](../../README.md)
