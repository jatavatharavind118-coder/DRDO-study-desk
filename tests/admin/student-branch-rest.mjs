// Isolated staging only. Assigns two dedicated synthetic capacity-test accounts.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const config=JSON.parse(await readFile(process.argv[2],'utf8')),secret=JSON.parse(await readFile(process.argv[3],'utf8'));
assert.equal(new URL(config.url).hostname,'mydufkfzlrfzmsyufwrt.supabase.co','Refusing production');
const emailA=process.argv[4],emailB=process.argv[5];
assert.ok([emailA,emailB].every(x=>/^loadtest-\d{4}@example\.invalid$/.test(x)));
async function request(path,token,body){const response=await fetch(config.url+path,{method:'POST',headers:{apikey:config.publishableKey,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body),signal:AbortSignal.timeout(25000)});return {status:response.status,data:await response.json()};}
async function login(email){const r=await request('/auth/v1/token?grant_type=password',null,{email,password:secret.password});assert.equal(r.status,200,'Synthetic login failed');return r.data.access_token;}
const tokens=await Promise.all([login(emailA),login(emailA),login(emailB)]);
const branch=(token,choice=null)=>request('/rest/v1/rpc/gateblitzz_student_branch',token,{p_branch:choice});
assert.equal((await branch(tokens[0])).data.branch,null,'Use an unassigned synthetic account');
const choices=await Promise.all([branch(tokens[0],'ec'),branch(tokens[1],'cs')]);
assert.ok(choices.every(r=>r.status===200));assert.equal(choices[0].data.branch,choices[1].data.branch,'Concurrent devices chose different branches');
const assigned=choices[0].data.branch,wrong=assigned==='ec'?'cs':'ec';
assert.equal((await branch(tokens[1],wrong)).data.branch,assigned,'Second device replaced assignment');
assert.equal((await branch(tokens[2],'me')).data.branch,'me','Different student inherited another account branch');
let r=await request('/rest/v1/rpc/sync_student_progress',tokens[0],{p_branch:wrong,p_operations:[],p_device:crypto.randomUUID(),p_clock:{}});assert.equal(r.status,403);
r=await request('/rest/v1/rpc/sync_student_progress',tokens[0],{p_branch:assigned,p_operations:[],p_device:crypto.randomUUID(),p_clock:{}});assert.equal(r.status,200);
r=await request('/rest/v1/rpc/gateblitzz_student',tokens[0],{p_action:'catalog',p_data:{branch:wrong}});assert.equal(r.status,403);
r=await branch(null);assert.ok([401,403].includes(r.status));
console.log('PASS staging HTTP: two concurrent device sessions converge on one branch; repeat choice cannot switch; separate accounts isolated; wrong-branch sync/catalog and anonymous RPC denied');
