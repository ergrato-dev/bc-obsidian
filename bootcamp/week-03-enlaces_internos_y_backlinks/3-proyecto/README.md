# Proyecto Semana 03 — Red de enlaces del dominio

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Convertir las notas de `knowledge-vault` en una red: ocho notas del dominio enlazadas entre sí dentro de las frases, `Home` como punto de entrada, enlaces finos a encabezados y bloques, aliases para los nombres alternativos de tu dominio y ningún enlace roto.

## Contexto

- Cada enlace tiene que decir algo: "X se usa para Y", "X es un tipo de Y". Un enlace metido en una lista de "relacionados" al final no cuenta como calidad (ver [rúbrica](../rubrica-evaluacion.md)).
- Los comandos de `vaultcheck` de los labs te dicen en cada paso qué falta.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | Al menos 8 notas en `domain/` | autograding |
| 2 | `Home` enlaza al menos 5 notas del dominio | autograding |
| 3 | Cada nota del dominio enlaza al menos 2 notas distintas y recibe al menos 1 enlace | autograding |
| 4 | Un enlace a un encabezado y uno a un bloque | autograding |
| 5 | Una nota con `aliases` y un enlace con texto visible distinto | autograding |
| 6 | Ningún enlace roto, tampoco a encabezados o bloques | autograding |
| 7 | Los enlaces están dentro de frases que explican la relación | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 02

En la raíz del repositorio:
```bash
cp -a bootcamp/week-02-obsidian_flavored_markdown/3-proyecto/starter/Home.md \
      bootcamp/week-02-obsidian_flavored_markdown/3-proyecto/starter/domain \
      bootcamp/week-02-obsidian_flavored_markdown/3-proyecto/starter/attachments \
      bootcamp/week-03-enlaces_internos_y_backlinks/3-proyecto/starter/
```
(sin salida)

Abre como vault `bootcamp/week-03-enlaces_internos_y_backlinks/3-proyecto/starter` y, en la terminal del laboratorio:
```bash
cd bootcamp/week-03-enlaces_internos_y_backlinks/3-proyecto
vaultcheck orphans starter
```
Algo como (con tus notas):
```
Home.md
domain/Binoculares 10x50.md
domain/Carta celeste.md
...
```
Casi todo está suelto: es el punto de partida.

### Paso 1 — Tres notas más

Crea tres notas nuevas del dominio (`Ctrl+N`, mover a `domain/`). Busca conceptos que **conecten** los que ya tienes: un concepto general que agrupe a varios, una condición que afecta a varios, un ejemplo concreto.
```bash
vaultcheck notes starter --folder domain
```
```
8
```

### Paso 2 — Home como punto de entrada

Reescribe la sección **Notas del dominio** de Home: en lugar de una lista de títulos, agrupa las notas con una frase por grupo y enlázalas. Ejemplo:
```markdown
## Notas del dominio

- Instrumentos: [[Binoculares 10x50]] y [[Telescopio refractor]]
- Objetos: [[Luna]], [[Júpiter]] y [[Pléyades]]
- Preparación: [[Carta celeste]], [[Contaminación lumínica]] y [[Plan de una noche]]
```
```bash
vaultcheck links starter Home
```
Algo como:
```
domain/Binoculares 10x50.md
domain/Telescopio refractor.md
domain/Luna.md
...
```

### Paso 3 — Dos enlaces salientes por nota

Recorre cada nota de `domain/` y enlaza, **dentro de las frases**, al menos dos conceptos que tengan nota. Usa el panel **Outgoing links** → **Unlinked mentions** para encontrar nombres que ya escribiste sin enlazar. Comprueba nota por nota:
```bash
for f in starter/domain/*.md; do n=$(basename "$f" .md); printf '%s: ' "$n"; vaultcheck links starter "$n" | sed 's/#.*//' | grep '\.md$' | grep -v "/$n.md$" | sort -u | wc -l; done
```
Algo como:
```
Binoculares 10x50: 4
Carta celeste: 2
Contaminación lumínica: 2
...
```
Todas tienen que tener 2 o más.

### Paso 4 — Ninguna nota sin backlinks

```bash
vaultcheck orphans starter
```
```
sin notas huerfanas
```
Además, cada nota del dominio tiene que **recibir** al menos un enlace. Busca las que no:
```bash
for f in starter/domain/*.md; do vaultcheck backlinks starter "$(basename "$f" .md)" >/dev/null || echo "sin backlinks: $f"; done
```
(sin salida cuando todas tienen al menos uno)

### Paso 5 — Un encabezado y un bloque

1. En una nota, enlaza una **sección** de otra que precise lo que dices: `[[Luna#Qué buscar]]`.
2. En otra, enlaza un **bloque**: escribe `[[Nota#^`, busca el párrafo y elígelo (Obsidian crea el identificador), o escribe tú un identificador legible al final del párrafo (`^modo-nocturno`) y enlázalo con texto visible:
   ```markdown
   Revisa la [[Carta celeste#^modo-nocturno|advertencia sobre las apps]].
   ```
```bash
grep -hoE '\[\[[^]]*#[^]]*\]\]' starter/domain/*.md
```
Algo como:
```
[[Luna#Qué buscar]]
[[Carta celeste#^modo-nocturno|advertencia sobre las apps]]
```

### Paso 6 — Aliases y texto visible

1. Elige una nota de tu dominio que tenga otro nombre (una sigla, un sinónimo, un nombre técnico) y añádele `aliases` con **Add file property**.
2. En otra nota, enlázala por el alias (`[[Pléyades|M45]]`) o con un texto visible que encaje en la frase.
```bash
grep -l '^aliases:' starter/domain/*.md
```
Algo como `starter/domain/Pléyades.md`.

### Paso 7 — Sin enlaces rotos

```bash
vaultcheck broken-links starter --strict
```
```
sin enlaces rotos
```
Si dejaste enlaces a notas que todavía no escribiste, decide: o las escribes (son parte de tu red) o quitas el enlace.

### Paso 8 — Mirar el grafo

Abre el grafo global (`Ctrl+G`). Con **Orphans** activado, no debería quedar ningún punto suelto. ¿Cuál es tu nodo más grande? ¿Es el concepto central de tu dominio? Si no, revisa qué enlaces le faltan.

### Paso 9 — Verificar

Sal del laboratorio (`exit`) y, en la raíz del repositorio:
```bash
./scripts/verificar-semana.sh 03
```
Tras las líneas `Container ... Created` de Docker:
```
Semana 03 — Enlaces internos y backlinks

  ✅ Home.md viene de la semana 02, sin marcadores TODO
  ✅ domain/ tiene al menos 8 notas
  ✅ Home enlaza al menos 5 notas de domain/
  ✅ Cada nota de domain/ enlaza al menos 2 notas distintas
  ✅ Cada nota de domain/ recibe al menos un enlace
  ✅ Hay al menos un enlace a un encabezado de otra nota
  ✅ Hay al menos un enlace a un bloque con identificador
  ✅ Al menos una nota de domain/ tiene aliases
  ✅ Al menos un enlace muestra un texto distinto del nombre de la nota
  ✅ Ningún enlace apunta a una nota, encabezado o bloque inexistente

10/10 comprobaciones superadas.
```

## Entrega

Haz commit de `3-proyecto/starter/` en tu fork y comparte el enlace con el instructor.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Graph view](../2-practicas/lab-05-graph-view/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 03](../README.md)
