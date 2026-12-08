# Un flujo de captura que se sostiene

## Capturar no es organizar

Un sistema de captura falla de una de dos maneras: tiene tanta fricción que no lo usas, o captura tan fácil que acumulas sin procesar nunca. La semana 05 resolvió lo segundo con `inbox/`: todo lo nuevo cae ahí y una vez por semana se borra, se funde o se mueve. Esta semana añades lo primero: comandos que capturan en un par de segundos, con el destino ya decidido.

| Qué capturas | Dónde cae | Quién lo procesa |
|---|---|---|
| Una observación o idea del día | `## Aprendí` de la daily | Revisión semanal: nota propia o nada |
| Una tarea | `## Tareas` de la daily, con `#task` | La consulta de `maps/Tareas`; se marca hecha |
| Una nota entera (un objeto, un instrumento) | `domain/` con la plantilla de su tipo | Tú, al rellenarla |

La daily es la bandeja del día: no exige escoger nota, y su fecha sitúa la captura. `inbox/` sigue siendo el destino de lo que no sabes clasificar; `domain/` recibe lo que ya sabes que es una nota.

## QuickAdd, Templater y Tasks: quién hace qué

- **QuickAdd** decide *dónde* y *cuándo*: qué archivo, qué sección, qué variables se preguntan.
- **Templater** decide *cómo nace* una nota: sus properties, sus preguntas, sus scripts.
- **Tasks** decide *cómo se lee* una tarea: campos y consultas.

Una Template choice de QuickAdd que apunta a `templates/Object.md` crea la nota en `domain/` y Templater hace sus preguntas (el tema, el mejor mes). Una Capture escribe una línea con `#task` y Tasks la ve en cuanto cae en el archivo. Cada pieza hace una cosa y las tres se enlazan por archivos de texto.

## La revisión semanal

Una consulta de Tasks no procesa nada por ti: te enseña lo que queda. La revisión del domingo, con las tres consultas de `maps/Tareas`:

1. **Pendientes por nota**: cada tarea abierta, ¿sigue valiendo? Márcala, cámbiale la fecha o bórrala.
2. **Próximas dos semanas**: ¿alguna choca con otra? ¿Falta una fecha en las que ya la tienen?
3. **Hecho esta semana**: lo que cerraste, para saber que avanzaste.
4. **Aprendí de las dailies**: lo que merece nota propia sale de la daily y va a `domain/`; el resto se queda como registro.

Si una tarea lleva dos revisiones seguidas sin moverse, no necesita una fecha: necesita decidir si existe.

## Riesgos

- **Macros y scripts.** Una Macro de QuickAdd puede ejecutar un script de JavaScript con acceso a tu vault y a tu disco. Es el mismo riesgo que los scripts de usuario de Templater (semana 10): revisa el `.js` antes de ejecutarlo, y desconfía de un `data.json` ajeno con choices de tipo Macro.
- **Versión fijada.** QuickAdd 2.33.3 y Tasks 8.6.0, con su hash. Las versiones nuevas cambian nombres de ajustes y formatos de `data.json` con frecuencia; actualiza las dos a la vez, tras leer su historial de cambios.
- **Qué viaja en git.** Las choices y los ajustes de Tasks sí: están en `data.json`. Lo que no viaja es el estado del equipo, como las choices que hayas ocultado del menú, y el código de los plugins.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Captura con QuickAdd](03-captura-con-quickadd.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 11](../README.md)
