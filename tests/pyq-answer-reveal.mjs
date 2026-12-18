import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {nativeQuestionCard} from '../DRDO-Preparation-Website/dist/me-question-view.js';
const q={id:'test-q',topic:'math',ref:'GATE test question',prompt:'What is 1 + 1?',file:'original.pdf',page:1,response:{type:'MCQ',choices:['1','2','3','4']},answer:'2',solution:{find:'Find the sum',principle:'Addition',steps:[{title:'Add',text:'One plus one equals two'}]}};
const state={saved:{},solved:{}};const html=nativeQuestionCard(q,{topicMap:{math:{name:'Mathematics'}},state,archiveLink:x=>x});
const boundary=html.indexOf('<details class="pyq-answer">');assert.ok(boundary>html.indexOf('What is 1 + 1?'));assert.ok(html.indexOf('Final answer')>boundary);assert.ok(!html.includes('<details class="pyq-answer" open'));assert.deepEqual(state,{saved:{},solved:{}});
const ec=readFileSync(new URL('../DRDO-Preparation-Website/dist/app.js',import.meta.url),'utf8');assert.ok(ec.includes('<details class="pyq-answer"><summary>Show answer &amp; worked solution</summary>'));assert.ok(!ec.includes('<details class="pyq-answer" open'));
console.log('PASS ECE and ME answer reveal defaults closed and preserves question, solutions and revision state');
