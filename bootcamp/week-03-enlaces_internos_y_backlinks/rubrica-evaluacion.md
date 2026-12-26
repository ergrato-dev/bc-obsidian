# Rúbrica de evaluación — Semana 03

**Enlaces internos y backlinks**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-03.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. ¿Cómo encuentra Obsidian el destino de `[[Luna]]` si la nota está en una subcarpeta?
2. ¿Por qué renombrar una nota desde la terminal rompe enlaces y desde Obsidian no?
3. ¿Qué diferencia hay entre `[[Luna|satélite]]` y un alias `satélite` en la nota Luna?
4. ¿Cuándo enlazarías un bloque en lugar de un encabezado? Da un ejemplo de tu dominio.
5. ¿Qué pasa con los enlaces a un encabezado cuando cambias su texto? ¿Cómo lo detectas?
6. Explica la diferencia entre linked mentions y unlinked mentions.
7. ¿Por qué no conviene convertir todas las unlinked mentions en enlaces?
8. ¿Qué es una isla en el grafo y por qué no la detecta `vaultcheck orphans`?
9. ¿Por qué es mejor enlazar dentro de una frase que en una lista de "relacionados" al final?
10. ¿Para qué sirve el grafo y para qué no?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Enlazar notas](2-practicas/lab-01-enlazar-notas/README.md) | `vaultcheck orphans` y `broken-links` limpios; explicación de los pasos 7 y 8 |
| [Lab 02 — Encabezados y bloques](2-practicas/lab-02-encabezados-y-bloques/README.md) | Guía rápida con encabezado, bloques y lista incrustados; `--strict` limpio |
| [Lab 03 — Alias y nombres repetidos](2-practicas/lab-03-alias-y-nombres/README.md) | Tres enlaces por alias y ninguna nota con nombre repetido |
| [Lab 04 — Backlinks y menciones](2-practicas/lab-04-backlinks-y-menciones/README.md) | Sin huérfanas; Luna con 3 backlinks y Pléyades con 2 |
| [Lab 05 — Graph view](2-practicas/lab-05-graph-view/README.md) | Isla conectada, Marte creado y dos grupos en `graph.json` |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 03`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor:

| Criterio | Puntos |
|---|---|
| Los enlaces están en frases que explican la relación entre conceptos | 15 |
| Home agrupa y presenta las notas, no es una lista plana | 10 |
| Las tres notas nuevas conectan conceptos que antes estaban separados | 10 |
| Aliases y textos visibles corresponden a nombres reales del dominio | 5 |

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
| ← [Proyecto — Red de enlaces del dominio](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 03](README.md)
