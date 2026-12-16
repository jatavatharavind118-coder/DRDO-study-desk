const PROFILE_KEY='study-desk-profiles-v1';
export function readProfiles(){try{const p=JSON.parse(localStorage.getItem(PROFILE_KEY));if(Array.isArray(p)&&p.length&&p.every(x=>typeof x.id==='string'&&typeof x.name==='string'))return p;}catch{}return [{id:'legacy',name:'My study profile'}];}
export function addProfile(name){const profiles=readProfiles();const profile={id:crypto.randomUUID(),name:name.trim().slice(0,60)};profiles.push(profile);localStorage.setItem(PROFILE_KEY,JSON.stringify(profiles));return profile;}
export function context(){let c;try{c=JSON.parse(sessionStorage.getItem('study-desk-session'));}catch{}return c&&['ec','me','cs'].includes(c.branch)&&readProfiles().some(p=>p.id===c.profile)?c:null;}
export function stateKey(profile,branch){return profile==='legacy'&&branch==='ec'?'gate-ece-desk-v1':'study-desk-v2:'+profile+':'+branch;}
export function selectDesk(profile,branch){sessionStorage.setItem('study-desk-session',JSON.stringify({profile,branch}));}
export function leaveDesk(){sessionStorage.removeItem('study-desk-session');location.hash='branches';location.reload();}
export const desk=context();
export const isME=desk?.branch==='me';
export const isCS=desk?.branch==='cs';
export const storageKey=stateKey(desk?.profile||'legacy',desk?.branch||'ec');
export const profileName=readProfiles().find(p=>p.id===desk?.profile)?.name||'My study profile';
