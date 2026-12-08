# Lab 02 — Encabezados y bloques

⏱ Duración estimada: ~90 min

## Objetivo

Enlazar e incrustar encabezados y bloques concretos de una nota larga, con identificadores automáticos y escritos a mano, y detectar los enlaces que se rompen al cambiar un encabezado.

## Contexto

- Sintaxis en la [teoría 02](../../1-teoria/02-encabezados-bloques-y-alias.md).
- `starter/Luna.md` es una nota larga con secciones anidadas; `starter/Guía rápida.md` es un resumen que la citará.
- `vaultcheck broken-links --strict` revisa también que existan los encabezados y bloques enlazados.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-03-enlaces_internos_y_backlinks/2-practicas/lab-02-encabezados-y-bloques
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-03-enlaces_internos_y_backlinks/2-practicas/lab-02-encabezados-y-bloques/starter`). Abre **Luna** y la vista **Outline** de la barra derecha (paleta → **Outline: Show outline**): muestra el árbol de encabezados.

2. **Índice dentro de la nota.** Debajo del primer párrafo de Luna, añade:
   ```markdown

   Secciones: [[#Qué buscar]] · [[#Cuándo observarla]] · [[#Lista de comprobación]]
   ```
   Al escribir `[[#`, Obsidian lista los encabezados de la nota actual. En Live Preview, `Ctrl+clic` en un enlace salta a esa sección.

3. **Enlace a un encabezado de otra nota.** En **Guía rápida**, añade:
   ```markdown

   Elige la noche: [[Luna#Cuándo observarla]].
   ```

4. **Enlace a un bloque con identificador automático.** En **Guía rápida**, escribe `Primer objetivo: ` y después `[[Luna#^`. Obsidian lista los bloques de Luna; escribe `Tycho` para filtrar y elige el párrafo del cráter Tycho. Mira qué cambió en Luna:
   ```bash
   grep -n "Tycho" starter/Luna.md
   ```
   Algo como:
   ```
   15:El cráter Tycho tiene rayos brillantes que cruzan media cara visible. ^f3a91c
   ```
   Obsidian añadió un identificador aleatorio al final del bloque, y en Guía rápida escribió `[[Luna#^f3a91c]]` con ese mismo identificador.

5. **Identificador escrito a mano.** En Luna, al final del párrafo de Copérnico, añade un espacio y `^copernico`. En **Guía rápida**, añade:
   ```markdown

   Segundo objetivo: [[Luna#^copernico|Copérnico]].
   ```
   Un identificador legible dice qué es al leer el enlace; uno aleatorio, no.

6. **Incrustar un bloque.** En **Guía rápida**, añade:
   ```markdown

   ![[Luna#^copernico]]
   ```
   Se muestra solo ese párrafo, no la sección entera.

7. **Identificador para una lista.** Para enlazar la lista de comprobación entera, el identificador va en su propia línea, después de una línea en blanco. Al final de Luna, debajo de la lista, añade:
   ```markdown

   ^checklist
   ```
   E incrústala en **Guía rápida**:
   ```markdown

   ## Qué llevar

   ![[Luna#^checklist]]
   ```
   Comprueba que todo resuelve:
   ```bash
   vaultcheck broken-links starter --strict
   ```
   ```
   sin enlaces rotos
   ```

8. **Cambiar un encabezado rompe sus enlaces.** En Luna, cambia `## Cuándo observarla` por `## Mejor momento`:
   ```bash
   vaultcheck broken-links starter --strict
   ```
   ```
   Guía rápida.md -> Luna#Cuándo observarla
   Luna.md -> #Cuándo observarla
   ```
   Obsidian actualiza los enlaces cuando renombras una **nota**, no cuando cambias el texto de un **encabezado**. Corrige los dos enlaces (`[[Luna#Mejor momento]]` y `[[#Mejor momento]]`) y comprueba de nuevo: `sin enlaces rotos`.

9. **Los bloques viajan con su identificador.** Mueve el párrafo de Copérnico al final de la sección **Mares** (córtalo y pégalo). El enlace y el embed de Guía rápida siguen funcionando:
   ```bash
   vaultcheck broken-links starter --strict
   ```
   ```
   sin enlaces rotos
   ```

## Criterios de éxito

- [ ] Luna tiene un índice con enlaces a sus propias secciones (paso 2).
- [ ] Guía rápida enlaza un encabezado, enlaza dos bloques e incrusta un bloque y una lista (pasos 3 a 7).
- [ ] `vaultcheck broken-links starter --strict` imprime `sin enlaces rotos` al final (paso 9).
- [ ] Puedes explicar por qué el paso 8 rompió enlaces y el 9 no.

## Reto extra

Escribe en Guía rápida `[[Luna#Qué buscar#Cráteres]]`. ¿A dónde lleva? ¿Para qué serviría si dos secciones distintas tuvieran un subtítulo `Cráteres`?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Enlazar notas](../lab-01-enlazar-notas/README.md) | [Lab 03 — Alias y nombres repetidos](../lab-03-alias-y-nombres/README.md) → |

[↑ Semana 03](../../README.md)
