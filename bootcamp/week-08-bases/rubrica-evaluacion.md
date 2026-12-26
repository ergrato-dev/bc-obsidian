# Rúbrica de evaluación — Semana 08

**Bases**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-08.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. Una base "no guarda datos". ¿Qué guarda entonces el `.base`, y qué pasa con tus notas si lo borras?
2. Cambias el `status` de una nota en una celda de la tabla. ¿Dónde queda escrito el cambio y cómo lo comprobarías desde la terminal?
3. ¿Qué pregunta de tu dominio responde mejor una base que un MOC, y cuál responde mejor el MOC?
4. ¿Cuándo pondrías un filtro en **All views** y cuándo en **This view**? Pon un ejemplo de cada uno en tu catálogo.
5. ¿Por qué `status == draft` no devuelve ninguna nota y `status == "draft"` sí?
6. ¿Por qué importa que `created` sea `date` en `types.json` para ordenar, filtrar con `today()` o resumir con **Earliest**?
7. Una fórmula sale vacía en algunas filas. Da dos causas posibles y cómo detectarías cada una.
8. ¿Por qué `!file.inFolder("templates")` rompe un `.base` escrito a mano y cómo se arregla?
9. Explica qué es `this` en una base embebida en un MOC y para qué sirve `this.file.hasLink(file)`.
10. ¿Cuándo usarías un bloque `base` dentro de una nota y cuándo un archivo `.base` embebido?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Tu primera base](2-practicas/lab-01-primera-base/README.md) | `Catálogo.base` con filtro de `domain/`, vista `Todo` ordenada; **Saturno** en `review`; Home la embebe |
| [Lab 02 — Vistas, filtros y orden](2-practicas/lab-02-vistas-filtros-y-orden/README.md) | Vistas `Todo`, `Pendientes` (con grupo **None**) y `Galería` (con `cover`); embeds `#Vista` en Home |
| [Lab 03 — Fórmulas y resúmenes](2-practicas/lab-03-formulas-y-resumenes/README.md) | Cinco fórmulas, vista `Antiguas`, resúmenes en `Todo` y tabla con `this` en **Mapa del cielo** |
| [Lab 04 — Depurar una base rota](2-practicas/lab-04-base-rota/README.md) | `Base rota.base` válida y los diagnósticos de `Catálogo con fallos.base` sin salida |
| [Lab 05 — Bases a mano y embebidas](2-practicas/lab-05-bases-a-mano/README.md) | `Por estado.base` con tres vistas, base generada con el bucle, bloque `base` en Home y CSV exportado |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 08`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor:

| Criterio | Puntos |
|---|---|
| Cada vista responde una pregunta del dominio, y su nombre la resume | 15 |
| Las fórmulas aportan algo que las properties no dicen y no salen vacías sin motivo | 10 |
| Filtros, orden, grupos y resúmenes ayudan a responder la pregunta de su vista | 10 |
| Las notas nuevas tienen plantilla y contenido propio; "Cómo está organizado" explica la base | 5 |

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
| ← [Proyecto — Catálogo del dominio en una base](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 08](README.md)
