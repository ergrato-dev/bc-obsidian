# Lab 05 — Mermaid, comentarios y depuración

⏱ Duración estimada: ~90 min

## Objetivo

Dibujar un diagrama de flujo con Mermaid, ocultar notas de trabajo con comentarios y corregir una nota con cuatro errores de sintaxis de Obsidian Flavored Markdown.

## Contexto

- Mermaid y comentarios en la [teoría 04](../../1-teoria/04-footnotes-math-mermaid-comentarios.md).
- `starter/Noche de observación.md` describe un proceso con una decisión: perfecto para un flowchart.
- `starter/Nota con errores.md` tiene cuatro fallos. Ninguno da un error grande: Obsidian simplemente no muestra lo que esperabas.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-02-obsidian_flavored_markdown/2-practicas/lab-05-mermaid-comentarios-y-depuracion
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

### Parte A — Mermaid

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-02-obsidian_flavored_markdown/2-practicas/lab-05-mermaid-comentarios-y-depuracion/starter`). Abre **Noche de observación**.

2. Debajo de la lista, añade el diagrama del proceso:
   ~~~markdown

   ```mermaid
   flowchart TD
     A[Revisar el clima] --> B{¿Despejado?}
     B -- Sí --> C[Preparar el equipo]
     B -- No --> D[Planificar otra noche]
     C --> E[Llegar 30 min antes]
     E --> F[Observar y anotar]
   ```
   ~~~
   Al salir del bloque, Obsidian dibuja el diagrama de arriba abajo (`TD`). Cambia `TD` por `LR`: ahora va de izquierda a derecha.

3. Añade un paso que vuelve atrás: después de `D[Planificar otra noche]`, escribe una línea nueva:
   ```
     D --> A
   ```
   El diagrama dibuja un ciclo. Los nombres `A`, `B`… son identificadores: el texto entre corchetes es lo que se ve.

### Parte B — Comentarios

4. Encima de la lista, añade un comentario en línea y uno en bloque:
   ```markdown
   Pasos para preparar una salida. %%revisar con el grupo%%

   %%
   Pendiente: añadir el paso de cargar baterías.
   %%
   ```
   (La primera línea reemplaza a la que ya existe.) En Reading view (`Ctrl+E`) los dos desaparecen. En el archivo siguen:
   ```bash
   grep -c "%%" "starter/Noche de observación.md"
   ```
   ```
   3
   ```
   Tres líneas con `%%`: la del comentario en línea (abre y cierra en la misma) y las dos que delimitan el bloque.

### Parte C — Depurar la nota con errores

5. Abre **Nota con errores** en Live Preview y en Reading view. Anota qué no se ve como debería. Comprueba los enlaces:
   ```bash
   vaultcheck broken-links starter --strict
   ```
   ```
   Nota con errores.md -> Equipo#Binoculares
   ```

6. **Error 1: el embed.** La sección de **Equipo** se llama `Binoculares 10x50`, no `Binoculares`. Corrige el embed a `![[Equipo#Binoculares 10x50]]`:
   ```bash
   vaultcheck broken-links starter --strict
   ```
   ```
   sin enlaces rotos
   ```

7. **Error 2: el callout.** Solo la primera línea lleva `>`, así que el callout queda vacío y el texto sale como un párrafo aparte. Añade `> ` al principio de la línea `Usa siempre luz roja...`.

8. **Error 3: la footnote.** `[^nov]` no tiene definición: Obsidian la muestra como texto literal. Añade al final de la nota:
   ```markdown

   [^nov]: Ese mes culmina cerca de la medianoche, a buena altura sobre el horizonte.
   ```

9. **Error 4: el diagrama.** `B --> ` no tiene destino: Obsidian muestra un error de sintaxis de Mermaid en lugar del diagrama. Completa la línea:
   ```
     B --> C[Buscar M45 con los binoculares]
   ```

10. Revisa la nota entera en Reading view: callout con su texto, footnote numerada, diagrama dibujado y la sección de **Equipo** incrustada. Comprueba en el archivo:
    ```bash
    grep -n "^> \|^\[^nov\]:\|B -->" "starter/Nota con errores.md"
    ```
    ```
    3:> [!warning] Linterna
    4:> Usa siempre luz roja: la luz blanca arruina la adaptación a la oscuridad.
    11:  B --> C[Buscar M45 con los binoculares]
    18:[^nov]: Ese mes culmina cerca de la medianoche, a buena altura sobre el horizonte.
    ```

## Criterios de éxito

- [ ] **Noche de observación** tiene un flowchart con una decisión y un ciclo (pasos 2 y 3).
- [ ] Los comentarios no se ven en Reading view pero `grep` los encuentra (paso 4).
- [ ] `vaultcheck broken-links starter --strict` imprime `sin enlaces rotos` (paso 6).
- [ ] **Nota con errores** se ve completa en Reading view (paso 10).

## Reto extra

Convierte la lista de **Noche de observación** en un `timeline` de Mermaid con la hora de cada paso. Consulta la sintaxis en la documentación de Mermaid (<https://mermaid.js.org/syntax/timeline.html>).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Footnotes y matemáticas](../lab-04-footnotes-y-matematicas/README.md) | [Proyecto — Notas del dominio con formato completo](../../3-proyecto/README.md) → |

[↑ Semana 02](../../README.md)
