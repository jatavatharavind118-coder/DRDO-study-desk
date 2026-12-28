// QR material stays only in the enrollment page; never store or log it.
export function totpQrImage(qr){
 if(typeof qr!=='string'||!qr.trim())throw Error('The authenticator QR code was not returned. Restart setup.');
 const value=qr.trimStart();let svg=value;
 if(/^data:image\/svg\+xml(?:;[^,]*)?,/i.test(value)){
  const comma=value.indexOf(','),header=value.slice(0,comma),payload=value.slice(comma+1);
  if(/;base64/i.test(header))return value;
  svg=payload.trimStart().startsWith('<')?payload:decodeURIComponent(payload);
 }
 if(!/^\s*</.test(svg)||!/<svg(?:\s|>)/i.test(svg))throw Error('The authenticator QR image is invalid. Restart setup.');
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
const pendingFactors=data=>(data.all||data.totp||[]).filter(f=>f.factor_type==='totp'&&f.status==='unverified'&&f.friendly_name==='GateBlitzz Admin');
export async function renderMFA(root,api,done){
 const {data,error}=await api.auth.mfa.listFactors();if(error)throw error;
 const verified=(data.totp||[]).filter(f=>f.status==='verified'),pending=pendingFactors(data);
 root.innerHTML=`<h2>Two-factor authentication</h2><p>${verified.length?'Authenticator enrolled. Verify a code to unlock this admin session.':pending.length?'An unfinished authenticator setup exists. Restart it to show a fresh QR code.':'Add an authenticator app to protect your admin account.'}</p><div id="mfa-content"></div>${verified.length?'<button id="mfa-challenge">Verify authenticator code</button><button id="mfa-remove" class="danger">Remove authenticator</button>':`<button id="mfa-enroll">${pending.length?'Restart unfinished setup':'Set up authenticator'}</button>`}<p class="error" role="alert"></p>`;
 const report=err=>{root.querySelector('.error').textContent=err.message||'Could not complete authenticator setup. Try again.';};
 function codeForm(factorId,qr){
  const out=root.querySelector('#mfa-content');out.innerHTML=qr?'<p>Scan this QR code in your authenticator app, then enter the six-digit code below. Keep the QR code private.</p>':'';
  if(qr){const img=root.ownerDocument.createElement('img');img.width=180;img.height=180;img.alt='Authenticator setup QR';img.src=totpQrImage(qr);out.append(img);}
  out.insertAdjacentHTML('beforeend','<form><label for="mfa-code">Authenticator code</label><input id="mfa-code" name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code" required><button class="primary" type="submit">Verify</button></form>');
  out.querySelector('form').onsubmit=async event=>{event.preventDefault();const f=event.currentTarget,b=f.querySelector('button');if(b.disabled)return;b.disabled=true;root.querySelector('.error').textContent='';try{const {error}=await api.auth.mfa.challengeAndVerify({factorId,code:f.elements.namedItem('code').value.trim()});if(error)throw error;f.elements.namedItem('code').value='';await done();}catch(err){report(err);}finally{b.disabled=false;}};
 }
 root.querySelector('#mfa-challenge')?.addEventListener('click',()=>codeForm(verified[0].id));
 root.querySelector('#mfa-remove')?.addEventListener('click',async event=>{if(!confirm('Remove this active authenticator? Verify your current code first. If all-admin MFA is required, you will need to enroll again.'))return;const button=event.currentTarget;button.disabled=true;try{const {error}=await api.auth.mfa.unenroll({factorId:verified[0].id});if(error)throw error;await done();}catch(err){report(err);button.disabled=false;}});
 const enroll=root.querySelector('#mfa-enroll');let busy=false;
 if(enroll)enroll.onclick=async()=>{
  if(busy)return;
  if(pending.length&&!confirm('Discard the unfinished, unverified setup and generate a fresh QR code? This does not remove any active authenticator.'))return;
  busy=true;enroll.disabled=true;root.querySelector('.error').textContent='';
  try{
   // Refresh before deleting so a factor verified in another tab is preserved.
   const latest=await api.auth.mfa.listFactors();if(latest.error)throw latest.error;
   if((latest.data.totp||[]).some(f=>f.status==='verified')){await renderMFA(root,api,done);return;}
   const unfinished=pendingFactors(latest.data);
   if(unfinished.length&&!pending.length){await renderMFA(root,api,done);return;}
   for(const factor of unfinished){const {error}=await api.auth.mfa.unenroll({factorId:factor.id});if(error)throw error;}
   const {data,error}=await api.auth.mfa.enroll({factorType:'totp',friendlyName:'GateBlitzz Admin'});if(error)throw error;
   codeForm(data.id,data.totp.qr_code);enroll.hidden=true;
  }catch(err){report(err);enroll.disabled=false;}finally{busy=false;}
 };
}
