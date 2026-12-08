<%* const topic = await tp.system.suggester(["Sistema solar", "Cielo profundo"], ["topic/solar-system", "topic/deep-sky"]) %>
---
type: object
status: draft
created: <% tp.date.now("YYYY-MM-DD") %>
tags:
  - <% topic %>
---
# <% tp.file.title %>

<% tp.file.cursor() %>

%% Qué es, en una frase, y por qué merece la pena buscarlo. %%

## Cómo se observa

%% Con qué instrumento, a cuántos aumentos y en qué época del año. Enlaza el instrumento. %%

## Qué buscar

%% Detalles que distinguen una buena observación de una mala. %%
