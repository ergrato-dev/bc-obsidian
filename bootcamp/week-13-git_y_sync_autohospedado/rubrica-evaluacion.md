# Rúbrica de evaluación — Semana 13

**Git y sync autohospedado**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-13.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. ¿Por qué `.obsidian/workspace.json` va al `.gitignore` y `.obsidian/snippets/` no? Di qué pasaría con el historial si commitearas el primero.
2. Borras `domain/Luna.md` y haces commit. ¿Cómo la recuperas? ¿Y si la hubieras escrito esta mañana y nunca hubieras hecho commit? Explica qué zona de git lo decide.
3. `git ls-files` imprime `"domain/Pl\303\251yades.md"`. ¿Está roto el archivo? ¿Qué es lo que ves y cómo lo dejas legible?
4. Cambias de rama y una nota desaparece de Obsidian. ¿Se borró? ¿Dónde está y por qué importa cambiar de rama con el árbol limpio?
5. ¿Cuándo una fusión es de avance rápido y cuándo crea un commit con dos padres? Da el ejemplo de cada una con ramas de un vault.
6. `git push` te dice `rejected (fetch first)`. ¿Qué te está protegiendo, qué haces y por qué no usas una opción que lo fuerce?
7. Dos dispositivos cambian `status:` de la misma nota y el segundo hace `git pull`. ¿Qué le pasa a la nota en Obsidian mientras el conflicto sigue abierto? ¿Por qué borrar solo las tres marcas no lo resuelve y qué dos comprobaciones haces antes de commitear?
8. En CouchDB, un `PUT` sin `?rev=` a un documento que existe devuelve `conflict`. ¿Qué evita eso? Si dos dispositivos editan sin verse y replican, ¿qué guarda CouchDB y qué ves con `?conflicts=true`?
9. A tu LiveSync le falla la conexión pero el servidor está encendido y la contraseña es correcta. Nombra los tres ajustes del servidor que LiveSync necesita, qué síntoma da cada uno si falta y cómo compruebas el de CORS con `curl`.
10. ¿Por qué `data.json` de LiveSync va fuera de git y por qué borrarlo **después** de un commit no basta? Y si ya tienes LiveSync, ¿para qué quieres git además? ¿Qué dispositivo debe **subir** en la primera sincronización y qué pasa si el equivocado lo hace?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Tu primer repositorio](2-practicas/lab-01-primer-repositorio/README.md) | Repositorio con 3 commits, `.gitignore` comprobado con `check-ignore` y nota recuperada con `restore` |
| [Lab 02 — Ramas, fusiones y deshacer](2-practicas/lab-02-ramas-y-merge/README.md) | Una fusión de avance rápido y una con commit, etiqueta `v0.1`, `revert` y una nota recuperada de un commit anterior |
| [Lab 03 — Remoto, dos dispositivos y un conflicto](2-practicas/lab-03-remoto-y-conflictos/README.md) | Conflicto en `Saturno.md` resuelto sin marcas ni claves duplicadas, y el portátil con el mismo resultado |
| [Lab 04 — Tu propio CouchDB](2-practicas/lab-04-couchdb-en-docker/README.md) | Dos bases replicadas, un `_conflicts` provocado y resuelto, y la cabecera CORS comprobada |
| [Lab 05 — LiveSync entre dos vaults](2-practicas/lab-05-livesync-entre-dos-vaults/README.md) | LiveSync en dos vaults, `data.json` ignorado por git, un fallo de CORS diagnosticado y una línea sincronizada en los dos sentidos |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 13`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor:

| Criterio | Puntos |
|---|---|
| El historial cuenta lo que hiciste: commits por tema, cada uno con un mensaje que dice qué y por qué en términos de **tu dominio**, no los de los labs | 12 |
| La sección **Copias y sincronización** de Home explica la estrategia con razones: qué va a git y qué no, qué hace LiveSync y qué git, qué dispositivo es el principal y qué regla evita mezclar mecanismos | 12 |
| El `.gitignore` está justificado con comentarios que explican el porqué (no repiten la regla) y ningún secreto ha estado en el historial | 8 |
| La restauración desde el remoto está probada y sabes decir qué recuperas y qué no (plugins, `data.json`, frase de paso) | 8 |

## Bandas

| Banda | Rango |
|---|---|
| Sobresaliente | 90–100 |
| Notable | 80–89 |
| Aprobado | 70–79 |
| No aprobado | < 70 en alguna evidencia |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Proyecto — Vault versionado con Git y sincronizado con CouchDB](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 13](README.md)
