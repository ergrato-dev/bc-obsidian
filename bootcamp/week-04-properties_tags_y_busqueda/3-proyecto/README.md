# Proyecto Semana 04 — Properties, tags y panel de búsqueda

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Dar a cada nota de `knowledge-vault` datos que Obsidian pueda consultar: properties tipadas con valores cerrados, tags jerárquicos con un vocabulario propio de tu dominio, una relación guardada en una property y un panel en `Home` con búsquedas embebidas.

## Contexto

- Diseña antes de escribir: qué valores tendrá `type` en tu dominio, qué prefijos de tags usarás. Cambiar después obliga a tocar todas las notas.
- Las properties de este proyecto (`type`, `status`, `created`) son las del bootcamp: las usarán Bases (semana 08) y Dataview (semana 09).

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | Todas las notas de `domain/` con `type`, `status` y `created`, YAML válido | autograding |
| 2 | `status` en `draft`, `review` o `done`; `created` con tipo **Date** | autograding |
| 3 | Cada nota con al menos un tag jerárquico (`prefijo/valor`) | autograding |
| 4 | Al menos una property cuyo valor es un enlace | autograding |
| 5 | Home con al menos 2 bloques `query` | autograding |
| 6 | Sin enlaces rotos | autograding |
| 7 | Los valores de `type` y los tags forman un vocabulario coherente del dominio | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 03

En la raíz del repositorio:
```bash
cp -a bootcamp/week-03-enlaces_internos_y_backlinks/3-proyecto/starter/Home.md \
      bootcamp/week-03-enlaces_internos_y_backlinks/3-proyecto/starter/domain \
      bootcamp/week-03-enlaces_internos_y_backlinks/3-proyecto/starter/attachments \
      bootcamp/week-04-properties_tags_y_busqueda/3-proyecto/starter/
```
(sin salida)

Abre como vault `bootcamp/week-04-properties_tags_y_busqueda/3-proyecto/starter`. En la terminal del laboratorio:
```bash
cd bootcamp/week-04-properties_tags_y_busqueda/3-proyecto
vaultcheck require-props starter --keys type,status,created --folder domain
```
Algo como (con tus notas):
```
domain/Binoculares 10x50.md: falta type, status, created
domain/Carta celeste.md: falta type, status, created
...
```

### Paso 1 — Properties básicas en todas las notas

1. Decide los valores de `type` para tu dominio (entre 3 y 5). Ejemplo para astronomía: `object`, `instrument`, `technique`, `concept`.
2. En cada nota de `domain/`, con **Add file property** (`Ctrl+;`), añade `type`, `status` y `created`.
```bash
vaultcheck require-props starter --keys type,status,created --folder domain
```
```
todas las notas tienen type, status, created
```

### Paso 2 — Valores cerrados y fechas

1. `status`: solo `draft`, `review` o `done`, según lo terminada que esté cada nota.
2. `created`: en **All properties**, clic derecho → **Property type** → **Date**. Revisa que ninguna fecha aparezca como no válida.
```bash
jq .types.created starter/.obsidian/types.json
for f in starter/domain/*.md; do vaultcheck prop starter "$(basename "$f" .md)" status; done | sort | uniq -c
```
Algo como:
```
"date"
      3 "done"
      2 "draft"
      3 "review"
```
Si aparece cualquier otro valor (`"Draft"`, `"borrador"`), búscalo con `[status:valor]` y corrígelo.

### Paso 3 — Vocabulario de tags

Elige un prefijo (`topic/`) y entre 3 y 6 temas de tu dominio. Añade a cada nota la property `tags` con al menos uno. Ejemplo: `topic/solar-system`, `topic/deep-sky`, `topic/instruments`, `topic/planning`.
```bash
vaultcheck tags starter
```
Algo como:
```
topic/deep-sky
topic/instruments
topic/planning
topic/solar-system
```
Si ves variantes del mismo tema o un tag con una sola nota, revisa el vocabulario (teoría 03).

### Paso 4 — Una relación con nombre

Elige una relación de tu dominio que se repita (instrumento → objetos que muestra, autor → obras, ingrediente → recetas) y guárdala en una property de tipo **List** con enlaces. Ejemplo en **Binoculares 10x50**:
```yaml
used_for:
  - "[[Luna]]"
  - "[[Pléyades]]"
```
Escribe el valor con `[[` en el editor de properties para que Obsidian ponga las comillas.
```bash
vaultcheck backlinks starter Pléyades
```
Algo como: la lista incluye `domain/Binoculares 10x50.md`.

### Paso 5 — Panel en Home

Al final de Home, añade una sección **Panel** con al menos dos búsquedas útiles para tu dominio. Ejemplo:
````markdown
## Panel

### En borrador

```query
path:domain [status:draft]
```

### Instrumentos

```query
path:domain [type:instrument]
```
````
Comprueba en Reading view que cada bloque muestra notas. Un bloque vacío es una búsqueda mal escrita o un valor que no existe.
```bash
grep -c '^```query' starter/Home.md
```
```
2
```

### Paso 6 — YAML válido y sin enlaces rotos

```bash
vaultcheck frontmatter starter
vaultcheck broken-links starter --strict
```
```
frontmatter valido en todas las notas
sin enlaces rotos
```

### Paso 7 — Verificar

Sal del laboratorio (`exit`) y, en la raíz del repositorio:
```bash
./scripts/verificar-semana.sh 04
```
Tras las líneas `Container ... Created` de Docker:
```
Semana 04 — Properties, tags y búsqueda

  ✅ Home.md viene de la semana 03, sin marcadores TODO
  ✅ Al menos 8 notas en domain/ y todas con YAML válido
  ✅ Todas las notas de domain/ tienen type, status y created
  ✅ status solo vale draft, review o done
  ✅ created es una fecha AAAA-MM-DD con tipo Date
  ✅ Cada nota de domain/ tiene al menos un tag con prefijo (prefijo/valor)
  ✅ Al menos una property guarda un enlace a otra nota
  ✅ Home tiene al menos 2 búsquedas embebidas (bloques query)
  ✅ Ningún enlace roto, tampoco en properties

9/9 comprobaciones superadas.
```

## Entrega

Haz commit de `3-proyecto/starter/` en tu fork y comparte el enlace con el instructor.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Búsquedas embebidas y limpieza de properties](../2-practicas/lab-05-busquedas-embebidas/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 04](../README.md)
