# Semana 18 — Editor, CodeMirror 6 y post processors

## Descripción

Tu plugin ya lee el vault; esta semana entra en el texto que estás escribiendo. Trabajas con la API `Editor` de Obsidian, bajas a CodeMirror 6 (el editor que hay debajo) para guardar estado y pintar decoraciones mientras escribes, y conviertes bloques de código y la vista de lectura en piezas de tu plugin con los post processors. `vault-companion` gana un comando de editor, marcas de enlaces sin resolver y un bloque `companion-list`.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Escribir comandos con `editorCallback` y `editorCheckCallback` que leen y cambian el texto con `getCursor`, `replaceSelection`, `setLine` y `replaceRange`
- Explicar el modelo de CodeMirror 6: `EditorState` inmutable, transacciones, `mapPos` y extensiones
- Guardar valores propios en un `StateField` y registrarlos con `registerEditorExtension`
- Pintar marcas y decoraciones de línea con `RangeSetBuilder` y elegir entre `StateField` y `ViewPlugin`
- Registrar bloques de código propios y post processors, y liberar sus recursos con `MarkdownRenderChild`
- Tratar el contenido de una nota como entrada no confiable: `createEl`, nunca `innerHTML`

## Prerrequisitos

- Semanas 01 a 17 completadas (el proyecto parte del vault con `vault-companion` y su panel de la semana 17)
- Obsidian ≥ 1.15.0 en tu equipo
- El laboratorio Docker (desde la semana 14)
- Un editor de código que marque los errores de TypeScript

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [La API del editor](1-teoria/01-la-api-del-editor.md) | 30 min |
| — | Teoría | [CodeMirror 6: estado, transacciones y extensiones](1-teoria/02-codemirror-6.md) | 30 min |
| — | Teoría | [Decoraciones y view plugins](1-teoria/03-decoraciones-y-view-plugins.md) | 30 min |
| — | Teoría | [Post processors y bloques de código](1-teoria/04-post-processors-y-bloques-de-codigo.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — La API del editor](2-practicas/lab-01-la-api-del-editor/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Estado y transacciones de CodeMirror 6](2-practicas/lab-02-estado-y-transacciones/README.md) | 90 min |
| 3 | Lab | [Lab 03 — Decoraciones](2-practicas/lab-03-decoraciones/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Bloques de código y post processors](2-practicas/lab-04-bloques-de-codigo/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Depurar el editor](2-practicas/lab-05-depurar-el-editor/README.md) | 90 min |
| — | Proyecto | [vault-companion: el editor y un bloque de código propio](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[30 min] La API del editor
[30 min] CodeMirror 6: estado, transacciones y extensiones
[30 min] Decoraciones y view plugins
[30 min] Post processors y bloques de código
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — La API del editor
[90 min] Lab 02 — Estado y transacciones de CodeMirror 6
[90 min] Lab 03 — Decoraciones
[90 min] Lab 04 — Bloques de código y post processors
[90 min] Lab 05 — Depurar el editor
[4 h]    Proyecto: Link selected text, marcas de enlaces sin resolver y companion-list
```

## Verificación

En el laboratorio (`docker compose run --rm lab`):

```bash
./scripts/verificar-semana.sh 18
```

Comprueba el proyecto: que el vault, los comandos y el panel de las semanas 16 y 17 siguen bien, las dependencias de CodeMirror y que el plugin compila, el comando `link-selection` sobre una selección de prueba, las decoraciones del `StateField` antes y después de escribir (con un `EditorState` real de CodeMirror en `scripts/plugin-harness.cjs`), el bloque `companion-list` con varios filtros, sin `innerHTML`, su uso en una nota y el estilo en un snippet, y qué va a git. Cada check que falla dice en qué paso del proyecto se arregla.

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 17 — Vault API, MetadataCache y vistas](../week-17-vault_api_metadatacache_y_vistas/README.md) | **Semana 18 — Editor, CodeMirror 6 y post processors** | [Semana 19 — Calidad y release de plugins →](../week-19-calidad_y_release_de_plugins/README.md) |

[← Volver al índice del bootcamp](../README.md)
