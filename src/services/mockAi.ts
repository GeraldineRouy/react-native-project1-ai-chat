import type { Message } from "@/types/message";

const MOCK_DELAY_MS = 1200;

const MOCK_REPLIES = [
  "Hi! I'm running in mock mode, so this answer is pre-written.",
  "Good question! In mock mode I can't really think, but the app works the same way.",
  "Tip: type a message containing the word \"error\" to test how the app handles failures.",
];

// Messages that already made the mock fail once, so that "Retry" succeeds.
const alreadyFailedMessageIds = new Set<string>();

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

/**
 * Simulates an AI reply: waits a bit, then returns a pre-written answer.
 * If the last message contains "error", the first attempt fails on purpose,
 * to test error handling; the retry then succeeds.
 */
export async function getMockReply(history: Message[]): Promise<string> {
  await wait(MOCK_DELAY_MS);

  const lastMessage = history[history.length - 1];
  const asksForError = lastMessage?.content.toLowerCase().includes("error");
  if (lastMessage && asksForError && !alreadyFailedMessageIds.has(lastMessage.id)) {
    alreadyFailedMessageIds.add(lastMessage.id);
    throw new Error("Mock error: the AI service is unreachable.");
  }

  const replyIndex = history.length % MOCK_REPLIES.length;
  return MOCK_REPLIES[replyIndex];
}
