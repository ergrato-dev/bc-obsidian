<p align="center">
  <img src="assets/bootcamp-header.svg" alt="Obsidian Bootcamp — Zero to Advanced" width="800">
</p>

<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/🇪🇸_Español-0969DA?style=for-the-badge&logoColor=white" alt="Versión en español"></a>
</p>

---

## Description

**Zero to Advanced** bootcamp on **Obsidian**, the local-first note-taking app built on plain Markdown files: **20 weeks, 14 h/week, 280 hours**, self-paced and hands-on. The course material is written in **Spanish**; technical names (settings, properties, code) are in English.

You start without knowing Markdown and finish publishing your vault as a website, integrating it with your own API and shipping an Obsidian plugin written in TypeScript.

<!-- uso-ia:inicio -->
## 🤖 AI Use and Academic Integrity

> [!IMPORTANT]
> **You may use AI, but you must disclose and cite it.** Every submission includes a `USO-IA.md` file,
> even if you did not use AI. Submissions without it are not graded. Concealing AI use is treated as
> plagiarism.

- 📜 [AI use policy](docs/uso-de-ia.md) (in Spanish): what to disclose, how to cite it and how it affects grading.
- 📝 [`USO-IA.md` template](docs/plantillas/USO-IA.md) (in Spanish): copy it into every submission.

This material was developed with the assistance of generative AI. The commit history records the participation of Claude (Anthropic). The bootcamp author is responsible for its content.
<!-- uso-ia:fin -->

## Structure

| Phase | Weeks | Topic |
|---|---|---|
| Fundamentals | 01–05 | Vaults, Markdown, links, properties, organization |
| Core plugins | 06–08 | Daily notes, templates, Canvas, Bases |
| Community | 09–12 | Community plugins, Dataview, Templater, Tasks, CSS |
| Sync and publishing | 13–14 | Git, self-hosted CouchDB, Quartz |
| Integrations | 15 | URI, Local REST API, FastAPI + PostgreSQL |
| Plugin development | 16–19 | TypeScript, Obsidian API, CodeMirror 6, release |
| Capstone | 20 | Final project |

Each week: theory (2 h), 10 questions (30 min), 5 labs (7.5 h) and a weekly project (4 h) graded with `./scripts/verificar-semana.sh NN` inside a Docker lab (Ubuntu 24.04).

Full index: [bootcamp/README.md](bootcamp/README.md). Setup: [docs/setup-entorno.md](docs/setup-entorno.md).

## License

[CC BY-NC-SA 4.0](LICENSE). Obsidian is a trademark of Dynalist Inc.; this bootcamp is not affiliated with Obsidian.
