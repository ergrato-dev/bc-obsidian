# Lab 01 — Formato básico y tablas

⏱ Duración estimada: ~90 min

## Objetivo

Escribir una nota con encabezados, formato en línea, listas anidadas, bloque de código y tabla, y comprobar en el archivo que cada marca quedó bien escrita.

## Contexto

- Sintaxis completa en la [teoría 01](../../1-teoria/01-markdown-basico.md).
- `starter/Referencia.md` es el modelo: ábrelo en Reading view para ver el resultado y en Source mode para ver las marcas.
- Escribirás tu propia nota, **Ficha de observación**, desde cero.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-02-obsidian_flavored_markdown/2-practicas/lab-01-formato-basico-y-tablas
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-02-obsidian_flavored_markdown/2-practicas/lab-01-formato-basico-y-tablas/starter`). Abre **Referencia**, pásala a Reading view (`Ctrl+E`) y después a Source mode (paleta → **Toggle Live Preview/Source mode**). Compara las dos vistas.

2. Vuelve a Live Preview (mismo comando). Crea una nota nueva con `Ctrl+N` y titúlala `Ficha de observación`. Escribe el encabezado y un párrafo:
   ```markdown
   # Ficha de observación

   Noche del sábado en el **parque del barrio**. Cielo *casi* despejado.
   ```
   Comprueba:
   ```bash
   cat "starter/Ficha de observación.md"
   ```
   ```
   # Ficha de observación

   Noche del sábado en el **parque del barrio**. Cielo *casi* despejado.
   ```

3. **Una línea en blanco importa.** Añade al final, **sin** línea en blanco antes:
   ```markdown
   Temperatura: 14 °C.
   ```
   Pasa a Reading view: en Obsidian se ve en otra línea, pero sigue siendo el **mismo párrafo** (en otros visores se uniría a la línea anterior). Vuelve a editar, pon una línea en blanco delante de `Temperatura` y fíjate en la separación mayor entre párrafos en Reading view.

4. **Lista anidada.** Añade una sección con línea en blanco antes. Para anidar, pulsa `Tab` al principio del elemento; `Shift+Tab` lo saca un nivel:
   ```markdown

   ## Equipo

   - Binoculares 10x50
     - Trípode con adaptador
   - Linterna roja
   ```
   Comprueba la sangría en el archivo:
   ```bash
   grep -n -- "- " "starter/Ficha de observación.md"
   ```
   ```
   9:- Binoculares 10x50
   10:	- Trípode con adaptador
   11:- Linterna roja
   ```
   La línea 10 empieza con un tabulador (Obsidian usa `Tab` por defecto; si en tu salida ves espacios, también es válido).

5. **Tareas.** Añade:
   ```markdown

   ## Pendiente

   - [ ] Anotar la fase de la Luna
   - [ ] Fotografiar Júpiter
   ```
   Marca la primera con un clic y comprueba:
   ```bash
   grep -c "\- \[x\]" "starter/Ficha de observación.md"
   ```
   ```
   1
   ```

6. **Tabla.** Añade una tabla de lo observado. En Live Preview, tras escribir la cabecera y la fila de guiones, Obsidian la convierte en una tabla editable: `Tab` salta a la celda siguiente y `Enter` crea fila nueva.
   ```markdown

   ## Observado

   | Objeto | Instrumento | Calidad |
   |---|---|:--:|
   | Luna | Binoculares | 4/5 |
   | Júpiter | Binoculares | 2/5 |
   ```
   Comprueba que hay 4 líneas de tabla:
   ```bash
   grep -c "^|" "starter/Ficha de observación.md"
   ```
   ```
   4
   ```
   Prueba el editor de tablas: clic derecho en una celda → añade una fila con Saturno. El conteo sube a `5`.

7. **Código y escape.** Añade:
   ~~~markdown

   ## Notas técnicas

   Las fotos se copian con `cp`. Un nombre con asteriscos: \*luna\*.

   ```bash
   cp DSC_0001.jpg attachments/
   ```
   ~~~
   (Las tres comillas invertidas abren y cierran el bloque.) En Reading view, `\*luna\*` se ve con los asteriscos y no en cursiva.

8. Cuenta los encabezados de tu nota:
   ```bash
   grep -c "^#" "starter/Ficha de observación.md"
   ```
   ```
   5
   ```
   Los mismos que **Referencia**: un `#` y cuatro `##`.
   Si te sale otro número, revisa que cada encabezado empiece en la primera columna con `#` y un espacio.

## Criterios de éxito

- [ ] **Ficha de observación** tiene 5 encabezados, una lista anidada, dos tareas (una marcada), una tabla y un bloque de código (pasos 2 a 8).
- [ ] Puedes explicar la diferencia entre un salto de línea y una línea en blanco (paso 3).
- [ ] `\*luna\*` se ve con asteriscos en Reading view (paso 7).

## Reto extra

Copia la tabla del paso 6 y alinea la columna **Calidad** a la derecha. ¿Qué cambia en la fila de guiones?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Callouts](../lab-02-callouts/README.md) → |

[↑ Semana 02](../../README.md)
