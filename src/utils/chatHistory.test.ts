import { expect, test } from 'bun:test';
import { chatsFrom, MAX_SIZE, withChat, type SavedMessage } from './chatHistory';

const turn = (q: string, a = 'ok'): SavedMessage[] => [{ role: 'user', content: q }, { role: 'assistant', content: a }];

test('the newest chat comes first and a longer version replaces the old one', () => {
  let c = withChat([], 'a', turn('Write an ad\nfor my gym'));
  c = withChat(c, 'b', turn('Ideas'));
  c = withChat(c, 'a', [...turn('Write an ad for my gym'), ...turn('Shorter')]);
  expect(c.map((x) => [x.id, x.title, x.messages.length])).toEqual([['a', 'Write an ad for my gym', 4], ['b', 'Ideas', 2]]);
});
test('it never outgrows its space, also with Hindi text', () => {
  let c = withChat([], '0', turn('q', 'x'.repeat(9000)));
  for (let i = 1; i < 9; i++) c = withChat(c, String(i), turn('q', 'x'.repeat(9000)));
  expect(c.map((x) => x.id)).toEqual(['8', '7', '6']);
  expect(withChat(c, 'big', turn('q', 'न'.repeat(MAX_SIZE)))).toEqual(c);
});
test('broken or missing preferences give an empty list', () => {
  for (const p of [undefined, null, {}, { chats: 'x' }, { chats: [null, { id: 'a', title: 't', messages: [] }] }]) expect(chatsFrom(p)).toEqual([]);
});
