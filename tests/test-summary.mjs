import assert from 'node:assert/strict';
import {testSummary,summaryHTML} from '../DRDO-Preparation-Website/dist/test-summary.js';
const s=testSummary([
 {status:'Correct',answer:'B',score:2,possible:2,section:'Aptitude'},
 {status:'Incorrect',answer:'C',score:-2/3,possible:2,section:'Technical'},
 {status:'Skipped',score:0,possible:1,section:'Technical'},
 {status:'Review needed',answer:'D',score:0,possible:0,section:'Technical'},
 {status:'Linked prerequisite not correct',answer:'C',score:0,possible:2,section:'Technical'}
],{started:0,submitted:120000,until:60000,flagged:{0:true,1:false},expired:true});
assert.equal(s.score,1.33);assert.equal(s.possible,7);assert.equal(s.lost,.67);
assert.deepEqual(s.counts,{correct:1,incorrect:1,unanswered:1,excluded:1,dependent:1});
assert.equal(s.elapsed,60000);assert.equal(s.marked,1);assert.equal(s.groups.length,2);
assert.match(summaryHTML(s),/1 min 0 sec/);assert.equal(testSummary([]).percentage,null);
assert.equal(testSummary([{status:'correct',answer:['A','D'],score:2,possible:2}]).counts.correct,1);
console.log('PASS summary marking, linked questions, exclusions, unanswered, timer cap, flags and sections');
