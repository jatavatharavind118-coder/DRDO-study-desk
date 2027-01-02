import {getStudent,getStudentClient} from './student-auth.js?v=20261218-auth1';
import {equalProgress,progressPatch,clockTotals,mergeBrowserProgress,applyProgressPatch} from './progress-patch.js?v=blank-attempt1';

const SAVE_DELAY=3000,MAX_SAVE_DELAY=15000,MAINTENANCE_DELAY=60000,POLL_DELAY=120000,CIVIL_POLL_DELAY=30000;
let current=null,inflight=null,status='Saved on this device',remoteAvailable=false,stopped=false,mounted=false;
let saveTimer=null,maxSaveTimer=null,maintenanceTimer=null,retryTimer=null,failures=0,retryAt=0,lastClockFlush=0;
const read=(key,fallback={})=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
const same=equalProgress;
const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
const keyFor=(id,branch)=>'gateblitzz:student:'+id+':'+branch;
const visible=()=>document.visibilityState!=='hidden';
const jitter=ms=>ms+Math.floor(Math.random()*ms/4);
const active=target=>!stopped&&current?.id===target.id&&current?.branch===target.branch&&getStudent()?.id===target.id;

function deviceId(){let id=localStorage.getItem('gateblitzz-device-v1');if(!id){id=crypto.randomUUID();localStorage.setItem('gateblitzz-device-v1',id);}return id;}
function announce(text,available=remoteAvailable){
 status=text;remoteAvailable=available;
 const target=document.querySelector('[data-student-sync]');if(!target)return;
 target.replaceChildren(document.createTextNode(text));
 if(available){const button=document.createElement('button');button.type='button';button.textContent='Load updates from another device';button.onclick=async()=>{button.disabled=true;if(await flushStudentProgress())location.reload();else button.disabled=false;};target.append(button);}
}
function clockUpdate(meta,clock){const counters={...meta.deviceClock};for(const [day,ms]of Object.entries(clock)){const delta=Math.max(0,(Number(ms)||0)-(Number(meta.clockSeen?.[day])||0));counters[day]=Math.min(86400000,(Number(counters[day])||0)+delta);}return counters;}
function snapshot(target){
 const key=keyFor(target.id,target.branch),meta=read(key+':sync',{baseline:{},clockSeen:{},deviceClock:{}}),local=read(key),clock=read(key+':clock');
 const counters=clockUpdate(meta,clock),operations=progressPatch(meta.baseline||{},local);
 return {key,meta,local,clock,counters,operations,pending:operations.length>0||!same(meta.deviceClock||{},counters)};
}
async function locked(target,action){return navigator.locks?.request?navigator.locks.request('gateblitzz-sync:'+target.id+':'+target.branch,action):action();}
async function selectProgress(target,columns){
 if(!active(target))throw new Error('Student session changed');
 const {data,error}=await getStudentClient().from('student_progress').select(columns).eq('user_id',target.id).eq('branch',target.branch).maybeSingle();
 if(error)throw error;if(!active(target))throw new Error('Student session changed');return data;
}
async function syncBranch(target,hydrate,readOnly=false){
 if(!active(target))throw new Error('Student session changed');
 const {key,local,clock,counters,operations,pending}=snapshot(target);
 // The writer locks and updates a row. Never use it as an idle heartbeat.
 if(!hydrate&&!pending)return;
 let data;
 if(pending&&!readOnly){
  const result=await getStudentClient().rpc('sync_student_progress',{p_branch:target.branch,p_operations:operations,p_device:deviceId(),p_clock:counters});
  if(result.error)throw result.error;data=result.data;
 }else data=await selectProgress(target,'state,clock,revision');
 if(!active(target))throw new Error('Student session changed');
 data??={state:{},clock:{},revision:0};
 const adopt=hydrate||(target.branch==='ce'&&mounted);
 let changed=false;
 if(adopt){
  const during=progressPatch(local,read(key)),merged=applyProgressPatch(data.state,[...(readOnly?operations:[]),...during]),total=clockTotals(data.clock),liveClock=read(key+':clock'),mergedClock={...total};
  // Read-only adoption keeps this device's clock outbox; it must not echo remote ticks.
  if(readOnly)for(const [day,ms]of Object.entries(counters)){const delta=Math.max(0,ms-(Number(data.clock[deviceId()]?.[day])||0));if(delta)mergedClock[day]=(mergedClock[day]||0)+delta;}
  // Preserve study time accrued while hydration was in flight.
  for(const [day,ms]of Object.entries(liveClock)){const delta=Math.max(0,(Number(ms)||0)-(Number(clock[day])||0));if(delta)mergedClock[day]=(mergedClock[day]||0)+delta;}
  changed=!same(read(key),merged)||!same(liveClock,mergedClock);
  write(key,merged);write(key+':clock',mergedClock);
  if(target.branch==='ce')remoteAvailable=false;
  write(key+':sync',{baseline:data.state,clockSeen:total,deviceClock:data.clock[deviceId()]||{},revision:data.revision});
 }else{
  write(key+':sync',{baseline:local,clockSeen:clock,deviceClock:counters,revision:data.revision});
  if(!same(data.state,local))remoteAvailable=true;
 }
 if(pending&&!readOnly)lastClockFlush=Date.now();
 write(key+':checked',Date.now());
 if(changed&&mounted&&target.branch==='ce')window.dispatchEvent(new CustomEvent('gateblitzz:progress-updated',{detail:{key,branch:target.branch,userId:target.id,revision:data.revision}}));
 return data;
}
function clearSaveTimers(){clearTimeout(saveTimer);clearTimeout(maxSaveTimer);saveTimer=maxSaveTimer=null;}
function resetRetry(){clearTimeout(retryTimer);retryTimer=null;failures=0;retryAt=0;}
function scheduleRetry(){
 clearTimeout(retryTimer);retryTimer=null;
 retryAt=Date.now()+jitter(Math.min(120000,5000*2**Math.min(failures++,5)));
 if(mounted&&visible()&&navigator.onLine&&!stopped)retryTimer=setTimeout(()=>{retryTimer=null;void backgroundSync();},retryAt-Date.now());
}
async function checkForUpdates(target,force=false){
 await locked(target,async()=>{
  if(!active(target)||!visible()||!navigator.onLine||remoteAvailable)return;
  const key=keyFor(target.id,target.branch);
  // Share successful checks across tabs under the same browser lock.
  const delay=target.branch==='ce'?(force?1000:CIVIL_POLL_DELAY):POLL_DELAY;
  if(Date.now()-read(key+':checked',0)<delay)return;
  const data=await selectProgress(target,'revision');
  if(data&&data.revision!==read(key+':sync').revision){
   if(target.branch==='ce'){await syncBranch(target,true,true);announce(snapshot(target).operations.length||target.branch!=='ce'&&snapshot(target).pending?'Saving progress…':'Progress synced',false);}
   else announce('Progress saved · updates available',true);
  }
  write(key+':checked',Date.now());
 });
}
async function backgroundSync(force=false){
 if(!current||stopped||!visible()||!navigator.onLine||Date.now()<retryAt)return;
 const target={...current};
 try{
  const pending=snapshot(target);
  // Civil checks may be more frequent, but study-clock writes retain a one-minute batch.
  if(pending.pending&&(target.branch!=='ce'||pending.operations.length||Date.now()-lastClockFlush>=MAINTENANCE_DELAY)){if(!await flushStudentProgress())return;}
  if(active(target))await checkForUpdates(target,force);
  resetRetry();
 }catch{if(active(target))scheduleRetry();}
}
function scheduleMaintenance(){
 clearTimeout(maintenanceTimer);maintenanceTimer=null;
 if(!mounted||!current||stopped||!visible()||!navigator.onLine)return;
 let delay=MAINTENANCE_DELAY;
 if(current.branch==='ce')delay=Math.max(1000,retryAt-Date.now(),CIVIL_POLL_DELAY-(Date.now()-read(keyFor(current.id,current.branch)+':checked',0)));
 maintenanceTimer=setTimeout(async()=>{maintenanceTimer=null;await backgroundSync();scheduleMaintenance();},jitter(delay));
}
export async function prepareStudentProgress(branch){
 const user=getStudent();if(!user)throw new Error('Sign in to continue');
 if(inflight)await inflight;
 clearSaveTimers();resetRetry();current={id:user.id,branch};stopped=false;remoteAvailable=false;lastClockFlush=Date.now();
 const target={...current};
 try{await locked(target,()=>syncBranch(target,true));announce(snapshot(target).operations.length||target.branch!=='ce'&&snapshot(target).pending?'Saving progress…':'Progress synced',false);}
 catch(error){if(!localStorage.getItem(keyFor(user.id,branch)))throw new Error('Your saved progress could not load. Reconnect and try again.');announce(navigator.onLine?'Saved on this device · sync will retry':'Offline · saved on this device',false);scheduleRetry();}
 scheduleMaintenance();
}
export function notifyProgressSaved(event){
 if(!current||stopped)return;
 if(!navigator.onLine){announce('Offline · saved on this device');return;}
 // Clock ticks already persist locally. Batch them with answers or maintenance.
 if(event?.detail?.clock)return;
 announce('Saving progress…');
 if(!visible()||Date.now()<retryAt)return;
 clearTimeout(saveTimer);saveTimer=setTimeout(()=>{saveTimer=null;void backgroundSync();},SAVE_DELAY);
 if(!maxSaveTimer)maxSaveTimer=setTimeout(()=>{maxSaveTimer=null;void backgroundSync();},MAX_SAVE_DELAY);
}
export async function flushStudentProgress(){
 if(!current||stopped)return true;if(inflight)return inflight;
 clearSaveTimers();
 if(!navigator.onLine){announce('Offline · saved on this device');return false;}
 const captured={...current};
 inflight=locked(captured,async()=>{try{
  // Drain saves arriving during an RPC before claiming sync success.
  for(let pass=0;pass<5;pass++){
   if(!active(captured))return false;
   await syncBranch(captured,false);
   if(!snapshot(captured).pending){resetRetry();announce(remoteAvailable?'Progress saved · updates available':'Progress synced');return true;}
  }
  announce('Saving progress…');scheduleRetry();return false;
 }catch{if(active(captured)){announce('Saved on this device · sync will retry');scheduleRetry();}return false;}}).finally(()=>{inflight=null;});
 return inflight;
}
export function mountStudentSync(){
 if(!current)return;
 const group=document.querySelector('.desk-switch')?.parentElement;
 if(group&&!group.querySelector('[data-student-sync]')){const p=document.createElement('p');p.className='sync-indicator';p.dataset.studentSync='';p.setAttribute('role','status');group.append(p);}
 announce(status);
 if(!mounted){
  mounted=true;
  window.addEventListener('gateblitzz:progress-saved',notifyProgressSaved);
  window.addEventListener('online',()=>{resetRetry();clearTimeout(saveTimer);saveTimer=setTimeout(()=>{void backgroundSync(current?.branch==='ce');},jitter(3000));scheduleMaintenance();});
  window.addEventListener('offline',()=>{clearSaveTimers();clearTimeout(maintenanceTimer);clearTimeout(retryTimer);announce('Offline · saved on this device');});
  window.addEventListener('pagehide',()=>{clearTimeout(maintenanceTimer);if(Date.now()>=retryAt)void flushStudentProgress();});
  window.addEventListener('pageshow',()=>scheduleMaintenance());
  document.addEventListener('visibilitychange',()=>{
   clearSaveTimers();clearTimeout(maintenanceTimer);clearTimeout(retryTimer);
   if(!visible()){if(Date.now()>=retryAt)void flushStudentProgress();}
   else{saveTimer=setTimeout(()=>{void backgroundSync(current?.branch==='ce');},jitter(1000));scheduleMaintenance();}
  });
 }
 scheduleMaintenance();
 const pending=snapshot(current);
 if(pending.pending&&(current.branch!=='ce'||pending.operations.length))notifyProgressSaved();
}
export async function finishStudentSync(){
 window.dispatchEvent(new Event('gateblitzz:logging-out'));
 let timeout;try{await Promise.race([flushStudentProgress(),new Promise(resolve=>{timeout=setTimeout(resolve,5000);})]);}
 finally{clearTimeout(timeout);stopped=true;clearSaveTimers();clearTimeout(maintenanceTimer);resetRetry();}
}
export async function importBrowserProgress(profile,assignedBranch){if(!['ec','me','cs','ce'].includes(assignedBranch))throw new Error('Choose your assigned branch before importing progress');const user=getStudent();if(!user)throw new Error('Sign in first');const saved=current;try{for(const branch of [assignedBranch]){const oldKey=profile==='legacy'&&branch==='ec'?'gate-ece-desk-v1':'study-desk-v2:'+profile+':'+branch;if(!localStorage.getItem(oldKey)&&!localStorage.getItem(oldKey+':clock'))continue;const key=keyFor(user.id,branch),marker=key+':imported:'+profile;if(localStorage.getItem(marker)){await prepareStudentProgress(branch);if(!await flushStudentProgress())throw new Error('Import is saved on this device. Reconnect before retrying.');continue;}await prepareStudentProgress(branch);const account=read(key);write(key,mergeBrowserProgress(read(oldKey),account));const totals=read(key+':clock');for(const [day,ms]of Object.entries(read(oldKey+':clock')))totals[day]=(Number(totals[day])||0)+(Number(ms)||0);write(key+':clock',totals);localStorage.setItem(marker,'1');{if(!await flushStudentProgress())throw new Error('Import is saved on this device. Reconnect before retrying.');}}}finally{current=saved;}}
