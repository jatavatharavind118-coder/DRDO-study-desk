import {getStudent,getStudentClient} from './student-auth.js?v=20261218-auth1';
import {equalProgress,progressPatch,clockTotals,mergeBrowserProgress,applyProgressPatch} from './progress-patch.js?v=blank-attempt1';
let current=null,timer=null,inflight=null,status='Saved on this device',remoteAvailable=false,stopped=false;
const read=(key,fallback={})=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
const same=equalProgress;
const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
function deviceId(){let id=localStorage.getItem('gateblitzz-device-v1');if(!id){id=crypto.randomUUID();localStorage.setItem('gateblitzz-device-v1',id);}return id;}
const keyFor=(id,branch)=>'gateblitzz:student:'+id+':'+branch;
function announce(text,available=remoteAvailable){status=text;remoteAvailable=available;const target=document.querySelector('[data-student-sync]');if(target){target.replaceChildren(document.createTextNode(text));if(available){const button=document.createElement('button');button.type='button';button.textContent='Load updates from another device';button.onclick=async()=>{button.disabled=true;if(await flushStudentProgress())location.reload();else button.disabled=false;};target.append(button);}}}
function clockUpdate(meta,clock){const counters={...meta.deviceClock};for(const [day,ms]of Object.entries(clock)){const delta=Math.max(0,(Number(ms)||0)-(Number(meta.clockSeen?.[day])||0));counters[day]=Math.min(86400000,(Number(counters[day])||0)+delta);}return counters;}
async function syncBranch(userId,branch,hydrate){
 const key=keyFor(userId,branch),meta=read(key+':sync',{baseline:{},clockSeen:{},deviceClock:{}}),local=read(key),clock=read(key+':clock'),counters=clockUpdate(meta,clock),operations=progressPatch(meta.baseline||{},local);
 const {data,error}=await getStudentClient().rpc('sync_student_progress',{p_branch:branch,p_operations:operations,p_device:deviceId(),p_clock:counters});if(error)throw error;
 if(getStudent()?.id!==userId)throw new Error('Student session changed');
 if(hydrate){const during=progressPatch(local,read(key)),merged=applyProgressPatch(data.state,during),total=clockTotals(data.clock);write(key,merged);write(key+':clock',total);write(key+':sync',{baseline:data.state,clockSeen:total,deviceClock:data.clock[deviceId()]||{},revision:data.revision});}
 else {write(key+':sync',{baseline:local,clockSeen:clock,deviceClock:counters,revision:data.revision});if(!same(data.state,local))remoteAvailable=true;}
 return data;
}
async function locked(action){return navigator.locks?.request?navigator.locks.request('gateblitzz-sync:'+current?.id+':'+current?.branch,action):action();}
export async function prepareStudentProgress(branch){const user=getStudent();if(!user)throw new Error('Sign in to continue');current={id:user.id,branch};stopped=false;try{await locked(()=>syncBranch(user.id,branch,true));announce('Progress synced',false);}catch(error){const key=keyFor(user.id,branch);if(!localStorage.getItem(key))throw new Error('Your saved progress could not load. Reconnect and try again.');announce(navigator.onLine?'Saved on this device · sync will retry':'Offline · changes will sync when you reconnect',false);}}
export function notifyProgressSaved(event){if(!current||stopped)return;if(event?.detail?.clock){if(!navigator.onLine)announce('Offline · saved on this device');return;}announce(navigator.onLine?'Saving progress…':'Offline · saved on this device');clearTimeout(timer);timer=setTimeout(()=>flushStudentProgress(),1000);}
export async function flushStudentProgress(){
 if(!current||stopped)return true;if(inflight)return inflight;
 if(!navigator.onLine){announce('Offline · saved on this device');return false;}
 const captured={...current};
 inflight=locked(async()=>{try{
  // A form can save while an earlier request is running. Drain that newer
  // outbox before claiming the student's progress has synced.
  for(let pass=0;pass<5;pass++){
   await syncBranch(captured.id,captured.branch,false);
   const key=keyFor(captured.id,captured.branch),meta=read(key+':sync');
   const pending=!same(meta.baseline||{},read(key))||!same(meta.deviceClock||{},clockUpdate(meta,read(key+':clock')));
   if(!pending){announce(remoteAvailable?'Progress saved · updates available':'Progress synced');return true;}
  }
  announce('Saving progress…');clearTimeout(timer);timer=setTimeout(()=>flushStudentProgress(),1000);return false;
 }catch{announce('Saved on this device · sync will retry');return false;}}).finally(()=>{inflight=null;});return inflight;
}
export function mountStudentSync(){if(!current)return;const group=document.querySelector('.desk-switch')?.parentElement;if(group&&!group.querySelector('[data-student-sync]')){const p=document.createElement('p');p.className='sync-indicator';p.dataset.studentSync='';p.setAttribute('role','status');group.append(p);}announce(status);window.addEventListener('gateblitzz:progress-saved',notifyProgressSaved);window.addEventListener('online',()=>flushStudentProgress());window.addEventListener('pagehide',()=>flushStudentProgress());document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushStudentProgress();else flushStudentProgress();});setInterval(()=>flushStudentProgress(),30000);}
export async function finishStudentSync(){window.dispatchEvent(new Event('gateblitzz:logging-out'));await Promise.race([flushStudentProgress(),new Promise(resolve=>setTimeout(resolve,5000))]);stopped=true;clearTimeout(timer);}
export async function importBrowserProgress(profile){const user=getStudent();if(!user)throw new Error('Sign in first');const saved=current;try{for(const branch of ['ec','me','cs']){const oldKey=profile==='legacy'&&branch==='ec'?'gate-ece-desk-v1':'study-desk-v2:'+profile+':'+branch;if(!localStorage.getItem(oldKey)&&!localStorage.getItem(oldKey+':clock'))continue;const key=keyFor(user.id,branch),marker=key+':imported:'+profile;if(localStorage.getItem(marker)){await prepareStudentProgress(branch);if(!await flushStudentProgress())throw new Error('Import is saved on this device. Reconnect before retrying.');continue;}await prepareStudentProgress(branch);const account=read(key);write(key,mergeBrowserProgress(read(oldKey),account));const totals=read(key+':clock');for(const [day,ms]of Object.entries(read(oldKey+':clock')))totals[day]=(Number(totals[day])||0)+(Number(ms)||0);write(key+':clock',totals);localStorage.setItem(marker,'1');{if(!await flushStudentProgress())throw new Error('Import is saved on this device. Reconnect before retrying.');}}}finally{current=saved;}}
