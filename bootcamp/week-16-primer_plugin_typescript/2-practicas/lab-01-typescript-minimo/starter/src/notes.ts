// Un módulo: lo que lleva export se puede importar desde otro archivo.

export interface Note {
  title: string;
  type: "concept" | "object" | "equipment";
  status: "draft" | "review" | "done";
  links: string[];
}

export const notes: Note[] = [
  { title: "Luna", type: "object", status: "done", links: ["Telescopio refractor"] },
  { title: "Júpiter", type: "object", status: "review", links: ["Luna", "Binoculares 10x50"] },
  { title: "Escala de Bortle", type: "concept", status: "draft", links: [] },
  { title: "Telescopio refractor", type: "equipment", status: "done", links: ["Luna"] },
];
