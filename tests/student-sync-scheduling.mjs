import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {equalProgress,progressPatch,clockTotals,mergeBrowserProgress,applyProgressPatch} from '../DRDO-Preparation-Website/dist/progress-patch.js';

// Execute the actual browser module with isolated browser services and fake time.
// Requests are simulated; this test sends no production traffic.
const source=(await readFile(new URL('../DRDO-Preparation-Website/dist/student-sync.js',import.meta.url),'utf8')).replace(/^import .*;\n/gm,'').replace(/\bexport /g,'');
const names=['getStudent','getStudentClient','equalProgress','progressPatch','clockTotals','mergeBrowserProgress','applyProgressPatch','localStorage','document','window','navigator','location','crypto','Date','Math','setTimeout','clearTimeout'];
const makeSync=new Function(...names,source+'\nreturn {prepareStudentProgress,mountStudentSync,notifyProgressSaved,flushStudentProgress,finishStudentSync};');
const settle=async()=>{for(let i=0;i<60;i++)await Promise.resolve();};
function events(){const handlers=new Map();return {handlers,addEventListener(name,fn){const set=handlers.get(name)||new Set();set.add(fn);handlers.set(name,set);},dispatchEvent(event){for(const fn of handlers.get(event.type)||[])fn(event);}};}
function harness({storage=new Map(),cloud=new Map(),random=0,locks,branch='cs'}={}){
 let now=1000000,sequence=0,unavailable=false,holdRead=null;
 const timers=new Map(),requests=[],user={id:'11111111-1111-4111-8111-111111111111'},day='2026-12-19';
 const key='gateblitzz:student:'+user.id+':'+branch;
 const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v))};
 const status={textContent:'',replaceChildren(node){this.textContent=node.text;},append(button){this.button=button;}};
 const document={...events(),visibilityState:'visible',querySelector:s=>s==='[data-student-sync]'?status:null,createTextNode:text=>({text}),createElement:()=>({})};
 const window=events(),navigator={onLine:true,locks};
 const client={
  async rpc(name,args){
   requests.push({type:'write',at:now,operations:args.p_operations.length});
   assert.equal(name,'sync_student_progress');
   if(unavailable)return {error:new Error('network down')};
   const row=cloud.get(args.p_branch)||{state:{},clock:{},revision:0};
   row.state=applyProgressPatch(row.state,args.p_operations);
   const clock=row.clock[args.p_device]??={};for(const [day,ms]of Object.entries(args.p_clock))clock[day]=Math.max(clock[day]||0,ms);
   row.revision++;cloud.set(args.p_branch,row);return {data:structuredClone(row)};
  },
  from(table){
   assert.equal(table,'student_progress');let columns,branch;const filters={};
   return {select(value){columns=value;return this;},eq(field,value){filters[field]=value;if(field==='branch')branch=value;return this;},async maybeSingle(){
    requests.push({type:'read',columns,at:now});assert.equal(filters.user_id,user.id);assert.ok(branch);
    if(holdRead)await holdRead();
    if(unavailable)return {error:new Error('network down')};
    const row=cloud.get(branch);return {data:row?Object.fromEntries(columns.split(',').map(k=>[k,structuredClone(row[k])])):null};
   }};
  }
 };
 const timer=(fn,delay)=>{const id=++sequence;timers.set(id,{fn,at:now+delay});return id;};
 const deps=[()=>user,()=>client,equalProgress,progressPatch,clockTotals,mergeBrowserProgress,applyProgressPatch,localStorage,document,window,navigator,{reload(){}},{randomUUID:()=> '22222222-2222-4222-8222-222222222222'},{now:()=>now},{...Math,random:()=>random,floor:Math.floor,min:Math.min,max:Math.max},timer,id=>timers.delete(id)];
 const sync=makeSync(...deps);
 async function advance(ms){const end=now+ms;for(;;){let entry;for(const item of timers)if(item[1].at<=end&&(!entry||item[1].at<entry[1].at))entry=item;if(!entry)break;now=entry[1].at;timers.delete(entry[0]);await entry[1].fn();await settle();}now=end;await settle();}
 const save=value=>{localStorage.setItem(key,JSON.stringify(value));window.dispatchEvent({type:'gateblitzz:progress-saved'});};
 const clock=ms=>{localStorage.setItem(key+':clock',JSON.stringify({[day]:ms}));window.dispatchEvent({type:'gateblitzz:progress-saved',detail:{clock:true}});};
 const visibility=async state=>{document.visibilityState=state;document.dispatchEvent({type:'visibilitychange'});await settle();};
 return {sync,storage,cloud,timers,requests,user,key,status,document,window,navigator,advance,save,clock,visibility,setUnavailable:value=>unavailable=value,setReadHold:value=>holdRead=value,writes:()=>requests.filter(r=>r.type==='write'),reads:()=>requests.filter(r=>r.type==='read')};
}

