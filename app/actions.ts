"use server";

import { redirect } from "next/navigation";
import { generateQuizOrFlashcard } from "@/lib/ai";
import { fetchMutation } from "convex/nextjs";
import { api } from "@/convex/_generated/api";

export async function generateContent(formData: FormData) {
  const notes = formData.get("notes") as string;
  const mode = formData.get("mode") as "quiz" | "flashcard";
  const topic = formData.get("topic") as string || "Generated " + (mode === "quiz" ? "Quiz" : "Flashcard");

  if (!notes || notes.trim().length < 10) {
    throw new Error("Please provide at least some notes to generate content from.");
  }

  const items = await generateQuizOrFlashcard(notes.trim(), mode, 10);
  
  await fetchMutation(api.history.saveHistory, {
    topic,
    mode,
    data: items,
  });

  const encoded = encodeURIComponent(JSON.stringify(items));

  if (mode === "quiz") {
    redirect(`/quiz?data=${encoded}`);
  } else {
    redirect(`/flashcard?data=${encoded}`);
  }
}
