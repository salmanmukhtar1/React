// =====================================
// SERVER ACTIONS
// =====================================

// A Server Action is a function that runs on the server and is called by a form or a click. You do not
// write an API and no fetch. Read: store.ts, actions.ts, NoteForm.tsx, then this page.
//
// HOW IT WORKS
// form -> POST to the server -> createNote runs -> revalidatePath -> the new list and the new state come
// back in one answer. The form also works before the JavaScript is loaded.
//
// WHEN A SERVER ACTION, WHEN A ROUTE HANDLER?
// Server Action    changes from your own pages: forms, like, delete
// Route Handler    other programs need it: mobile app, webhook, public API
//
// COMMON MISTAKES
// - Forgetting that everybody can call the action. Check the user and the data inside it.
// - Forgetting revalidatePath. The data is saved, but the page shows the old list.
// - Loading data with an action. Actions are for changes. Load data in Server Components.
//
// EXERCISES
// 1. Add a delete button for every note.
// 2. Turn off JavaScript in DevTools and send the form.
// 3. Show the text of the user again after an error.

import type { Metadata } from "next";
import { connection } from "next/server";
import NoteForm from "./NoteForm";
import { getNotes } from "./store";

export const metadata: Metadata = { title: "Notes" };

export default async function NotesPage() {
  await connection(); // the notes change, so create the page for every request

  return (
    <>
      <h1>Notes</h1>
      <NoteForm />
      <ul>
        {getNotes().map((note, index) => (
          <li key={`${index}-${note}`}>{note}</li>
        ))}
      </ul>
    </>
  );
}
