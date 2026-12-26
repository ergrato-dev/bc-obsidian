# Rúbrica de evaluación — Semana 19

**Calidad y release de plugins**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-19.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. ¿Por qué un test no puede importar `obsidian`? Explica qué pusiste en `logic.ts` y qué dejaste en `main.ts`, `editor.ts` y `codeblock.ts`, y con qué criterio.
2. En el lab 01, el paso 4 falló por el test y el paso 5 por el código. ¿Cómo distingues un caso del otro al leer `actual` y `expected`?
3. ¿Qué es un mutante vivo y qué dice de tus tests? Elige un mutante de `3-proyecto/mutantes/` y explica qué test tuyo lo mata y por qué.
4. Node 24 ejecuta `.ts` "quitando los tipos". ¿Qué consecuencias tiene para los imports, para `tsconfig.json` y para quién comprueba los tipos?
5. Pon tres errores que el lint encontró esta semana y que `tsc` no ve. Para cada uno, qué podía pasarle a quien usa el plugin.
6. ¿Cuándo es correcto desactivar una regla de lint? Explica la de `no-floating-promises` en los tests y por qué no la desactivaste para todo el proyecto.
7. Explica los cuatro lugares donde aparece la versión del plugin (tres archivos y una etiqueta), qué hace cada uno y qué pasa si no coinciden. Usa el error 2 del lab 05.
8. ¿Qué número de versión subirías en cada caso y por qué: arreglas `[X]`, añades un comando, cambias el formato de `data.json`?
9. ¿Por qué la CI clona el repositorio limpio en vez de usar tu carpeta? Relaciónalo con el archivo olvidado del lab 04.
10. Explica los dos errores de seguridad del flujo del lab 05 (`write-all` y la falta de `needs`) y qué permitiría cada uno. ¿Por qué las acciones van con `@v6.1.0` y no con `@main`?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Tests con node:test](2-practicas/lab-01-tests-con-node-test/README.md) | `text.ts` con sus 7 tests en verde, el fallo del paso 4 explicado y el mutante visto vivo y muerto |
| [Lab 02 — Lint con ESLint y las reglas de Obsidian](2-practicas/lab-02-lint-con-eslint/README.md) | `pnpm lint` sin hallazgos, la regla de los tests desactivada solo para ellos, `innerHTML` y `--fix` vistos |
| [Lab 03 — Versiones, manifest y versions.json](2-practicas/lab-03-versiones-y-manifest/README.md) | Los tres errores del manifest que el lint no ve, etiquetas `0.1.1` y `0.2.0`, `versions.json` completo |
| [Lab 04 — CI y release con GitHub Actions](2-practicas/lab-04-ci-y-release/README.md) | Flujo con `check` y `release`, clon limpio que falla y pasa, etiqueta `0.3.0` |
| [Lab 05 — Depurar una release](2-practicas/lab-05-depurar-una-release/README.md) | Cinco errores arreglados, con la herramienta que delató cada uno |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 19`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor sobre tu repositorio:

| Criterio | Puntos |
|---|---|
| Los tests documentan cada función: nombres que dicen el comportamiento, un caso por rama, bordes incluidos | 12 |
| `logic.ts` limpia (sin `any` ni API de Obsidian) y `main.ts`, `editor.ts` y `codeblock.ts` reducidos a conectar | 10 |
| README del plugin útil para otra persona: qué hace, comandos, `companion-list`, desarrollo y release | 10 |
| Commits pequeños y con sentido, etiqueta en el commit correcto, flujo con permisos mínimos | 8 |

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
| ← [Proyecto — vault-companion: tests, CI y release](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 19](README.md)
