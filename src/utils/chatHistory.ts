// Past chats, kept in the Appwrite account preferences: only the signed-in user
// can read those. The chat_sessions and chat_messages collections can be read by
// anyone, so no chat may be written there.
export interface SavedMessage {
  role: 'user' | 'assistant';
  content: string;
}
export interface SavedChat {
  id: string;
  title: string;
  at: string;
  messages: SavedMessage[];
}

/** All preferences share 64 KB with My Business and the settings. */
export const MAX_SIZE = 30_000;
const MAX_MESSAGES = 30;

/** Size as the server stores it: every non-ASCII unit becomes \uXXXX. */
const sizeOf = (v: unknown) => JSON.stringify(v).replace(/[^\x20-\x7e]/g, '------').length;

export function chatsFrom(prefs: unknown): SavedChat[] {
  const saved = (prefs as { chats?: unknown } | null | undefined)?.chats;
  if (!Array.isArray(saved)) return [];
  return saved.filter(
    (c): c is SavedChat =>
      !!c && typeof c.id === 'string' && typeof c.title === 'string' && Array.isArray(c.messages) &&
      c.messages.length > 0 && c.messages.every((m: SavedMessage) => typeof m?.content === 'string'),
  );
}

/** Puts a chat first and drops the oldest chats, then its oldest turns, to stay in size. */
export function withChat(chats: SavedChat[], id: string, messages: SavedMessage[], now = new Date()): SavedChat[] {
  const first = messages.find((m) => m.role === 'user')?.content ?? '';
  const before = chats.find((c) => c.id === id);
  const chat: SavedChat = {
    id,
    title: before?.title ?? first.replace(/\s+/g, ' ').trim().slice(0, 60),
    at: now.toISOString(),
    messages: messages.slice(-MAX_MESSAGES).map(({ role, content }) => ({ role, content })),
  };
  while (chat.messages.length > 2 && sizeOf([chat]) > MAX_SIZE) chat.messages = chat.messages.slice(2);
  const list = [chat, ...chats.filter((c) => c.id !== id)];
  while (list.length > 1 && sizeOf(list) > MAX_SIZE) list.pop();
  return sizeOf(list) > MAX_SIZE ? chats.filter((c) => c.id !== id) : list;
}
