"use client";

import { useActionState } from "react";
import { createNote } from "./actions";

export default function NoteForm() {
  // state: the last answer of the action. isPending: is it running?
  const [state, action, isPending] = useActionState(createNote, { ok: true, message: "" });

  return (
    <form action={action}>
      <label>
        Note <input name="text" aria-describedby="note-message" />
      </label>{" "}
      <button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save"}
      </button>
      <p id="note-message" role={state.ok ? "status" : "alert"}>
        {state.message}
      </p>
    </form>
  );
}
