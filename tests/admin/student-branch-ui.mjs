import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {JSDOM} from 'jsdom';
const source=(await readFile(new URL('../../DRDO-Preparation-Website/dist/boot.js',import.meta.url),'utf8')).replace(/^import .*;\n/gm,'').replace(/launch\(\);\s*$/,'return launch;');
const names=['initializeStudentAuth','getStudent','isPasswordRecovery','renderStudentAuth','escapeStudentText','prepareStudentProgress','mountStudentSync','importBrowserProgress','loadStudentBranch','chooseStudentBranch','studentBranchNames','context','readProfiles','readBrowserProfiles','selectDesk','refreshDesk','leaveDesk','document','window','location','sessionStorage','localStorage','confirm'];
const boot=new Function(...names,source),noop=()=>{};
async function harness(assigned){
 const dom=new JSDOM('<section id="public-study-intro"></section><main id="main"></main>',{url:'https://www.gateblitzz.com/#branches'});
 let selected={profile:'student:qa',branch:'me'},calls=[],allow=true,reloads=0;
 const location={hash:'#branches',reload(){reloads++;}},choose=async b=>{calls.push(b);return {branch:'ec',locked:true};};
 const start=boot(async()=>{},()=>({id:'qa',user_metadata:{display_name:'Student'}}),()=>false,noop,x=>x,noop,noop,noop,async()=>({branch:assigned,locked:!!assigned}),choose,{ec:'ECE',cs:'CSE',me:'ME',ce:'Civil'},()=>selected,()=>[{id:'student:qa'}],()=>[],(profile,branch)=>{selected={profile,branch};},noop,noop,dom.window.document,dom.window,location,dom.window.sessionStorage,dom.window.localStorage,()=>allow);
 await start();return {dom,location,calls,get selected(){return selected;},get reloads(){return reloads;},set allow(v){allow=v;}};
}
const locked=await harness('cs');assert.equal(locked.dom.window.document.querySelectorAll('[data-branch]').length,1);assert.equal(locked.dom.window.document.querySelector('[data-branch]').dataset.branch,'cs');assert.equal(locked.selected.branch,'cs','Server assignment must override stale ME context');assert.match(locked.dom.window.document.querySelector('.welcome-question').textContent,/assigned branch is CSE/);locked.dom.window.close();
const civil=await harness('ce');assert.equal(civil.dom.window.document.querySelectorAll('[data-branch]').length,1);assert.equal(civil.dom.window.document.querySelector('[data-branch]').dataset.branch,'ce');assert.equal(civil.selected.branch,'ce');civil.dom.window.close();
const first=await harness(null),buttons=first.dom.window.document.querySelectorAll('[data-branch]');assert.equal(buttons.length,4);first.allow=false;await buttons[0].onclick();assert.equal(first.calls.length,0);first.allow=true;await buttons[0].onclick();assert.equal(first.calls[0],'cs');assert.equal(first.selected.branch,'ec','A concurrent server winner must override the clicked branch');assert.equal(first.reloads,1);assert.equal(first.location.hash,'dashboard');first.dom.window.close();
const helperSource=(await readFile(new URL('../../DRDO-Preparation-Website/dist/student-branch.js',import.meta.url),'utf8')).replace(/^import .*;\n/gm,'').replace(/\bexport /g,'');
let user={id:'qa'},requested=[];
const helper=new Function('getStudent','getStudentClient',helperSource+';return {loadStudentBranch,chooseStudentBranch};')(()=>user,()=>({rpc:async(name,data)=>{requested.push({name,data});return {data:{branch:'ec',locked:true}};}}));
await helper.loadStudentBranch();assert.equal(requested[0].data.p_branch,null);assert.throws(()=>helper.chooseStudentBranch('ee'),/ECE/);await helper.chooseStudentBranch('me');assert.equal(requested.at(-1).data.p_branch,'me');user=null;await assert.rejects(helper.loadStudentBranch(),/Sign in/);
console.log('PASS actual branch picker: one locked option, stale-context correction, explicit first choice, cancelled choice sends no request, simultaneous server winner honored, and branch RPC validation');
