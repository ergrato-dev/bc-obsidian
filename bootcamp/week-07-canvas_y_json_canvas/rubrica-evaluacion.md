# Rúbrica de evaluación — Semana 07

**Canvas y JSON Canvas**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-07.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. ¿Qué pregunta de tu dominio responde mejor un canvas que un MOC, y cuál responde mejor el MOC?
2. Una tarjeta de texto y una tarjeta de nota pueden mostrar el mismo texto. ¿Qué guarda el `.canvas` en cada caso y qué consecuencias tiene?
3. ¿Por qué una conexión con etiqueta aporta más que una sin etiqueta? Pon un ejemplo de tu dominio.
4. ¿Por qué un canvas necesita una leyenda si usa colores?
5. Un grupo no guarda la lista de sus tarjetas. Entonces, ¿cómo sabe Obsidian qué tarjetas mueve al arrastrarlo?
6. ¿Por qué en un `.canvas` la ruta de una nota es `domain/Luna.md` y no `Luna`, como en un `[[enlace]]`?
7. `jq` acepta un `.canvas` y aun así Obsidian lo muestra mal. Da dos causas posibles y cómo detectarías cada una.
8. ¿Qué pasa con un canvas si renombras una de sus notas en Obsidian, y qué pasa si lo haces con `mv`?
9. ¿Por qué hay que cerrar un canvas en Obsidian antes de editarlo con `jq`?
10. ¿Por qué conviene convertir en nota una idea que nació en una tarjeta de texto?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Tu primer canvas](2-practicas/lab-01-primer-canvas/README.md) | `Primer lienzo.canvas` con texto, 4 archivos y 1 web; Luna y Júpiter alineadas |
| [Lab 02 — Conexiones, grupos y color](2-practicas/lab-02-conexiones-y-grupos/README.md) | 7 conexiones con etiqueta, leyenda, colores `2` y `5`, dos grupos con sus tarjetas |
| [Lab 03 — JSON Canvas a mano](2-practicas/lab-03-json-canvas-a-mano/README.md) | `A mano.canvas` con `subpath` y color `#a882ff`; `Todas las notas.canvas` generado |
| [Lab 04 — Depurar un canvas roto](2-practicas/lab-04-canvas-roto/README.md) | Los dos canvas reparados y los tres diagnósticos sin salida |
| [Lab 05 — El canvas dentro del vault](2-practicas/lab-05-canvas-en-el-vault/README.md) | Home incrusta el canvas; **Adaptación a la oscuridad** en `domain/` y en los backlinks de **Pléyades** |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 07`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor:

| Criterio | Puntos |
|---|---|
| El canvas responde una pregunta clara del dominio, escrita en su título | 10 |
| Las etiquetas se leen como afirmaciones que las notas sostienen, y las flechas siguen una sola lectura | 15 |
| Grupos y colores siguen un criterio explicado en la leyenda; el lienzo se lee sin cruces innecesarios | 10 |
| La nota nueva tiene plantilla y contenido propio; "Cómo está organizado" explica el canvas | 5 |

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
| ← [Proyecto — Mapa del dominio en un canvas](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 07](README.md)
