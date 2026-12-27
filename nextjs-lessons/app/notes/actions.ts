"use server"; // every exported function here can be called from the browser

import { revalidatePath } from "next/cache";
import { addNote } from "./store";

export interface FormState {
  message: string;
  ok: boolean;
}

// A Server Action is a public address, like an API. So: 1. who is it? 2. is the data correct?
export async function createNote(_previous: FormState, formData: FormData): Promise<FormState> {
  // 1. In a real app: const user = await getUser(); if (!user) return { ok: false, ... }

  // 2. never trust the form
  const text = formData.get("text");
  if (typeof text !== "string" || text.trim().length < 3) {
    return { ok: false, message: "Write at least 3 letters" };
  }
  if (text.length > 200) return { ok: false, message: "Write at most 200 letters" };

  addNote(text.trim());
  revalidatePath("/notes"); // show the new list
  return { ok: true, message: "Saved" };
}
