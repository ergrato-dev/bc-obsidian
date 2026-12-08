# Lab 02 — Conexiones, grupos y color

⏱ Duración estimada: ~90 min

## Objetivo

Convertir un canvas de tarjetas sueltas en un mapa que se lee: conexiones con etiqueta y dirección, colores con leyenda y grupos con nombre, comprobando cada cambio en el `.canvas`.

## Contexto

- Conexiones, grupos y color en la [teoría 02](../../1-teoria/02-conexiones-grupos-y-color.md); campos de `edges` en la [teoría 03](../../1-teoria/03-json-canvas.md).
- `starter/maps/Equipo y objetos.canvas` trae un título, dos instrumentos a la izquierda y cuatro objetos a la derecha, sin conexiones. Sus ids son legibles (`binoculares`, `luna`…) para que los comandos de este lab muestren nombres.
- La pregunta que responde el mapa: **qué instrumento muestra cada objeto**. Una flecha se lee "X permite ver Y".

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-07-canvas_y_json_canvas/2-practicas/lab-02-conexiones-y-grupos
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-07-canvas_y_json_canvas/2-practicas/lab-02-conexiones-y-grupos/starter`).

2. **Abrir el canvas.** En **Files**, clic en `maps/Equipo y objetos.canvas`. Pulsa `Shift+1` para verlo entero.
   ```bash
   jq -c '{nodes: (.nodes | length), edges: (.edges | length)}' "starter/maps/Equipo y objetos.canvas"
   ```
   ```
   {"nodes":7,"edges":0}
   ```

3. **Seis conexiones.** Para cada par: pasa el ratón por el borde derecho de la tarjeta de origen hasta ver el círculo relleno y arrástralo al borde izquierdo de la de destino.

   | Desde | Hasta |
   |---|---|
   | Binoculares 10x50 | Luna |
   | Binoculares 10x50 | Pléyades |
   | Binoculares 10x50 | Júpiter |
   | Telescopio refractor | Júpiter |
   | Telescopio refractor | Saturno |
   | Telescopio refractor | Luna |

   Si sueltas en un hueco por error, `Ctrl+Z` (`Cmd+Z` en macOS) lo deshace.
   ```bash
   jq -r '(.nodes | map({(.id): ((.file // .label // "texto") | sub("^domain/"; "") | sub("\\.md$"; ""))}) | add) as $n | .edges[] | "\($n[.fromNode]) -> \($n[.toNode]): \(.label // "")"' "starter/maps/Equipo y objetos.canvas"
   ```
   ```
   Binoculares 10x50 -> Luna: 
   Binoculares 10x50 -> Pléyades: 
   Binoculares 10x50 -> Júpiter: 
   Telescopio refractor -> Júpiter: 
   Telescopio refractor -> Saturno: 
   Telescopio refractor -> Luna: 
   ```
   El comando traduce los `fromNode` y `toNode` de cada conexión al nombre de su tarjeta. Tras los dos puntos irá la etiqueta.

4. **Etiquetas.** Doble clic sobre cada línea, escribe la etiqueta y pulsa `Escape`:

   | Conexión | Etiqueta |
   |---|---|
   | Binoculares → Luna | `cráteres grandes` |
   | Binoculares → Pléyades | `el cúmulo entero` |
   | Binoculares → Júpiter | `las cuatro lunas` |
   | Refractor → Júpiter | `bandas de nubes` |
   | Refractor → Saturno | `anillos` |
   | Refractor → Luna | `montañas del borde` |

   Repite el comando del paso 3:
   ```
   Binoculares 10x50 -> Luna: cráteres grandes
   Binoculares 10x50 -> Pléyades: el cúmulo entero
   Binoculares 10x50 -> Júpiter: las cuatro lunas
   Telescopio refractor -> Júpiter: bandas de nubes
   Telescopio refractor -> Saturno: anillos
   Telescopio refractor -> Luna: montañas del borde
   ```
   Léelas en voz alta: "los binoculares permiten ver el cúmulo entero de las Pléyades". Cada línea es una frase de conocimiento.

5. **Una relación sin dirección.** Conecta el borde inferior de **Júpiter** con el borde superior de **Saturno** y ponle la etiqueta `planetas gigantes`. No es "X permite ver Y": es una relación simétrica. Selecciona la línea (un clic) → **Line direction** en la barra de selección → **Nondirectional**.
   ```bash
   jq -c '.edges[] | select(.label == "planetas gigantes") | {fromSide, toSide, fromEnd, toEnd}' "starter/maps/Equipo y objetos.canvas"
   ```
   Algo como:
   ```
   {"fromSide":"bottom","toSide":"top","fromEnd":null,"toEnd":"none"}
   ```
   `null` significa que el campo no está escrito y vale su valor por defecto (`none` en `fromEnd`). Con `toEnd: none`, ningún extremo tiene flecha.

6. **Color con significado.** Selecciona las dos tarjetas de instrumentos (`Shift` + clic) → **Set color** (icono de paleta) en la barra de selección → naranja (el segundo). Selecciona las cuatro de objetos → cian (el quinto).
   ```bash
   jq -r '.nodes[] | select(.type == "file") | "\(.color // "-") \(.file)"' "starter/maps/Equipo y objetos.canvas" | sort
   ```
   ```
   2 domain/Binoculares 10x50.md
   2 domain/Telescopio refractor.md
   5 domain/Júpiter.md
   5 domain/Luna.md
   5 domain/Pléyades.md
   5 domain/Saturno.md
   ```
   El archivo guarda el número; el tono lo pone el tema.

7. **La leyenda.** Doble clic en un hueco bajo los instrumentos y escribe:
   ```markdown
   **Cómo se lee**

   - Naranja: instrumentos
   - Cian: objetos
   - Una flecha: «X permite ver Y»
   - Una línea sin flecha: relación simétrica
   ```
   ```bash
   jq '[.nodes[] | select(.type == "text")] | length' "starter/maps/Equipo y objetos.canvas"
   ```
   ```
   2
   ```

8. **Dos grupos.** Selecciona las dos tarjetas de instrumentos → clic derecho sobre una de ellas → **Create group**. Doble clic en el nombre del grupo → `Instrumentos` → `Enter`. Haz lo mismo con las cuatro de objetos → `Objetos`.
   ```bash
   jq -r '. as $c | .nodes[] | select(.type == "group") | . as $g | "\(.label): \([$c.nodes[] | select(.type != "group" and .x >= $g.x and .y >= $g.y and .x + .width <= $g.x + $g.width and .y + .height <= $g.y + $g.height) | (.file // "texto") | sub("^domain/"; "") | sub("\\.md$"; "")] | join(", "))"' "starter/maps/Equipo y objetos.canvas"
   ```
   Algo como:
   ```
   Instrumentos: Binoculares 10x50, Telescopio refractor
   Objetos: Luna, Pléyades, Júpiter, Saturno
   ```
   (El orden de los nombres puede variar.) El grupo no guarda una lista: el comando calcula qué tarjetas caen dentro de su rectángulo (teoría 03).

9. **Dentro y fuera.** Arrastra el grupo **Objetos** por su nombre: sus cuatro tarjetas se mueven con él. Ahora arrastra solo **Saturno** fuera del grupo y repite el comando del paso 8:
   ```
   Instrumentos: Binoculares 10x50, Telescopio refractor
   Objetos: Luna, Pléyades, Júpiter
   ```
   Nada en el archivo dice "Saturno salió del grupo": solo cambiaron sus `x` e `y`. Devuélvelo al grupo y comprueba que vuelve a aparecer.

10. **Navegar un mapa.** `Ctrl+P` (`Cmd+P` en macOS) → **Canvas: Jump to group** → **Instrumentos**: el lienzo se centra en el grupo. Después, clic derecho sobre la línea **bandas de nubes**, cerca de Júpiter → **Follow connection**: el lienzo salta al **Telescopio refractor**.

## Criterios de éxito

- [ ] El canvas tiene 7 conexiones y todas llevan etiqueta (pasos 3 a 5).
- [ ] **planetas gigantes** no tiene flechas (paso 5).
- [ ] Instrumentos en color `2` y objetos en color `5`, con una leyenda que lo explica (pasos 6 y 7).
- [ ] Los grupos **Instrumentos** y **Objetos** contienen sus tarjetas (pasos 8 y 9).

## Reto extra

Añade una conexión de **Binoculares 10x50** a **Telescopio refractor** con la etiqueta `siguiente paso` y dale color rojo. ¿Encaja en la leyenda «X permite ver Y»? Si no, cambia la leyenda o la etiqueta hasta que todo el mapa se lea igual.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Tu primer canvas](../lab-01-primer-canvas/README.md) | [Lab 03 — JSON Canvas a mano](../lab-03-json-canvas-a-mano/README.md) → |

[↑ Semana 07](../../README.md)
