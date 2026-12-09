# Cerrar una versión y presentar el proyecto

El proyecto termina con dos entregas: `vault-companion` 1.1.0, con una función nueva, y el repositorio del vault listo para que otra persona lo entienda y lo reconstruya. Las dos tratan de lo mismo: lo que funciona en tu equipo tiene que funcionar también para quien llega de fuera.

## Una versión menor

En la semana 19 viste versionado semántico: `MAYOR.MENOR.PARCHE`. El bloque `companion-health` es una **función nueva** que no cambia nada de lo que ya existía: los comandos, el panel y `companion-list` se comportan igual y `data.json` tiene el mismo formato. Eso es un cambio **menor**: de `1.0.0` a `1.1.0`. Si hubieras arreglado solo un error, sería `1.0.1`; si `companion-list` cambiara su sintaxis, `2.0.0`.

La versión vive en los mismos cuatro sitios que la semana pasada (`package.json`, `manifest.json`, `versions.json` y la etiqueta git) y tiene que coincidir en todos. `versions.json` acumula: la `1.0.0` se queda, porque Obsidian la usa para saber qué versión ofrecer a quien tiene una app antigua.

## El CHANGELOG

`versions.json` dice qué versión de Obsidian necesita cada versión del plugin; no dice qué cambió. Para eso está el **CHANGELOG**: un archivo Markdown con una sección por versión, la más nueva arriba. El formato más usado, *Keep a Changelog*, agrupa los cambios en **Added**, **Changed**, **Fixed** y **Removed**:

```markdown
## 1.1.0

### Added

- `companion-health` code block: notes per status and orphan notes of a folder.
```

Se escribe para quien usa el plugin, no para quien lo programa: "nuevo bloque que muestra las notas huérfanas", no "refactor de summary.ts". Los commits ya cuentan la historia técnica. Va en inglés, como el README del plugin, porque los plugins de la comunidad se publican para todo el mundo.

## El README del repositorio

Tu vault en GitHub necesita una portada. Un `README.md` en la raíz del vault sería una nota más: Obsidian la indexaría y Quartz intentaría publicarla. GitHub busca el README también en `.github/README.md`, y esa carpeta empieza por punto: Obsidian y Quartz no la ven. El repositorio tiene portada y el vault no cambia.

Un buen README de un vault responde cuatro preguntas:

1. **Qué es**: el tema, para quién y por dónde empezar.
2. **Estructura**: qué hay en cada carpeta.
3. **Cómo reconstruir**: lo que no está en git (`main.js` de los plugins, `.env`, el `data.json` de LiveSync) y cómo se recupera cada cosa, con los comandos.
4. **El plugin**: versión, enlaces a su README y su CHANGELOG, y qué hace su flujo de CI.

## El clon limpio, otra vez

En la semana 19, la CI clonaba el repositorio para descubrir archivos que solo existían en tu carpeta. El autograding de esta semana hace lo mismo con el vault entero: clona tu repositorio, cuenta las notas, busca enlaces rotos, compila el plugin y comprueba que no viajan secretos ni código generado. Si un archivo necesario está en `.gitignore` por error, o un secreto se coló en un commit, el clon lo muestra. El "Cómo reconstruir" de tu README es la versión para personas de esa misma prueba.

## Presentar sin exponer

Tu vault es un buen portafolio: muestra un dominio aprendido, una estructura pensada, automatización, un sitio publicado y un plugin con tests y releases. Al enseñarlo, decide qué es público. El sitio de Quartz ya solo publica lo que lleva `publish: true`; el repositorio, en cambio, lo enseña todo a quien tenga acceso, incluido tu diario. Si quieres un repositorio público, revisa `journal/` antes, o publica solo el sitio y deja el repositorio privado.

Para la presentación final, un recorrido de diez minutos funciona mejor que una lista de funciones: una pregunta real sobre tu dominio y cómo la responde el vault (el mapa, la base, una consulta, el panel del plugin), y al final `./scripts/verificar-semana.sh 20` en verde.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — LLM Wiki](03-llm-wiki.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 20](../README.md)
