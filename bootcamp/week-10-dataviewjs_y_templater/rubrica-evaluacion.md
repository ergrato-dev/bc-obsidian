# Rúbrica de evaluación — Semana 10

**DataviewJS y Templater**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-10.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. Insertas una plantilla de Templater con el core plugin Templates. ¿Qué queda en la nota, por qué y cómo lo arreglas sin reescribirla?
2. ¿Qué diferencia hay entre `<% %>` y `<%* %>`? ¿Por qué `<% const a = 1 %>` da error?
3. ¿Por qué la daily note toma la fecha de `tp.file.title` y no de `tp.date.now()`? Describe un caso en que `tp.date.now()` falla.
4. ¿Qué hace el guion de `-%>` y qué se rompe sin él en una plantilla que empieza con un comando de ejecución?
5. **Trigger Templater on new file creation** no está en `data.json`. ¿Dónde está, por qué lo guarda ahí Templater y qué consecuencia tiene al clonar un vault?
6. ¿Qué hace Templater con un archivo nuevo vacío en una carpeta con regla, y con una daily note que ya trae el texto de la plantilla?
7. Da un ejemplo de tu dominio que DQL responde bien y otro que necesita DataviewJS. ¿Por qué no usar DataviewJS para todo?
8. `where(p => p.type = "object")` devuelve todas las notas y no da error. Explica por qué.
9. ¿Qué es `dv.current()` dentro de una vista de `views/`, y por qué eso permite reutilizarla en muchas notas?
10. Antes de abrir un vault ajeno con DataviewJS activado y una carpeta `scripts/`, ¿qué revisas desde la terminal y qué buscas?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Instalar Templater y primeras plantillas](2-practicas/lab-01-instalar-templater/README.md) | `data.json` con `templates` y el cursor, Templates apagado, **Venus** y **Mercurio** sin `<%`, plantillas sin `{{` |
| [Lab 02 — Plantillas que preguntan y plantillas de carpeta](2-practicas/lab-02-preguntas-y-plantillas-de-carpeta/README.md) | `aperture_mm: 130`, tag elegido con `suggester`, regla de `inbox` y daily de hoy sin comandos |
| [Lab 03 — DataviewJS](2-practicas/lab-03-dataviewjs/README.md) | **Panel JS** con cinco bloques que coinciden con `grep` y `vaultcheck`, y **Luna** y **Pléyades** con sus noches |
| [Lab 04 — Depurar plantillas y vistas rotas](2-practicas/lab-04-plantillas-y-vistas-rotas/README.md) | Ocho fallos arreglados y batería de diagnósticos sin salida |
| [Lab 05 — Scripts de usuario y vistas reutilizables](2-practicas/lab-05-scripts-y-vistas/README.md) | `tp.user.moon_phase` con fechas comprobadas y `views/nights` en tres notas |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 10`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor:

| Criterio | Puntos |
|---|---|
| Las preguntas en DataviewJS necesitan JavaScript (cálculo entre notas o decisión) y su respuesta es correcta; lo que DQL resuelve sigue en DQL | 15 |
| Las plantillas preguntan datos que de verdad faltan, el `suggester` escribe valores válidos y ninguna nota nueva empieza mal | 10 |
| El script de `tp.user` y la vista de `views/` son de tu dominio, tienen un comentario que dice qué hacen y tratan los casos sin datos | 10 |
| Las notas nuevas tienen contenido propio; "Cómo está organizado" explica Templater, `scripts/`, `views/` y DataviewJS | 5 |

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
| ← [Proyecto — Plantillas Templater y vistas DataviewJS](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 10](README.md)
