const sum = require('./sum');
const { login, addRecord, generateReport } = require('./index');

test('adds 1 + 2 to equal 3', () => {
  expect(sum(1, 2)).toBe(3);
});

test('login fails with missing credentials', () => {
  expect(login('', '').success).toBe(false);
});

test('login succeeds with valid credentials', () => {
  expect(login('isiah', 'pass123').success).toBe(true);
});

test('addRecord adds a record to the list', () => {
  const records = addRecord([], { id: 1, name: 'Test Record' });
  expect(records.length).toBe(1);
});

test('generateReport counts records correctly', () => {
  const report = generateReport([{ id: 1 }, { id: 2 }]);
  expect(report.total).toBe(2);
});