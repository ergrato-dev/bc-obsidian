# CSS en Obsidian: reglas, variables y snippets

## Qué es CSS y qué cambia

**CSS** es el lenguaje que dice cómo se ve cada elemento de una página: color, tamaño, márgenes. Obsidian por dentro es una página web, así que cada panel, cada título y cada enlace son elementos que CSS puede estilar. CSS **solo cambia el aspecto**: tus archivos `.md` no se tocan, y quitar el CSS devuelve la nota a como estaba.

Una **regla** tiene un selector (a qué elementos) y declaraciones (qué cambia):

```css
h1 {
  color: #a882ff;
}
```

Cada declaración es `propiedad: valor;` y termina en punto y coma. La regla se abre con `{` y se cierra con `}`. Los comentarios se escriben `/* así */`.

## Variables: cambiar una cosa y que cambie en todas partes

Obsidian no pinta cada título con una regla suelta: usa **variables CSS**, valores con nombre que empiezan por `--`. El color del título de nivel 1 es la variable `--h1-color`, y todo lo que pinta un h1 la lee. Cambiar la variable es más corto y más estable que sobrescribir las reglas:

```css
body {
  --h1-color: #a882ff;
}
```

Obsidian define sus variables en `body`, por eso las cambias ahí. La lista completa está en [Reference → CSS variables](https://docs.obsidian.md/Reference/CSS+variables/CSS+variables) de la documentación para desarrolladores.

## Dónde vive un snippet

Un **CSS snippet** es un archivo `.css` dentro de `.obsidian/snippets/` del vault. Para crear uno desde la interfaz:

1. **Settings → Appearance → CSS snippets** y, junto a ella, **Open snippets folder** (abre la carpeta en el explorador de archivos).
2. Crea ahí `titulos.css` con tu editor de código.
3. Vuelve a Obsidian y pulsa **Reload snippets**: el archivo aparece en la lista.
4. Activa su interruptor.

Tras eso, Obsidian detecta los cambios en cuanto guardas el archivo; no hace falta reiniciar. En móvil la carpeta es la misma y se llega con el explorador de archivos del dispositivo.

![Los tres sitios de .obsidian/ que forman el aspecto: appearance.json elige el tema por el nombre de su carpeta y activa cada snippet por su nombre sin .css](../0-assets/01-archivos-del-aspecto.svg)

## Qué queda en disco

El interruptor no cambia el CSS: escribe el **nombre del snippet, sin `.css`**, en la lista `enabledCssSnippets` de `.obsidian/appearance.json`:

```json
{
  "theme": "obsidian",
  "enabledCssSnippets": ["titulos"]
}
```

Tres consecuencias que verás en el lab 04:

- Un archivo `.css` que no está en la lista **no se aplica**, aunque exista.
- Un nombre en la lista sin archivo (`"colors"` en vez de `"colores"`) **no da error**: no pasa nada.
- Un archivo que no termina en `.css` (`clases.css.txt`) **ni siquiera sale en la lista**.

## El CSS roto no avisa

Un navegador es indulgente: una llave sin cerrar o un `;` olvidado no producen un mensaje. La regla rota simplemente no se aplica, y una llave sin cerrar en medio del archivo deja sin efecto las reglas que vienen detrás. Por eso esta semana se comprueba el CSS desde la terminal, igual que el JSON de `.obsidian/`:

```bash
vaultcheck css starter/.obsidian/snippets/titulos.css | jq -c '{errors, declares}'
```

`vaultcheck css` lee el archivo como lo haría el navegador y dice qué reglas ve, qué variables declara y usa, y qué falla. La documentación oficial recomienda además validar el CSS con una herramienta externa; `vaultcheck` cubre lo que rompe un snippet en la práctica y funciona sin conexión.

## Comentarios solo donde hacen falta

Un comentario explica **para qué** existe una regla o **qué se rompe** sin ella, nunca repite la declaración. `/* Paleta del vault: los demás archivos la usan con var() */` sirve; `/* color rojo */` sobre `color: red` no.

## Lo esencial

- CSS cambia el aspecto, no el contenido.
- Una regla es selector, llaves y declaraciones con `;`.
- Las variables (`--h1-color`) se cambian en `body`.
- Un snippet es un `.css` en `.obsidian/snippets/`, y está activo si su nombre figura en `enabledCssSnippets`.
- Si algo no se ve, no esperes un error: comprueba el archivo.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 12 — CSS snippets y temas](../README.md) | [Teoría — Variables, color y modo claro u oscuro](02-variables-y-modos.md) → |

[↑ Semana 12](../README.md)
