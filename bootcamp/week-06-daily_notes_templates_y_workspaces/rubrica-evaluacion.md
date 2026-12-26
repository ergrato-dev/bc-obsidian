# Rúbrica de evaluación — Semana 06

**Daily notes, templates y workspaces**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-06.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. ¿En qué se diferencia una daily note de una nota de `domain/`, y por qué viven en carpetas distintas?
2. ¿Por qué una daily note sin enlaces aporta poco al vault?
3. ¿Por qué `YYYY-MM-DD` y no `DD-MM-YYYY`? Da dos razones.
4. ¿Qué pasa con tus daily notes antiguas si cambias el **Date format** a mitad de camino?
5. ¿Por qué `created: {{date}}` rompe el frontmatter y `created: "{{date}}"` no?
6. Insertas la plantilla Daily en la nota de hace una semana. ¿Qué fecha queda en `created` y por qué?
7. ¿Qué problema concreto evita tener una plantilla por cada valor de `type`? Pon un ejemplo con una búsqueda.
8. ¿Qué ocurre con los tags de una captura cuando le insertas una plantilla con properties?
9. ¿Qué guarda un workspace y qué no?
10. ¿Por qué `workspace.json` está en `.gitignore` y `workspaces.json` no?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Notas diarias](2-practicas/lab-01-notas-diarias/README.md) | `daily-notes.json` con `journal` y `YYYY-MM-DD`; la nota de hoy enlaza al dominio |
| [Lab 02 — Plantillas y variables](2-practicas/lab-02-plantillas-y-variables/README.md) | Notas insertadas sin `{{`; `Date format` en `YYYY-MM-DD`; atajo en `hotkeys.json` |
| [Lab 03 — Plantillas por tipo de nota](2-practicas/lab-03-plantillas-por-tipo/README.md) | Plantillas reparadas, `Concept.md` nueva y 8 notas en `domain/` con properties |
| [Lab 04 — Un diario conectado al dominio](2-practicas/lab-04-diario-conectado/README.md) | Plantilla Daily conectada; cada día con properties y enlaces al dominio |
| [Lab 05 — Workspaces](2-practicas/lab-05-workspaces/README.md) | `workspaces.json` con **Escritura** y **Revisión** |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 06`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor:

| Criterio | Puntos |
|---|---|
| Las daily notes registran observaciones o trabajo real del dominio, no frases de relleno | 15 |
| Cada plantilla de tipo tiene secciones que guían el pensamiento y ninguna basura que olvidar | 10 |
| Las notas nuevas se crearon con su plantilla, sin comentarios `%% %%` olvidados | 10 |
| Los workspaces responden a tareas distintas y "Cómo está organizado" explica `journal/` y `templates/` | 5 |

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
| ← [Proyecto — Diario, plantillas y workspaces](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 06](README.md)
