# Rúbrica de evaluación — Semana 11

**Tasks, QuickAdd y captura**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-11.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. Escribes `- [ ] #task Ver Saturno 📅 2026-12-09 con los binoculares`. ¿Aparece en una consulta `due before 2026-12-12`? Explica por qué y cómo lo arreglas.
2. ¿Qué es el filtro global de Tasks, qué pasa con una casilla que no lo lleva y qué pasa con las tareas que ya tenías si lo cambias de `#task` a `#todo`?
3. Marcas el 2026-12-20 una tarea con `🔁 every week` y `📅 2026-12-01`. ¿Qué escribe Tasks, en qué líneas y con qué fecha nace la siguiente?
4. `not done` y `due before 2026-12-20` no muestran una tarea abierta sin fecha límite. ¿Por qué? ¿Cómo la encuentras en la revisión semanal?
5. ¿Para qué sirve `explain` y qué hace Tasks con un bloque que tiene una línea que no entiende?
6. ¿Cuándo usas un bloque `tasks`, cuándo una consulta `TASK` de Dataview y cuándo DataviewJS? Da un ejemplo de tu dominio para cada uno.
7. Una Capture inserta bajo `## Aprendi` y la nota dice `## Aprendí`. ¿Qué pasa con **Create line if not found** activado y con desactivado? ¿Cuál prefieres y por qué?
8. `{{VALUE}}`, `{{date}}` y `<% tp.date.now() %>` parecen lo mismo. ¿Qué plugin ejecuta cada una y cuándo?
9. ¿Qué de Tasks y de QuickAdd viaja a git y qué no? ¿Por qué el `main.js` de cada plugin no va?
10. Antes de abrir el vault de otra persona con QuickAdd instalado, ¿qué revisas desde la terminal y qué buscas?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Instalar Tasks y primeras tareas](2-practicas/lab-01-instalar-tasks/README.md) | `data.json` con `globalFilter`, seis tareas con `#task`, Saturno con `⏫` y `📅`, repetida con dos líneas y la trampa de la fecha en medio |
| [Lab 02 — Consultas de tareas](2-practicas/lab-02-consultas-de-tareas/README.md) | `maps/Tareas.md` con tres bloques `tasks` cuyas cantidades coinciden con las predicciones de `vaultcheck` |
| [Lab 03 — QuickAdd: tres choices de captura](2-practicas/lab-03-quickadd/README.md) | Tres choices con las claves de `data.json`, daily de hoy sin `<%`, dos tareas con fecha y `Cometa Halley` |
| [Lab 04 — Depurar tareas y capturas rotas](2-practicas/lab-04-tareas-y-capturas-rotas/README.md) | Ocho fallos arreglados y batería de diagnósticos sin salida |
| [Lab 05 — Un flujo de captura completo](2-practicas/lab-05-flujo-de-captura/README.md) | Carpeta `Captura`, tarea en la nota abierta, `Barlow 2x`, dos tareas cerradas hoy y revisión de Macros |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 11`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor:

| Criterio | Puntos |
|---|---|
| Las tareas son del dominio, se entienden solas y sus fechas, repeticiones y estados tienen sentido; las listas de comprobación que no son tareas no llevan el filtro | 15 |
| Las consultas responden preguntas reales del dominio, escritas como pregunta, y la cantidad que muestran coincide con la que predices | 10 |
| Las choices capturan lo que de verdad capturas, con destino y formato que no escriben donde no deben (encabezados que existen, plantilla que existe) | 10 |
| Las notas nuevas tienen contenido propio; "Cómo está organizado" explica el filtro, las consultas, las choices y la revisión semanal | 5 |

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
| ← [Proyecto — Flujo de captura con QuickAdd y tareas con Tasks](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 11](README.md)
