# Lab 03 — Fórmulas y resúmenes

⏱ Duración estimada: ~90 min

## Objetivo

Añadir al catálogo columnas calculadas con fórmulas (aritmética, condiciones, fechas y listas), resúmenes al pie de la tabla y una base embebida que cambia según la nota que la contiene (`this`).

## Contexto

- Tipos de property, operadores, funciones, valores vacíos y `this`: [teoría 03](../../1-teoria/03-formulas-y-funciones.md). Resúmenes: [teoría 02](../../1-teoria/02-vistas-filtros-y-orden.md).
- `starter/maps/Catálogo.base` tiene la vista `Todo` del lab 01, en tabla y con el filtro global de `domain/`.
- Regla práctica de astronomía que usa el paso 2: el aumento máximo útil de un instrumento es unas **dos veces su apertura en milímetros**.
- Para crear cada fórmula: **Properties** → **Add formula** → nombre → expresión en **Formula** → cierra el diálogo. Si la marca verde no aparece, la fórmula tiene un error: revísala antes de cerrar.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-08-bases/2-practicas/lab-03-formulas-y-resumenes
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-08-bases/2-practicas/lab-03-formulas-y-resumenes/starter`).

2. **Aritmética.** Abre `maps/Catálogo.base` y crea la fórmula `aumento_max`:
   ```text
   aperture_mm * 2
   ```
   Márcala en **Properties** para que salga como columna. Compara con las aperturas:
   ```bash
   grep -h '^aperture_mm:' starter/domain/*.md
   ```
   Salida:
   ```text
   aperture_mm: 50
   aperture_mm: 80
   ```
   La columna dice 100 en **Binoculares 10x50** y 160 en **Telescopio refractor**. En **Filtro lunar** y en los objetos sale vacía: no tienen `aperture_mm`, y una operación con un valor vacío da vacío. En disco:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq '.formulas'
   ```
   Algo como:
   ```json
   {
     "aumento_max": "aperture_mm * 2"
   }
   ```
   Y la columna en la vista se llama `formula.aumento_max`:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq -r '.views[0].order[]' | grep formula
   ```
   Salida:
   ```text
   formula.aumento_max
   ```

3. **Listas.** Crea la fórmula `enlaces`:
   ```text
   file.links.length
   ```
   Muéstrala. Compara la fila de **Luna** con lo que cuenta `vaultcheck`:
   ```bash
   vaultcheck links starter Luna
   ```
   Salida:
   ```text
   attachments/luna-llena.png
   domain/Binoculares 10x50.md
   domain/Telescopio refractor.md
   ```
   Tres destinos: `file.links` incluye también los enlaces del frontmatter, como `cover`. Si una nota enlaza dos veces al mismo destino, Obsidian puede contarlo dos veces y `vaultcheck` una.

4. **Condiciones.** Crea la fórmula `brillo`, que reparte los objetos en dos clases y deja vacíos los instrumentos:
   ```text
   if(type == "object", if(magnitude < 0, "muy brillante", "brillante"), "")
   ```
   Las magnitudes de los objetos:
   ```bash
   grep -h '^magnitude:' starter/domain/*.md
   ```
   Salida:
   ```text
   magnitude: -2.5
   magnitude: -12.7
   magnitude: 1.6
   magnitude: 0.5
   ```
   **Luna** y **Júpiter** (negativas) salen "muy brillante"; **Saturno** y **Pléyades**, "brillante". Prueba a quitar el `if` de fuera (deja solo `if(magnitude < 0, "muy brillante", "brillante")`): los instrumentos pasan a decir "brillante", porque comparar un vacío da falso. Vuelve a ponerlo.

5. **Fechas.** Crea la fórmula `edad`:
   ```text
   created.relative()
   ```
   La columna dice hace cuánto se creó cada nota (algo como `2 months ago`; el texto depende del día en que hagas el lab). Crea otra, `mes`:
   ```text
   created.format("YYYY-MM")
   ```
   Agrupa la vista `Todo` por `formula.mes` (**Group** → **Group by** → `mes`): una fórmula sirve para agrupar igual que una property. Quita el grupo después.

6. **Una fórmula en un filtro.** **Add view** → nombre `Antiguas`, layout **Table**. Filtro de esta vista (editor avanzado):
   ```text
   created < date("2026-11-01")
   ```
   Quedan las notas creadas en octubre:
   ```bash
   grep -l '^created: 2026-10' starter/domain/*.md
   ```
   Salida:
   ```text
   starter/domain/Binoculares 10x50.md
   starter/domain/Luna.md
   starter/domain/Telescopio refractor.md
   ```
   `date("…")` convierte el texto en fecha; sin él compararías una fecha con un texto.

7. **Resúmenes.** Vuelve a `Todo`. Clic derecho sobre la cabecera `magnitude` → **Summarize…** → **Average**. Clic derecho sobre `formula.enlaces` (la cabecera dice `enlaces`) → **Summarize…** → **Sum**. Comprueba la media a mano:
   ```bash
   grep -h '^magnitude:' starter/domain/*.md | awk '{s += $2; n++} END {print s / n}'
   ```
   Salida:
   ```text
   -3.275
   ```
   La media solo cuenta las 4 notas con valor: los vacíos no suman como cero. En disco:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq '.views[0].summaries'
   ```
   Algo como:
   ```json
   {
     "magnitude": "Average",
     "formula.enlaces": "Sum"
   }
   ```

8. **Un resumen propio.** Clic derecho sobre `magnitude` → **Summarize…** → **Add summary**. Nombre: `Media redondeada`. Fórmula:
   ```text
   values.mean().round(1)
   ```
   El pie de la columna dice `-3.3`. `values` es la lista de valores de la columna en la vista.

9. **`this`: una base que mira a su nota.** Abre `maps/Mapa del cielo.md` y añade al final este bloque (las líneas de ``` incluidas):
   ````markdown

   ## En tabla

   ```base
   filters:
     and:
       - this.file.hasLink(file)
   views:
     - type: table
       name: Enlazadas
       order:
         - file.name
         - status
         - magnitude
   ```
   ````
   En **Reading view**, el MOC muestra una tabla con las notas que él mismo enlaza. Compáralo:
   ```bash
   vaultcheck links starter "Mapa del cielo"
   ```
   Salida:
   ```text
   domain/Luna.md
   domain/Pléyades.md
   domain/Júpiter.md
   domain/Saturno.md
   ```
   Dentro de la nota, `this` es el MOC; `file` es cada archivo que la base prueba. Añade `- [[Binoculares 10x50]]` a la lista del MOC: la tabla gana una fila sin tocar el bloque.

## Criterios de éxito

- [ ] `Catálogo.base` tiene las fórmulas `aumento_max`, `enlaces`, `brillo`, `edad` y `mes` (pasos 2 a 5).
- [ ] `brillo` queda vacía en los instrumentos (paso 4).
- [ ] La vista `Antiguas` muestra las 3 notas de octubre (paso 6).
- [ ] `Todo` tiene resúmenes en `magnitude` y `formula.enlaces`, y uno propio redondeado (pasos 7 y 8).
- [ ] **Mapa del cielo** muestra una tabla con las notas que enlaza (paso 9).
- [ ] Puedes explicar por qué la media de `magnitude` no cuenta los instrumentos (paso 7).

## Reto extra

Crea una fórmula `ficha` que dé, por ejemplo, `Júpiter · object · draft` (pista: `+` une textos, teoría 03). Después muestra solo esa columna y `file.name` en una vista **List** nueva.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Vistas, filtros y orden](../lab-02-vistas-filtros-y-orden/README.md) | [Lab 04 — Depurar una base rota](../lab-04-base-rota/README.md) → |

[↑ Semana 08](../../README.md)
