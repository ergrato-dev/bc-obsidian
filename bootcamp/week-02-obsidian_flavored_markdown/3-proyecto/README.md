# Proyecto Semana 02 — Notas del dominio con formato completo

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Llevar `knowledge-vault` a cinco notas del dominio que usen el formato de Obsidian **donde aporta**: callouts para separar advertencias y resúmenes, embeds para no repetir texto, una imagen, una tabla de datos, una footnote con su fuente, una fórmula, un diagrama Mermaid y comentarios de trabajo.

## Contexto

- Partes de tu vault de la semana 01: el Paso 0 lo copia aquí.
- Cada elemento de formato tiene que tener sentido en tu dominio. Un callout decorativo o una tabla de relleno restan puntos de calidad (ver [rúbrica](../rubrica-evaluacion.md)).
- Si tu dominio no usa fórmulas, usa una relación numérica sencilla del tema (una conversión de unidades, una proporción, un promedio).

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | `Home.md` y `domain/` de la semana 01 copiados | autograding |
| 2 | Al menos 5 notas en `domain/` | autograding |
| 3 | Al menos 3 callouts de 2 tipos distintos, uno plegable | autograding |
| 4 | Un embed de una **sección** de otra nota | autograding |
| 5 | Una imagen en `attachments/` incrustada en una nota | autograding |
| 6 | Una tabla, una footnote con definición y una fórmula | autograding |
| 7 | Un diagrama Mermaid y un comentario | autograding |
| 8 | Ningún enlace ni embed roto | autograding |
| 9 | Cada elemento aporta al contenido del dominio | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 01

En la raíz del repositorio, en tu terminal (fuera o dentro del laboratorio):
```bash
cp -a bootcamp/week-01-vault_interfaz_y_configuracion/3-proyecto/starter/Home.md \
      bootcamp/week-01-vault_interfaz_y_configuracion/3-proyecto/starter/domain \
      bootcamp/week-01-vault_interfaz_y_configuracion/3-proyecto/starter/attachments \
      bootcamp/week-02-obsidian_flavored_markdown/3-proyecto/starter/
ls bootcamp/week-02-obsidian_flavored_markdown/3-proyecto/starter/domain
```
Algo como (con tus notas):
```
'Binoculares 10x50.md'  'Carta celeste.md'  'Telescopio refractor.md'
```
La configuración (`.obsidian/`, `.gitignore`) ya viene lista en este starter: es la de la semana 01.

En Obsidian, abre como vault `bootcamp/week-02-obsidian_flavored_markdown/3-proyecto/starter` (**Manage vaults…** → **Open folder as vault**). Después abre la terminal del laboratorio y entra en la carpeta del proyecto:
```bash
docker compose run --rm lab
```
```bash
cd bootcamp/week-02-obsidian_flavored_markdown/3-proyecto
```

### Paso 1 — Dos notas más

Crea dos notas nuevas del dominio (`Ctrl+N`; caen en `inbox/`), con `# Título` en la primera línea y al menos dos párrafos propios. Muévelas a `domain/` con **Move current file to another folder**. Añádelas a la lista de **Home**.
```bash
vaultcheck notes starter --folder domain
```
```
5
```

### Paso 2 — Callouts

En tus notas, añade al menos tres callouts de dos tipos distintos, uno plegable. Elige el tipo por su función: `abstract` para el resumen de una nota, `warning` para un riesgo o un error común del dominio, `tip` o `example` para un consejo o un caso concreto. Ejemplo plegable:
```markdown
> [!tip]- Mejor momento
> Cerca del cuarto creciente: la luz rasante del terminador marca el relieve.
```
Comprueba:
```bash
cat starter/domain/*.md | grep -oE '^(> )*> \[![A-Za-z-]+\][+-]?'
```
Algo como (con tus tipos):
```
> [!abstract]
> [!warning]
> [!tip]-
```

### Paso 3 — Embed de una sección

Elige una sección de una nota que otra nota necesite mostrar (una definición, una lista de pasos) e incrústala con `![[Nota#Encabezado]]`. Obsidian sugiere los encabezados al escribir `#`.
```bash
grep -hoE '!\[\[[^]]+#[^]]+\]\]' starter/domain/*.md
```
Algo como `![[Luna#Qué buscar]]`.

### Paso 4 — Una imagen

Arrastra una imagen relacionada con tu dominio (una foto tuya, un esquema que dibujes, una imagen con licencia libre) a la nota donde aporta. Obsidian la copia a `attachments/`. Renómbrala con un nombre descriptivo en minúsculas y con guiones (clic derecho → **Rename**) y fija su ancho con `|300` o similar.
```bash
ls starter/attachments
grep -hoiE '!\[\[[^]]+\.(png|jpe?g|gif|webp|svg|avif)[^]]*\]\]' starter/domain/*.md
```
Algo como:
```
luna-llena.png
![[luna-llena.png|250]]
```

### Paso 5 — Una tabla

Añade una tabla con datos de tu dominio (características, comparaciones, fechas). Comprueba la fila separadora:
```bash
cat starter/domain/*.md | grep -E '^\|( *:?-+:? *\|)+ *$'
```
Algo como `|---|--:|`.

### Paso 6 — Footnote y fórmula

1. Añade una footnote con la fuente de un dato: `[^id]` en el texto y `[^id]: fuente` al final de la nota.
2. Añade una fórmula en línea (`$...$`) o en bloque (`$$`).
```bash
cat starter/domain/*.md | grep -E '^\[\^[^]]+\]:'
```
Algo como `[^dawes]: Límite de Dawes, medido para estrellas dobles de brillo parecido.`

### Paso 7 — Mermaid y comentario

1. En la nota donde haya un proceso o una decisión, añade un `flowchart` de Mermaid.
2. Añade un comentario `%%...%%` con algo pendiente de esa nota.
```bash
grep -l '^```mermaid' starter/domain/*.md
grep -l '%%' starter/domain/*.md
```
Algo como `starter/domain/Plan de una noche.md` en ambos.

### Paso 8 — Sin enlaces rotos

```bash
vaultcheck broken-links starter --strict
```
```
sin enlaces rotos
```
Si aparece alguno, corrige el nombre de la nota o del encabezado (cópialo de la nota original: un acento distinto ya no coincide).

### Paso 9 — Verificar

Sal del laboratorio (`exit`) y, en la raíz del repositorio:
```bash
./scripts/verificar-semana.sh 02
```
Tras las líneas `Container ... Created` de Docker:
```
Semana 02 — Obsidian Flavored Markdown

  ✅ Home.md viene de la semana 01, sin marcadores TODO
  ✅ domain/ tiene al menos 5 notas
  ✅ Las notas del dominio tienen al menos 3 callouts
  ✅ Los callouts usan al menos 2 tipos distintos
  ✅ Hay al menos un callout plegable
  ✅ Una nota incrusta una sección de otra con ![[Nota#Encabezado]]
  ✅ Una imagen de attachments/ está incrustada en una nota
  ✅ Hay al menos una tabla
  ✅ Hay al menos una footnote con su definición
  ✅ Hay al menos una fórmula LaTeX
  ✅ Hay al menos un diagrama Mermaid
  ✅ Hay al menos un comentario %% %%
  ✅ Ningún enlace ni embed apunta a una nota, sección o archivo inexistente

13/13 comprobaciones superadas.
```

## Entrega

Haz commit de `3-proyecto/starter/` en tu fork y comparte el enlace con el instructor.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Mermaid, comentarios y depuración](../2-practicas/lab-05-mermaid-comentarios-y-depuracion/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 02](../README.md)
