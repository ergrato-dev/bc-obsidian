# Lab 01 — Properties y tipos

⏱ Duración estimada: ~90 min

## Objetivo

Añadir properties con el editor de Obsidian, elegir su tipo y comprobar en disco qué escribe Obsidian en la nota y en `.obsidian/types.json`.

## Contexto

- Properties, YAML y tipos en la [teoría 01](../../1-teoria/01-properties-y-yaml.md); el editor en la [teoría 02](../../1-teoria/02-trabajar-con-properties.md).
- `starter/` tiene tres notas sin frontmatter: **Luna**, **Júpiter** y **Binoculares 10x50**.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-04-properties_tags_y_busqueda/2-practicas/lab-01-properties-y-tipos
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-04-properties_tags_y_busqueda/2-practicas/lab-01-properties-y-tipos/starter`). Comprueba que el frontmatter se ve como tabla: **Settings → Editor → Properties in document** en **Visible**.

2. **Primera property.** Abre **Luna**. Paleta (`Ctrl+P`) → **Add file property** (o `Ctrl+;` / `Cmd+;`). Nombre: `type`. Valor: `concept`. Mira el archivo:
   ```bash
   head -4 starter/Luna.md
   ```
   ```
   ---
   type: concept
   ---
   # Luna
   ```

3. **Una property de texto con valores cerrados.** Añade `status` con valor `draft`. En este vault, `status` solo admitirá `draft`, `review` o `done`.

4. **Una fecha.** Añade `created`. Antes de escribir el valor, haz clic en el icono a la izquierda del nombre → **Property type** → **Date**. Aparece un selector de fecha: elige el 7 de diciembre de 2026 (o escribe `2026-12-07`).

5. **Un número y una casilla.** Añade `rating` con tipo **Number** y valor `4`. Añade `reviewed` con tipo **Checkbox** y déjala sin marcar. Mira el archivo completo:
   ```bash
   head -8 starter/Luna.md
   ```
   ```
   ---
   type: concept
   status: draft
   created: 2026-12-07
   rating: 4
   reviewed: false
   ---
   # Luna
   ```

6. **Dónde se guardan los tipos.**
   ```bash
   jq . starter/.obsidian/types.json
   ```
   Algo como:
   ```json
   {
     "types": {
       "created": "date",
       "rating": "number",
       "reviewed": "checkbox"
     }
   }
   ```
   Los tipos son por **nombre** y para todo el vault: la próxima nota que use `created` ya tendrá el selector de fecha. (`type` y `status` no aparecen porque **Text** es el tipo por defecto.)

7. **Leer valores desde la terminal.** `vaultcheck prop` imprime el valor como lo lee un programa:
   ```bash
   vaultcheck prop starter Luna rating
   vaultcheck prop starter Luna created
   vaultcheck prop starter Luna reviewed
   ```
   ```
   4
   "2026-12-07"
   false
   ```
   `4` y `false` salen sin comillas: son número y booleano. La fecha sale como texto ISO.

8. **Una property que es un enlace.** Abre **Júpiter**. Añade `type: concept`, `status: draft` y `created` (el selector de fecha ya aparece solo). Después añade `seen_with` con tipo **List**; en el valor escribe `[[Bin` y elige **Binoculares 10x50**. Mira el YAML:
   ```bash
   sed -n '/^seen_with/,/^---/p' starter/Júpiter.md
   ```
   ```
   seen_with:
     - "[[Binoculares 10x50]]"
   ---
   ```
   Obsidian puso las comillas. Es un enlace de verdad:
   ```bash
   vaultcheck backlinks starter "Binoculares 10x50"
   ```
   ```
   Júpiter.md
   ```
   Abre **Binoculares 10x50** y la vista **Backlinks**: Júpiter aparece en **Linked mentions**.

9. **Qué notas no tienen las properties básicas.**
   ```bash
   vaultcheck require-props starter --keys type,status,created
   ```
   ```
   Binoculares 10x50.md: falta type, status, created
   ```
   Añádelas a **Binoculares 10x50** con `type: instrument`. Vuelve a ejecutar el comando:
   ```
   todas las notas tienen type, status, created
   ```

10. **La vista All properties.** Paleta → **Properties view: Show all properties**. En la barra lateral aparecen todas las properties del vault con su icono de tipo y el número de notas que las usan: `type` 3, `status` 3, `created` 3, `rating` 1, `reviewed` 1, `seen_with` 1.

11. **El YAML detrás de la tabla.** **Settings → Editor → Properties in document → Source**. Vuelve a **Luna**: ahora ves el YAML tal cual, editable como texto. Vuelve a dejarlo en **Visible**.

## Criterios de éxito

- [ ] Luna tiene cinco properties de cuatro tipos distintos (paso 5).
- [ ] `types.json` tiene `created` como `date` y `rating` como `number` (paso 6).
- [ ] Binoculares 10x50 tiene un backlink desde una property (paso 8).
- [ ] `vaultcheck require-props starter --keys type,status,created` imprime `todas las notas tienen type, status, created` (paso 9).

## Reto extra

En **Luna**, cambia el tipo de `rating` a **Text** y escribe `10`. Después, en Júpiter, añade `rating: 9`. Vuelve a ponerlo en **Number**. ¿Por qué el orden `9` < `10` solo es correcto como número? Explícalo con lo que leíste en la teoría 01.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Depurar YAML roto](../lab-02-yaml-roto/README.md) → |

[↑ Semana 04](../../README.md)
