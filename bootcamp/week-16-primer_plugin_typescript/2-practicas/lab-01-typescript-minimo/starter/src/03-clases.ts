import { notes } from "./notes.ts";
import type { Note } from "./notes.ts";

// Una clase junta datos (propiedades) y lo que se hace con ellos (métodos).
class Vault {
  name: string;
  notes: Note[];

  constructor(name: string, notes: Note[]) {
    this.name = name;
    this.notes = notes;
  }

  count(): number {
    return this.notes.length;
  }

  summary(): string {
    return `${this.name}: ${this.count()} notas`;
  }
}

// TODO: AstroVault hereda de Vault (extends) y cambia summary() para añadir
// cuántas notas tienen status "done", reutilizando la de Vault con super.summary().
class AstroVault extends Vault {}

const vault = new AstroVault("astronomia", notes);
console.log(vault.summary());
