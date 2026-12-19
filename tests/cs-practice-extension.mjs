import assert from 'node:assert/strict';
import {extendedCSQuestions as qs} from '../DRDO-Preparation-Website/dist/cs-practice-extension.js';
import {csAdditionalQuestions,setupCSAdditionalPractice} from '../DRDO-Preparation-Website/dist/cs-additional-practice.js';
assert.equal(qs.length,400);assert.equal(new Set(qs.map(q=>q.question)).size,400);
assert.equal(new Set(qs.map(q=>q.id)).size,400);assert.equal(new Set(qs.map(q=>q.subject)).size,11);
for(const q of qs){assert.equal(new Set([q.correct,...q.distractors]).size,4);assert.ok(q.reason.trim().length>0);assert.ok(q.subject.startsWith('cs-'));assert.ok(Number.isFinite(parseFloat(q.correct)));}
// Independently calculated endpoint cases for each family.
const endpoints=[
 [6,78],[1028,1568],[4,4],[10,3],[3,12],[5,20481],[6,24],[4,2048],
 [-8,-4096],[2,11],[4,13],[4,2048],[8,17],[14,23],[40,220],[6,15],
 [8,44],[6,24],[4,13],[5129,14498],[12,39],[21,192],[2,11],
 [200,1100],[4094,6],[40000,220000],[1600,8800],
 [9,177147],[8,4096],[2,11],[4,13],[2,11],[4,13],
 [6,78],[6,15],[8,4096],[20,182],[2,137],[4,11264],[6,726]
];
assert.equal(endpoints.length,40);
for(let f=0;f<40;f++){assert.equal(parseFloat(qs[f*10].correct),endpoints[f][0],qs[f*10].topic);assert.equal(parseFloat(qs[f*10+9].correct),endpoints[f][1],qs[f*10+9].topic);}
const state={csAdditional:{position:110,answers:{}}},today=()=> 'test-day';
const ui=setupCSAdditionalPractice({state,save(){return true},today});
const q=csAdditionalQuestions[110],choices=[q.correct,...q.distractors].sort((a,b)=>a.localeCompare(b));
assert.match(ui.render(),/Loop execution counts/);
ui.handleClick({dataset:{extra:'select',choice:String(choices.indexOf(q.correct))}});
ui.handleClick({dataset:{extra:'submit'}});
assert.equal(state.attempts[today()][q.id],true);assert.match(ui.render(),/Detailed explanation/);
ui.handleClick({dataset:{extra:'save'}});assert.equal(state.saved[q.id],true);
ui.handleChange({id:'cs-extra-view',value:'saved'});assert.match(ui.render(),/Loop execution counts/);
console.log('PASS 400 new questions, 40 families, 11 subjects, 80 answer checks, choice validity, scoring and saved revision');
