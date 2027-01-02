import {isME,isCS,isCE} from './desk-profile.js?v=20261218-auth1';
// These branch-specific modules are independent; fetch them together instead of
// adding a network round trip for every lesson/check/example module.
const [cs,mechanical,electronics,checksModule,examplesModule,view,civil]=await Promise.all([
 isCS?import('./cs-content.js'):{csSubjects:[]},
 isME?import('./me-content.js?v=20261130-allpapers1'):{subjects:[]},
 !isME&&!isCS&&!isCE?import('./topic-curriculum.js'):{curriculum:[]},
 !isME&&!isCS&&!isCE?import('./topic-checks.js'):{topicChecks:{},advancedChecks:{}},
 !isME&&!isCS&&!isCE?import('./concept-examples.js'):{conceptExamples:{}},
 isME?import('./me-lesson-view.js'):{meLesson:()=>''},
 isCE?import('./ce-content.js?v=ce1'):null
]);
const {csSubjects}=cs,{subjects}=mechanical,{curriculum:ec}=electronics;
const {topicChecks:checks,advancedChecks:advanced}=checksModule,{conceptExamples:examples}=examplesModule;
export const {meLesson}=view;
export const curriculum=isCE?civil.curriculum:isCS?csSubjects:isME?subjects.map(s=>({...s,matches:s.topics.flatMap(t=>t.terms).slice(0,8),topics:s.topics.map(t=>({...t,sourceTopic:t,example:t.example.problem+' '+t.example.steps.join(' ')+' Answer: '+t.example.answer,quiz:t.quiz[0]}))})):ec;
export const topicChecks=isCE?civil.topicChecks:isCS?Object.fromEntries(csSubjects.map(s=>[s.id,s.topics.map(t=>t.terms)])):isME?Object.fromEntries(subjects.map(s=>[s.id,s.topics.map(t=>t.terms)])):checks;
export const advancedChecks=isCE?civil.advancedChecks:isME||isCS?{}:advanced;
export const conceptExamples=isCE?civil.conceptExamples:isCS?Object.fromEntries(csSubjects.map(s=>[s.id,s.topics.map(t=>t.terms.map(()=>t.example))])):isME?Object.fromEntries(subjects.map(s=>[s.id,s.topics.map(t=>t.terms.map(()=>t.example.problem+' '+t.example.steps.join(' ')))])):examples;
