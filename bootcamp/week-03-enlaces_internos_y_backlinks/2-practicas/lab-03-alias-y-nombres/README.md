# Lab 03 — Alias y nombres repetidos

⏱ Duración estimada: ~90 min

## Objetivo

Dar nombres alternativos a una nota con `aliases`, enlazarla por ellos, y resolver dos notas con el mismo nombre en carpetas distintas.

## Contexto

- Aliases en la [teoría 02](../../1-teoria/02-encabezados-bloques-y-alias.md); resolución por nombre en la [teoría 01](../../1-teoria/01-enlaces-internos.md).
- En astronomía un objeto tiene varios nombres: las Pléyades también son **M45** y las **Siete Hermanas**. La nota del diario de `starter/` usa esos otros nombres.
- `starter/` también tiene dos notas que se llaman `Notas.md`, una en `objetos/` y otra en `equipo/`.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-03-enlaces_internos_y_backlinks/2-practicas/lab-03-alias-y-nombres
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-03-enlaces_internos_y_backlinks/2-practicas/lab-03-alias-y-nombres/starter`). Abre el quick switcher (`Ctrl+O`) y escribe `M45`: no encuentra nada, porque ninguna nota se llama así.

2. **Añadir aliases.** Abre **Pléyades**. Paleta (`Ctrl+P`) → **Add file property**. En el nombre escribe `aliases` y elige la sugerencia. En el valor escribe `M45`, `Enter`, `Siete Hermanas`, `Enter`. Mira el archivo:
   ```bash
   head -6 starter/objetos/Pléyades.md
   ```
   ```
   ---
   aliases:
     - M45
     - Siete Hermanas
   ---
   # Pléyades
   ```
   Obsidian escribió el frontmatter (el bloque entre `---`) por ti. Lo estudiarás a fondo en la semana 04.

3. **Encontrar por alias.** `Ctrl+O` → `M45`: ahora aparece **Pléyades** con el alias al lado. Con `Esc` cierra el switcher.

4. **Enlazar por alias.** En **Noche del 12 de octubre**, borra `M45`, escribe `[[M45` y elige la sugerencia del alias. Obsidian escribe:
   ```markdown
   [[Pléyades|M45]]
   ```
   El destino es el archivo; `M45` es solo el texto visible. Comprueba:
   ```bash
   vaultcheck links starter "Noche del 12 de octubre"
   ```
   ```
   objetos/Pléyades.md
   ```

5. **Unlinked mentions con alias.** Abre **Pléyades** y la vista **Backlinks**. En **Unlinked mentions** aparece la nota del diario por `Siete Hermanas`. Pulsa **Link** junto a esa mención: Obsidian la convierte en `[[Pléyades|Siete Hermanas]]`.
   ```bash
   grep -o "\[\[[^]]*\]\]" "starter/diario/Noche del 12 de octubre.md"
   ```
   ```
   [[Pléyades|M45]]
   [[Pléyades|Siete Hermanas]]
   ```

6. Repite los pasos 2 y 4 para la **Nebulosa de Orión** con el alias `M42`. Al final, un destino por enlace en el orden del texto:
   ```bash
   vaultcheck links starter "Noche del 12 de octubre"
   ```
   ```
   objetos/Pléyades.md
   objetos/Nebulosa de Orión.md
   objetos/Pléyades.md
   ```

7. **Nombres repetidos.** Abre **Índice** y escribe `[[Notas`. La lista muestra dos **Notas**, cada una con su carpeta. Elige la de `equipo`. Obsidian escribe la ruta para que no haya ambigüedad:
   ```bash
   grep -o "\[\[[^]]*\]\]" starter/Índice.md
   ```
   ```
   [[equipo/Notas]]
   ```
   Añade también la de objetos, eligiéndola de la lista. Comprueba a dónde apuntan:
   ```bash
   vaultcheck links starter Índice
   ```
   ```
   equipo/Notas.md
   objetos/Notas.md
   ```

8. **Quitar la ambigüedad.** Un nombre que se repite obliga a escribir rutas largas. Renombra `objetos/Notas` a `Pendientes de objetos` y `equipo/Notas` a `Pendientes de equipo` desde **Files**. Obsidian actualiza los enlaces de Índice:
   ```bash
   grep -o "\[\[[^]]*\]\]" starter/Índice.md
   ```
   Algo como:
   ```
   [[Pendientes de equipo]]
   [[Pendientes de objetos]]
   ```
   Con nombres únicos ya no hace falta la carpeta. (Según la versión, Obsidian puede conservar la ruta: `[[equipo/Pendientes de equipo]]`. Ambas formas funcionan.)

9. Comprueba todo el vault:
   ```bash
   vaultcheck broken-links starter --strict
   ```
   ```
   sin enlaces rotos
   ```

## Criterios de éxito

- [ ] Pléyades tiene dos aliases y la Nebulosa de Orión uno (pasos 2 y 6).
- [ ] La nota del diario enlaza tres veces por alias (paso 6).
- [ ] No quedan dos notas con el mismo nombre (paso 8).
- [ ] `vaultcheck broken-links starter --strict` imprime `sin enlaces rotos` (paso 9).

## Reto extra

Añade el alias `Luna` a la nota **Pléyades** (por error a propósito). ¿Qué pasa al escribir `[[Luna` en otra nota si también existe una nota **Luna**? Explica por qué un alias no debe repetir el nombre de otra nota. Quita el alias al terminar.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Encabezados y bloques](../lab-02-encabezados-y-bloques/README.md) | [Lab 04 — Backlinks y menciones](../lab-04-backlinks-y-menciones/README.md) → |

[↑ Semana 03](../../README.md)
