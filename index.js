const sum = require('./sum');

function login(username, password) {
  if (!username || !password) {
    return { success: false, message: 'Missing credentials' };
  }
  return { success: true, message: `Welcome ${username}` };
}

function addRecord(records, record) {
  records.push(record);
  return records;
}

function generateReport(records) {
  return { total: records.length, records };
}

module.exports = { login, addRecord, generateReport, sum };