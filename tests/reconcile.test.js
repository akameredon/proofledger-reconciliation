import test from 'node:test'; import assert from 'node:assert/strict'; import {parseCSV,reconcile,csvEscape,toCSV} from '../src/reconcile.js';
test('parses quoted commas and escaped quotes',()=>{const x=parseCSV('ref,description,amount\nA1,"Beans, red",50\nA2,"He said ""yes""",20');assert.equal(x.records[0].description,'Beans, red');assert.equal(x.records[1].description,'He said "yes"');});
test('rejects inconsistent CSV row width',()=>assert.throws(()=>parseCSV('a,b\n1')));
test('matches exact reference and amount',()=>{const l=[{ref:'A',date:'2026-01-01',amount:'50'}],r=[{ref:'A',date:'2026-01-01',amount:'50'}];const x=reconcile(l,r,{reference:'ref',date:'date',amount:'amount'});assert.equal(x[0].status,'matched');});
test('flags reference amount mismatch',()=>{const x=reconcile([{ref:'A',date:'2026-01-01',amount:'50'}],[{ref:'A',date:'2026-01-01',amount:'55'}],{reference:'ref',date:'date',amount:'amount'});assert.equal(x[0].status,'amount_mismatch');});
test('flags duplicate primary rows',()=>{const l=[1,2].map(()=>({ref:'A',date:'2026-01-01',amount:'50'}));const x=reconcile(l,[],{reference:'ref',date:'date',amount:'amount'});assert.equal(x[1].status,'duplicate');});
test('CSV export neutralizes spreadsheet formulas',()=>assert.equal(csvEscape('=1+1'),"'=1+1"));
test('export quotes and escapes fields',()=>assert.match(toCSV([{id:'P-1',status:'unmatched',reason:'say "hi"',primary:{}}]),/say ""hi""/));
