/**
 * Returns an id that stays unique even when two messages are created
 * in the same millisecond (e.g. a mock reply right after the user message).
 */
export function createId(): string {
  const randomPart = Math.random().toString(36).slice(2, 8);
  return `${Date.now()}-${randomPart}`;
}
