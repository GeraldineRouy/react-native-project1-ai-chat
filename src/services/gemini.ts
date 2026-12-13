import type { Message } from "@/types/message";
import { SYSTEM_PROMPT } from "@/services/prompts";

const API_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";
const REQUEST_TIMEOUT_MS = 20000;

const API_KEY = process.env.EXPO_PUBLIC_AI_API_KEY;
const MODEL = process.env.EXPO_PUBLIC_AI_MODEL;

// Shape of the parts of the Gemini response we use (the real response has more fields).
type GeminiResponse = {
  candidates?: {
    content?: { parts?: { text?: string }[] };
    finishReason?: string;
  }[];
  promptFeedback?: { blockReason?: string };
};

/**
 * Turns an HTTP error status into a message the user can understand.
 */
function getErrorMessage(status: number): string {
  if (status === 400) return "The request was refused: check the model name and the API key in .env.";
  if (status === 401 || status === 403) return "Invalid or unauthorized API key.";
  if (status === 429) return "Quota exceeded: too many requests, please wait a moment.";
  if (status >= 500) return "The AI service is unavailable right now, please try again later.";
  return `Unexpected error from the AI service (HTTP ${status}).`;
}

/**
 * Sends the whole conversation to Gemini and returns the text of its reply.
 * Gemini's API is stateless: we must send the full history to keep the context.
 */
export async function getGeminiReply(history: Message[]): Promise<string> {
  if (!API_KEY || !MODEL) {
    throw new Error("Missing API key or model: fill in .env, or set EXPO_PUBLIC_USE_MOCK=true.");
  }

  const body = {
    system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
    // Our roles are already "user" and "model", exactly what Gemini expects.
    contents: history.map((message) => ({
      role: message.role,
      parts: [{ text: message.content }],
    })),
  };

  // Abort the request if Gemini takes too long to answer.
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/${MODEL}:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": API_KEY,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("The AI took too long to answer, please try again.");
    }
    throw new Error("No network connection: check your internet access.");
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    throw new Error(getErrorMessage(response.status));
  }

  const data: GeminiResponse = await response.json();

  if (data.promptFeedback?.blockReason) {
    throw new Error("The AI refused this message (content filter). Try rephrasing it.");
  }

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!text) {
    throw new Error("The AI returned an empty answer, please try again.");
  }

  return text;
}
