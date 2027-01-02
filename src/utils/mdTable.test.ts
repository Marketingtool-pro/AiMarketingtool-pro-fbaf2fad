import { expect, test } from 'bun:test';
import { looseRow, readTable } from './mdTable';

test('a small table stays a table', () => {
  const t = readTable('| Metric | Now |\n|---|---|\n| CTR | 2.1% |\nNext'.split('\n'), 0);
  expect(t).toMatchObject({ head: ['Metric', 'Now'], rows: [['CTR', '2.1%']], end: 3, wide: false });
});
test('long cells in three or more columns become cards', () => {
  const t = readTable('| Ad | Problem | Fix |\n|:--|:-:|--:|\n| Shoes on sale | No reason to buy | Name the 60-day return |'.split('\n'), 0);
  expect(t?.wide).toBe(true);
});
test('a short row and an escaped pipe do not break it', () => {
  const t = readTable('| A | B | C |\n|---|---|---|\n| one \\| two | x |'.split('\n'), 0);
  expect(t?.rows).toEqual([['one | two', 'x', '']]);
});
test('a line with a pipe is not a table', () => {
  expect(readTable(['Title: Shoes | Stride', 'text'], 0)).toBeNull();
});

test('reads tables whose |--|--| line is misplaced or missing, from real answers', () => {
  const late = ['| Name | Type |', '| id | int |', '|--|--|', '', 'Next'];
  expect(readTable(late, 0)).toMatchObject({ head: ['Name', 'Type'], rows: [['id', 'int']], end: 3 });
  const early = ['|--|--|', '| Name | Type |', '| id | int |'];
  expect(readTable(early, 0)).toMatchObject({ head: ['Name', 'Type'], rows: [['id', 'int']], end: 3 });
  expect(readTable(['| A | B |', '| 1 | 2 |'], 0)?.rows).toEqual([['1', '2']]);
  expect(readTable(['| only one line |', 'text'], 0)).toBeNull();
  expect(readTable(['| Hashtag |', '|--|--|', '| #Fitness |'], 0)?.rows).toEqual([['#Fitness']]);
  expect([looseRow('|--|--|'), looseRow('| a | b |'), looseRow('text')]).toEqual(['', 'a · b', null]);
});

test('a table without outer bars is still a table', () => {
  const t = readTable(['**Area** | **Grade**', '--|--', 'Leads | C', 'CTR | B', '', 'Text'], 0);
  expect(t?.rows).toEqual([['Leads', 'C'], ['CTR', 'B']]);
  expect(t?.end).toBe(4);
  expect(readTable(['Shoes | wide fit', 'Next line'], 0)).toBeNull();
});
