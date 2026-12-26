# Rúbrica de evaluación — Semana 04

**Properties, tags y búsqueda**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-04.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. ¿Por qué un enlace en una property tiene que ir entre comillas? ¿Qué pasa si no las lleva?
2. ¿Por qué el tipo de una property es para todo el vault y no para cada nota? ¿Dónde se guarda?
3. ¿Qué ventaja tiene `status: draft` frente a un tag `#borrador`?
4. ¿Cuándo usarías un tag en lugar de un enlace? Da un ejemplo de tu dominio.
5. ¿Qué ganas con tags jerárquicos (`topic/planets`) frente a tags planos?
6. ¿Por qué conviene que `status` tenga valores cerrados?
7. Explica la diferencia entre `luna`, `file:luna` y `line:(luna cráteres)`.
8. ¿Cómo encontrarías las notas a las que les falta una property?
9. ¿Qué diferencia hay entre una búsqueda en el panel Search y un bloque `query` en una nota?
10. ¿Por qué renombrar una property desde **All properties** es más seguro que hacerlo a mano?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Properties y tipos](2-practicas/lab-01-properties-y-tipos/README.md) | Luna con cinco properties de cuatro tipos; `types.json` y `require-props` correctos |
| [Lab 02 — Depurar YAML roto](2-practicas/lab-02-yaml-roto/README.md) | `vaultcheck frontmatter` limpio y enlace de property con backlink |
| [Lab 03 — Tags jerárquicos](2-practicas/lab-03-tags-jerarquicos/README.md) | Cinco tags finales y `observed` como property |
| [Lab 04 — Operadores de búsqueda](2-practicas/lab-04-operadores-de-busqueda/README.md) | Búsquedas de los pasos 8–10 y explicación de `file:` y `line:()` |
| [Lab 05 — Búsquedas embebidas](2-practicas/lab-05-busquedas-embebidas/README.md) | Properties renombradas y Home con tres bloques `query` |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 04`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor:

| Criterio | Puntos |
|---|---|
| Los valores de `type` y los tags forman un vocabulario coherente del dominio, sin variantes | 15 |
| La property con enlaces expresa una relación real y repetible del dominio | 10 |
| Las búsquedas del panel responden a preguntas útiles y muestran resultados | 10 |
| `status` refleja el estado real de cada nota | 5 |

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
| ← [Proyecto — Properties, tags y panel de búsqueda](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 04](README.md)
