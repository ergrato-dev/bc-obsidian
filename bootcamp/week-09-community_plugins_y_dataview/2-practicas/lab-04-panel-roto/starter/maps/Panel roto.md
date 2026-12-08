---
type: moc
---
# Panel roto

Este panel se llama `= this.file.name` y tiene seis consultas. Ninguna hace lo que dice su título.

## 1. Notas del dominio

```dataview
LIST
FRON "domain"
```

## 2. Estado de cada nota

```dataview
TABLE type, status
FROM domain
```

## 3. Borradores

```dataview
LIST
FROM "domain"
WHERE status = draft
```

## 4. Sistema solar

```dataview
LIST
FROM "#topic/solar-system"
```

## 5. Instrumentos

```dataview
TABLE aperture
FROM "domain"
WHERE type = "instrument"
```

## 6. Tareas pendientes

```dataview
TASK
FROM "journal"
WHERE !completed
```
