// Actual admin DOM -> HTTP adapter -> isolated staging RPCs. Never production.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {JSDOM} from 'jsdom';
const config=JSON.parse(await readFile(process.argv[2],'utf8')),secret=JSON.parse(await readFile(process.argv[3],'utf8')),email=process.argv[4];
assert.equal(new URL(config.url).hostname,'mydufkfzlrfzmsyufwrt.supabase.co');assert.match(email,/^loadtest-\d{4}@example\.invalid$/);
async function request(path,token,body,method='POST'){
 const r=await fetch(config.url+path,{method,headers:{apikey:config.publishableKey,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(25000)});
 const text=await r.text();let data;try{data=JSON.parse(text);}catch{data=text;}return {status:r.status,data};
}
async function login(address){const r=await request('/auth/v1/token?grant_type=password',null,{email:address,password:secret.password});assert.equal(r.status,200,'Synthetic login failed');return r.data;}
const [owner,student]=await Promise.all([login('loadtest-0000@example.invalid'),login(email)]);
async function admin(action,data={}){return request('/rest/v1/rpc/gateblitzz_admin',owner.access_token,{p_action:action,p_data:data});}
async function readAssignment(){const r=await request('/rest/v1/rpc/gateblitzz_student_branch',student.access_token,{p_branch:null});assert.equal(r.status,200);return r.data;}
assert.equal((await readAssignment()).branch,null,'Use an unassigned synthetic student');
const before=await admin('grants',{search:email});assert.ok(!before.data.some(x=>x.effective),'Synthetic student already has access');
const api={auth:{getSession:async()=>({data:{session:owner}}),onAuthStateChange(){},mfa:{listFactors:async()=>({data:{totp:[]}})}},rpc:async(name,args)=>{assert.equal(name,'gateblitzz_admin');const r=await admin(args.p_action,args.p_data);return r.status===200?{data:r.data}:{error:{...r.data,status:r.status}};}};
globalThis.supabase={createClient:()=>api};
const dom=new JSDOM('<select id="admin-theme-select"><option value="light">Light</option></select><div id="app"></div><div id="notice"></div>',{url:'https://staging-admin.invalid/admin#overview',pretendToBeVisual:true});dom.window.matchMedia=()=>({matches:false,addEventListener(){}});dom.window.HTMLElement.prototype.scrollIntoView=function(){};
Object.assign(globalThis,{document:dom.window.document,window:dom.window,location:dom.window.location,FormData:dom.window.FormData,addEventListener:dom.window.addEventListener.bind(dom.window),confirm:()=>true});
const until=async predicate=>{for(let i=0;i<400;i++){if(predicate())return;await new Promise(r=>setTimeout(r,50));}throw Error('Admin UI timed out');};
const leftovers=await admin('content',{search:'Synthetic workflow'});for(const record of leftovers.data??[])if(record.title.startsWith('Synthetic workflow ')&&record.body==='Temporary member-access check'&&record.status==='published'){const cleaned=await admin('content_save',{...record,status:'draft'});assert.equal(cleaned.status,200,'Could not clean prior synthetic fixture');}
const fixtures=[];
async function memberRows(){const ids=fixtures.map(x=>x.id).join(',');const r=await request('/rest/v1/managed_content?select=id,branch&id=in.('+ids+')',student.access_token,undefined,'GET');assert.equal(r.status,200);return r.data;}
async function openStudent(){location.hash='overview';await until(()=>document.querySelector('#quick-student-search'));const f=document.querySelector('#quick-student-search');f.elements.namedItem('query').value=email;f.onsubmit({preventDefault(){}});await until(()=>document.querySelector('[data-student]'));document.querySelector('[data-student]').click();await until(()=>document.querySelector('#student-branch'));}
async function assign(branch){await openStudent();const f=document.querySelector('#student-branch');f.elements.namedItem('branch').value=branch;f.elements.namedItem('reason').value='Synthetic admin workflow check';await f.onsubmit({preventDefault(){},currentTarget:f});assert.equal(document.querySelector('#student-branch .error').textContent,'');assert.equal((await readAssignment()).branch,branch);}
try{
 await import('../../DRDO-Preparation-Website/dist/admin.js?workflow-integration');await until(()=>document.querySelector('#quick-student-search'));
 await assign('ec');
 const saved=await request('/rest/v1/rpc/sync_student_progress',student.access_token,{p_branch:'ec',p_operations:[{kind:'set',path:['workflow_check'],value:'preserve this synthetic save'}],p_device:crypto.randomUUID(),p_clock:{}});assert.equal(saved.status,200);
 for(const branch of ['ec','me']){const payload={kind:'lesson',title:'Synthetic workflow '+branch+' '+crypto.randomUUID(),body:'Temporary member-access check',branch,status:'published',access_level:'member',choices:[]};const r=await admin('content_save',payload);assert.equal(r.status,200);fixtures.push({...payload,...r.data});}
 assert.equal((await memberRows()).length,0,'Member content visible before grant');
 location.hash='grants';await until(()=>document.querySelector('#grant'));let form=document.querySelector('#grant');form.elements.namedItem('email').value=email;form.elements.namedItem('reason').value='Synthetic free-access workflow';await form.onsubmit({preventDefault(){},currentTarget:form});await until(()=>document.querySelector('#grant .error'));assert.equal(document.querySelector('#grant .error').textContent,'');
 let grants=(await admin('grants',{search:email})).data;assert.ok(grants.some(g=>g.effective),'Grant not effective');let rows=await memberRows();assert.deepEqual(rows.map(x=>x.branch),['ec']);
 await assign('me');rows=await memberRows();assert.deepEqual(rows.map(x=>x.branch),['me'],'Grant bypassed assigned branch');
 const detail=await admin('student',{user_id:student.user.id});assert.ok(detail.data.progress.some(p=>p.branch==='ec'&&p.revision>0),'Branch change removed saved progress');
 let r=await request('/rest/v1/rpc/sync_student_progress',student.access_token,{p_branch:'ec',p_operations:[],p_device:crypto.randomUUID(),p_clock:{}});assert.equal(r.status,403);
 r=await request('/rest/v1/rpc/gateblitzz_admin',student.access_token,{p_action:'grant_save',p_data:{email,reason:'Must be denied'}});assert.equal(r.status,403);
 location.hash='grants';await until(()=>document.querySelector('#grant'));const search=document.querySelector('#search');search.elements.namedItem('query').value=email;search.onsubmit({preventDefault(){}});await until(()=>document.querySelector('[data-revoke]'));
 document.querySelector('[data-revoke]').click();await until(()=>!document.querySelector('[data-revoke]'));assert.equal((await memberRows()).length,0,'Member content visible after revoke');
 grants=(await admin('grants',{search:email})).data;assert.ok(grants.every(g=>!g.effective));
 console.log('PASS actual admin forms and staging HTTP: assign EC, save progress, grant free access, change to ME, retain EC progress, restrict resources to ME, block student grants, revoke access and hide member resources');
}finally{
 const grants=await admin('grants',{search:email});for(const g of grants.data??[])if(g.active)await admin('grant_revoke',{user_id:g.user_id,version:g.version});
 for(const fixture of fixtures){const list=await admin('content',{search:fixture.title});const current=list.data.find(x=>x.id===fixture.id);assert.ok(current);const r=await admin('content_save',{...current,status:'draft'});assert.equal(r.status,200,'Could not unpublish synthetic fixture');}
 dom.window.close();
}
