import {getStudent,signOutStudent} from './student-auth.js?v=20261218-auth1';
const PROFILE_KEY='study-desk-profiles-v1';
export function readBrowserProfiles(){try{const p=JSON.parse(localStorage.getItem(PROFILE_KEY));if(Array.isArray(p)&&p.length&&p.every(x=>typeof x.id==='string'&&typeof x.name==='string'))return p;}catch{}return [{id:'legacy',name:'My study profile'}];}
export function readProfiles(){const user=getStudent();return user?[{id:'student:'+user.id,name:user.user_metadata?.display_name||'Student'}]:readBrowserProfiles();}
export function addProfile(name){const profiles=readProfiles();const profile={id:crypto.randomUUID(),name:name.trim().slice(0,60)};profiles.push(profile);localStorage.setItem(PROFILE_KEY,JSON.stringify(profiles));return profile;}
export function context(){let c;try{c=JSON.parse(sessionStorage.getItem('study-desk-session'));}catch{}return c&&['ec','me','cs','ce'].includes(c.branch)&&readProfiles().some(p=>p.id===c.profile)?c:null;}
export function stateKey(profile,branch){return profile.startsWith('student:')?'gateblitzz:'+profile+':'+branch:profile==='legacy'&&branch==='ec'?'gate-ece-desk-v1':'study-desk-v2:'+profile+':'+branch;}
export function selectDesk(profile,branch){sessionStorage.setItem('study-desk-session',JSON.stringify({profile,branch}));refreshDesk();}
export async function leaveDesk(){try{if(getStudent()){const {finishStudentSync}=await import('./student-sync.js?v=20261219-sync2');await finishStudentSync();await signOutStudent();}sessionStorage.removeItem('study-desk-session');location.hash='login';location.reload();}catch(error){alert(error.message);}}
export let desk,isME,isCS,isCE,storageKey,profileName;
export function refreshDesk(){desk=context();isME=desk?.branch==='me';isCS=desk?.branch==='cs';isCE=desk?.branch==='ce';storageKey=stateKey(desk?.profile||'legacy',desk?.branch||'ec');profileName=readProfiles().find(p=>p.id===desk?.profile)?.name||'My study profile';}
refreshDesk();
