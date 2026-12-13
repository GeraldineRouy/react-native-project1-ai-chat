import type { Message } from "@/types/message";
import { getMockReply } from "@/services/mockAi";

const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK === "true";

/**
 * Single entry point used by the screens to get an AI reply.
 * The screens don't know whether the answer comes from the mock or the real API.
 */
export async function getAiReply(history: Message[]): Promise<string> {
  if (USE_MOCK) {
    return getMockReply(history);
  }

  // Real Gemini call: added in step 7.
  throw new Error("Real AI calls are not implemented yet: set EXPO_PUBLIC_USE_MOCK=true.");
}
