# Lab 04 — Footnotes y matemáticas

⏱ Duración estimada: ~90 min

## Objetivo

Añadir fuentes y aclaraciones con footnotes, y escribir fórmulas LaTeX en línea y en bloque en una nota de datos.

## Contexto

- Sintaxis en la [teoría 04](../../1-teoria/04-footnotes-math-mermaid-comentarios.md).
- `starter/Magnitudes.md` tiene afirmaciones sin fuente y números que piden una fórmula.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-02-obsidian_flavored_markdown/2-practicas/lab-04-footnotes-y-matematicas
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-02-obsidian_flavored_markdown/2-practicas/lab-04-footnotes-y-matematicas/starter`). Abre **Magnitudes**.

2. **Footnote con identificador.** Al final de la frase de Sirio, justo después de `nocturno.`, escribe `[^sirio]`. Después, al final de la nota, añade la definición:
   ```markdown

   [^sirio]: Sin contar planetas ni la Luna. Fuente: catálogo Hipparcos.
   ```
   En Live Preview la referencia se ve como un número pequeño; en Reading view (`Ctrl+E`) la definición aparece al final, en una lista numerada con enlace de vuelta.

3. **Footnote numérica.** Al final de la frase de la magnitud 6, añade `[^1]` y su definición al final de la nota:
   ```markdown
   [^1]: Con contaminación lumínica de ciudad, el límite baja a magnitud 3 o 4.
   ```
   Comprueba referencias y definiciones:
   ```bash
   grep -oE "\[\^[a-z0-9]+\]:?" starter/Magnitudes.md
   ```
   ```
   [^sirio]
   [^1]
   [^sirio]:
   [^1]:
   ```
   Cada referencia tiene su definición (con `:`). En Reading view, `[^sirio]` aparece como **1** y `[^1]` como **2**: se numeran por orden de aparición, no por su identificador.

4. **Footnote en línea.** Después de `Una diferencia de 5 magnitudes`, escribe `^[Escala definida por Norman Pogson en 1856.]`. No necesita definición aparte.

5. **Fórmula en línea.** Reemplaza la frase `Una diferencia de 5 magnitudes equivale a un factor 100 en brillo.` (conservando la footnote en línea del paso 4) por:
   ```markdown
   Una diferencia de 5 magnitudes^[Escala definida por Norman Pogson en 1856.] equivale a un factor $100$ en brillo: $\Delta m = 5 \Rightarrow F_1 / F_2 = 100$.
   ```
   Al salir de la línea, Obsidian dibuja la fórmula. Pon el cursor dentro para volver a ver el LaTeX.

6. **Fórmula en bloque.** Debajo de ese párrafo, añade la fórmula de Pogson:
   ```markdown

   $$
   m_1 - m_2 = -2.5 \log_{10} \left( \frac{F_1}{F_2} \right)
   $$
   ```
   Se muestra centrada, en su propia línea.

7. **Fórmula con tus datos.** Reemplaza la última frase (la del telescopio) por:
   ```markdown
   La resolución de un telescopio de apertura $D$ en milímetros es aproximadamente:

   $$
   \theta \approx \frac{116}{D} \text{ segundos de arco}
   $$

   Con $D = 100$ mm: $\theta \approx 1.16''$.
   ```

8. **Un error a propósito.** En el bloque del paso 7, borra la llave de cierre de `\frac{116}{D}` para que quede `\frac{116}{D`. Obsidian muestra el LaTeX en rojo o un mensaje de error en lugar de la fórmula. Vuelve a ponerla.

9. Cuenta las fórmulas:
   ```bash
   grep -c '^\$\$$' starter/Magnitudes.md
   grep -o '\$[^$]\+\$' starter/Magnitudes.md
   ```
   ```
   4
   $100$
   $\Delta m = 5 \Rightarrow F_1 / F_2 = 100$
   $D$
   $D = 100$
   $\theta \approx 1.16''$
   ```
   Cuatro líneas `$$` (dos bloques) y cinco fórmulas en línea.

## Criterios de éxito

- [ ] Dos footnotes con definición y una en línea (pasos 2 a 4).
- [ ] Dos fórmulas en bloque y cinco en línea que Obsidian dibuja sin error (pasos 5 a 9).
- [ ] Puedes explicar por qué `[^1]` puede salir con el número 2 en Reading view.

## Reto extra

Escribe la fórmula de la magnitud absoluta, $M = m - 5 \log_{10}(d) + 5$, en bloque y con una footnote que explique qué es $d$.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Embeds y adjuntos](../lab-03-embeds-y-adjuntos/README.md) | [Lab 05 — Mermaid, comentarios y depuración](../lab-05-mermaid-comentarios-y-depuracion/README.md) → |

[↑ Semana 02](../../README.md)
