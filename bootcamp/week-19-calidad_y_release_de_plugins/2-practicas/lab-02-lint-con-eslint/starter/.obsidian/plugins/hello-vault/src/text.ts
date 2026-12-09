// Funciones puras de hello-vault: reciben texto y devuelven texto o números.
// Sin imports de obsidian, para que node --test pueda cargarlas fuera de Obsidian.

// "- texto" pasa a "- [ ] texto" y al revés; cualquier otra línea se convierte en tarea.
export function toggleTask(line: string): string {
  const task = line.match(/^(\s*)- \[[ xX]\] (.*)$/);
  if (task) return `${task[1]}- ${task[2]}`;
  const item = line.match(/^(\s*)- (.*)$/);
  if (item) return `${item[1]}- [ ] ${item[2]}`;
  return `- [ ] ${line}`;
}

// Número de enlaces internos [[...]] del texto.
export function countLinks(text: string): number {
  return (text.match(/\[\[[^\]]+\]\]/g) ?? []).length;
}
