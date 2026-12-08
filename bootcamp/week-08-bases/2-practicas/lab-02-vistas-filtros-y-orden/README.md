# Lab 02 — Vistas, filtros y orden

⏱ Duración estimada: ~90 min

## Objetivo

Convertir una base de una sola tabla en un catálogo con tres vistas (tabla agrupada, lista de pendientes y galería de tarjetas), cada una con su filtro, su orden y su layout, y embeber una vista concreta en Home.

## Contexto

- Vistas, layouts, filtros globales y de vista, orden, grupos y límite: [teoría 02](../../1-teoria/02-vistas-filtros-y-orden.md).
- `starter/maps/Catálogo.base` ya tiene el resultado del lab 01: una vista `Todo` en tabla y el filtro global `file.inFolder("domain")`.
- La nota **Luna** tiene la property `cover: "[[luna-llena.png]]"`, una imagen de `attachments/`.
- Cuando el paso dice "Algo como", Obsidian puede escribir las claves en otro orden o añadir alguna (por ejemplo, anchos de columna). Lo que cuenta es que estén las que se nombran.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-08-bases/2-practicas/lab-02-vistas-filtros-y-orden
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-08-bases/2-practicas/lab-02-vistas-filtros-y-orden/starter`).

2. Abre `maps/Catálogo.base`. Comprueba las vistas que trae:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq -r '.views[].name'
   ```
   Salida:
   ```text
   Todo
   ```

