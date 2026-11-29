import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {nativeGateQuestions as questions,nativeGatePapers as papers} from '../dist/me-native-gate.js';
import {nativeChoices,nativeChoiceFigure} from '../dist/me-question-view.js';
import {grade,gradePaper} from '../dist/exam-series.js';
import {meExamSeries} from '../dist/me-data.js';
import {subjects} from '../dist/me-content.js';
import {richText,equation,legacyFormula} from '../dist/me-typeset.js';
assert.equal(papers.length,36,'All supplied sessions/booklets are present');
assert.equal(questions.length,2375,'All supplied question entries are present');
assert.equal(new Set(papers.map(p=>p.file)).size,26,'Every supplied source PDF is covered');
assert.equal(questions.length,papers.reduce((n,p)=>n+p.questionCount,0));
assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
let expressions=0;
const render=value=>{const html=richText(value);assert.ok(!html.includes('math-error'),value);expressions+=(String(value).match(/\\[([]/g)||[]).length;};
for(const p of papers){const qs=questions.filter(q=>q.paperId===p.id);assert.equal(qs.length,p.questionCount);assert.deepEqual(qs.map(q=>q.number),Array.from({length:p.questionCount},(_,i)=>i+1));}
for(const q of questions){
 assert.ok(subjects.some(s=>s.id===q.topic),'Unknown topic '+q.id+': '+q.topic);
 assert.ok(q.native&&q.prompt.length>20&&q.page>0,q.id);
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
for(const q of questions){
 if(q.key==='MTA'&&q.response.type!=='NAT')assert.equal((nativeChoices(q).match(/native-option-letter/g)||[]).length,4,q.id);
 q.choiceDiagrams.forEach((d,i)=>{if(d)assert.ok(nativeChoiceFigure(q,i).includes(d.src),q.id);});
}
assert.equal(meExamSeries.gate.filter(t=>t.manual).length,0,'No full-paper fallback remains for completed GATE sources');
for(const test of meExamSeries.gate.filter(t=>t.items.some(q=>q.nativeQuestion))){
 assert.equal(test.items.reduce((n,q)=>n+q.marks,0),/^me-gate-200[78]/.test(test.id)?150:100,test.id);
 for(const q of test.items){
  if(q.manualReview){assert.equal(grade(q,''),'Review needed');continue;}
  if(q.key==='MTA'){assert.equal(grade(q,''),'Awarded');continue;}
  const answer=q.kind==='NAT'?String(q.key.split('|')[0].split(':').map(Number).reduce((a,b)=>a+b)/2):q.key.split('|')[0];
  assert.equal(grade(q,answer),'Correct',test.id+' Q'+q.number);
  assert.equal(grade(q,''),'Skipped');
 }
}
assert.deepEqual(gradePaper([{number:1,kind:'MCQ',key:'A'},{number:2,kind:'MCQ',key:'B',dependsOn:1}],{0:'C',1:'B'}),['Incorrect','Linked prerequisite not correct']);
assert.deepEqual(gradePaper([{number:1,kind:'MCQ',key:'A'},{number:2,kind:'MCQ',key:'B',dependsOn:1}],{0:'A',1:'B'}),['Correct','Correct']);
for(const subject of subjects)for(const topic of subject.topics)assert.ok(!legacyFormula(topic.formula).includes('math-error'),topic.title);
for(const [input,expected] of [['FCC: a = 2√2r',String.raw`2\sqrt{2}r`],['m=√(hP/(kA_c))',String.raw`\sqrt{hP/(kA_{c})}`],['H^(3/4)',String.raw`H^{3/4}`]])assert.ok(legacyFormula(input).includes(expected),input);
console.log(`PASS: ${questions.length} typed questions, ${papers.length} complete papers, ${expressions} rendered expressions, preserved 2026 IDs and diagram hashes.`);
