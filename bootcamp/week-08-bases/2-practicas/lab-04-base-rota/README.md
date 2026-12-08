# Lab 04 — Depurar una base rota

⏱ Duración estimada: ~90 min

## Objetivo

Encontrar y arreglar dos clases de fallo en archivos `.base`: YAML inválido, que impide abrir la base, y errores de lógica (properties mal escritas, fórmulas que no existen, texto sin comillas), que la abren pero la dejan vacía o con columnas en blanco.

## Contexto

- Reglas de comillas en YAML y lectura con `vaultcheck yaml`: [teoría 04](../../1-teoria/04-el-archivo-base.md). Texto entre comillas y valores vacíos: [teoría 03](../../1-teoria/03-formulas-y-funciones.md).
- `starter/maps/` trae dos bases rotas a propósito:
  - `Base rota.base`: YAML inválido en dos líneas.
  - `Catálogo con fallos.base`: YAML válido, pero con cuatro errores de lógica.
- Regla de este lab: **antes de cambiar un `.base` desde la terminal, cierra su pestaña en Obsidian**. Si Obsidian lo tiene abierto, puede guardar su versión encima de la tuya.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-08-bases/2-practicas/lab-04-base-rota
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-08-bases/2-practicas/lab-04-base-rota/starter`).

### Parte A — YAML inválido

2. En Obsidian, abre `maps/Base rota.base`. En lugar de la tabla verás un aviso de error o una base vacía (el mensaje depende de la versión). Obsidian no puede leer el archivo, así que no puede mostrar nada. Cierra la pestaña y pregunta a `vaultcheck` dónde está el problema:
   ```bash
   vaultcheck yaml "starter/maps/Base rota.base"; echo "exit $?"
   ```
   Salida:
   ```text
   YAML invalido: while scanning a tag
     in "starter/maps/Base rota.base", line 4, column 7
   expected ' ', but found '"'
     in "starter/maps/Base rota.base", line 4, column 20
   exit 1
   ```

3. Mira la línea 4:
   ```bash
   sed -n 4p "starter/maps/Base rota.base"
   ```
   Salida:
   ```text
       - !file.hasTag("topic/deep-sky")
   ```
   El filtro quiere decir "sin el tag `topic/deep-sky`". Pero para YAML, un `!` al principio de un valor marca un tipo especial (un *tag* de YAML, nada que ver con los tags de Obsidian), y lo que sigue no es un tipo válido. La solución es envolver el filtro en comillas simples. Este `sed` lo hace solo en la línea 4:
   ```bash
   sed -i "4s/- \(.*\)$/- '\1'/" "starter/maps/Base rota.base"
   sed -n 4p "starter/maps/Base rota.base"
   ```
   Salida:
   ```text
       - '!file.hasTag("topic/deep-sky")'
   ```

4. Vuelve a validar:
   ```bash
   vaultcheck yaml "starter/maps/Base rota.base"; echo "exit $?"
   ```
   Salida:
   ```text
   YAML invalido: while parsing a block mapping
     in "starter/maps/Base rota.base", line 6, column 3
   expected <block end>, but found '<scalar>'
     in "starter/maps/Base rota.base", line 6, column 19
   exit 1
   ```
   Otro error, ahora en la línea 6. Un validador se detiene en el primer fallo: arreglar uno puede destapar el siguiente. Por eso se valida después de cada cambio.

5. La línea 6 es `ficha: "Nota: " + file.name`. YAML lee `"Nota: "` como el valor completo de `ficha` y no sabe qué hacer con `+ file.name` (columna 19). La fórmula entera tiene que ser un solo texto: comillas simples por fuera, las dobles quedan dentro.
   ```bash
   sed -i "6s/ficha: \(.*\)$/ficha: '\1'/" "starter/maps/Base rota.base"
   sed -n 6p "starter/maps/Base rota.base"
   ```
   Salida:
   ```text
     ficha: '"Nota: " + file.name'
   ```

6. Valida y mira lo que Obsidian va a leer:
   ```bash
   vaultcheck yaml "starter/maps/Base rota.base" | jq '{filters, formulas}'
   ```
   Salida:
   ```json
   {
     "filters": {
       "and": [
         "file.inFolder(\"domain\")",
         "!file.hasTag(\"topic/deep-sky\")"
       ]
     },
     "formulas": {
       "ficha": "\"Nota: \" + file.name"
     }
   }
   ```
   Las comillas simples no llegan a Obsidian: son de YAML. Abre la base: 6 notas (todas menos **Pléyades**), cada una con su ficha `Nota: …`.

### Parte B — Errores de lógica

7. Comprueba que la segunda base es YAML válido:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo con fallos.base" > /dev/null && echo "YAML válido"
   ```
   Salida:
   ```text
   YAML válido
   ```
   Ábrela en Obsidian y recorre las tres vistas. Anota lo que ves raro: `Borradores` sale vacía, una de sus columnas está en blanco, `aumento_max` no da números en `Instrumentos`, y `Galería` no se reparte en grupos. Cierra la pestaña.

