# Publicar y mantener

Tener la carpeta del sitio en tu equipo no es publicar. Publicar es que un servidor la entregue en una dirección estable, y mantenerla es que ese proceso se repita igual cada vez que cambias el vault.

![Flujo de publicación: push a main, job build con Quartz y pnpm, artefacto y job deploy en GitHub Pages](../0-assets/03-de-git-push-a-la-web.svg)

## Dónde alojarlo

Un sitio estático cabe casi en cualquier sitio:

| Opción | Cómo se publica | Notas |
|---|---|---|
| **GitHub Pages** | Un flujo de GitHub Actions sube la carpeta | Gratis para repositorios públicos; es la que usa el proyecto |
| Cloudflare Pages, Netlify | Conectas el repositorio y definen ellos el comando | Redirigen `/nota/` a `/nota`, que GitHub Pages no hace |
| Un servidor propio | Copias la carpeta con `rsync` o la sirves con nginx | Tú te ocupas del HTTPS y de los cortes |

En el laboratorio sirves la carpeta con `./scripts/quartz.sh serve`, un servidor mínimo de Python que resuelve `/nota` a `nota.html` como hacen Pages y Cloudflare.

## baseUrl: la dirección real

Quartz usa direcciones **relativas** casi siempre, así que el sitio funciona en cualquier carpeta. Pero el sitemap, el RSS y las tarjetas para redes necesitan la dirección absoluta, y la toman de `baseUrl`:

- Repositorio `astronomia` de la cuenta `usuario` en GitHub Pages: `usuario.github.io/astronomia`.
- Dominio propio `astro.example.com`: `astro.example.com`.

Sin `https://`, sin barra final. Si no coincide con la dirección real, el sitio se ve bien y el sitemap apunta a ninguna parte.

## El flujo de GitHub Actions

El archivo `.github/workflows/publish.yml` tiene dos trabajos: **build** compila y **deploy** publica. Fíjate en las decisiones de seguridad, que son las del resto del bootcamp:

- **Versiones exactas.** `actions/checkout@v6.1.0`, no `@main` ni `@latest`; Node 24.22.3, pnpm 11.28.12 y Quartz v5.3.1 con su commit comprobado. Una dependencia comprometida que se publica y se retira en pocos días no entra en tu flujo.
- **Lockfile.** `pnpm install --frozen-lockfile` con el lockfile que viaja en `publish/`.
- **Permisos mínimos.** `contents: read` para leer el repositorio y `pages: write` e `id-token: write` para desplegar. Nada más.
- **`fetch-depth: 0`.** Quartz saca la fecha de cada nota del historial de git; sin el historial completo todas salen con la fecha del último commit.
- **`concurrency`.** Una publicación a la vez.

En el repositorio hay que activar **Settings → Pages → Source → GitHub Actions** una vez.

## Dominio propio

Si usas un dominio propio, GitHub necesita que el sitio incluya un archivo `CNAME`. Quartz lo genera con el nombre de `baseUrl` (en los labs, `usuario.github.io`); con un dominio propio saldrá con el tuyo. Además hay que crear el registro DNS que indique tu proveedor.

## Actualizar Quartz sin romper nada

Una versión nueva se adopta con el mismo rigor que la primera:

1. Comprueba su fecha: debe tener **7 días o más** y no ser la última.
2. Cambia etiqueta y commit en `quartz.sh` y en el flujo.
3. Regenera el lockfile (con la regla `minimumReleaseAge` de pnpm) y revisa qué dependencias cambiaron.
4. Compila y pasa `vaultcheck site-links` y las comprobaciones del proyecto antes de empujar.

## Qué comprobar antes de decir «publicado»

```bash
vaultcheck site-links sitio --strict
grep -o '<loc>[^<]*' sitio/sitemap.xml | head -3
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8080/domain/jupiter
```

Y, después de desplegar, abre la dirección real en una ventana privada: es lo único que ve un visitante.

## Comprueba lo que has entendido

- ¿Qué se rompe si `baseUrl` no coincide con la dirección de GitHub Pages?
- ¿Por qué `fetch-depth: 0`?
- ¿Qué ventaja tiene fijar `actions/checkout@v6.1.0` frente a `@main`?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Lo que Quartz entiende y lo que no](04-lo-que-quartz-entiende-y-lo-que-no.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 14](../README.md)
