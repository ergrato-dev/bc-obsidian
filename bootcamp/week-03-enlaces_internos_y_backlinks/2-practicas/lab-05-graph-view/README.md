# Lab 05 — Graph view

⏱ Duración estimada: ~90 min

## Objetivo

Leer el grafo global y el local para diagnosticar un vault: conceptos centrales, islas, huérfanas y enlaces sin resolver, y configurar filtros y grupos de color.

## Contexto

- Grafo, filtros y grupos en la [teoría 04](../../1-teoria/04-graph-view.md).
- `starter/` tiene trece notas con tres problemas escondidos que vas a encontrar mirando el grafo.
- La configuración del grafo global se guarda en `.obsidian/graph.json`.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-03-enlaces_internos_y_backlinks/2-practicas/lab-05-graph-view
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-03-enlaces_internos_y_backlinks/2-practicas/lab-05-graph-view/starter`). Abre el grafo global con `Ctrl+G` (`Cmd+G`) o la paleta → **Graph view: Open graph view**. Pasa el ratón sobre los nodos: el nombre aparece y se resaltan sus vecinos.

2. **Conceptos centrales.** El nodo más grande es el más enlazado. Compruébalo contando backlinks:
   ```bash
   for n in Luna Júpiter "Binoculares 10x50"; do printf '%s: ' "$n"; vaultcheck backlinks starter "$n" | wc -l; done
   ```
   ```
   Luna: 3
   Júpiter: 3
   Binoculares 10x50: 2
   ```

3. **Una isla.** Abajo o a un lado verás dos nodos unidos entre sí pero separados del resto: **Meteoros** y **Lluvia de Perseidas**. Se enlazan mutuamente, así que ninguna es huérfana, pero nada del resto del vault llega a ellas. Conéctalas: en **Plan de observación** añade:
   ```markdown

   En agosto, reservar una noche para los [[Meteoros]].
   ```
   En el grafo, la isla se une al resto.

4. **Huérfanas.** Abre el engranaje del grafo (arriba a la derecha) → **Filters** y desactiva **Orphans**. Desaparece **Idea suelta**. Compruébalo:
   ```bash
   vaultcheck orphans starter
   ```
   ```
   inbox/Idea suelta.md
   ```
   Una idea en `inbox/` sin enlaces es normal: está pendiente de procesar. Vuelve a activar **Orphans**.

5. **Enlaces sin resolver.** En **Filters**, desactiva **Existing files only**. Aparece un nodo gris: **Marte**, que Telescopio refractor enlaza pero no existe.
   ```bash
   vaultcheck broken-links starter
   ```
   ```
   equipo/Telescopio refractor.md -> Marte
   ```
   Crea la nota (`Ctrl+clic` sobre el enlace en Telescopio refractor) con un párrafo propio. En el grafo, el nodo gris pasa a ser normal.

6. **Grupos de color.** En el engranaje → **Groups** → **New group**. En la consulta escribe `path:objetos` y elige un color. Crea otro con `path:equipo` y otro color. Ahora ves de un vistazo qué es objeto y qué es equipo. Mira qué guardó Obsidian:
   ```bash
   jq -c '.colorGroups[] | .query' starter/.obsidian/graph.json
   ```
   ```
   "path:objetos"
   "path:equipo"
   ```
   El color de cada grupo está en `.colorGroups[].color.rgb` como un número entero.

7. **Filtro por búsqueda.** En **Filters**, en el campo de búsqueda escribe `-path:inbox`: el grafo oculta todo lo de `inbox/`. Borra el filtro al terminar.

8. **Grafo local.** Cierra el grafo global. Abre **Luna** y ejecuta **Graph view: Open local graph**: se abre a la derecha y muestra Luna con sus vecinos. Abre su engranaje y sube **Depth** de 1 a 2: aparecen los vecinos de los vecinos. Abre otra nota: el grafo local la sigue.

9. **Lo que el grafo no dice.** Cuenta las notas y los enlaces:
   ```bash
   vaultcheck notes starter
   ```
   ```
   14
   ```
   Las trece del starter más **Marte**. Con 14 notas el grafo se lee bien. Con 500 sería una nube: sirve para detectar formas (islas, huérfanas, nodos grandes), no para navegar.

## Criterios de éxito

- [ ] La isla de Meteoros está conectada al resto (paso 3).
- [ ] `vaultcheck broken-links starter` imprime `sin enlaces rotos` tras crear Marte (paso 5).
- [ ] `graph.json` tiene dos grupos de color (paso 6).
- [ ] Puedes explicar qué es una isla y por qué no es lo mismo que una nota huérfana.

## Reto extra

En **Display**, activa **Arrows**. ¿Qué indica la dirección de cada flecha? Encuentra en el grafo un par de notas con flechas en los dos sentidos.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Backlinks y menciones](../lab-04-backlinks-y-menciones/README.md) | [Proyecto — Red de enlaces del dominio](../../3-proyecto/README.md) → |

[↑ Semana 03](../../README.md)
