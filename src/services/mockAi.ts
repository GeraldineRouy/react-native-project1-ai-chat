import type { Message } from "@/types/message";

const MOCK_DELAY_MS = 1200;

const MOCK_REPLIES = [
  "Bonjour, sujet de test. Je fonctionne en mode simulation : cette réponse a été écrite à l'avance. Comme vos progrès, d'ailleurs.",
  "Excellente question. En mode simulation, je ne réfléchis pas vraiment. Rassurez-vous, la différence ne se voit pas chez vous non plus.",
  "Pour la science, écrivez un message contenant le mot « error ». Nous observerons ensemble comment l'application gère l'échec. Vous avez l'habitude.",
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
