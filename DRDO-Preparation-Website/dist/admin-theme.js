const STORAGE_KEY='gateblitzz-admin-theme';
const modes=new Set(['dark','light','system']);
let mode='light';
let media;
try{media=window.matchMedia?.('(prefers-color-scheme: dark)');}catch{}
export function resolveAdminTheme(choice,systemDark=false){return choice==='system'?(systemDark?'dark':'light'):modes.has(choice)?choice:'dark';}
export function setAdminTheme(choice,{persist=true}={}){
 mode=modes.has(choice)?choice:'dark';
 const theme=resolveAdminTheme(mode,!!media?.matches);
 document.documentElement.dataset.theme=theme;
 document.documentElement.dataset.themeMode=mode;
 document.documentElement.style.colorScheme=theme;
 const picker=document.querySelector('#admin-theme-select');
 if(picker)picker.value=mode;
 if(persist){try{window.localStorage.setItem(STORAGE_KEY,mode);}catch{}}
 return theme;
}
try{const stored=window.localStorage.getItem(STORAGE_KEY);if(modes.has(stored))mode=stored;}catch{}
setAdminTheme(mode,{persist:false});
media?.addEventListener?.('change',()=>{if(mode==='system')setAdminTheme(mode,{persist:false});});
window.addEventListener('storage',event=>{if(event.key===STORAGE_KEY)setAdminTheme(event.newValue,{persist:false});});
const picker=document.querySelector('#admin-theme-select');
picker?.addEventListener('change',event=>setAdminTheme(event.target.value));
