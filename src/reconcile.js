export function normalizeHeader(value) {
  return String(value ?? '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
}

export function parseCSV(input) {
  const text = String(input ?? '').replace(/^\uFEFF/, '');
  if (!text) return { headers: [], records: [] };
  const rows = [];
  let row = [], cell = '', quoted = false, afterQuote = false, line = 1;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i + 1];
    if (quoted) {
      if (ch === '"' && next === '"') { cell += '"'; i++; }
      else if (ch === '"') { quoted = false; afterQuote = true; }
      else cell += ch;
      continue;
    }
    if (afterQuote) {
      if (ch === ',') { row.push(cell); cell = ''; afterQuote = false; }
      else if (ch === '\n' || (ch === '\r' && next === '\n')) {
        row.push(cell); rows.push(row); row = []; cell = ''; afterQuote = false;
        if (ch === '\r') i++;
        line++;
      } else throw new Error('Unexpected character after closing quote on row ' + line + '.');
      continue;
    }
    if (ch === '"') {
      if (cell.length) throw new Error('Unexpected quote in an unquoted field on row ' + line + '.');
      quoted = true;
    } else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; line++; }
    else cell += ch;
  }
  if (quoted) throw new Error('CSV contains an unterminated quoted field.');
  if (cell.length || row.length || afterQuote) { row.push(cell); rows.push(row); }
  while (rows.length && rows[rows.length - 1].every(v => String(v).trim() === '')) rows.pop();
  if (!rows.length) return { headers: [], records: [] };
  const headers = rows.shift().map(normalizeHeader);
  if (headers.some(h => !h)) throw new Error('Every CSV column needs a header.');
  if (new Set(headers).size !== headers.length) throw new Error('CSV has duplicate column headers after normalization.');
  const records = rows.filter(r => r.some(v => String(v).trim() !== '')).map((r, i) => {
    if (r.length !== headers.length) throw new Error('Row ' + (i + 2) + ' has ' + r.length + ' fields; expected ' + headers.length + '.');
    return Object.fromEntries(headers.map((h, j) => [h, r[j].trim()]));
  });
  return { headers, records };
}

function amountValue(value) {
  const raw = String(value ?? '').trim();
  if (!raw) return null;
  const negative = /^\(.*\)$/.test(raw);
  const normalized = raw.replace(/[₦$€£,\s]/g, '').replace(/^\((.*)\)$/, '$1');
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(normalized)) return null;
  const n = Number(normalized) * (negative ? -1 : 1);
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
}
function dateValue(value) {
  const n = Date.parse(String(value ?? '').trim());
  return Number.isFinite(n) ? new Date(n).toISOString().slice(0, 10) : null;
}

export function reconcile(left, right, mapping, options = {}) {
  const tolerance = Math.max(0, Math.min(31, Number(options.dateToleranceDays ?? 1) || 0));
  const used = new Set(), output = [], byRef = new Map(), byAmountDate = new Map();
  const get = (r, k) => r[mapping[k]];
  const ref = r => String(get(r, 'reference') ?? '').trim().toLowerCase();
  const amount = r => amountValue(get(r, 'amount'));
  const day = r => dateValue(get(r, 'date'));
  right.forEach((r, i) => {
    const k = ref(r);
    if (k) { if (!byRef.has(k)) byRef.set(k, []); byRef.get(k).push(i); }
    const a = amount(r), d = day(r);
    if (a !== null && d) { const key = a + '|' + d; if (!byAmountDate.has(key)) byAmountDate.set(key, []); byAmountDate.get(key).push(i); }
  });
  const seenLeft = new Set();
  left.forEach((primary, i) => {
    const r = ref(primary), a = amount(primary), d = day(primary), signature = r + '|' + a + '|' + d;
    let status = 'unmatched', reason = 'No corresponding record found.', match = -1;
    if (seenLeft.has(signature)) { status = 'duplicate'; reason = 'Duplicate record in primary source.'; }
    else {
      seenLeft.add(signature);
      const sameRef = (byRef.get(r) || []).filter(j => !used.has(j));
      if (sameRef.length) {
        if (a === null) { status = 'amount_mismatch'; reason = 'Reference exists, but primary amount is blank or invalid.'; }
        else {
          const exact = sameRef.filter(j => amount(right[j]) === a);
          if (exact.length === 1) { match = exact[0]; status = 'matched'; reason = 'Reference and amount match.'; }
          else if (exact.length > 1) { status = 'duplicate'; reason = 'Multiple comparison records share this reference and amount.'; }
          else if (sameRef.length === 1) { match = sameRef[0]; status = 'amount_mismatch'; reason = 'Reference matches, but amounts differ.'; }
          else { status = 'duplicate'; reason = 'Multiple comparison records share this reference; automatic matching is ambiguous.'; }
        }
      } else if (a !== null && d) {
        const candidates = [];
        const base = Date.parse(d + 'T00:00:00.000Z');
        for (let offset = -tolerance; offset <= tolerance; offset++) {
          const candidateDay = new Date(base + offset * 86400000).toISOString().slice(0, 10);
          for (const j of (byAmountDate.get(a + '|' + candidateDay) || [])) if (!used.has(j)) candidates.push(j);
        }
        if (candidates.length === 1) { match = candidates[0]; status = 'matched'; reason = 'Amount and date match within tolerance; reference differs or is unavailable.'; }
        else if (candidates.length > 1) { status = 'duplicate'; reason = 'Multiple amount/date candidates exist; automatic matching is ambiguous.'; }
      }
      if (match >= 0) used.add(match);
    }
    output.push({ id: 'P-' + (i + 1), source: 'primary', primary, comparison: match >= 0 ? right[match] : null, comparisonId: match >= 0 ? 'C-' + (match + 1) : null, status, reason });
  });
  const seenRight = new Set();
  right.forEach((comparison, i) => {
    if (used.has(i)) return;
    const signature = ref(comparison) + '|' + amount(comparison) + '|' + day(comparison);
    const duplicate = seenRight.has(signature);
    seenRight.add(signature);
    output.push({ id: 'C-' + (i + 1), source: 'comparison', primary: null, comparison, comparisonId: 'C-' + (i + 1), status: duplicate ? 'duplicate' : 'unmatched', reason: duplicate ? 'Duplicate record in comparison source.' : 'No corresponding primary record found.' });
  });
  return output;
}

export function csvEscape(value) {
  const text = String(value ?? '');
  const safe = /^[\u0000-\u0020]*[=+@-]/.test(text) ? "'" + text : text;
  return '"' + safe.replace(/"/g, '""') + '"';
}
export function toCSV(rows) {
  const cols = ['id','status','reason','primary_reference','primary_date','primary_amount','comparison_reference','comparison_date','comparison_amount'];
  const lines = [cols.map(csvEscape).join(',')];
  for (const row of rows) {
    const p = row.primary ?? {}, c = row.comparison ?? {};
    lines.push([row.id,row.status,row.reason,p.reference,p.date,p.amount,c.reference,c.date,c.amount].map(csvEscape).join(','));
  }
  return lines.join('\r\n');
}
