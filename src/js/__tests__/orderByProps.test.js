import orderByProps from '../orderByProps';

test('в первую очередь сортировка по приоритетным ключам', () => {
  const obj = {
    name: 'мечник',
    health: 10,
    level: 2,
    attack: 80,
    defence: 40,
  };

  const result = orderByProps(obj, ['name', 'level']);

  expect(result).toEqual([
    { key: 'name', value: 'мечник' },
    { key: 'level', value: 2 },
    { key: 'attack', value: 80 },
    { key: 'defence', value: 40 },
    { key: 'health', value: 10 },
  ]);
});

test('игнор ключей, которых нет в объекте', () => {
  const obj = {
    name: 'маг',
    health: 100,
  };

  const result = orderByProps(obj, ['level', 'name']);

  expect(result).toEqual([
    { key: 'name', value: 'маг' },
    { key: 'health', value: 100 },
  ]);
});
