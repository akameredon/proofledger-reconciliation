import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCSV, reconcile, csvEscape } from '../src/reconcile.js';
const map = { reference: 'ref', date: 'date', amount: 'amount' };

test('parses BOM, quoted commas, escaped quotes and multiline fields', () => {
  const x = parseCSV('\uFEFFref,description,amount\r\nA,"Beans, red",50\r\nB,"said ""yes""",20\r\nC,"two\nlines",30');
  assert.equal(x.records[0].description, 'Beans, red');
  assert.equal(x.records[1].description, 'said "yes"');
  assert.equal(x.records[2].description, 'two\nlines');
});
test('rejects malformed quote syntax and inconsistent row widths', () => {
  assert.throws(() => parseCSV('a,b\n1,"open'), /unterminated/);
  assert.throws(() => parseCSV('a,b\n1,ab"c'), /Unexpected quote/);
  assert.throws(() => parseCSV('a,b\n1,"ok"x'), /after closing quote/);
  assert.throws(() => parseCSV('a,b\n1'), /expected 2/);
});
test('does not match invalid amounts as if null equals null', () => {
  const x = reconcile([{ref:'A',date:'2026-01-01',amount:'bad'}],[{ref:'A',date:'2026-01-01',amount:'worse'}],map);
  assert.notEqual(x[0].status, 'matched');
});
test('does not auto-select duplicate exact candidates', () => {
  const l = [{ref:'A',date:'2026-01-01',amount:'50'}];
  const r = [1,2].map(() => ({ref:'A',date:'2026-01-01',amount:'50'}));
  assert.equal(reconcile(l,r,map)[0].status, 'duplicate');
});
test('uses amount/date fallback only for one candidate', () => {
  const l = [{ref:'OLD',date:'2026-01-01',amount:'50'}];
  const r = [{ref:'NEW',date:'2026-01-02',amount:'50'}];
  assert.equal(reconcile(l,r,map,{dateToleranceDays:1})[0].status, 'matched');
  r.push({ref:'OTHER',date:'2026-01-01',amount:'50'});
  assert.equal(reconcile(l,r,map,{dateToleranceDays:1})[0].status, 'duplicate');
});
test('neutralizes spreadsheet formula injection with leading whitespace', () => {
  assert.equal(csvEscape('  =1+1'), '"\'  =1+1"');
  assert.equal(csvEscape('-5'), '"\'-5"');
});
