<p align="center">
  <img src="assets/bootcamp-header.svg" alt="Bootcamp Obsidian — Zero to Advanced" width="800">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-lightgrey.svg" alt="License CC BY-NC-SA 4.0"></a>
  <a href="#"><img src="https://img.shields.io/badge/semanas-20-yellow.svg" alt="20 Semanas"></a>
  <a href="#"><img src="https://img.shields.io/badge/horas-280-orange.svg" alt="280 Horas"></a>
  <a href="#"><img src="https://img.shields.io/badge/Obsidian-≥1.15-7C3AED?logo=obsidian&logoColor=white" alt="Obsidian ≥ 1.15"></a>
</p>

<p align="center">
  <a href="README_EN.md"><img src="https://img.shields.io/badge/🇺🇸_English-0969DA?style=for-the-badge&logoColor=white" alt="English Version"></a>
</p>

---

## 📋 Descripción

Bootcamp **Zero to Advanced** de **20 semanas (~5 meses)** sobre **Obsidian**, la app de notas local-first basada en archivos Markdown. Es autoestudio asincrónico de **14 h/semana** y orientado a la práctica: empiezas sin haber escrito una línea de Markdown y terminas publicando tu vault como sitio web, integrándolo con una API propia y desarrollando un plugin en TypeScript.

### 🎯 Objetivos

Al finalizar el bootcamp, serás capaz de:

- ✅ Explicar qué es un vault y qué guarda Obsidian en disco, y configurarlo sabiendo qué archivo cambia cada ajuste
- ✅ Escribir notas con todo Obsidian Flavored Markdown: callouts, embeds, footnotes, LaTeX, Mermaid y comentarios
- ✅ Construir una red de notas con enlaces a notas, encabezados y bloques, sin enlaces rotos
- ✅ Modelar información con properties tipadas y tags, y encontrarla con búsquedas precisas
- ✅ Organizar un vault con un método PKM justificado (MOCs, Zettelkasten, PARA)
- ✅ Automatizar el trabajo diario con daily notes, plantillas, Canvas y Bases
- ✅ Elegir plugins de la comunidad con criterio de seguridad y consultar el vault con Dataview, Templater, Tasks y QuickAdd
- ✅ Personalizar la apariencia con CSS snippets y temas
- ✅ Versionar y sincronizar el vault sin servicios de pago (Git, CouchDB autohospedado) y publicarlo con Quartz
- ✅ Integrar el vault con otros sistemas (URI, Local REST API, FastAPI + PostgreSQL)
- ✅ Desarrollar, probar y publicar un plugin de Obsidian en TypeScript

### 🔧 ¿Por qué Obsidian?

> **Tus notas son tuyas:** archivos Markdown en una carpeta, legibles con cualquier editor dentro de 20 años.

- Local-first: funciona sin conexión y sin cuenta
- Formato abierto: Markdown + YAML + JSON Canvas
- Extensible: API de plugins en TypeScript y miles de plugins de la comunidad

---

<!-- uso-ia:inicio -->
## 🤖 Uso de IA e integridad académica

> [!IMPORTANT]
> **Puedes usar IA, pero es obligatorio declararla y citarla.** Toda entrega incluye un archivo
> `USO-IA.md`, también si no usaste IA. Sin esa declaración, la entrega no se evalúa. Ocultar el uso de
> IA se trata como plagio.

- 📜 [Política de uso de IA](docs/uso-de-ia.md): qué se declara, cómo se cita y cómo afecta la evaluación.
- 📝 [Plantilla `USO-IA.md`](docs/plantillas/USO-IA.md): cópiala en cada entrega.

Este material se elaboró con asistencia de IA generativa. El historial de commits registra la participación de Claude (Anthropic). El autor del bootcamp responde por su contenido.
<!-- uso-ia:fin -->

---

## 🗓️ Estructura

| Fase | Semanas | Tema |
|---|---|---|
| Fundamentos | 01–05 | Vault, Markdown, enlaces, properties, organización |
| Core plugins | 06–08 | Daily notes, templates, Canvas, Bases |
| Comunidad | 09–12 | Plugins de la comunidad, Dataview, Templater, Tasks, CSS |
| Sync y publicación | 13–14 | Git, CouchDB autohospedado, Quartz |
| Integraciones | 15 | URI, Local REST API, FastAPI + PostgreSQL |
| Desarrollo de plugins | 16–19 | TypeScript, API de Obsidian, CodeMirror 6, release |
| Cierre | 20 | Proyecto integrador |

Índice completo con el estado de cada semana: **[bootcamp/README.md](bootcamp/README.md)**.

Cada semana: teoría (2 h), 10 preguntas (30 min), 5 labs (7 h 30 min) y el proyecto semanal (4 h). Evaluación por evidencias de conocimiento (30 %), desempeño (40 %) y producto (30 %), con mínimo 70 % en cada una.

## 🧵 Proyecto hilo conductor

Construyes **`knowledge-vault`**, un vault sobre el dominio de conocimiento que te asigna el instructor, y a partir de la semana 16 el plugin **`vault-companion`**. Detalle: [docs/proyecto-hilo-conductor.md](docs/proyecto-hilo-conductor.md).

## 🚀 Empezar

1. Prepara el entorno: [docs/setup-entorno.md](docs/setup-entorno.md)
2. Abre la [Semana 01](bootcamp/README.md)
3. Verifica cada semana con `./scripts/verificar-semana.sh NN` ([docs/autograding.md](docs/autograding.md))

Versiones fijadas: [docs/stack-versions.md](docs/stack-versions.md).

## 📄 Licencia

[CC BY-NC-SA 4.0](LICENSE). Obsidian es una marca de Dynalist Inc.; este bootcamp no está afiliado a Obsidian.
