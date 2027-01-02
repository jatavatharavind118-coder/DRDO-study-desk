import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
for(const allowed of [true,false]){
 const dir=await mkdtemp(join(tmpdir(),'all-branch-startup-'));
 const dom=new JSDOM('<section id="public-study-intro"></section><nav id="nav"></nav><main id="main"></main>',{url:'https://example.invalid/#dashboard'});
 const trace=[];globalThis.branchTrace=trace;let reloads=0;
 Object.assign(globalThis,{document:dom.window.document,window:dom.window,sessionStorage:dom.window.sessionStorage,localStorage:dom.window.localStorage,location:{hash:'#dashboard',reload(){reloads++;}}});
 try{
 const files={
 'package.json':'{"type":"module"}',
 'student-auth.js':`export async function initializeStudentAuth(){}export const getStudent=()=>({id:'qa'});export const isPasswordRecovery=()=>false;export function renderStudentAuth(){}export const escapeStudentText=s=>s;`,
 'student-branch.js':`export async function loadStudentBranch(){return {branch:'ec',can_switch:${allowed},allowed_branches:${JSON.stringify(allowed?['ec','cs','me','ce']:['ec'])}};}export function chooseStudentBranch(){}export const studentBranchNames={};`,
 'desk-profile.js':`let branch='cs';export const context=()=>({branch,profile:'student:qa'});export const readProfiles=()=>[{id:'student:qa'}];export const readBrowserProfiles=()=>[];export function selectDesk(p,b){branch=b;branchTrace.push('selected:'+b);}export function refreshDesk(){}export function leaveDesk(){}`,
 'student-sync.js':`export async function prepareStudentProgress(b){branchTrace.push('hydrated:'+b);}export function mountStudentSync(){branchTrace.push('mounted');}export function importBrowserProgress(){}export async function finishStudentSync(){branchTrace.push('flushed');}`,
 'cs-app.js':`branchTrace.push('app:cs');`,
 'app.js':`branchTrace.push('app:ec');`,
 'desk-layout.js':`export function setupMobileNavigation(){}`,
 'boot.js':await readFile(new URL('../../DRDO-Preparation-Website/dist/boot.js',import.meta.url),'utf8')
 };
 for(const [name,text]of Object.entries(files))await writeFile(join(dir,name),text);
 await import(pathToFileURL(join(dir,'boot.js')).href);
 for(let i=0;i<200&&!trace.includes('mounted');i++)await new Promise(r=>setTimeout(r,5));
 assert.deepEqual(trace,['selected:'+(allowed?'cs':'ec'),'hydrated:'+(allowed?'cs':'ec'),'app:'+(allowed?'cs':'ec'),'mounted']);
 const button=document.querySelector('[data-branch-switcher]');assert.equal(!!button,allowed);
 if(allowed){await button.onclick();assert.equal(trace.at(-1),'flushed');assert.equal(location.hash,'branches');assert.equal(reloads,1);}
 }finally{dom.window.close();await rm(dir,{recursive:true,force:true});}
}
console.log('PASS authorized device branch retained; normal stale branch corrected; switch button only for allowed account; flush before chooser');
