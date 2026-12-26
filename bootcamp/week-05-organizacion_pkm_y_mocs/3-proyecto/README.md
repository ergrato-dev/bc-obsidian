# Proyecto Semana 05 — Vault organizado con MOCs

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Cerrar la fase de fundamentos con un `knowledge-vault` ordenado: inbox vacío, adjuntos en su sitio, al menos dos mapas de contenido que cubren todas las notas del dominio, y una explicación en `Home` de por qué el vault está organizado así.

## Contexto

- No añadas carpetas temáticas a `domain/` (teoría 01). Los temas se expresan con tags y MOCs.
- La sección **Cómo está organizado** de Home es tu justificación: qué problema resuelve cada carpeta y cada convención (teoría 03).

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | `inbox/` sin notas | autograding |
| 2 | Imágenes y PDF solo en `attachments/`, todos usados | autograding |
| 3 | Al menos 10 notas en `domain/` con `type`, `status` y `created` | autograding |
| 4 | Al menos 2 MOCs en `maps/` (`type: moc`), cada uno con 4 notas o más; toda nota de `domain/` en algún MOC | autograding |
| 5 | Home enlaza todos los MOCs | autograding |
| 6 | Home explica la estructura (sección **Cómo está organizado**, 40 palabras o más) | autograding |
| 7 | Sin enlaces rotos | autograding |
| 8 | MOCs con secciones y una frase por enlace; justificación coherente con el vault | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 04

En la raíz del repositorio:
```bash
cp -a bootcamp/week-04-properties_tags_y_busqueda/3-proyecto/starter/Home.md \
      bootcamp/week-04-properties_tags_y_busqueda/3-proyecto/starter/domain \
      bootcamp/week-04-properties_tags_y_busqueda/3-proyecto/starter/attachments \
      bootcamp/week-05-organizacion_pkm_y_mocs/3-proyecto/starter/
cp bootcamp/week-04-properties_tags_y_busqueda/3-proyecto/starter/.obsidian/types.json \
   bootcamp/week-05-organizacion_pkm_y_mocs/3-proyecto/starter/.obsidian/
```
(sin salida)

Si durante la semana capturaste notas en `inbox/`, cópialas también. Abre como vault `bootcamp/week-05-organizacion_pkm_y_mocs/3-proyecto/starter`. En la terminal del laboratorio:
```bash
cd bootcamp/week-05-organizacion_pkm_y_mocs/3-proyecto
```

### Paso 1 — Vaciar el inbox

Procesa cada nota de `inbox/` como en el lab 04: borrar, fundir o convertir.
```bash
find starter/inbox -name "*.md" | wc -l
```
```
0
```

### Paso 2 — Adjuntos

Mueve desde Obsidian cualquier imagen o PDF que esté fuera de `attachments/`, renombra los que tengan nombre automático y borra los que no use ninguna nota (lab 05).
```bash
cd starter
find . -type f \( -name "*.png" -o -name "*.jpg" -o -name "*.pdf" \) -not -path "./attachments/*" | wc -l
for f in attachments/*; do grep -rqF "$(basename "$f")" --include=*.md . || echo "sin uso: $f"; done
cd ..
```
```
0
```
(El bucle no imprime nada.)

### Paso 3 — Dos notas más

Llega a 10 notas en `domain/`. Busca ideas que falten para completar un tema, o divide con **Note composer: Extract current selection** una nota que trate dos ideas (lab 03). Cada nota nueva con `type`, `status`, `created`, tags y dos enlaces en frases.
```bash
vaultcheck notes starter --folder domain
vaultcheck require-props starter --keys type,status,created --folder domain
```
```
10
todas las notas tienen type, status, created
```

### Paso 4 — Los MOCs

1. Agrupa tus notas en 2 o 3 temas grandes (usa tus tags: `tag:#topic/...`).
2. Por cada tema, crea una nota en `maps/` con `type: moc`, secciones con sentido y una frase por enlace (lab 02).
3. Toda nota de `domain/` tiene que estar en algún mapa; puede estar en dos.
```bash
for f in starter/domain/*.md; do n=$(basename "$f" .md); vaultcheck backlinks starter "$n" | grep -q "^maps/" || echo "sin mapa: $n"; done
for f in starter/maps/*.md; do n=$(basename "$f" .md); printf '%s: ' "$n"; vaultcheck links starter "$n" | grep '^domain/' | sort -u | wc -l; done
```
Algo como:
```
Mapa del cielo: 4
Mapa del equipo y la preparación: 6
```
(El primer bucle no imprime nada; en el segundo, cada mapa tiene 4 o más.)

### Paso 5 — Home enlaza los mapas

Añade a Home una sección **Mapas** con un enlace y una frase por MOC:
```markdown
## Mapas

- [[Mapa del cielo]]: los objetos, por dificultad.
- [[Mapa del equipo y la preparación]]: instrumentos y cómo preparar una salida.
```
```bash
vaultcheck links starter Home | grep "^maps/"
```
Algo como:
```
maps/Mapa del cielo.md
maps/Mapa del equipo y la preparación.md
```

### Paso 6 — Cómo está organizado

Añade a Home una sección `## Cómo está organizado` que explique, con tus palabras, para qué sirve cada carpeta (`inbox/`, `domain/`, `maps/`, `attachments/`) y por qué `domain/` no tiene subcarpetas. Mínimo 40 palabras.
```bash
awk '/^## Cómo está organizado/{f=1;next} /^## /{f=0} f' starter/Home.md | wc -w
```
Un número de 40 o más.

### Paso 7 — Sin enlaces rotos

```bash
vaultcheck broken-links starter --strict
vaultcheck orphans starter
```
```
sin enlaces rotos
sin notas huerfanas
```

### Paso 8 — Verificar

Sal del laboratorio (`exit`) y, en la raíz del repositorio:
```bash
./scripts/verificar-semana.sh 05
```
Tras las líneas `Container ... Created` de Docker:
```
Semana 05 — Organización PKM y MOCs

  ✅ Home.md viene de la semana 04, sin marcadores TODO
  ✅ domain/ tiene al menos 10 notas con type, status y created
  ✅ inbox/ no tiene notas sin procesar
  ✅ maps/ tiene al menos 2 MOCs con type: moc
  ✅ Cada MOC enlaza al menos 4 notas distintas de domain/
  ✅ Cada nota de domain/ está enlazada desde algún MOC
  ✅ Home enlaza todos los MOCs
  ✅ Home explica la estructura en la sección "Cómo está organizado" (40 palabras o más)
  ✅ Imágenes y PDF solo en attachments/, y todos usados por alguna nota
  ✅ Ningún enlace roto tras reorganizar

10/10 comprobaciones superadas.
```

## Entrega

Haz commit de `3-proyecto/starter/` en tu fork y comparte el enlace con el instructor. Con esta semana cierras la fase de fundamentos.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Adjuntos y limpieza](../2-practicas/lab-05-adjuntos-y-limpieza/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 05](../README.md)
