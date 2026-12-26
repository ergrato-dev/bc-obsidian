# Rúbrica de evaluación — Semana 18

**Editor, CodeMirror 6 y post processors**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-18.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. ¿Cuándo cambias una nota con `Editor` y cuándo con `vault.process`? Pon un comando de cada tipo y di qué se perdería con la otra opción.
2. ¿Qué diferencia hay entre `editorCallback` y `editorCheckCallback`? ¿Por qué **Link selected text** usa el segundo? Relaciónalo con el error 2 del lab 05.
3. `Editor` cuenta líneas desde 0 y `state.doc.line()` desde 1, y CodeMirror usa además posiciones de un solo número. Explica las tres con un ejemplo de la misma nota, y el error 1 del lab 05.
4. ¿Qué significa que el `EditorState` sea inmutable? Explica las cuatro líneas de `estado.mjs` (lab 02), en especial qué responde `mapPos` y para qué lo necesita el editor.
5. ¿Qué es una extensión de CodeMirror y qué hace `registerEditorExtension` con ella? ¿Por qué `@codemirror/*` es `external` en esbuild y por qué sus versiones tienen que ser las que declara el paquete `obsidian`?
6. Explica las tres salidas del paso 2 del lab 03 (`["ODO ","r]], "]`, `["TODO","FIXME"]` y `["TODO","TODO","FIXME"]`): qué hace cada `update` y por qué solo el último es correcto.
7. ¿Por qué `RangeSetBuilder` falló con `Ranges must be added sorted` en el lab 03, por qué `tsc` no lo vio y cómo lo evita `build` en tu proyecto?
8. `StateField` o `ViewPlugin`: ¿cuál usaste para cada cosa en los labs 02 y 03 y en el proyecto, y por qué? ¿Qué puede hacer un `ViewPlugin` que un `StateField` no?
9. ¿En qué vistas (Live Preview, Source mode, Reading view) actúa cada pieza de esta semana: comandos de editor, decoraciones, bloques de código y post processors? ¿Por qué las marcas de `TODO` no salen en Reading view?
10. ¿Qué hace `ctx.addChild(new Timer(el))` que no hace `new Timer(el).load()`? Y explica el ataque de la nota compartida del lab 05: por qué el texto de un bloque es entrada no confiable y cómo lo evita `createEl`.

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — La API del editor](2-practicas/lab-01-la-api-del-editor/README.md) | Cuatro comandos con la salida del harness esperada, cada uno deshecho con un `Ctrl+Z` y un atajo en `hotkeys.json` |
| [Lab 02 — Estado y transacciones de CodeMirror 6](2-practicas/lab-02-estado-y-transacciones/README.md) | Dependencias exactas, `estado.mjs` y `campo.mjs` explicados, **Links: N** en la barra de estado |
| [Lab 03 — Decoraciones](2-practicas/lab-03-decoraciones/README.md) | Marcas y decoraciones de línea correctas tras escribir, los dos errores provocados y explicados, snippet activado |
| [Lab 04 — Bloques de código y post processors](2-practicas/lab-04-bloques-de-codigo/README.md) | `hello-count` y `hello-timer` dibujados, contador que se reinicia, dominio en los enlaces externos de Reading view |
| [Lab 05 — Depurar el editor](2-practicas/lab-05-depurar-el-editor/README.md) | Cinco errores arreglados, con la comprobación que encontró cada uno |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 18`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor sobre tu repositorio:

| Criterio | Puntos |
|---|---|
| El bloque `companion-list` de tu vault responde a una pregunta real de tu dominio y lo usas | 12 |
| Código legible: sin `!` ni `any`, decoraciones creadas una sola vez, `update` que solo recalcula cuando cambia el texto, comentarios que explican el porqué | 12 |
| El contenido de las notas nunca llega a `innerHTML` y todo lo registrado se suelta solo (`register*`, `addChild`) | 8 |
| Commits pequeños y con sentido: dependencias, editor y bloque por separado | 8 |

## Bandas

| Banda | Total |
|---|---|
| Sobresaliente | 90–100 |
| Notable | 80–89 |
| Aprobado | 70–79 |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Proyecto — vault-companion: el editor y un bloque de código propio](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 18](README.md)
