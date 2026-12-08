# Lab 04 — Operadores de búsqueda

⏱ Duración estimada: ~90 min

## Objetivo

Escribir búsquedas precisas con operadores de alcance, de property y expresiones regulares, y contrastar cada resultado con su equivalente en la terminal.

## Contexto

- Operadores en la [teoría 04](../../1-teoria/04-busqueda.md).
- `starter/` tiene ocho notas en `objetos/`, `equipo/`, `tecnicas/` e `inbox/`, con properties `type`, `status` y `tags`, y algunas tareas.
- `grep` busca texto en archivos: `-r` en subcarpetas, `-l` solo nombres de archivo, `-i` sin distinguir mayúsculas. No entiende operadores de Obsidian, pero sirve para comprobar.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-04-properties_tags_y_busqueda/2-practicas/lab-04-operadores-de-busqueda
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-04-properties_tags_y_busqueda/2-practicas/lab-04-operadores-de-busqueda/starter`). Abre la búsqueda con `Ctrl+Shift+F` (`Cmd+Shift+F`). Debajo del campo, abre las opciones (icono de ajustes) y activa **Explain search term**: Obsidian describirá en palabras lo que buscas.

2. **Una palabra.** Escribe `binoculares`. Salen 4 notas: Binoculares 10x50, Júpiter, Luna y Pléyades. Lo mismo con `grep`:
   ```bash
   grep -rli binoculares starter --include=*.md | sort
   ```
   ```
   starter/equipo/Binoculares 10x50.md
   starter/objetos/Júpiter.md
   starter/objetos/Luna.md
   starter/objetos/Pléyades.md
   ```

3. **Y y O.**
   - `lunas binoculares`: 1 nota (Júpiter). El espacio exige **las dos** palabras.
   - `saturno OR pléyades`: 3 notas (Saturno, Telescopio refractor, Pléyades).
   - `"lunas galileanas"`: 1 nota (Júpiter). Las comillas exigen la frase exacta, con las palabras juntas y en ese orden. Compara con `galileanas lunas` y lee la explicación de cada una.

4. **Excluir y acotar por carpeta.**
   - `path:objetos`: las 4 notas de `objetos/`.
   - `path:objetos -binoculares`: 1 nota (Saturno).
   ```bash
   grep -rLi binoculares starter/objetos
   ```
   ```
   starter/objetos/Saturno.md
   ```
   (`-L` lista los archivos que **no** contienen la palabra.)

5. **Nombre frente a contenido.** `luna` encuentra 4 notas, porque "luna" aparece en el texto de varias y dentro de "lunas" y "lunar". `file:luna` encuentra solo la nota **Luna**: busca en el nombre del archivo.

6. **Misma línea.** `binoculares tycho` encuentra Luna: tiene las dos palabras. `line:(binoculares tycho)` da 0 resultados, porque en Luna están en líneas distintas. `line:(anillos 80)` encuentra Saturno y Telescopio refractor: ahí sí comparten línea.

7. **Tareas.**
   - `task-todo:filtro`: la tarea pendiente de Telescopio refractor.
   - `task-done:creciente`: la tarea hecha de Luna.
   Todas las tareas pendientes, desde la terminal:
   ```bash
   grep -rn --include=*.md -- "- \[ \]" starter | sort
   ```
   ```
   starter/equipo/Telescopio refractor.md:11:- [ ] Comprar un filtro lunar
   starter/objetos/Júpiter.md:11:- [ ] Dibujar la posición de las lunas
   starter/objetos/Luna.md:16:- [ ] Fotografiar Tycho con el teléfono
   ```

8. **Por property.**
   - `[status:draft]`: 3 notas (Pléyades, Saturno, Telescopio refractor).
   - `path:objetos [status:draft]`: 2 (Pléyades, Saturno).
   - `-[status]`: 2 notas sin `status` (Contaminación lumínica, Idea del café). Así encuentras notas a las que les falta un dato.
   ```bash
   grep -rL "^status:" starter --include=*.md | sort
   ```
   ```
   starter/inbox/Idea del café.md
   starter/tecnicas/Contaminación lumínica.md
   ```

9. **Por tag.** `tag:#topic/planets`: Júpiter y Saturno. `tag:#topic`: 7 notas (todas menos la del inbox).

10. **Expresión regular.** `/\d{2,} mm/` busca dos o más cifras seguidas de " mm": 3 notas.
    ```bash
    grep -rlE "[0-9]{2,} mm" starter --include=*.md | sort
    ```
    ```
    starter/equipo/Binoculares 10x50.md
    starter/equipo/Telescopio refractor.md
    starter/objetos/Saturno.md
    ```

11. **Sin tildes.** Escribe `cafe`: encuentra **Idea del café**. Desde Obsidian 1.15 la búsqueda ignora las tildes. `grep` no:
    ```bash
    grep -rli cafe starter --include=*.md; echo "exit=$?"
    ```
    ```
    exit=1
    ```

## Criterios de éxito

- [ ] Encuentras con una sola búsqueda los borradores de `objetos/` (paso 8).
- [ ] Encuentras las notas sin `status` (paso 8).
- [ ] Puedes explicar la diferencia entre `luna`, `file:luna` y `line:(luna cráteres)`.

## Reto extra

Escribe una búsqueda que encuentre los instrumentos (`type: instrument`) que todavía no están terminados (`status` distinto de `done`). Compruébala con **Explain search term**.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Tags jerárquicos](../lab-03-tags-jerarquicos/README.md) | [Lab 05 — Búsquedas embebidas y limpieza de properties](../lab-05-busquedas-embebidas/README.md) → |

[↑ Semana 04](../../README.md)
