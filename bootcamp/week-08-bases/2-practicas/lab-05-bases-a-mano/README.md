# Lab 05 — Bases a mano y embebidas

⏱ Duración estimada: ~90 min

## Objetivo

Escribir un `.base` desde la terminal, cambiarlo por fuera de Obsidian, generar varias bases con un bucle, meter una base en un bloque de código dentro de una nota y comparar versiones de una base con `diff`.

## Contexto

- Secciones del archivo, comillas y bloque `base`: [teoría 04](../../1-teoria/04-el-archivo-base.md). Layouts como **Kanban**: [teoría 02](../../1-teoria/02-vistas-filtros-y-orden.md).
- Regla de este lab: **antes de cambiar un `.base` desde la terminal, cierra su pestaña en Obsidian**.
- `cat > archivo <<'EOF'` escribe en el archivo todo lo que va hasta la línea `EOF`; `cat >> archivo` lo añade al final. Con `'EOF'` entre comillas la terminal no toca el texto; con `EOF` sin comillas sustituye las variables como `$t` (paso 5).

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-08-bases/2-practicas/lab-05-bases-a-mano
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-08-bases/2-practicas/lab-05-bases-a-mano/starter`).

2. **Escribir una base.** Copia el bloque entero en la terminal del laboratorio:
   ```bash
   cat > "starter/maps/Por estado.base" <<'EOF'
   filters:
     and:
       - file.inFolder("domain")
   formulas:
     estado: 'if(status == "done", "✅ lista", if(status == "review", "🔍 en revisión", "✏️ borrador"))'
   properties:
     file.name:
       displayName: Nota
     formula.estado:
       displayName: Estado
   views:
     - type: table
       name: Por estado
       groupBy:
         property: status
         direction: ASC
       order:
         - file.name
         - type
         - formula.estado
     - type: kanban
       name: Tablero
       groupBy:
         property: status
         direction: ASC
       groupOrder:
         - draft
         - review
         - done
   EOF
   ```
   (sin salida)

   Las comillas simples de `estado` no son obligatorias aquí, porque la fórmula empieza por `if(` y no contiene `: ` (teoría 04), pero no estorban: Obsidian lee lo de dentro. `groupOrder` fija el orden de las columnas del tablero.

3. Valida y lista las vistas:
   ```bash
   vaultcheck yaml "starter/maps/Por estado.base" | jq -r '.views[] | "\(.type)\t\(.name)"'
   ```
   Salida:
   ```text
   table	Por estado
   kanban	Tablero
   ```
   Ábrela en Obsidian. **Por estado** agrupa por `status` y la cabecera de las columnas dice **Nota** y **Estado** (`displayName`). **Tablero** reparte las notas en tres columnas, `draft`, `review` y `done`. Arrastra **Júpiter** de `draft` a `review` y compruébalo:
   ```bash
   vaultcheck prop starter Júpiter status
   ```
   Salida:
   ```text
   "review"
   ```
   Devuélvelo a `draft` arrastrándolo otra vez.

4. **Cambiarla por fuera.** Cierra la pestaña de la base en Obsidian. Añade una tercera vista al final del archivo (la sangría de dos espacios la mete dentro de `views`):
   ```bash
   cat >> "starter/maps/Por estado.base" <<'EOF'
     - type: list
       name: Lista
       order:
         - file.name
         - formula.estado
   EOF
   vaultcheck yaml "starter/maps/Por estado.base" | jq -r '.views[].name'
   ```
   Salida:
   ```text
   Por estado
   Tablero
   Lista
   ```
   Vuelve a abrir la base: el menú de vistas tiene **Lista**.

5. **Generar bases con un bucle.** Una base por cada `type`, con el mismo esqueleto:
   ```bash
   for t in object instrument; do
     cat > "starter/maps/Tipo $t.base" <<EOF
   filters:
     and:
       - file.inFolder("domain")
       - type == "$t"
   views:
     - type: table
       name: $t
       order:
         - file.name
         - status
         - created
   EOF
   done
   ls starter/maps
   ```
   Salida:
   ```text
   Mapa del cielo.md
   Por estado.base
   Tipo instrument.base
   Tipo object.base
   ```
   Comprueba que cada archivo tiene su tipo en el filtro:
   ```bash
   vaultcheck yaml starter/maps/Tipo*.base | jq -r '.filters.and[1]'
   ```
   Salida:
   ```text
   type == "instrument"
   type == "object"
   ```
   Si mañana añades un tipo `technique`, lo añades a la lista del `for` y vuelves a correrlo.

6. **Una base dentro de una nota.** Abre **Home** y añade al final (las líneas de ``` incluidas):
   ````markdown

   ## Creadas en noviembre

   ```base
   filters:
     and:
       - file.inFolder("domain")
       - created >= date("2026-11-01") && created < date("2026-12-01")
   views:
     - type: list
       name: Noviembre
       order:
         - file.name
         - created
   ```
   ````
   En **Reading view** aparece una lista. Compárala:
   ```bash
   grep -l '^created: 2026-11' starter/domain/*.md
   ```
   Salida:
   ```text
   starter/domain/Filtro lunar.md
   starter/domain/Júpiter.md
   starter/domain/Pléyades.md
   starter/domain/Saturno.md
   ```
   `vaultcheck yaml` lee archivos, no bloques. Para validar el bloque, cópialo a un archivo temporal: el primer `sed` se queda con las líneas entre ```base y ```, el segundo quita esas dos.
   ```bash
   sed -n '/^```base$/,/^```$/p' starter/Home.md | sed '1d;$d' > /tmp/bloque.base
   vaultcheck yaml /tmp/bloque.base | jq -r '.filters.and[1]'
   ```
   Salida:
   ```text
   created >= date("2026-11-01") && created < date("2026-12-01")
   ```

