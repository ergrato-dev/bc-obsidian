# Qué se publica y qué no

Un sitio publicado es **público**: los buscadores lo indexan y otras personas guardan copias. Borrar una página después no borra esas copias. Por eso la pregunta de esta lección va antes que cualquier diseño: ¿qué de tu vault no debe salir nunca?

## Qué se cuela si no haces nada

Con la configuración por defecto, Quartz publica **todo** lo que no esté en `private`, `templates` o `.obsidian`. En el vault de los labs eso incluye:

- Tu diario (`journal/`), con lo que escribes sin pensar en un lector.
- La bandeja de entrada (`inbox/`) con notas a medias, a veces con una clave del Wi-Fi.
- **Archivos que no son notas**: un `scripts/subir.sh` con un token, un `.txt` con datos personales. Quartz los copia tal cual.
- El **texto** de todo lo anterior, dentro de `static/contentIndex.json`.

La excepción es `draft: true`: una nota con esa property no se publica. Es útil, pero es una lista de prohibidos con la peor propiedad posible: olvidar escribirla significa publicar.

## Tres capas

![Tres capas: carpetas con ignorePatterns, notas con explicit-publish e imágenes con publishAssets referenced](../0-assets/02-tres-capas-de-privacidad.svg)

**Capa 1 — carpetas: `ignorePatterns`.** Quita carpetas y archivos enteros antes de que ningún otro paso los vea. Es la única capa que detiene archivos que no son notas. Úsala para todo lo que **nunca** debe salir:

```yaml
ignorePatterns:
  - private
  - templates
  - .obsidian
  - publish
  - journal
  - inbox
  - scripts
```

**Capa 2 — notas: `explicit-publish`.** Este plugin deja pasar solo las notas con `publish: true` en sus properties. Es una **lista de permitidos**: una nota nueva nace privada y hay que decidir publicarla. Es la capa que te protege de ti mismo.

**Capa 3 — imágenes: `publishAssets: referenced`.** Por defecto se copian todas las imágenes y PDF. Con `referenced` solo salen los que una nota publicada enlaza o inserta. La imagen de una nota privada se queda en casa.

Las capas se suman: una nota en `journal/` con `publish: true` sigue sin salir, porque la capa 1 actúa antes.

## Cosas que parecen privadas y no lo son

- **`unlisted: true`** esconde una página de la búsqueda, el grafo y el RSS, pero la página **existe** y se abre con su dirección. No es privacidad.
- **El historial de git no es el sitio, pero tampoco es privado** si el repositorio es público. Un secreto que estuvo en un commit está en el historial aunque hoy no salga en la web. La semana 13 ya cubrió ese caso.
- **`.gitignore`** también filtra en Quartz, pero no lo uses como medida de privacidad: es un efecto lateral, no una garantía.

## Qué pasa con los enlaces a lo no publicado

Si una nota publicada enlaza a una privada, el enlace **no desaparece**: Quartz lo deja apuntando a una página que no existe y le añade la clase `broken`. Al compilar avisa con un mensaje como este:

```text
ℹ [links] 1 link in 1 page points to pages that are not on the site: domain/pleyades → 2026-12-08
```

Tienes dos salidas: quitar el enlace de la nota publicada o publicar el destino. Nunca dejes un enlace roto en un sitio público.

## Cómo comprobarlo

No te fíes de que la configuración «debería» funcionar: mira lo que salió.

```bash
# Qué notas contiene el índice de búsqueda
jq -r '.[].filePath' sitio/static/contentIndex.json | sort
# Si una cadena privada aparece en alguna parte del sitio
grep -rl 'clave-que-no-debe-salir' sitio
# Qué notas tiene el vault y cuáles son publicables
vaultcheck publish-state mi-vault
```

## Comprueba lo que has entendido

- ¿Por qué una lista de permitidos es más segura que una de prohibidos?
- ¿Qué capa detiene un `.sh` con un token y por qué `explicit-publish` no lo hace?
- Una página con `unlisted: true`, ¿es privada?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Instalar y configurar Quartz](02-instalar-y-configurar-quartz.md) | [Teoría — Lo que Quartz entiende y lo que no](04-lo-que-quartz-entiende-y-lo-que-no.md) → |

[↑ Semana 14](../README.md)
