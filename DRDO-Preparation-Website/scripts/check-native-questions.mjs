import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {nativeGateQuestions as questions,nativeGatePapers as papers} from '../dist/me-native-gate.js';
import {richText,equation} from '../dist/me-typeset.js';
assert.equal(papers.length,4);
assert.equal(questions.length,260);
assert.equal(new Set(questions.map(q=>q.id)).size,260);
let expressions=0;
const render=value=>{const html=richText(value);assert.ok(!html.includes('math-error'),value);expressions+=(String(value).match(/\\[([]/g)||[]).length;};
for(const p of papers){const qs=questions.filter(q=>q.paperId===p.id);assert.equal(qs.length,65);assert.deepEqual(qs.map(q=>q.number),Array.from({length:65},(_,i)=>i+1));}
for(const q of questions){
 assert.ok(q.native&&q.prompt.length>20&&q.page>0);
 assert.ok(!/solve the original question|reproduced below|Option [A-D] in/i.test(q.prompt));
 if(q.response.type!=='NAT'&&q.key!=='MTA')assert.equal(q.response.choices.length,4,q.id);
 assert.ok(q.solution.steps.length>=4,q.id);
 for(const value of [q.prompt,q.answer,q.solution.find,q.solution.principle,q.solution.check,q.solution.trap,...(q.solution.given||[]),...(q.choices||[])])render(value||'');
 for(const s of q.solution.steps){assert.ok(s.title&&s.text,q.id);render(s.text);if(s.equation){assert.ok(!equation(s.equation).includes('math-error'),q.id);expressions++;}}
 for(const t of q.tables||[])for(const value of [...t.headers,...t.rows.flat()])render(value);
 for(const d of [...q.diagrams,...q.choiceDiagrams.filter(Boolean)])assert.ok(fs.existsSync(new URL('../dist/'+d.src.slice(2),import.meta.url)),q.id);
}
for(let n=1;n<=65;n++)assert.ok(questions.some(q=>q.id==='me-g26-'+n),'Existing 2026 ID retained');
for(const item of JSON.parse(fs.readFileSync(new URL('./native-assets/manifest.json',import.meta.url))))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(new URL('../'+item.path,import.meta.url))).digest('hex'),item.sha256);
console.log(`PASS: ${questions.length} typed questions, ${papers.length} complete papers, ${expressions} rendered expressions, preserved 2026 IDs and diagram hashes.`);
