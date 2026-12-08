# Glosario — Semana 14

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Sitio estático | Carpeta de páginas HTML ya escritas que cualquier servidor entrega sin ejecutar nada | La carpeta `sitio/` que sale de `quartz.sh build` |
| Quartz | Programa que convierte un vault de Obsidian en un sitio estático | `./scripts/quartz.sh build` con Quartz 5.3.1 |
| Filtro, transformador y emisor | Los tres tipos de plugin de Quartz: deciden qué pasa, entienden la sintaxis y escriben la salida | `explicit-publish` es un filtro |
| `quartz.config.yaml` | Archivo que activa plugins y fija los ajustes del sitio | `publish/quartz.config.yaml` |
| `extends: default` | Parte de la configuración por defecto y aplica solo las diferencias | Tu archivo cambia 10 líneas en vez de copiar 270 |
| `baseUrl` | Dirección pública del sitio, sin `https://` ni barra final | `usuario.github.io/astronomia` |
| `permalink` | Property que fija la dirección de una nota en el sitio | `permalink: index` convierte `Home` en la portada |
| `ignorePatterns` | Lista de carpetas y archivos que Quartz ni lee | `journal`, `inbox`, `scripts` |
| `explicit-publish` | Plugin que publica solo las notas con `publish: true` | Una nota nueva nace privada |
| `publishAssets: referenced` | Copia solo las imágenes y archivos que una nota publicada enlaza | `luna-llena.png` sale; `carnet-socio.txt` no |
| `unlisted` | Esconde una página de búsqueda, grafo y RSS, pero sigue abierta por su dirección | `unlisted: true` no es privacidad |
| Lockfile | Archivo que fija la versión y el hash de cada dependencia | `publish/pnpm-lock.yaml` con `--frozen-lockfile` |
| GitHub Actions | Servicio que ejecuta un flujo (`.github/workflows/*.yml`) en cada push | El flujo `publish.yml` con los trabajos `build` y `deploy` |
| GitHub Pages | Alojamiento gratuito de sitios estáticos desde un repositorio | `usuario.github.io/astronomia` |
| Sitemap | Lista de direcciones del sitio para buscadores, generada con `baseUrl` | `sitemap.xml` con 20 `<loc>` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | — |

[↑ Semana 14](../README.md)
