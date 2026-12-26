# Proyecto Semana 01 — Esqueleto de knowledge-vault

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Crear el esqueleto de `knowledge-vault`, el vault que vas a construir durante todo el bootcamp: estructura de carpetas, configuración en `.obsidian/`, una nota de entrada (`Home`) y tus tres primeras notas del dominio.

## Contexto

- Tu **dominio** (el tema de tu vault) te lo asigna el instructor. Si todavía no lo tienes, pídelo antes de empezar: todas las notas del bootcamp son sobre él.
- El vault del proyecto es la carpeta `starter/` de esta semana. Es lo que corrige el autograding.
- Qué crece cada semana: [docs/proyecto-hilo-conductor.md](../../../docs/proyecto-hilo-conductor.md).

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | `Home.md` en la raíz, sin `TODO`, empieza con `# ` | autograding |
| 2 | Carpetas `inbox/`, `domain/` y `attachments/` | autograding |
| 3 | Notas nuevas en `inbox/`, adjuntos en `attachments/`, enlaces que se actualizan solos, papelera del vault | autograding |
| 4 | Esquema de color oscuro | autograding |
| 5 | `.gitignore` del vault que excluye `.obsidian/workspace.json` | autograding |
| 6 | Al menos 3 notas en `domain/`, cada una empieza con `# ` y tiene contenido real de tu dominio | autograding + instructor |
| 7 | La raíz del vault solo tiene `Home.md` como nota | autograding |

## Paso a paso

### Paso 0 — Preparación

En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige `bootcamp/week-01-vault_interfaz_y_configuracion/3-proyecto/starter`.

En la raíz del repositorio, abre la terminal del laboratorio:
```bash
docker compose run --rm lab
```
Dentro del contenedor:
```bash
cd bootcamp/week-01-vault_interfaz_y_configuracion/3-proyecto
ls -A starter
```
```
.obsidian  Home.md
```

### Paso 1 — Comprobar el punto de partida

```bash
(cd /bc-obsidian && ./scripts/verificar-semana.sh 01)
```
Dentro del laboratorio el script corre los checks directamente. Algo como:
```
Semana 01 — Vault, interfaz y configuración

  ❌ Home.md ya no tiene marcadores TODO
     pista: 3-proyecto/README.md, Paso a paso, paso 2
  ...
0/12 comprobaciones superadas.
```
Cada paso de esta guía pone en verde uno o varios checks.

### Paso 2 — Escribir Home

Abre **Home** en Obsidian y reemplaza cada `TODO`:

1. El título: `# ` y el nombre de tu vault. Ejemplo con el dominio de los ejemplos del bootcamp: `# Astronomía observacional`.
2. El párrafo de introducción: de qué trata el dominio y para qué te sirve el vault.
3. La lista de carpetas: qué guardas en cada una. Por ejemplo, `inbox/`: notas recién capturadas, sin ordenar.
4. La sección **Notas del dominio** la completas en el paso 7.

Comprueba que el título está en la primera línea:
```bash
head -1 starter/Home.md
```
Algo como `# Astronomía observacional`, con el nombre de tu vault.

### Paso 3 — Crear las carpetas

En **Files**, con el icono **New folder**, crea `inbox`, `domain` y `attachments` (en minúsculas y en inglés: es la nomenclatura técnica del bootcamp).

Obsidian crea carpetas vacías en disco, pero Git no versiona carpetas vacías. Para que no se pierdan en tu commit, deja un archivo oculto en cada una (Obsidian no muestra archivos que empiezan por punto):
```bash
for d in inbox domain attachments; do touch "starter/$d/.gitkeep"; done
ls -A starter
```
```
.obsidian  Home.md  attachments  domain  inbox
```

### Paso 4 — Configurar Files and links

En **Settings** (`Ctrl+,` / `Cmd+,`), con el buscador:

1. **Default location for new notes** → **In the folder specified below**; **Folder to create new notes in** → `inbox`.
2. **Default location for new attachments** → **In the folder specified below**; **Attachment folder path** → `attachments`.
3. **Automatically update internal links** → activado.
4. **Deleted files** → **Move to Obsidian trash (.trash folder)**.

