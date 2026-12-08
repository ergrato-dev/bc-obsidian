# Semana 12 — CSS snippets y temas

## Descripción

Hasta ahora el vault funciona; esta semana también se ve como tú quieres. Con **CSS snippets** cambias el color de los títulos, el estilo de una nota o de un callout; con un **tema** das una base visual a todo el vault. Nada de esto toca el contenido de tus notas: son archivos de texto en `.obsidian/` que cualquiera que clone tu vault ve igual. Y como el CSS roto no da ningún error, aprendes a comprobarlo desde la terminal.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Crear un snippet, activarlo y leer qué guarda Obsidian en `appearance.json` (`enabledCssSnippets`, `cssTheme`, `accentColor`)
- Declarar una paleta con variables `--vault-*`, darle valores a `.theme-dark` y `.theme-light` y medir el contraste del texto
- Estilar notas con `cssclasses`, definir un callout propio y dar color a los tags por jerarquía, eligiendo el selector con las herramientas de desarrollo
- Crear un tema (`manifest.json` y `theme.css`) y explicar cuándo conviene un tema y cuándo un snippet
- Depurar CSS que no se aplica sin avisar y auditar un tema ajeno antes de activarlo

## Prerrequisitos

- Semanas 01 a 11 completadas
- Obsidian ≥ 1.15.0 y el laboratorio Docker (`docker compose build`)
- Un editor de código (VS Code, por ejemplo) para escribir los `.css`. No hace falta conexión a internet ni instalar plugins

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [CSS en Obsidian: reglas, variables y snippets](1-teoria/01-css-en-obsidian.md) | 30 min |
| — | Teoría | [Variables, color y modo claro u oscuro](1-teoria/02-variables-y-modos.md) | 30 min |
| — | Teoría | [Selectores, cssclasses y callouts propios](1-teoria/03-selectores-clases-y-callouts.md) | 30 min |
| — | Teoría | [Temas: una base para todo el vault](1-teoria/04-temas.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Tu primer snippet](2-practicas/lab-01-primer-snippet/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Variables propias y modo claro/oscuro](2-practicas/lab-02-variables-y-modos/README.md) | 90 min |
| 3 | Lab | [Lab 03 — Selectores, cssclasses y callouts propios](2-practicas/lab-03-selectores-y-clases/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Depurar un CSS roto](2-practicas/lab-04-css-roto/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Un tema propio](2-practicas/lab-05-tema-propio/README.md) | 90 min |
| — | Proyecto | [Tema propio del vault con CSS snippets](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[30 min] CSS en Obsidian: reglas, variables y snippets
[30 min] Variables, color y modo claro u oscuro
[30 min] Selectores, cssclasses y callouts propios
[30 min] Temas: una base para todo el vault
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Tu primer snippet
[90 min] Lab 02 — Variables propias y modo claro/oscuro
[90 min] Lab 03 — Selectores, cssclasses y callouts propios
[90 min] Lab 04 — Depurar un CSS roto
[90 min] Lab 05 — Un tema propio
[4 h]    Proyecto: Tema propio del vault con CSS snippets
```

## Verificación de completitud

Desde la raíz del repositorio:

```bash
./scripts/verificar-semana.sh 12
```

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 11 — Tasks, QuickAdd y captura](../week-11-tasks_quickadd_y_captura/README.md) | **Semana 12 — CSS snippets y temas** | [Semana 13 — Git y sync autohospedado →](../week-13-git_y_sync_autohospedado/README.md) |

[← Volver al índice del bootcamp](../README.md)