{
 const h=harness();await h.sync.prepareStudentProgress('cs');h.sync.mountStudentSync();h.sync.mountStudentSync();
 assert.equal(h.window.handlers.get('gateblitzz:progress-saved').size,1,'Repeated mounting must not add listeners');
 assert.equal(await h.sync.flushStudentProgress(),true);assert.equal(h.writes().length,0,'Clean startup and manual flush must not create/write a row');
 await h.advance(600000);assert.equal(h.writes().length,0);assert.equal(h.reads().length,6,'Ten idle minutes require only startup plus five tiny revision reads');
 assert.ok(h.reads().slice(1).every(r=>r.columns==='revision'));
 await h.visibility('hidden');const before=h.requests.length;await h.advance(600000);assert.equal(h.requests.length,before,'Hidden tabs must stop maintenance and polling');
 await h.visibility('visible');await h.advance(1000);assert.equal(h.reads().length,7,'Returning to an old tab checks remote updates');
 await h.sync.finishStudentSync();assert.equal(h.timers.size,0,'Logout cancels all scheduling');
 console.log('PASS idle sessions perform zero writes; sparse revision reads; hidden-tab pause; mount and logout lifecycle');
}
{
 const h=harness();await h.sync.prepareStudentProgress('cs');h.sync.mountStudentSync();
 h.save({answer:1});await h.advance(1000);h.save({answer:2});await h.advance(1000);h.save({answer:3});await h.advance(2999);assert.equal(h.writes().length,0);await h.advance(1);
 assert.equal(h.writes().length,1);assert.equal(h.cloud.get('cs').state.answer,3,'Rapid answers must be batched without losing the newest one');
 for(let i=0;i<16;i++){h.save({answer:4+i});await h.advance(1000);}
 assert.equal(h.writes().length,2,'Continuous changes must be uploaded by the 15-second maximum wait');
 await h.advance(3000);assert.equal(h.cloud.get('cs').state.answer,19);
 await h.sync.finishStudentSync();console.log('PASS rapid saves batch and continuous editing cannot postpone uploads indefinitely');
}
{
 const h=harness();await h.sync.prepareStudentProgress('cs');h.sync.mountStudentSync();
 for(let ms=5000;ms<=60000;ms+=5000){h.clock(ms);await h.advance(5000);}
 assert.equal(h.writes().length,1,'Twelve study-clock events must share one upload');
 assert.equal(clockTotals(h.cloud.get('cs').clock)['2026-12-19'],60000);
 await h.visibility('hidden');assert.equal(h.writes().length,1,'Clean hide must not write');
 h.clock(65000);h.window.dispatchEvent({type:'pagehide'});await settle();assert.equal(h.writes().length,2,'A final locally persisted clock delta is flushed on pagehide');
 await h.sync.finishStudentSync();console.log('PASS study-clock batching and final lifecycle flush preserve exact totals');
}
{
 const h=harness();h.cloud.set('cs',{state:{answer:'local quiz'},clock:{},revision:1});await h.sync.prepareStudentProgress('cs');h.sync.mountStudentSync();
 h.cloud.get('cs').state.answer='other device';h.cloud.get('cs').revision++;
 await h.advance(120000);assert.match(h.status.textContent,/updates available/);assert.equal(JSON.parse(h.storage.get(h.key)).answer,'local quiz','Remote polling must not overwrite an active quiz');assert.equal(h.writes().length,0);
 await h.sync.prepareStudentProgress('cs');assert.equal(JSON.parse(h.storage.get(h.key)).answer,'other device');assert.equal(h.writes().length,0);
 await h.sync.finishStudentSync();console.log('PASS remote changes discovered through revision reads and restored without idle writes');
}
{
 const h=harness();await h.sync.prepareStudentProgress('cs');h.sync.mountStudentSync();h.setUnavailable(true);h.save({answer:1});await h.advance(3000);assert.equal(h.writes().length,1);
 for(let i=0;i<4;i++){h.save({answer:i+2});await h.advance(1000);}assert.equal(h.writes().length,1,'New answers must respect failure backoff');
 await h.advance(1000);assert.equal(h.writes().length,2,'First retry is five seconds later');await h.advance(9999);assert.equal(h.writes().length,2);await h.advance(1);assert.equal(h.writes().length,3,'Second retry backs off to ten seconds');
 h.navigator.onLine=false;h.window.dispatchEvent({type:'offline'});await h.advance(300000);assert.equal(h.writes().length,3);
 h.setUnavailable(false);h.navigator.onLine=true;h.window.dispatchEvent({type:'online'});await h.advance(3000);assert.equal(h.cloud.get('cs').state.answer,5);
 await h.sync.finishStudentSync();console.log('PASS exponential failure backoff, offline pause, and staggered reconnect preserve the latest answer');
}
{
 const h=harness();await h.sync.prepareStudentProgress('cs');h.sync.mountStudentSync();h.navigator.onLine=false;h.save({offlineAnswer:true});await h.sync.finishStudentSync();
 const restored=harness({storage:h.storage,cloud:h.cloud});await restored.sync.prepareStudentProgress('cs');assert.equal(restored.cloud.get('cs').state.offlineAnswer,true,'Offline outbox must survive a new module/browser session');await restored.sync.finishStudentSync();
 console.log('PASS offline outbox survives a close/reopen');
}
{
 const h=harness();let release,started;const began=new Promise(resolve=>started=resolve);h.setReadHold(async()=>{started();await new Promise(resolve=>release=resolve);});
 const startup=h.sync.prepareStudentProgress('cs');await began;h.clock(5000);h.storage.set(h.key,JSON.stringify({answer:'during hydration'}));release();await startup;
 assert.equal(JSON.parse(h.storage.get(h.key+':clock'))['2026-12-19'],5000);
 assert.equal(await h.sync.flushStudentProgress(),true);assert.equal(h.cloud.get('cs').state.answer,'during hydration');assert.equal(clockTotals(h.cloud.get('cs').clock)['2026-12-19'],5000);
 await h.sync.finishStudentSync();console.log('PASS answers and clock ticks arriving during hydration are preserved');
}
{
 const storage=new Map(),cloud=new Map();let tail=Promise.resolve();
 const locks={request(name,fn){assert.match(name,/gateblitzz-sync:/);const result=tail.then(fn);tail=result.catch(()=>{});return result;}};
 const a=harness({storage,cloud,locks}),b=harness({storage,cloud,locks});
 await a.sync.prepareStudentProgress('cs');await b.sync.prepareStudentProgress('cs');a.sync.mountStudentSync();b.sync.mountStudentSync();
 await a.advance(120000);await b.advance(120000);
 assert.equal([...a.reads(),...b.reads()].filter(r=>r.columns==='revision').length,1,'Tabs share revision checks under a browser lock');
 a.save({answer:'shared tab'});await Promise.all([a.sync.flushStudentProgress(),b.sync.flushStudentProgress()]);
 assert.equal(a.writes().length+b.writes().length,1,'A second tab must recheck shared metadata before writing');
 await a.sync.finishStudentSync();await b.sync.finishStudentSync();
 console.log('PASS multiple tabs share polling and serialize pending writes without duplicates');
}
{
 const h=harness({random:0.5});await h.sync.prepareStudentProgress('cs');h.sync.mountStudentSync();
 for(let ms=5000;ms<=600000;ms+=5000){h.clock(ms);await h.advance(5000);}
 assert.ok(h.writes().length<=10,'Continuous study time must require at most ten periodic uploads in ten minutes');
 await h.sync.finishStudentSync();assert.equal(clockTotals(h.cloud.get('cs').clock)['2026-12-19'],600000);
 console.log('PASS active study-clock workload is batched and final logout preserves ten minutes exactly');
}
{
 let writes=0,reads=0;
 for(let student=0;student<2000;student++){
  const h=harness({random:(student%100)/100});await h.sync.prepareStudentProgress('cs');h.sync.mountStudentSync();await h.advance(600000);
  writes+=h.writes().length;reads+=h.reads().filter(r=>r.columns==='revision').length;await h.sync.finishStudentSync();
 }
 assert.equal(writes,0);assert.ok(reads<=10000);
 console.log(`PASS simulated 2,000 idle sessions / 10 minutes: ${writes} writes, ${reads} revision reads (previous timer: 40,000 write RPCs). This is a scheduler simulation, not a server load test.`);
}

