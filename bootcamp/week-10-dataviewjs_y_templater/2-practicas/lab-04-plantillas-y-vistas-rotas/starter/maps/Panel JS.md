# Panel JS

Cinco preguntas con DataviewJS. Ninguna responde bien.

## ¿Cuántas notas hay en domain/?

```dataviewjs
dv.paragraph(dv.pages(domain).length + " notas en domain/");
```

## ¿Qué notas siguen en borrador?

```dataviewjs
dv.list(dv.pages('"domain"').where(p => p.Status === "draft").file.link);
```

## ¿Qué objetos hay?

```dataviewjs
dv.table(["Objeto", "Estado"], dv.pages('"domain"').where(p => p.type = "object").map(p => [p.file.link, p.status]));
```

## ¿Cuáles fueron las últimas noches?

```dataviewjs
const nights = dv.pages('"journal"').sort(p => p.file.day, "desc").limit(3);
```

## ¿Qué seeing medio tengo?

```dataviewjs
const values = dv.pages('"journal"').map(p => p.seeing);
const total = values.array().reduce((a, b) => a + b, 0);
dv.paragraph(`Seeing medio: ${total / values.length}`);
```
