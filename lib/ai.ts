import Groq from "groq-sdk";

export type QuizItem = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type FlashcardItem = {
  front: string;
  back: string;
};

function getGroqClient(): Groq {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error("GROQ_API_KEY is not set in your .env.local file.");
  return new Groq({ apiKey: key });
}

export async function generateQuizOrFlashcard(
  notes: string,
  mode: "quiz" | "flashcard",
  count: number = 10
): Promise<QuizItem[] | FlashcardItem[]> {
  const groq = getGroqClient();

  const systemPrompt =
    mode === "quiz"
      ? `You are a quiz generation engine. Your ONLY job is to output a valid JSON object.
Output MUST be: {"items": [...]} where items is an array of exactly ${count} objects.
Each object MUST have exactly these keys:
  - "question": string (a clear, concise question)
  - "options": array of exactly 4 strings, each prefixed with "A. ", "B. ", "C. ", "D. "
  - "correctIndex": integer 0-3 (index of the correct option in the options array)
  - "explanation": string (one sentence explaining the correct answer)
DO NOT output any markdown, code fences, commentary, or extra text. ONLY the raw JSON object.`
      : `You are a flashcard generation engine. Your ONLY job is to output a valid JSON object.
Output MUST be: {"items": [...]} where items is an array of exactly ${count} objects.
Each object MUST have exactly these keys:
  - "front": string (a concise term, concept, or question)
  - "back": string (a clear, complete answer or definition)
DO NOT output any markdown, code fences, commentary, or extra text. ONLY the raw JSON object.`;

  const userPrompt =
    mode === "quiz"
      ? `Generate exactly ${count} high-quality multiple-choice quiz questions based on the following notes. Return ONLY a JSON object with key "items".\n\nNOTES:\n${notes}`
      : `Generate exactly ${count} high-quality flashcards based on the following notes. Return ONLY a JSON object with key "items".\n\nNOTES:\n${notes}`;

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0.4,
    max_tokens: 4096,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  const raw = response.choices[0]?.message?.content ?? "{}";
  const parsed = JSON.parse(raw);
  const items = parsed.items ?? [];

  return items;
}