{
 const h=harness({branch:'ce'});h.cloud.set('ce',{state:{saved:{old:true}},clock:{},revision:1});
 await h.sync.prepareStudentProgress('ce');h.sync.mountStudentSync();let updates=0;h.window.addEventListener('gateblitzz:progress-updated',()=>updates++);
 h.cloud.get('ce').state={saved:{remote:true},civilPapers:{notes:{paper:'another device'}}};h.cloud.get('ce').revision++;
 await h.advance(30000);assert.deepEqual(JSON.parse(h.storage.get(h.key)).saved,{remote:true});assert.equal(updates,1);assert.equal(h.writes().length,0,'Civil remote adoption must not echo a write');
 await h.advance(120000);assert.equal(h.writes().length,0);assert.equal(updates,1,'Unchanged revisions must not repaint');
 await h.visibility('hidden');const requests=h.requests.length;await h.advance(300000);assert.equal(h.requests.length,requests);
 h.cloud.get('ce').state.saved.focus=true;h.cloud.get('ce').revision++;await h.visibility('visible');await h.advance(1000);assert.ok(JSON.parse(h.storage.get(h.key)).saved.focus);
 await h.sync.finishStudentSync();console.log('PASS Civil foreground revision checks adopt remote progress automatically, without echo writes; hidden pause and focus catch-up');
}
{
 const h=harness({branch:'ce'});h.cloud.set('ce',{state:{notes:{local:'initial'}},clock:{},revision:1});await h.sync.prepareStudentProgress('ce');h.sync.mountStudentSync();
 h.save({notes:{local:'typing on this device'}});h.cloud.get('ce').state.remoteAnswer=true;h.cloud.get('ce').revision++;
 await h.advance(3000);assert.deepEqual(JSON.parse(h.storage.get(h.key)),{notes:{local:'typing on this device'},remoteAnswer:true});assert.equal(h.writes().length,1);
 const baseline=JSON.parse(h.storage.get(h.key+':sync')).baseline;assert.equal(baseline.remoteAnswer,true);await h.sync.flushStudentProgress();assert.equal(h.writes().length,1,'Adopted remote fields must be part of the baseline');
 await h.sync.finishStudentSync();console.log('PASS Civil own-save response merges simultaneous remote fields and retains local input without a save loop');
}
{
 const h=harness({branch:'ce'});await h.sync.prepareStudentProgress('ce');h.sync.mountStudentSync();
 for(let ms=5000;ms<=60000;ms+=5000){h.clock(ms);await h.advance(5000);}
 assert.equal(h.writes().length,1,'More frequent Civil checks must not double clock writes');assert.equal(clockTotals(h.cloud.get('ce').clock)['2026-12-19'],60000);
 await h.sync.finishStudentSync();console.log('PASS Civil clock writes stay batched at one minute despite 30-second update checks');
}