Comprueba:
```bash
jq . starter/.obsidian/app.json
```
```
{
  "newFileLocation": "folder",
  "newFileFolderPath": "inbox",
  "attachmentFolderPath": "attachments",
  "alwaysUpdateLinks": true,
  "trashOption": "local"
}
```
El orden de las claves depende del orden en que cambiaste los ajustes; no importa.

### Paso 5 — Esquema oscuro

**Settings** → busca `base color scheme` → **Dark**.
```bash
jq -r .theme starter/.obsidian/appearance.json
```
```
obsidian
```

### Paso 6 — .gitignore del vault

El estado de la ventana no se versiona. Crea el `.gitignore` en la raíz del vault:
```bash
printf '.obsidian/workspace.json\n.obsidian/workspace-mobile.json\n' > starter/.gitignore
cat starter/.gitignore
```
```
.obsidian/workspace.json
.obsidian/workspace-mobile.json
```
`workspace-mobile.json` es el equivalente en la app móvil: se excluye desde ya para cuando abras el vault en el teléfono.

### Paso 7 — Tres notas del dominio

1. Pulsa `Ctrl+N`: la nota se crea en `inbox/` (paso 4). Titúlala con un concepto central de tu dominio.
2. En la primera línea del cuerpo escribe el título como encabezado de nivel 1. Ejemplo:
   ```markdown
   # Telescopio refractor

   Telescopio que usa lentes para formar la imagen. Da imágenes nítidas y no necesita colimación.

   Para qué sirve: planetas, Luna y estrellas dobles.
   ```
   Escribe al menos dos párrafos propios: qué es y por qué importa en tu dominio.
3. Cuando la nota esté lista, muévela a `domain/`: paleta (`Ctrl+P`) → **Move current file to another folder** → `domain`.
4. Repite hasta tener tres notas sobre conceptos distintos.
5. Vuelve a **Home** y, en **Notas del dominio**, escribe una línea por nota con su título.

Comprueba:
```bash
ls starter/domain
head -1 starter/domain/*.md
```
Algo como (con tus títulos):
```
'Binoculares 10x50.md'  'Carta celeste.md'  'Telescopio refractor.md'
==> starter/domain/Binoculares 10x50.md <==
# Binoculares 10x50

==> starter/domain/Carta celeste.md <==
# Carta celeste

==> starter/domain/Telescopio refractor.md <==
# Telescopio refractor
```

### Paso 8 — Raíz limpia

En la raíz solo debe quedar `Home.md`. Si creaste alguna nota de prueba fuera de `inbox/` o `domain/`, muévela o bórrala:
```bash
find starter -maxdepth 1 -name "*.md"
```
```
starter/Home.md
```

### Paso 9 — Verificar

Sal del laboratorio (`exit`) y, en la raíz del repositorio:
```bash
./scripts/verificar-semana.sh 01
```
Antes del resultado, Docker imprime un par de líneas `Container ... Created`; después:
```
Semana 01 — Vault, interfaz y configuración

  ✅ Home.md ya no tiene marcadores TODO
  ✅ Home.md empieza con un encabezado de nivel 1 con el nombre del vault
  ✅ Existen las carpetas inbox/, domain/ y attachments/
  ✅ Las notas nuevas se crean en inbox/
  ✅ Los adjuntos nuevos van a attachments/
  ✅ Obsidian actualiza los enlaces al renombrar o mover
  ✅ Las notas borradas van a la papelera del vault (.trash)
  ✅ El vault usa el esquema de color oscuro
  ✅ .gitignore del vault excluye workspace.json
  ✅ domain/ tiene al menos 3 notas
  ✅ Cada nota de domain/ empieza con un encabezado de nivel 1
  ✅ La raíz del vault solo tiene Home.md como nota y existe inbox/

12/12 comprobaciones superadas.
```

## Entrega

Haz commit de `3-proyecto/starter/` en tu fork y comparte el enlace con el instructor. Los 40 puntos de calidad (ver [rúbrica](../rubrica-evaluacion.md)) dependen de que `Home` y las notas expliquen tu dominio con tus palabras.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Depurar una config rota](../2-practicas/lab-05-depurar-una-config-rota/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 01](../README.md)
