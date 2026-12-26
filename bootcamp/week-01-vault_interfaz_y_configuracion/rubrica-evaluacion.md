# Rúbrica de evaluación — Semana 01

**Vault, interfaz y configuración**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-01.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. ¿Qué significa que Obsidian sea local-first? Da dos consecuencias prácticas para tus notas.
2. Si borras un vault de la lista con **Remove from list**, ¿qué pasa con tus notas? ¿Por qué?
3. ¿Por qué no conviene abrir la raíz de este repositorio como vault ni anidar un vault dentro de otro?
4. Un `app.json` recién creado está vacío (`{}`). ¿Qué significa eso para los ajustes del vault?
5. ¿Por qué `workspace.json` no se versiona y `app.json` sí?
6. Explica qué pasó en el lab 05: ¿por qué Obsidian creaba las notas en la raíz si `app.json` decía `inbox`?
7. ¿Qué diferencia hay entre Live Preview y Source mode? ¿Cuándo usarías cada uno?
8. ¿Qué ventaja tiene `trashOption: "local"` frente a la papelera del sistema?
9. ¿Qué hace **Automatically update internal links** y qué se rompe sin él al renombrar una nota?
10. Editaste `app.json` a mano en el lab 04. ¿Por qué hizo falta **Reload app without saving**?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Crear tu primer vault](2-practicas/lab-01-crear-tu-primer-vault/README.md) | Capturas o salida de terminal de los pasos 4 a 9; sandbox quitado y reabierto |
| [Lab 02 — Recorrer la interfaz](2-practicas/lab-02-recorrer-la-interfaz/README.md) | `Nebulosa de Orión.md` en `objetos/` y salida de `jq` sobre `workspace.json` |
| [Lab 03 — Modos de edición](2-practicas/lab-03-modos-de-edicion/README.md) | Huellas iguales en pasos 2 y 7; sección **Lo que aprendí** en el archivo |
| [Lab 04 — Ajustes y archivos JSON](2-practicas/lab-04-ajustes-y-archivos-json/README.md) | `app.json` con las seis claves; `.trash/` con la nota borrada |
| [Lab 05 — Depurar una config rota](2-practicas/lab-05-depurar-una-config-rota/README.md) | `jq` sin error, notas nuevas en `inbox/` y sin `.obsidian` anidado |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 01`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor:

| Criterio | Puntos |
|---|---|
| `Home` explica el dominio y la organización del vault con tus palabras | 10 |
| Las 3 notas de `domain/` tratan conceptos distintos y centrales del dominio | 15 |
| Cada nota tiene al menos dos párrafos propios, sin copiar de otra fuente | 10 |
| Nombres de notas claros (como los escribiría una persona) y carpetas en inglés | 5 |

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
| ← [Proyecto — Esqueleto de knowledge-vault](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 01](README.md)
