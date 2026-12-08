---
type: instrument
status: draft
created: <% tp.date.now("YYYY-MM-DD") %>
aperture_mm: <% const a = await tp.system.prompt("Apertura en mm") %>
tags: []
---
# <% tp.file.title %>

<% tp.file.cursor() %>

%% Qué es y para qué objetos sirve. %%

## Ventajas y límites

%% Qué deja ver y qué no. Enlaza al menos un objeto. %%

## Cuidados

%% Montaje, transporte y mantenimiento. %%
