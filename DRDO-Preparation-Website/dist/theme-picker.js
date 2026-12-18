const presets=[
 {id:'ocean',name:'Ocean',note:'Fresh blue · light',page:'#eef6ff',ink:'#172d49',accent:'#2563eb',dark:false},
 {id:'lavender',name:'Lavender',note:'Soft violet · light',page:'#f5f0ff',ink:'#35254d',accent:'#7c3aed',dark:false},
 {id:'mint',name:'Botanical',note:'Calm green · light',page:'#edf8f1',ink:'#183f35',accent:'#087f67',dark:false},
 {id:'sunset',name:'Peach glow',note:'Warm coral · light',page:'#fff2e9',ink:'#512d29',accent:'#c44536',dark:false},
 {id:'midnight',name:'Midnight',note:'Electric blue · dark',page:'#101827',ink:'#e5edfa',accent:'#8baaff',dark:true},
 {id:'rose',name:'Rose quartz',note:'Dusty pink · light',page:'#fff0f5',ink:'#50283f',accent:'#b83280',dark:false}
];
const valid=(v,fallback)=>/^#[0-9a-f]{6}$/i.test(v)?v:fallback;
const luminance=hex=>{const rgb=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];};
export function setupThemePicker({state,save}){
 const root=document.documentElement;
 const dialog=document.createElement('dialog');dialog.className='theme-studio';dialog.setAttribute('aria-labelledby','theme-studio-title');
 dialog.innerHTML=`<header class="theme-studio-head"><div><p class="theme-kicker">MAKE IT YOURS</p><h2 id="theme-studio-title">Your desk. Your colors.</h2><p>A fresh look for your next study session.</p></div><button type="button" class="theme-close" aria-label="Close theme settings">×</button></header><div class="theme-presets">${presets.map(p=>`<button type="button" class="theme-preset" data-preset="${p.id}" aria-pressed="false"><span class="theme-preview" style="--preview-bg:${p.page};--preview-ink:${p.ink};--preview-accent:${p.accent}"><span class="preview-rail"></span><span class="preview-content"><span></span><span></span><i></i></span></span><strong>${p.name}</strong><small>${p.note}</small><span class="theme-chosen" aria-hidden="true">✓</span></button>`).join('')}</div><section class="theme-custom"><h3>Mix your own</h3><p>Change the background or the words—or both.</p><div class="theme-color-grid"><label>Background<input type="color" data-color="page" aria-label="Theme background color"></label><label>Text<input type="color" data-color="ink" aria-label="Theme text color"></label><label>Accent<input type="color" data-color="accent" aria-label="Theme accent color"></label></div></section><footer class="theme-studio-footer"><span role="status" class="theme-save-status">Changes save automatically for this profile.</span><button type="button" class="small theme-restore">Restore default</button></footer>`;
 document.body.append(dialog);
 function current(){const t=state.appearance||{};return{page:valid(t.page,state.dark?'#101827':valid(state.background,'#ffffff')),ink:valid(t.ink,state.dark?'#e5edfa':'#18243a'),accent:valid(t.accent,state.dark?'#8baaff':'#284fd2')};}
 function apply(){
  const t=current();const dark=luminance(t.page)<.18;state.dark=dark;state.background=t.page;
  root.dataset.theme=dark?'dark':'light';root.dataset.personalTheme='true';
  const values={'--page':t.page,'--ink':t.ink,'--blue':t.accent,'--theme-accent-ink':luminance(t.accent)>.4?'#101827':'#ffffff','--card':dark?'#1c2940':'#ffffff','--nav':`color-mix(in srgb, ${t.page} 84%, ${t.accent})`,'--muted':`color-mix(in srgb, ${t.ink} 78%, ${t.page})`,'--line':`color-mix(in srgb, ${t.ink} 17%, ${t.page})`,'--wash':`color-mix(in srgb, ${t.accent} ${dark?'24':'9'}%, ${dark?'#1c2940':'#ffffff'})`};
  Object.entries(values).forEach(([k,v])=>root.style.setProperty(k,v));
  dialog.querySelectorAll('[data-color]').forEach(input=>input.value=t[input.dataset.color]);
  dialog.querySelectorAll('[data-preset]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.preset===state.appearance?.preset)));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',t.page);
  document.querySelector('#background').value=t.page;
 }
 function commit(t){state.appearance=t;apply();save();}
 function open(){apply();if(!dialog.open)dialog.showModal();}
 dialog.querySelector('.theme-close').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.querySelectorAll('[data-preset]').forEach(button=>button.onclick=()=>{const p=presets.find(p=>p.id===button.dataset.preset);commit({preset:p.id,page:p.page,ink:p.ink,accent:p.accent});});
 dialog.querySelectorAll('[data-color]').forEach(input=>input.oninput=()=>commit({...current(),[input.dataset.color]:input.value,preset:'custom'}));
 dialog.querySelector('.theme-restore').onclick=()=>commit({preset:'default',page:'#ffffff',ink:'#18243a',accent:'#284fd2'});
 document.querySelector('.theme').insertAdjacentHTML('afterbegin','<button type="button" class="small open-theme-studio" aria-label="Customize theme" title="Customize theme"><span aria-hidden="true">✦</span></button>');
 document.querySelector('.open-theme-studio').onclick=open;
 const navButton=document.createElement('button');navButton.type='button';navButton.className='nav-link desk-custom-theme';navButton.textContent='✦ Customize theme';document.querySelector('.desk-theme').after(navButton);navButton.onclick=open;
 // Keep the existing quick controls in sync with the saved custom palette.
 document.querySelector('#background').addEventListener('input',e=>commit({...current(),page:e.target.value,preset:'custom'}));
 document.querySelector('#reset-color').addEventListener('click',()=>commit({...current(),page:'#ffffff',preset:'custom'}));
 document.querySelector('.desk-theme').addEventListener('click',()=>{const p=state.dark?presets.find(p=>p.id==='midnight'):presets[0];commit({preset:p.id,page:p.page,ink:p.ink,accent:p.accent});});
 apply();return{open};
}
