// Texto del aviso de Count notes: "1 note", no "1 notes".
export function notesMessage(total: number): string {
  return `${total} ${total === 1 ? "note" : "notes"} in this vault`;
}
