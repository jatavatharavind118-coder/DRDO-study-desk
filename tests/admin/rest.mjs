// Staging-only HTTP integration test. Credentials are read from a local restricted file.
// Usage: node tests/admin/rest.mjs /path/to/config.json /path/to/secrets.json
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const config=JSON.parse(await readFile(process.argv[2],'utf8')),secret=JSON.parse(await readFile(process.argv[3],'utf8'));
assert.equal(new URL(config.url).hostname,'mydufkfzlrfzmsyufwrt.supabase.co','Refusing to test against production');
const headers={apikey:config.publishableKey,'Content-Type':'application/json'};
async function request(path,token,body,method='POST',extra={}){const response=await fetch(config.url+path,{method,headers:{...headers,...(token?{Authorization:'Bearer '+token}:{}),...extra},body:body===undefined?undefined:typeof body==='string'||body instanceof Uint8Array?body:JSON.stringify(body),signal:AbortSignal.timeout(20000)});const text=await response.text();let data;try{data=JSON.parse(text);}catch{data=text;}return {status:response.status,data};}
async function login(email){const r=await request('/auth/v1/token?grant_type=password',null,{email,password:secret.password});assert.equal(r.status,200,'Synthetic account login failed');return r.data.access_token;}
const admin=await login('loadtest-0000@example.invalid'),student=await login('loadtest-0001@example.invalid');
async function rpc(token,action,data={},studentRPC=false){return request('/rest/v1/rpc/'+(studentRPC?'gateblitzz_student':'gateblitzz_admin'),token,{p_action:action,p_data:data});}
assert.equal((await rpc(admin,'overview')).status,200);assert.equal((await rpc(student,'overview')).status,403);
const path='checks/'+crypto.randomUUID()+'/original.pdf';
const text='%PDF-1.4\n% GateBlitzz staging byte-preservation fixture\n%%EOF\n';
let material;
try{
 let r=await request('/storage/v1/object/study-materials/'+path,admin,text,'POST',{'Content-Type':'application/pdf'});assert.equal(r.status,200,'Admin PDF upload failed');
 r=await rpc(admin,'record_save',{module:'materials',title:'Staging PDF access check',branch:'ec',status:'published',data:{path,access:'member',description:'Synthetic HTTP test'}});assert.equal(r.status,200,'Material save failed');material=r.data;
 r=await request('/storage/v1/object/sign/study-materials/'+path,student,{expiresIn:60});assert.notEqual(r.status,200,'Unentitled student signed a member PDF URL');
 r=await rpc(admin,'grant_save',{email:'loadtest-0001@example.invalid',reason:'Temporary HTTP access test'});assert.equal(r.status,200);
 r=await request('/storage/v1/object/sign/study-materials/'+path,student,{expiresIn:60});assert.equal(r.status,200,'Entitled student could not sign PDF URL');
 const signed=r.data.signedURL;assert.ok(signed);const download=await fetch(config.url+'/storage/v1'+signed);assert.equal(download.status,200);assert.equal(await download.text(),text,'PDF bytes changed');
 let grants=await rpc(admin,'grants',{search:'loadtest-0001@example.invalid'});const grant=grants.data.find(g=>g.active);assert.ok(grant);assert.equal((await rpc(admin,'grant_revoke',{user_id:grant.user_id,version:grant.version})).status,200);
 r=await request('/storage/v1/object/sign/study-materials/'+path,student,{expiresIn:60});assert.notEqual(r.status,200,'Revoked student signed a new URL');
 r=await rpc(student,'catalog',{branch:'ec'},true);assert.equal(r.status,200);assert.ok(!r.data.some(x=>x.id===material.id),'Revoked member sees private material in catalog');
 console.log('PASS real HTTP authentication, admin denial, private PDF upload, member grant/revoke, short-lived signed URLs and unchanged PDF bytes');
}finally{if(material)await rpc(admin,'record_delete',{module:'materials',id:material.id,version:material.version});}
