const blocked=new Set(['__proto__','prototype','constructor']);
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const canonical=value=>JSON.stringify(value,(_,v)=>object(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
export const equalProgress=(a,b)=>canonical(a)===canonical(b);
const equal=equalProgress;
export function progressPatch(before,after,path=[]){
 if(equal(before,after))return [];
 if(object(after)&&(before===undefined||object(before))){
  // Empty containers still matter: blank attempts must retain their answer maps.
  if(before===undefined&&!Object.keys(after).length&&path.length)return [{kind:'set',path,value:{}}];
  const result=[];for(const key of new Set([...Object.keys(before||{}),...Object.keys(after)])){if(blocked.has(key))continue;const p=[...path,key];if(!Object.hasOwn(after,key))result.push({kind:'remove',path:p});else result.push(...progressPatch(before?.[key],after[key],p));}return result;
 }
 if(!path.length)throw new Error('Progress must be an object');
 if(Array.isArray(before)&&Array.isArray(after)&&after.length>=before.length&&before.every((v,i)=>equal(v,after[i])))return [{kind:'append',path,value:after.slice(before.length)}];
 return [{kind:'set',path,value:after}];
}
export function clockTotals(devices){const totals={};for(const values of Object.values(devices||{}))for(const [day,ms]of Object.entries(values))if(/^\d{4}-\d{2}-\d{2}$/.test(day)&&Number.isFinite(ms)&&ms>=0)totals[day]=(totals[day]||0)+ms;return totals;}
// Account values take precedence; imported arrays add distinct historical entries.
export function mergeBrowserProgress(browser,account){if(Array.isArray(browser)&&Array.isArray(account)){const seen=new Set(account.map(canonical));return [...account,...browser.filter(v=>!seen.has(canonical(v)))];}if(object(browser)&&object(account)){const result={...browser};for(const [key,value]of Object.entries(account))if(!blocked.has(key))result[key]=Object.hasOwn(browser,key)?mergeBrowserProgress(browser[key],value):value;for(const key of blocked)delete result[key];return result;}return account===undefined?browser:account;}
export function applyProgressPatch(state,operations){const result=structuredClone(state);for(const op of operations){if(!op.path.length||op.path.some(k=>blocked.has(k)))throw new Error('Invalid progress path');let target=result;for(const key of op.path.slice(0,-1)){if(!object(target[key]))target[key]={};target=target[key];}const key=op.path.at(-1);if(op.kind==='remove')delete target[key];else if(op.kind==='append'){const values=Array.isArray(target[key])?target[key]:[],seen=new Set(values.map(canonical));target[key]=[...values,...op.value.filter(v=>!seen.has(canonical(v)))];}else target[key]=structuredClone(op.value);}return result;}
