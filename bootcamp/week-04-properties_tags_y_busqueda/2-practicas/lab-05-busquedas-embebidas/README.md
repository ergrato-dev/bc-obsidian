# Lab 05 — Búsquedas embebidas y limpieza de properties

⏱ Duración estimada: ~90 min

## Objetivo

Unificar los nombres y valores de las properties de un vault con **All properties**, y construir en `Home` un panel con búsquedas `query` que se actualizan solas.

## Contexto

- **All properties** y **Rename** en la [teoría 02](../../1-teoria/02-trabajar-con-properties.md); bloques `query` en la [teoría 04](../../1-teoria/04-busqueda.md).
- `starter/` tiene seis notas con properties en español (`estado`, `fecha`) en lugar de las del bootcamp (`status`, `created`) y valores mezclados (`borrador` y `draft`). Un `Home.md` con un panel vacío.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-04-properties_tags_y_busqueda/2-practicas/lab-05-busquedas-embebidas
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-04-properties_tags_y_busqueda/2-practicas/lab-05-busquedas-embebidas/starter`). Paleta → **Properties view: Show all properties**. La lista muestra `estado`, `fecha`, `tags` y `type`, cada una con su número de notas.

2. **Renombrar en todo el vault.** Clic derecho sobre `estado` → **Rename** → `status` → `Enter`. Obsidian reescribe el nombre en cada nota que la usa. Comprueba:
   ```bash
   grep -rl "^status:" starter --include=*.md | wc -l
   grep -rl "^estado:" starter --include=*.md | wc -l
   ```
   ```
   5
   0
   ```

3. Renombra `fecha` a `created` de la misma forma. Después, clic derecho sobre `created` → **Property type** → **Date**.
   ```bash
   vaultcheck prop starter Luna created
   ```
   ```
   "2026-11-02"
   ```

4. **Valores mezclados.** Busca (`Ctrl+Shift+F`) `[status:borrador]`: salen **Júpiter** y **Binoculares 10x50**. Abre cada una y cambia el valor a `draft`. Comprueba:
   ```bash
   grep -rl "^status: draft" starter --include=*.md | sort
   ```
   ```
   starter/equipo/Binoculares 10x50.md
   starter/objetos/Júpiter.md
   starter/objetos/Saturno.md
   ```

5. **Primer bloque del panel.** Abre **Home** y escribe al final:
   ````markdown
   ### Borradores

   ```query
   [status:draft]
   ```
   ````
   Pasa a Reading view (`Ctrl+E`): debajo del título aparece una lista con las tres notas en borrador, con el número de coincidencias. Vuelve a Live Preview.

6. **El panel está vivo.** Abre **Saturno** y cambia `status` a `review`. Vuelve a **Home**: Saturno ya no está en **Borradores**. No guardaste nada: el bloque repite la búsqueda cada vez que se muestra. Devuelve Saturno a `draft`.

7. **Qué falta por completar.** Añade a Home:
   ````markdown

   ### Sin status

   ```query
   -[status] -file:Home
   ```
   ````
   Muestra **Telescopio refractor**: es la única nota sin `status` (`-file:Home` excluye el propio panel, que no tiene properties). Añade a Telescopio refractor `status: review`: el bloque queda vacío.

8. **Un bloque por tema.** Añade una tercera sección **Planetas** con el bloque `tag:#topic/planets`. Comprueba cuántos bloques tiene el panel:
   ```bash
   grep -c '^```query' starter/Home.md
   ```
   ```
   3
   ```

9. **Comprobación final.**
   ```bash
   for d in objetos equipo; do vaultcheck require-props starter --keys type,status,created --folder $d; done
   ```
   ```
   todas las notas tienen type, status, created
   todas las notas tienen type, status, created
   ```

## Criterios de éxito

- [ ] No queda ninguna property `estado` ni `fecha` (pasos 2 y 3).
- [ ] `status` solo tiene los valores `draft`, `review` y `done` (paso 4).
- [ ] Home tiene tres bloques `query` y el de **Sin status** está vacío (pasos 7 y 8).

## Reto extra

En el bloque **Borradores**, cambia la búsqueda para que muestre solo los borradores de `objetos/`. Después prueba a escribir dentro del bloque una búsqueda con un error (`[status:` sin cerrar). ¿Qué muestra Obsidian?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Operadores de búsqueda](../lab-04-operadores-de-busqueda/README.md) | [Proyecto — Properties, tags y panel de búsqueda](../../3-proyecto/README.md) → |

[↑ Semana 04](../../README.md)
