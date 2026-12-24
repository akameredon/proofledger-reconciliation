export function normalizeHeader(s){return String(s??'').trim().toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')}
export function parseCSV(text){
 const rows=[]; let row=[], cell='', quoted=false;
 for(let i=0;i<text.length;i++){const c=text[i],n=text[i+1]; if(quoted){if(c==='"'&&n==='"'){cell+='"';i++;}else if(c==='"')quoted=false;else cell+=c;}else if(c==='"')quoted=true;else if(c===','){row.push(cell);cell='';}else if(c==='\n'){row.push(cell.replace(/\r$/,''));rows.push(row);row=[];cell='';}else cell+=c;}
 if(quoted) throw new Error('CSV contains an unterminated quoted field.'); if(cell.length||row.length){row.push(cell.replace(/\r$/,''));rows.push(row);} if(!rows.length) return {headers:[],records:[]};
 const headers=rows.shift().map(normalizeHeader); if(headers.some(x=>!x)) throw new Error('Every CSV column needs a header.'); if(new Set(headers).size!==headers.length) throw new Error('CSV has duplicate column headers after normalization.');
 const records=rows.filter(r=>r.some(v=>String(v).trim()!=='')).map((r,i)=>{if(r.length!==headers.length) throw new Error(`Row ${i+2} has ${r.length} fields; expected ${headers.length}.`);return Object.fromEntries(headers.map((h,j)=>[h,r[j].trim()]));});
 return {headers,records};
}
const num=v=>{const n=Number(String(v??'').replace(/[₦$,\\s]/g,''));return Number.isFinite(n)?Math.round(n*100)/100:null};
const date=v=>{const t=Date.parse(v);return Number.isFinite(t)?new Date(t).toISOString().slice(0,10):null};
export function reconcile(left,right,mapping,opts={}){
 const tolerance=Number(opts.dateToleranceDays??1), used=new Set(), result=[];
 const get=(r,k)=>r[mapping[k]];
 const refKey=r=>String(get(r,'reference')??'').trim().toLowerCase();
 const amount=r=>num(get(r,'amount')); const day=r=>date(get(r,'date'));
 const rightRefs=new Map(); right.forEach((r,i)=>{const k=refKey(r);if(k){if(!rightRefs.has(k))rightRefs.set(k,[]);rightRefs.get(k).push(i);}});
 const seenLeft=new Set();
 left.forEach((l,i)=>{
  const ref=refKey(l),amt=amount(l),dt=day(l),signature=`${ref}|${amt}|${dt}`; let status='unmatched',reason='No corresponding record found.',j=-1;
  if(seenLeft.has(signature)){status='duplicate';reason='Duplicate record in primary source.';} else {seenLeft.add(signature);
   if(ref && rightRefs.has(ref)){const candidates=rightRefs.get(ref).filter(x=>!used.has(x)); if(candidates.length){j=candidates.find(x=>amount(right[x])===amt)??candidates[0];const ra=amount(right[j]); if(ra!==amt){status='amount_mismatch';reason=`Reference matches, but amounts differ (${amt} vs ${ra}).`;}else{status='matched';reason='Reference and amount match.';}}}
   if(j<0){const candidates=right.map((r,x)=>({r,x})).filter(o=>!used.has(o.x)&&amount(o.r)===amt&&amt!==null&&day(o.r)&&dt&&Math.abs((Date.parse(day(o.r))-Date.parse(dt))/86400000)<=tolerance);if(candidates.length===1){j=candidates[0].x;status='matched';reason='Amount and date match within configured tolerance.';}}
   if(j>=0)used.add(j);
  }
  result.push({id:`P-${i+1}`,source:'primary',primary:l,comparison:j>=0?right[j]:null,comparisonId:j>=0?`C-${j+1}`:null,status,reason});
 });
 right.forEach((r,i)=>{if(!used.has(i))result.push({id:`C-${i+1}`,source:'comparison',primary:null,comparison:r,comparisonId:`C-${i+1}`,status:'unmatched',reason:'No corresponding primary record found.'});});
 return result;
}
export function csvEscape(v){const s=String(v??'');return /^[=+\\-@\\t\\r]/.test(s)?`'${s}`:`"${s.replace(/"/g,'""')}"`;}
export function toCSV(rows){const cols=['id','status','reason','primary_reference','primary_date','primary_amount','comparison_reference','comparison_date','comparison_amount'];const lines=[cols.join(',')];for(const x of rows){const p=x.primary??{},c=x.comparison??{};lines.push([x.id,x.status,x.reason,p.reference??'',p.date??'',p.amount??'',c.reference??'',c.date??'',c.amount??''].map(csvEscape).join(','));}return lines.join('\\r\\n');}
