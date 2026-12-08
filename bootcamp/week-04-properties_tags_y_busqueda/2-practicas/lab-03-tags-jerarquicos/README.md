# Lab 03 — Tags jerárquicos

⏱ Duración estimada: ~90 min

## Objetivo

Ordenar un vault con tags desordenados: unificar variantes en un vocabulario jerárquico, pasar a property lo que es un estado y distinguir qué cuenta como tag y qué no.

## Contexto

- Tags, jerarquía y cuándo usar tag, enlace o property en la [teoría 03](../../1-teoria/03-tags.md).
- `starter/` tiene seis notas etiquetadas sin criterio, como suele pasar cuando cada nota se etiqueta en un día distinto.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-04-properties_tags_y_busqueda/2-practicas/lab-03-tags-jerarquicos
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-04-properties_tags_y_busqueda/2-practicas/lab-03-tags-jerarquicos/starter`). Abre la vista de tags: paleta → **Tags view: Show tags**. Aparece en la barra lateral con cada tag y su número de notas.

2. **Inventario.**
   ```bash
   vaultcheck tags starter
   ```
   ```
   cumulo
   equipo
   observado
   pendiente
   planeta
   planetas
   planets
   ```
   (`vaultcheck` los muestra en minúsculas, como los compara Obsidian.) Tres tags dicen lo mismo: `planeta`, `planetas` y `planets`. Busca en Obsidian `tag:#planeta` (`Ctrl+Shift+F`): solo sale Júpiter. Saturno y Marte quedan fuera aunque también son planetas.

3. **Lo que no es tag.** Abre **Nebulosa de Orión**: termina en `#2026`, pero no aparece en la vista Tags. Un tag necesita al menos un carácter que no sea número. Déjalo: es texto, no tag.

4. **Decide el vocabulario.** Escríbelo antes de tocar las notas. En este lab:

   | Antes | Después | Por qué |
   |---|---|---|
   | `planeta`, `planetas`, `Planets` | `topic/planets` | Un solo tag por tema, con prefijo |
   | `cumulo` | `topic/clusters` | Mismo prefijo, en inglés |
   | `equipo` | `topic/instruments` | |
   | (nada) | `topic/nebulae` | La nebulosa no tenía tema |
   | `observado` | property `observed: true` | Es un **estado**: sí o no |
   | `pendiente` | `#pending` en el texto | Marca un párrafo concreto, no la nota |

5. **Aplica los temas en la property `tags`.** En **Júpiter**, haz clic en el valor `planeta` de la property `tags`, bórralo y escribe `topic/planets`. Repite en **Saturno**. En **Marte**, borra `#Planets` del texto y añade la property `tags` (**Add file property** → `tags`) con `topic/planets`. Comprueba:
   ```bash
   grep -rl "topic/planets" starter --include=*.md | sort
   ```
   ```
   starter/Júpiter.md
   starter/Marte.md
   starter/Saturno.md
   ```
   Haz lo mismo con **Pléyades** (`topic/clusters`), **Binoculares 10x50** (`topic/instruments`, borrando `#equipo` del texto) y **Nebulosa de Orión** (`topic/nebulae`).

6. **Un estado es una property.** En **Júpiter** y **Pléyades**, borra `#observado` del texto y añade la property `observed` con tipo **Checkbox**, marcada. Comprueba:
   ```bash
   grep -l "^observed: true" starter/*.md
   ```
   ```
   starter/Júpiter.md
   starter/Pléyades.md
   ```
   Con una property, "no observado" también es un valor (`false`) y se puede buscar; con un tag, solo existe la marca.

7. **Un tag en el texto.** En **Marte**, cambia `#pendiente` por `#pending`. Se queda en el párrafo de la oposición: indica qué parte de la nota está pendiente.

8. Comprueba el inventario final:
   ```bash
   vaultcheck tags starter
   ```
   ```
   pending
   topic/clusters
   topic/instruments
   topic/nebulae
   topic/planets
   ```

9. **La jerarquía en acción.** En la vista **Tags**, `topic` aparece como carpeta con sus cuatro hijos (si ves la lista plana, activa **Show nested tags** en el menú de la vista). En el buscador:
   - `tag:#topic/planets`: 3 notas.
   - `tag:#topic`: 6 notas, porque buscar el padre incluye a los hijos.

## Criterios de éxito

- [ ] `vaultcheck tags starter` imprime exactamente los cinco tags del paso 8.
- [ ] Júpiter y Pléyades tienen `observed: true` (paso 6).
- [ ] Puedes explicar por qué `observado` pasó a property y `pending` se quedó como tag en el texto.

## Reto extra

Busca `tag:#topic -tag:#topic/planets`. ¿Qué notas salen y por qué? Escribe una búsqueda que encuentre los planetas que todavía no has observado (pista: la teoría 04 explica cómo buscar por property).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Depurar YAML roto](../lab-02-yaml-roto/README.md) | [Lab 04 — Operadores de búsqueda](../lab-04-operadores-de-busqueda/README.md) → |

[↑ Semana 04](../../README.md)
