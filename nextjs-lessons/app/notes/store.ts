import "server-only";

// Only for learning: the notes are lost when the server restarts. A real app uses a database.
const notes: string[] = ["Learn Server Actions"];

export const getNotes = () => notes;

export function addNote(text: string) {
  notes.unshift(text);
  notes.length = Math.min(notes.length, 20);
}
