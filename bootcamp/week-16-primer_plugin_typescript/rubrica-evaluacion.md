# Rúbrica de evaluación — Semana 16

**Primer plugin en TypeScript**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-16.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. ¿Qué archivos lee Obsidian para cargar un plugin y en qué orden? ¿Qué pasa si el `id` del manifest no coincide con el nombre de la carpeta, o si cambias el `id` de un plugin que ya usabas?
2. ¿Por qué hay que registrar comandos, iconos y eventos con los métodos de `Plugin` (`this.addCommand`, `this.registerEvent`…) y no a mano? ¿Qué verías al desactivar y activar el plugin si no lo hicieras?
3. Un community plugin puede leer y borrar cualquier archivo. ¿Qué tres prácticas de esta semana reducen el riesgo de tu propio plugin y de sus dependencias?
4. `node archivo.ts`, `tsc` y esbuild leen TypeScript. ¿Qué hace cada uno con los tipos? ¿Por qué el script `build` es `tsc && node esbuild.config.mjs production` y no solo esbuild?
5. ¿Qué contiene el paquete `obsidian` y por qué va en `external`? Explica el error `Could not resolve "obsidian"`.
6. ¿Para qué sirven `pnpm-lock.yaml` y `--frozen-lockfile`? ¿Por qué el bootcamp usa TypeScript 5.9.3 y no la 6, y qué te enseña eso sobre fijar versiones?
7. ¿Por qué el código del plugin vive en `.obsidian/plugins/vault-companion/` y no en una carpeta visible del vault, como `api/`?
8. Compara `callback`, `editorCallback` y `checkCallback` con un comando de tu vault para cada uno. ¿Qué pasa si un `checkCallback` no devuelve `true`?
9. Explica `Object.assign({}, DEFAULT_SETTINGS, await this.loadData())` pieza a pieza. ¿Qué falla sin `await`, sin `DEFAULT_SETTINGS` y sin el `{}`?
10. Un ajuste funciona hasta que reinicias Obsidian y después vuelve a su valor anterior. ¿Qué falta en el código y cómo lo demuestras en disco y con el harness?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — TypeScript mínimo](2-practicas/lab-01-typescript-minimo/README.md) | `tsc` sin errores, funciones, herencia con `super`, `Promise.all` y `try`/`catch` con sus salidas |
| [Lab 02 — Tu primer plugin](2-practicas/lab-02-primer-plugin/README.md) | Dependencias exactas y lockfile, `main.js` con `require("obsidian")`, plugin activado, `onload`/`onunload` en la consola |
| [Lab 03 — Comandos, avisos e iconos](2-practicas/lab-03-comandos/README.md) | Un comando de cada tipo funcionando en Obsidian y en el harness, icono en la cinta y atajo en `hotkeys.json` |
| [Lab 04 — Ajustes que se guardan](2-practicas/lab-04-ajustes/README.md) | Pestaña con tres controles, `data.json` completo, edición a mano y `data.json` parcial |
| [Lab 05 — Depurar un plugin roto](2-practicas/lab-05-depurar-un-plugin/README.md) | Cinco errores arreglados e informe con síntoma, herramienta, causa y arreglo |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 16`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor sobre tu repositorio:

| Criterio | Puntos |
|---|---|
| Los comandos sirven a tu flujo: la captura usa las properties de tu plantilla `Inbox` y el formato de fecha es el que usas en tu vault | 12 |
| Código legible: nombres claros, `await` donde toca, sin `any`, comentarios solo donde explican el porqué | 12 |
| `manifest.json` con una descripción que dice qué hace el plugin y textos de comandos y ajustes claros, sin repetir el nombre del plugin | 8 |
| Commits pequeños y con sentido: configuración, comandos y ajustes por separado | 8 |

## Bandas

| Banda | Total |
|---|---|
| Sobresaliente | 90–100 |
| Notable | 80–89 |
| Aprobado | 70–79 |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Proyecto — Plugin vault-companion: comandos y ajustes](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 16](README.md)
