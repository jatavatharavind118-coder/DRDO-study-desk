import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {csAdditionalQuestions,setupCSAdditionalPractice} from '../DRDO-Preparation-Website/dist/cs-additional-practice.js';
import {setupAptitudeStudy,aptitudeQuestions} from '../DRDO-Preparation-Website/dist/aptitude-study.js';
import {csISROPapers,renderCSISRO} from '../DRDO-Preparation-Website/dist/cs-isro.js';
assert.equal(csAdditionalQuestions.length,110);assert.equal(new Set(csAdditionalQuestions.map(q=>q.id)).size,110);
assert.equal(aptitudeQuestions.length,300);
const state={},day='2026-12-18';let saves=0;const options={state,save(){saves++;},today:()=>day};
const study=setupCSAdditionalPractice(options);let html=study.render();assert.ok(html.includes('110 original CS concept questions'));assert.ok(!html.includes('Detailed explanation'));
const q=csAdditionalQuestions[0],choices=[q.correct,...q.distractors].sort((a,b)=>a.localeCompare(b));
study.handleClick({dataset:{extra:'select',choice:String(choices.indexOf(q.correct))}});study.handleClick({dataset:{extra:'submit'}});
assert.equal(state.csAdditional.answers[q.id],q.correct);assert.equal(state.attempts[day][q.id],true);assert.ok(study.render().includes('Detailed explanation'));
study.handleClick({dataset:{extra:'save'}});assert.equal(state.saved[q.id],true);
const restored=setupCSAdditionalPractice(options);assert.ok(restored.render().includes('Detailed explanation'));restored.handleClick({dataset:{extra:'erase'}});assert.equal(state.csAdditional.answers[q.id],undefined);
restored.handleChange({id:'cs-extra-view',value:'saved'});assert.ok(restored.render().includes(q.question));
const apt=setupAptitudeStudy({...options,escape:String,explanation:String,showSourceLinks:false});assert.ok(apt.render().includes('Aptitude practice'));apt.handleClick({dataset:{action:'apt-select',id:'0'}});apt.handleClick({dataset:{action:'apt-submit'}});assert.ok(apt.render().includes('Detailed explanation'));assert.ok(!apt.render().includes('Check the source answer key'));assert.ok(saves>0);
assert.equal(csISROPapers.length,2);for(const p of csISROPapers){assert.equal(readFileSync(new URL('../DRDO-Preparation-Website/dist/'+p.paper.slice(2),import.meta.url)).subarray(0,5).toString(),'%PDF-');}
assert.ok(renderCSISRO(2025).includes('<details class="card cs-isro-answer">'));assert.ok(!renderCSISRO(2023).includes('Show official answers'));
console.log('PASS 110 CS questions, saved/retry state, 300 aptitude questions, official ISRO files and answers hidden by default');