{
 const h=harness({branch:'ce'});await h.sync.prepareStudentProgress('ce');h.sync.mountStudentSync();
 h.save({notes:'saved shortly after opening'});await h.advance(3000);h.cloud.get('ce').state.remote=true;h.cloud.get('ce').revision++;
 await h.advance(30000);assert.ok(JSON.parse(h.storage.get(h.key)).remote,'A recent own save must not defer automatic polling by another full interval');
 await h.sync.finishStudentSync();console.log('PASS Civil poll deadline follows the last successful save/check without a double-interval delay');
}

{
 const h=harness({branch:'ce'});await h.sync.prepareStudentProgress('ce');h.sync.mountStudentSync();h.clock(15000);
 h.cloud.set('ce',{state:{remote:true},clock:{other:{'2026-12-19':20000}},revision:1});await h.advance(30000);
 assert.equal(h.writes().length,0,'Remote clock updates must not echo this device clock before its batch');assert.equal(JSON.parse(h.storage.get(h.key+':clock'))['2026-12-19'],35000,'Remote plus unacknowledged local time must be retained');
 h.clock(50000);await h.advance(30000);assert.equal(h.writes().length,1);assert.equal(clockTotals(h.cloud.get('ce').clock)['2026-12-19'],50000);
 await h.sync.finishStudentSync();console.log('PASS Civil remote clock adoption stays read-only and retains local unsent time without a two-device echo loop');
}

{
 const h=harness({branch:'ce'});await h.sync.prepareStudentProgress('ce');h.clock(5000);h.sync.mountStudentSync();
 assert.equal(h.status.textContent,'Progress synced','A batched clock tick must not show a stuck answer-saving status');await h.advance(3000);assert.equal(h.writes().length,0);assert.equal(h.status.textContent,'Progress synced');await h.sync.finishStudentSync();
 console.log('PASS Civil mount does not show Saving progress for clock-only data waiting for its batch');
}
