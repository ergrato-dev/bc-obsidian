# Semana 01 — Vault, interfaz y configuración

## Descripción

Instalas Obsidian, creas tus primeros vaults y descubres que todo lo que hace la app son archivos: notas Markdown en una carpeta y ajustes en JSON dentro de `.obsidian/`. Al final arrancas `knowledge-vault`, el vault de tu dominio que crecerá durante todo el bootcamp.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Explicar qué es un vault y qué significa que Obsidian sea local-first
- Crear y abrir vaults, y saber qué guarda Obsidian dentro y fuera de ellos
- Moverte por la interfaz con la paleta de comandos y el quick switcher
- Distinguir Live Preview, Source mode y Reading view
- Relacionar cada ajuste con su clave en `.obsidian/*.json` y validar ese JSON con `jq`
- Diagnosticar un JSON de configuración inválido y un vault anidado

## Prerrequisitos

- Ninguna semana previa: es el punto de partida
- Obsidian ≥ 1.15.0 y el laboratorio Docker según [docs/setup-entorno.md](../../docs/setup-entorno.md)
- El dominio de tu vault, asignado por el instructor

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [Qué es Obsidian y local-first](1-teoria/01-que-es-obsidian-y-local-first.md) | 25 min |
| — | Teoría | [Instalación y vaults](1-teoria/02-instalacion-y-vaults.md) | 30 min |
| — | Teoría | [La carpeta .obsidian](1-teoria/03-la-carpeta-obsidian.md) | 35 min |
| — | Teoría | [Interfaz y modos de edición](1-teoria/04-interfaz-y-modos-de-edicion.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Crear tu primer vault](2-practicas/lab-01-crear-tu-primer-vault/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Recorrer la interfaz](2-practicas/lab-02-recorrer-la-interfaz/README.md) | 90 min |
| 3 | Lab | [Lab 03 — Modos de edición](2-practicas/lab-03-modos-de-edicion/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Ajustes y archivos JSON](2-practicas/lab-04-ajustes-y-archivos-json/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Depurar una config rota](2-practicas/lab-05-depurar-una-config-rota/README.md) | 90 min |
| — | Proyecto | [Esqueleto de knowledge-vault](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[25 min] Qué es Obsidian y local-first
[30 min] Instalación y vaults
[35 min] La carpeta .obsidian
[30 min] Interfaz y modos de edición
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Crear tu primer vault
[90 min] Lab 02 — Recorrer la interfaz
[90 min] Lab 03 — Modos de edición
[90 min] Lab 04 — Ajustes y archivos JSON
[90 min] Lab 05 — Depurar una config rota
[4 h]    Proyecto: Esqueleto de knowledge-vault
```

## Verificación de completitud

Desde la raíz del repositorio:

```bash
./scripts/verificar-semana.sh 01
```

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| — | **Semana 01 — Vault, interfaz y configuración** | [Semana 02 — Obsidian Flavored Markdown →](../week-02-obsidian_flavored_markdown/README.md) |

[← Volver al índice del bootcamp](../README.md)
