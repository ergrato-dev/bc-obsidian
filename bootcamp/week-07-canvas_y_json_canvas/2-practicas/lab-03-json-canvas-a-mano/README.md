# Lab 03 — JSON Canvas a mano

⏱ Duración estimada: ~90 min

## Objetivo

Escribir un canvas desde la terminal siguiendo la especificación JSON Canvas 1.0, abrirlo en Obsidian, cambiarlo con `jq` y generar un canvas entero a partir de la lista de notas del vault.

## Contexto

- Campos de `nodes` y `edges`, coordenadas y orden de la lista en la [teoría 03](../../1-teoria/03-json-canvas.md); precauciones para editar por fuera en la [teoría 04](../../1-teoria/04-canvas-en-el-vault.md).
- En `starter/`, la nota **Luna** tiene dos secciones: `## Fases` y `## Qué buscar`.
- Regla de este lab: **antes de cambiar un `.canvas` desde la terminal, cierra su pestaña en Obsidian**. Si Obsidian lo tiene abierto, puede guardar su versión encima de la tuya.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-07-canvas_y_json_canvas/2-practicas/lab-03-json-canvas-a-mano
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-07-canvas_y_json_canvas/2-practicas/lab-03-json-canvas-a-mano/starter`).

2. **Escribir un canvas.** Copia el bloque entero en la terminal del laboratorio. `cat > archivo <<'EOF'` escribe en el archivo todo lo que va hasta la línea `EOF`:
   ```bash
   cat > "starter/maps/A mano.canvas" <<'EOF'
   {
     "nodes": [
       {"id": "grupo", "type": "group", "label": "Luna por partes",
        "x": -40, "y": -60, "width": 740, "height": 380},
       {"id": "fases", "type": "file", "file": "domain/Luna.md", "subpath": "#Fases",
        "x": 0, "y": 0, "width": 300, "height": 200},
       {"id": "buscar", "type": "file", "file": "domain/Luna.md", "subpath": "#Qué buscar",
        "x": 360, "y": 0, "width": 300, "height": 200},
       {"id": "nota", "type": "text", "text": "Dos trozos de la **misma** nota, uno junto a otro.",
        "x": 0, "y": 230, "width": 660, "height": 60}
     ],
     "edges": [
       {"id": "e1", "fromNode": "fases", "fromSide": "right",
        "toNode": "buscar", "toSide": "left", "label": "decide qué buscar"}
     ]
   }
   EOF
   ```
   (sin salida)

   Fíjate en lo que no hay: ningún `color`, ningún `fromEnd` ni `toEnd`. Son opcionales y valen su valor por defecto.

3. **Validar antes de abrir.**
   ```bash
   jq . "starter/maps/A mano.canvas" > /dev/null && echo "JSON válido"
   jq -r '.nodes[] | "\(.id)\t\(.type)\t\(.subpath // "")"' "starter/maps/A mano.canvas"
   ```
   ```
   JSON válido
   grupo	group	
   fases	file	#Fases
   buscar	file	#Qué buscar
   nota	text	
   ```
   El grupo va primero en la lista: se dibuja debajo de todo, como fondo.

4. **Abrirlo en Obsidian.** En **Files**, clic en `maps/A mano.canvas` y pulsa `Shift+1`. Comprueba:
   - Las dos tarjetas muestran la misma nota, pero cada una solo su sección: eso hace `subpath`. Es lo mismo que **Narrow to heading...** en el menú de una tarjeta.
   - La conexión tiene flecha en **Qué buscar**: `toEnd` vale `arrow` por defecto.
   - **Luna por partes** enmarca las tres tarjetas porque sus rectángulos caben en el del grupo.

5. **Añadir una tarjeta con jq.** Cierra la pestaña del canvas en Obsidian. En la terminal:
   ```bash
   jq '.nodes += [{"id": "spec", "type": "link", "url": "https://jsoncanvas.org/spec/1.0/", "x": 760, "y": -60, "width": 400, "height": 380}]' "starter/maps/A mano.canvas" > /tmp/c.json && mv /tmp/c.json "starter/maps/A mano.canvas"
   jq -r '.nodes[].id' "starter/maps/A mano.canvas"
   ```
   ```
   grupo
   fases
   buscar
   nota
   spec
   ```
   `.nodes += [ ... ]` añade al final de la lista. `jq` no edita en el sitio: escribe a `/tmp/c.json` y `mv` reemplaza el original. Abre el canvas otra vez: la especificación aparece a la derecha del grupo, fuera de él (`x` 760 está más allá del borde derecho del grupo, en −40 + 740 = 700).

6. **Mover con jq.** Cierra la pestaña del canvas. Baja la tarjeta de texto 200 píxeles:
   ```bash
   jq -c '.nodes[] | select(.id == "nota") | {x, y, width, height}' "starter/maps/A mano.canvas"
   jq '(.nodes[] | select(.id == "nota") | .y) += 200' "starter/maps/A mano.canvas" > /tmp/c.json && mv /tmp/c.json "starter/maps/A mano.canvas"
   jq -c '.nodes[] | select(.id == "nota") | {x, y, width, height}' "starter/maps/A mano.canvas"
   ```
   ```
   {"x":0,"y":230,"width":660,"height":60}
   {"x":0,"y":430,"width":660,"height":60}
   ```
   Abre el canvas: la tarjeta quedó fuera del grupo, porque su borde inferior (430 + 60 = 490) pasa del borde inferior del grupo (−60 + 380 = 320). `y` crece hacia abajo. Arrástrala con el ratón dentro del grupo otra vez.

7. **Lo que reescribe Obsidian.** Con el canvas abierto, mueve cualquier tarjeta un poco. Después:
   ```bash
   head -n 4 "starter/maps/A mano.canvas"
   jq -r '.nodes[].id' "starter/maps/A mano.canvas" | sort
   ```
   Algo como:
   ```
   {
   	"nodes":[
   		{"id":"grupo","type":"group","x":-40,"y":-60,"width":740,"height":380,"label":"Luna por partes"},
   		{"id":"fases","type":"file","file":"domain/Luna.md","subpath":"#Fases","x":0,"y":0,"width":300,"height":200},
   buscar
   fases
   grupo
   nota
   spec
   ```
   Obsidian guardó el archivo con su formato: tabuladores y un nodo por línea. Los ids que escribiste se conservan; el orden de las claves y de la lista puede cambiar, el contenido no.

8. **Un color a mano.** Cierra la pestaña del canvas.
   ```bash
   jq '(.nodes[] | select(.id == "grupo") | .color) = "#a882ff"' "starter/maps/A mano.canvas" > /tmp/c.json && mv /tmp/c.json "starter/maps/A mano.canvas"
   jq -r '.nodes[] | select(.id == "grupo") | .color' "starter/maps/A mano.canvas"
   ```
   ```
   #a882ff
   ```
   Ábrelo: el grupo es morado. Un hexadecimal fija el tono exacto; `"1"` a `"6"` dejan el tono al tema. En **Set color**, el hexadecimal aparece como color personalizado.

9. **Generar un canvas entero.** Escribir a mano escala mal; generar, sí. Este comando crea una tarjeta por cada nota de `domain/`, en una rejilla de tres columnas:
   ```bash
   ls starter/domain | jq -R -s 'split("\n") | map(select(length > 0)) | to_entries | {nodes: map({id: "n\(.key)", type: "file", file: "domain/\(.value)", x: ((.key % 3) * 300), y: ((.key / 3 | floor) * 160), width: 260, height: 120}), edges: []}' > "starter/maps/Todas las notas.canvas"
   jq -r '.nodes[] | "\(.x)\t\(.y)\t\(.file)"' "starter/maps/Todas las notas.canvas"
   ```
   ```
   0	0	domain/Binoculares 10x50.md
   300	0	domain/Júpiter.md
   600	0	domain/Luna.md
   0	160	domain/Pléyades.md
   300	160	domain/Saturno.md
   600	160	domain/Telescopio refractor.md
   ```
   Lee el filtro por partes: `split` parte la lista de `ls` en líneas, `to_entries` numera cada nombre (`.key` 0, 1, 2…), `.key % 3` da la columna y `.key / 3 | floor` la fila. Ábrelo en Obsidian: seis tarjetas ordenadas, listas para conectar.

## Criterios de éxito

- [ ] `maps/A mano.canvas` se abre en Obsidian con el grupo, dos secciones de **Luna**, la tarjeta de texto y la de la especificación (pasos 2 a 6).
- [ ] La tarjeta de texto está otra vez dentro del grupo (paso 6).
- [ ] El grupo tiene color `#a882ff` (paso 8).
- [ ] `maps/Todas las notas.canvas` tiene una tarjeta por cada nota de `domain/` (paso 9).
- [ ] Puedes explicar por qué hay que cerrar el canvas en Obsidian antes de editarlo con `jq` (Contexto y paso 7).

## Reto extra

Añade al canvas generado, con `jq`, una conexión de `n0` (Binoculares) a `n2` (Luna) con la etiqueta `cráteres grandes`. Pista: `.edges += [{...}]`, con los campos obligatorios de la teoría 03. Valida con `jq` y ábrelo.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Conexiones, grupos y color](../lab-02-conexiones-y-grupos/README.md) | [Lab 04 — Depurar un canvas roto](../lab-04-canvas-roto/README.md) → |

[↑ Semana 07](../../README.md)