7. **Ver qué cambió.** Guarda una copia de la base y cámbiala en Obsidian:
   ```bash
   cp "starter/maps/Por estado.base" /tmp/antes.base
   ```
   (sin salida)

   En Obsidian, abre `Por estado.base`, vista **Por estado** → **Sort** → **Add sort** → `created` → de nueva a antigua. Cierra la pestaña y compara:
   ```bash
   diff /tmp/antes.base "starter/maps/Por estado.base"
   ```
   Algo como (los números de línea y el orden de las claves pueden variar):
   ```text
   13a14,16
   >     sort:
   >       - property: created
   >         direction: DESC
   ```
   `>` marca las líneas nuevas. Es lo mismo que verás con `git diff` cuando el vault esté en Git (semana 13): cada cambio de una base es una línea legible.

8. **Exportar.** Abre `Por estado.base` → **Results** → **Export CSV**. Guárdalo como `por-estado.csv` dentro de la carpeta `attachments` del vault. Comprueba:
   ```bash
   head -3 starter/attachments/por-estado.csv
   ```
   Algo como (las cabeceras usan los `displayName`):
   ```text
   Nota,type,Estado
   Filtro lunar,instrument,✏️ borrador
   Júpiter,object,✏️ borrador
   ```
   El CSV es una foto de ese momento: si cambias una nota, la base cambia y el CSV no.

9. **Borrar una base no borra datos.**
   ```bash
   rm "starter/maps/Tipo instrument.base"
   vaultcheck notes starter --folder domain
   vaultcheck broken-links starter
   ```
   Salida:
   ```text
   7
   sin enlaces rotos
   ```
   Las 7 notas siguen ahí con sus properties: la base solo era una consulta.

## Criterios de éxito

- [ ] `maps/Por estado.base` tiene tres vistas: `Por estado`, `Tablero` y `Lista` (pasos 2 a 4).
- [ ] Arrastrar una tarjeta en **Tablero** cambia el `status` de la nota (paso 3).
- [ ] `maps/Tipo object.base` se generó con el bucle y filtra por `type` (paso 5).
- [ ] Home muestra la lista **Noviembre** desde un bloque `base`, y el bloque valida (paso 6).
- [ ] Puedes leer en el `diff` qué añadió Obsidian al ordenar (paso 7).
- [ ] `attachments/por-estado.csv` existe (paso 8).

## Reto extra

Convierte el bloque de Home del paso 6 en un archivo `maps/Noviembre.base` con el mismo contenido (pista: el `sed` del paso 6 con `>` hacia ese archivo) y cambia el bloque por `![[Noviembre.base]]`. ¿Qué ganas y qué pierdes con cada forma? (teoría 04, último apartado).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Depurar una base rota](../lab-04-base-rota/README.md) | [Proyecto — Catálogo del dominio en una base](../../3-proyecto/README.md) → |

[↑ Semana 08](../../README.md)