3. **Ordenar con el menú.** En la vista `Todo`: **Sort** → **Add sort** → `created` → sentido de nueva a antigua. Añade un segundo orden: **Add sort** → `file name` → de la A a la Z. Las notas con la misma fecha (**Luna** y **Binoculares 10x50**, ambas del 5 de octubre) se desempatan por nombre. Comprueba:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq -c '.views[0].sort[]'
   ```
   Algo como:
   ```text
   {"property":"created","direction":"DESC"}
   {"property":"file.name","direction":"ASC"}
   ```

4. **Agrupar.** **Group** → **Group by** → `type`. La tabla se parte en dos secciones, `instrument` y `object`. Cuenta cuántas notas hay de cada tipo:
   ```bash
   grep -h '^type:' starter/domain/*.md | sort | uniq -c
   ```
   Salida:
   ```text
         3 type: instrument
         4 type: object
   ```
   Coincide con el tamaño de cada grupo. En disco:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq '.views[0].groupBy'
   ```
   Algo como:
   ```json
   {
     "property": "type",
     "direction": "ASC"
   }
   ```
   Clic en el título de un grupo lo pliega; vuelve a hacer clic para desplegarlo.

5. **Segunda vista: Pendientes.** Clic en el nombre de la vista (`Todo`) → **Add view**. Nombre: `Pendientes`. Layout: **List**. Crea la vista.
   Ahora un filtro solo para ella: **Filter** → sección **This view** → botón de código (`</>`) → escribe:
   ```text
   status != "done"
   ```
   La lista muestra 5 notas. Compruébalo contra las notas:
   ```bash
   grep -L '^status: done' starter/domain/*.md
   ```
   Salida:
   ```text
   starter/domain/Filtro lunar.md
   starter/domain/Júpiter.md
   starter/domain/Pléyades.md
   starter/domain/Saturno.md
   starter/domain/Telescopio refractor.md
   ```
   `grep -L` lista los archivos que **no** contienen la línea. Mira la vista en disco:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq '.views[1] | {type, name, filters}'
   ```
   Algo como:
   ```json
   {
     "type": "list",
     "name": "Pendientes",
     "filters": {
       "and": [
         "status != \"done\""
       ]
     }
   }
   ```
   El filtro global sigue en `.filters` de arriba: las dos condiciones se unen con un "y" (teoría 02).

6. **Un grupo de filtros con "None".** En `Pendientes` quieres solo objetos del cielo, sin instrumentos. **Filter** → **This view** → **Add filter group**. Cambia la conjunción del grupo a **None of the following are true** y añade la condición `type` → `is` → `instrument` (o, en el editor avanzado, `type == "instrument"`). Quedan 3 notas:
   ```bash
   grep -L '^status: done' starter/domain/*.md | xargs -d '\n' grep -L '^type: instrument'
   ```
   Salida:
   ```text
   starter/domain/Júpiter.md
   starter/domain/Pléyades.md
   starter/domain/Saturno.md
   ```
   En disco, el grupo es un `not` dentro del `and`:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq -c '.views[1].filters'
   ```
   Algo como:
   ```text
   {"and":["status != \"done\"",{"not":["type == \"instrument\""]}]}
   ```

7. **Tercera vista: Galería.** **Add view** → nombre `Galería`, layout **Cards**. Filtro de esta vista: `type == "object"`. Abre la configuración de la vista (clic derecho sobre su nombre) y en **Image property** elige `cover`. La tarjeta de **Luna** muestra la foto; las otras, sin `cover`, no tienen imagen.
   ```bash
   grep -h '^cover:' starter/domain/*.md
   ```
   Salida:
   ```text
   cover: "[[luna-llena.png]]"
   ```
   En disco:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq '.views[2] | {type, name, image}'
   ```
   Algo como:
   ```json
   {
     "type": "cards",
     "name": "Galería",
     "image": "note.cover"
   }
   ```
   Para dar foto a otro objeto, añade a su nota una property `cover` con un enlace a una imagen de `attachments/`.

8. **Orden de las vistas.** La primera vista es la que se abre por defecto. Clic en el nombre de la vista → arrastra `Pendientes` por su icono hasta arriba. Comprueba:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq -r '.views[].name'
   ```
   Salida:
   ```text
   Pendientes
   Todo
   Galería
   ```
   Vuelve a dejar `Todo` primera, arrastrándola. Repite el comando: `Todo`, `Pendientes`, `Galería`.

9. **Limitar resultados.** En `Todo`: clic en **Results** → límite `3`. La tabla enseña solo 3 notas.
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq '.views[0].limit'
   ```
   Salida:
   ```text
   3
   ```
   Quita el límite (déjalo vacío) antes de seguir.

10. **Embeber una vista concreta.** Abre **Home** y añade al final:
    ```markdown

    ## Pendientes

    ![[Catálogo.base#Pendientes]]

    ## Galería

    ![[Catálogo.base#Galería]]
    ```
    En **Reading view**, Home muestra la lista y las tarjetas. Lo que va detrás de `#` es el `name` de la vista: si renombras la vista, el embed vuelve a mostrar la primera. Comprueba que no hay enlaces rotos:
    ```bash
    vaultcheck broken-links starter
    ```
    Salida:
    ```text
    sin enlaces rotos
    ```

## Criterios de éxito

- [ ] `Todo` ordena por `created` y después por nombre, y agrupa por `type` (pasos 3 y 4).
- [ ] `Pendientes` es una lista con 3 notas: filtro propio con un grupo **None** (pasos 5 y 6).
- [ ] `Galería` usa **Cards** con `cover` como imagen (paso 7).
- [ ] `vaultcheck yaml` lista las vistas en el orden `Todo`, `Pendientes`, `Galería` (paso 8).
- [ ] Home muestra `Pendientes` y `Galería` con embeds `#Vista` (paso 10).
- [ ] Puedes explicar por qué el filtro de `domain/` va en **All views** y el de `status` en **This view** (pasos 5 y 6).

## Reto extra

Añade una cuarta vista `Tablero` con layout **Kanban** agrupada por `status`. Arrastra **Saturno** de la columna `draft` a `review` y comprueba con `vaultcheck prop starter Saturno status` qué cambió en la nota.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Tu primera base](../lab-01-primera-base/README.md) | [Lab 03 — Fórmulas y resúmenes](../lab-03-formulas-y-resumenes/README.md) → |

[↑ Semana 08](../../README.md)