8. **Qué properties existen de verdad.** Antes de sospechar de la base, lista las properties de las notas:
   ```bash
   grep -h '^[a-z_]*:' starter/domain/*.md | cut -d: -f1 | sort -u
   ```
   Salida:
   ```text
   aperture_mm
   cover
   created
   magnitude
   status
   tags
   type
   ```
   Toda property que use la base tiene que estar en esta lista (o ser `file.…` o `formula.…`).

9. **Fórmulas que no existen.** Busca columnas `formula.…` que ninguna fórmula define:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo con fallos.base" | jq -r '(.formulas | keys | map("formula." + .)) as $f | .views[] | .name as $v | .order[] | select(startswith("formula.") and (IN($f[]) | not)) | "\($v): \(.)"'
   ```
   Salida:
   ```text
   Borradores: formula.brilo
   ```
   Lee el filtro por partes: `$f` guarda los nombres de las fórmulas con su prefijo; para cada vista (`$v`), se queda con las columnas `formula.` que no están en `$f`. La fórmula se llama `brillo`: errata.

10. **Properties mal escritas en fórmulas y grupos.**
    ```bash
    vaultcheck yaml "starter/maps/Catálogo con fallos.base" | jq -r '.formulas | to_entries[] | "\(.key): \(.value)"'
    ```
    Salida:
    ```text
    aumento_max: aperture * 2
    brillo: if(magnitude < 0, "muy brillante", "brillante")
    ```
    `aperture` no está en la lista del paso 8: la property es `aperture_mm`. Una property que no existe vale vacío, y vacío por 2 es vacío.
    ```bash
    vaultcheck yaml "starter/maps/Catálogo con fallos.base" | jq -r '.views[] | select(.groupBy) | "\(.name): \(.groupBy.property)"'
    ```
    Salida:
    ```text
    Galería: tipo
    ```
    Las properties van en inglés: `type`. Con `tipo`, todas las notas caen en el mismo grupo sin valor.

11. **Texto sin comillas.** Busca comparaciones con una palabra sin comillas detrás de `==`:
    ```bash
    vaultcheck yaml "starter/maps/Catálogo con fallos.base" | jq -r '.. | strings | select(test("== [a-z]"))'
    ```
    Salida:
    ```text
    status == draft
    ```
    `..` recorre todo el documento y `strings` se queda con los textos. Sin comillas, `draft` es el nombre de una property que no existe: la condición compara `status` con vacío y nunca se cumple. Por eso `Borradores` salía vacía.

12. **Arreglar los cuatro fallos** de una vez:
    ```bash
    sed -i 's/aperture \* 2/aperture_mm * 2/; s/status == draft/status == "draft"/; s/formula\.brilo$/formula.brillo/; s/property: tipo/property: type/' "starter/maps/Catálogo con fallos.base"
    ```
    (sin salida)

    Repite los comandos de los pasos 9 y 11: ya no imprimen nada. Y los dos valores corregidos:
    ```bash
    vaultcheck yaml "starter/maps/Catálogo con fallos.base" | jq -r '.formulas.aumento_max, (.views[] | select(.groupBy) | .groupBy.property)'
    ```
    Salida:
    ```text
    aperture_mm * 2
    type
    ```

13. Abre la base en Obsidian. `Borradores` muestra estas notas:
    ```bash
    grep -l '^status: draft' starter/domain/*.md
    ```
    Salida:
    ```text
    starter/domain/Filtro lunar.md
    starter/domain/Júpiter.md
    starter/domain/Saturno.md
    ```
    `Instrumentos` da 100 y 160 en `aumento_max`, y `Galería` se reparte en `instrument` y `object`.

## Criterios de éxito

- [ ] `vaultcheck yaml "starter/maps/Base rota.base"` sale con código 0 (pasos 2 a 6).
- [ ] Puedes explicar por qué `!` y `"` al principio de un valor rompen el YAML (pasos 3 y 5).
- [ ] Los comandos de los pasos 9 y 11 no imprimen nada (paso 12).
- [ ] `Borradores` muestra 3 notas e `Instrumentos` calcula el aumento (paso 13).
- [ ] Puedes explicar la diferencia entre `status == draft` y `status == "draft"` (paso 11).

## Reto extra

`brillo` sigue diciendo "brillante" en los instrumentos, que no tienen `magnitude`. Arréglalo como en el lab 03 (un `if` que pregunte antes por `type`). Hazlo con `sed`, valida con `vaultcheck yaml` y comprueba en Obsidian que la columna queda vacía en los instrumentos.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Fórmulas y resúmenes](../lab-03-formulas-y-resumenes/README.md) | [Lab 05 — Bases a mano y embebidas](../lab-05-bases-a-mano/README.md) → |

[↑ Semana 08](../../README.md)
