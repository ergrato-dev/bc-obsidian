# Rúbrica de evaluación — Semana 12

**CSS snippets y temas**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-12.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. `enabledCssSnippets` contiene `"colors"` y el archivo se llama `colores.css`. ¿Qué pasa en Obsidian, dónde lo ves en disco y cómo lo detectas desde la terminal?
2. ¿Por qué conviene cambiar `--h1-color` en `body` en lugar de escribir una regla `h1 { color: … }`? Da un caso en que la regla `h1` te dé más trabajo.
3. ¿Por qué defines `--background-primary` en `.theme-dark` **y** en `.theme-light`? ¿Qué pasa si solo defines uno y qué compruebas, además del color, antes de dar por buena la paleta?
4. `--link-color: var(--vault-lnk)` y `--vault-lnk` no está declarada. ¿Qué hace Obsidian, por qué no avisa y qué hace peor el problema si pones un valor de respaldo en `var()`?
5. En un archivo con dos reglas, olvidas la `}` de la primera. ¿Qué pasa con la segunda y por qué la regla del final del archivo se salva?
6. `cssclasses: [fichas]` en una nota y `.ficha table` en el CSS. ¿Qué pasa? Y si existiera también una regla `table` más abajo en el archivo, ¿cuál gana y por qué no resuelves un choque con `!important`?
7. ¿Cuándo usas un tema y cuándo un snippet? Di qué clave de `appearance.json` activa cada uno y qué pasa con tus snippets si cambias de tema.
8. El `manifest.json` de tu tema dice `"name": "AstroNight"` y la carpeta se llama `Astro Night`. ¿Qué falla y qué tienes que hacer cada vez que cambias el manifest?
9. Te pasan un tema descargado. ¿Qué haces antes de activarlo, qué buscas con `grep` y por qué una fuente remota no encaja en un vault local-first?
10. Un colega te dice «un tema es solo CSS, no puede hacer nada malo». ¿Qué parte es cierta y qué parte no? Cita dos cosas concretas que un CSS puede hacer y que no esperas.

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Tu primer snippet](2-practicas/lab-01-primer-snippet/README.md) | `titulos.css` válido y activado, `enabledCssSnippets` con `titulos` y el `;` olvidado detectado |
| [Lab 02 — Variables propias y modo claro/oscuro](2-practicas/lab-02-variables-y-modos/README.md) | `colores.css` con los dos modos, `titulos.css` leyendo la paleta con `var()` y las tres medidas de contraste |
| [Lab 03 — Selectores, cssclasses y callouts propios](2-practicas/lab-03-selectores-y-clases/README.md) | `clases.css` con la clase `ficha`, el callout `observation` y los tags `^=`; tres notas con `cssclasses` |
| [Lab 04 — Depurar un CSS roto](2-practicas/lab-04-css-roto/README.md) | Ocho fallos arreglados y batería de diagnósticos sin salida |
| [Lab 05 — Un tema propio](2-practicas/lab-05-tema-propio/README.md) | Tema ajeno auditado y borrado, `Astro Night` activo con `cssTheme` y snippets que leen sus variables |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 12`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor:

| Criterio | Puntos |
|---|---|
| El tema tiene una paleta con sentido para el dominio, legible en **Dark** y en **Light** (contraste medido), y sus variables `--vault-*` se usan de verdad | 15 |
| Los snippets tienen un propósito claro, comentarios que explican el porqué (no repiten el código) y leen la paleta en vez de repetir colores | 10 |
| La clase, el callout y los tags sirven a notas reales del dominio y se ven en las notas, no solo en el CSS | 10 |
| Home explica el aspecto: tema, snippets, clase y callout, y qué decisión hay detrás | 5 |

## Bandas

| Banda | Rango |
|---|---|
| Sobresaliente | 90–100 |
| Notable | 80–89 |
| Aprobado | 70–79 |
| No aprobado | < 70 en alguna evidencia |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Proyecto — Tema propio del vault con CSS snippets](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 12](README.md)
