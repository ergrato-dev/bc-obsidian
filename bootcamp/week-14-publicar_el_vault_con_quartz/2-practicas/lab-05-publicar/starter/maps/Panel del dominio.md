---
type: moc
publish: false
---
# Panel del dominio

Lo que me falta por terminar:

```dataview
TABLE status, created
FROM "domain"
WHERE status != "done"
SORT created ASC
```

El vault tiene `= length(filter(this.file.outlinks, (l) => true))` enlaces desde este panel.

## Por tipo

```dataviewjs
const por = dv.pages('"domain"').groupBy(p => p.type)
dv.table(["Tipo", "Notas"], por.map(g => [g.key, g.rows.length]))
```
