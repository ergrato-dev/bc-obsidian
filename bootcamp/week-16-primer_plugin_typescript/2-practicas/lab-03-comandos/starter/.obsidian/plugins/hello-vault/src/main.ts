import { Plugin } from "obsidian";

// Obsidian crea un objeto de esta clase al activar el plugin y llama a onload().
export default class HelloVault extends Plugin {
  async onload(): Promise<void> {
    console.log("hello-vault: onload");
  }

  // Al desactivarlo, Obsidian llama a onunload() y deshace todo lo que se
  // registró con los métodos de Plugin (comandos, iconos, eventos).
  onunload(): void {
    console.log("hello-vault: onunload");
  }
}
