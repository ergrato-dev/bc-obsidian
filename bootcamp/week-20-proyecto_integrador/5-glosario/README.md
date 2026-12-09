# Glosario — Semana 20

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Auditoría | Revisar todas las capas del vault con la herramienta que delata sus errores, sin fiarse de la interfaz | `./auditoria.sh .` |
| Error silencioso | Un error que no produce ningún aviso en Obsidian: la app sigue funcionando con otro comportamiento | Una coma de más en `app.json` |
| Revisión semanal | Un rato fijo para vaciar `inbox/`, enlazar lo suelto y avanzar un borrador | `journal/2026-W51.md` |
| Búsqueda embebida | Bloque `query` que muestra los resultados de Search dentro de una nota | `path:domain [status:draft]` |
| Note composer | Core plugin que funde una nota con otra o extrae un fragmento a una nota nueva | **Merge current file with another file** |
| `resolvedLinks` | Objeto del MetadataCache con los enlaces resueltos de cada nota: ruta de origen → rutas de destino | `{"maps/Mapa.md": {"domain/Luna.md": 1}}` |
| `git bundle` | Un repositorio git entero, o una parte, en un solo archivo que se puede clonar | `git bundle create vault.bundle --all` |
| Regla 3-2-1 | Tres copias, en dos soportes, una fuera de casa | Carpeta, bundle en un disco, remoto de GitHub |
| LLM Wiki | Wiki que un modelo de lenguaje escribe y mantiene a partir de fuentes que no se modifican | `sources/` → `wiki/pages/` |
| Ingest | Operación de la LLM Wiki que lleva una fuente a la wiki: resumen, páginas, índice y registro | `## [2026-12-15] ingest \| 01 Charla…` |
| Lint determinista | Revisión que no necesita entender el texto: enlaces, properties, índice, huérfanas | `./lint.sh .` |
| CHANGELOG | Archivo con lo que cambió en cada versión, escrito para quien usa el software | `## 1.1.0` → **Added** |
| Versión menor | El número del medio de semver: sube con una función nueva que no rompe nada | `1.0.0` → `1.1.0` |
| `.github/README.md` | README que GitHub muestra como portada y que Obsidian y Quartz no ven | Cómo reconstruir el vault |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | — |

[↑ Semana 20](../README.md)
