# Rúbrica de evaluación — Semana 09

**Community plugins y Dataview**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-09.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. ¿Qué puede hacer un community plugin en tu equipo que no puede hacer una nota? ¿Qué miras antes de instalar uno?
2. ¿Por qué en este bootcamp no se pulsa **Install** y se instala desde la terminal? ¿Qué te garantiza `sha256sum -c` y qué no?
3. Un plugin tiene su carpeta en `.obsidian/plugins/` pero no funciona. Da dos causas posibles y cómo comprobarías cada una desde la terminal.
4. ¿Por qué `main.js` no va a git y `manifest.json`, `data.json` y `community-plugins.json` sí?
5. ¿Por qué `WHERE status = draft` no devuelve nada y no da error?
6. Explica la diferencia entre `FROM "#topic/deep-sky"` y `FROM #topic/deep-sky`.
7. Después de `GROUP BY type`, ¿por qué `status` sale vacío y `rows.status` no?
8. ¿Cuándo pondrías un dato en el frontmatter y cuándo en un campo inline? Pon un ejemplo de tu dominio de cada uno.
9. ¿Qué es `this` en una consulta y por qué permite copiar la misma consulta en varias notas?
10. Los enlaces de una tabla de Dataview no aparecen en los backlinks ni en el graph. ¿Por qué, y qué consecuencia tiene para tus MOC?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Instalar Dataview con versión fijada](2-practicas/lab-01-instalar-dataview/README.md) | Hashes en `OK`, `community-plugins.json` con `dataview`, `data.json` con DataviewJS apagado y primera consulta en **Panel** |
| [Lab 02 — LIST y TABLE](2-practicas/lab-02-list-y-table/README.md) | **Panel** con siete consultas que coinciden con `grep` y `vaultcheck` |
| [Lab 03 — Fuentes, tareas y grupos](2-practicas/lab-03-fuentes-tareas-y-grupos/README.md) | Consultas por carpeta, tag y enlaces, grupos con `rows` y tareas marcadas desde el resultado |
| [Lab 04 — Depurar un panel roto](2-practicas/lab-04-panel-roto/README.md) | **Panel roto** con las seis consultas funcionando, consultas inline activadas y diagnósticos sin salida |
| [Lab 05 — Campos inline, consultas inline y this](2-practicas/lab-05-campos-y-consultas-inline/README.md) | Campos inline en el diario, tareas con `due`, **Ficha** y **Noches en el diario** en **Luna** y **Júpiter** |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 09`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor:

| Criterio | Puntos |
|---|---|
| Cada sección del panel responde una pregunta de tu dominio escrita en su encabezado, y la consulta la responde | 15 |
| Filtros, orden y grupos ayudan a leer la respuesta; ninguna consulta devuelve vacío sin motivo | 10 |
| Los campos inline están en el párrafo o la tarea a la que pertenecen y se usan en alguna consulta | 10 |
| Las notas y tareas nuevas tienen contenido propio; "Cómo está organizado" explica Dataview y su instalación | 5 |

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
| ← [Proyecto — Dashboards con consultas DQL](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 09](README.md)
