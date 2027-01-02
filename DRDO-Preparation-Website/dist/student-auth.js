import {signupDeclarationMarkup,mountSignupDeclarations,signupDeclarations} from './signup-declarations.js';
import {studentConfig} from './student-config.js';
let client,user=null,recovery=false,initialised=false,signingOut=false;
export const getStudent=()=>user;
export const isPasswordRecovery=()=>recovery;
export function getStudentClient(){
 if(!client){
  if(!globalThis.supabase?.createClient)throw new Error('Account services could not load. Check your connection and refresh.');
  client=globalThis.supabase.createClient(studentConfig.url,studentConfig.publishableKey,{auth:{storageKey:'gateblitzz-auth-v1',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true},global:{fetch:(url,opts)=>fetch(url,{...opts,signal:opts?.signal||AbortSignal.timeout(15000)})}});
 }
 return client;
}
export async function initializeStudentAuth(){
 recovery=new URLSearchParams(location.hash.slice(1)).get('type')==='recovery';
 const api=getStudentClient();
 api.auth.onAuthStateChange((event,session)=>{const previous=user?.id;user=session?.user||null;if(event==='PASSWORD_RECOVERY')recovery=true;if(initialised&&!signingOut&&(event==='SIGNED_OUT'||(previous&&user?.id!==previous)))queueMicrotask(()=>location.reload());});
 const {data,error}=await api.auth.getSession();if(error)throw new Error('Could not restore your sign-in. Reconnect and try again.');user=data.session?.user||null;initialised=true;
 if(recovery)history.replaceState(null,'',location.pathname+location.search+'#reset-password');
 return user;
}
export async function signOutStudent(){signingOut=true;const {error}=await getStudentClient().auth.signOut({scope:'local'});if(error){signingOut=false;throw new Error('Could not log out. Check your connection and try again.');}user=null;}
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function renderStudentAuth(main){
 document.body.classList.add('branch-picker','student-auth-page');
 const mode=isPasswordRecovery()?'reset-password':['signup','forgot-password'].includes(location.hash.slice(1))?location.hash.slice(1):'login';
 const signup=mode==='signup',forgot=mode==='forgot-password',reset=mode==='reset-password';
 const title=signup?'Start your next chapter.':forgot?'Let’s get you back in.':reset?'Choose a new password.':'Study smart, not hard.';
 document.title=mode==='login'&&!location.hash?'GATE ECE, CSE, ME & Civil Preparation | GateBlitzz':(signup?'Create account':forgot?'Reset password':reset?'New password':'Student login')+' · GATEBlitzz';
 main.innerHTML=`<section class="student-entry"><a class="welcome-brand" href="#login" aria-label="GATEBlitzz home"><img class="gateblitzz-logo" src="./assets/gateblitzz.png" width="1254" height="1254" alt=""><span>GATEBlitzz</span></a><div class="auth-columns"><div class="auth-story"><p class="eyebrow">YOUR PREPARATION. ALWAYS WITH YOU.</p><h1>${title}</h1><p>Learn, practise and revise—with your progress ready whenever you return.</p><p>Prepare for GATE ECE, CSE, ME and Civil with subject notes, worked examples, practice questions and focused revision.</p><ul><li>Pick up where you left off on any device</li><li>Practise PYQs and revisit difficult questions</li><li>Track your preparation and build a consistent study routine</li></ul><p><strong>Built by an IITian — an IIT Patna student.</strong></p><p class="auth-quote">From zero to hero, one concept at a time.</p><p>Start with the basics, understand the method, practise independently and revise your mistakes. <a href="/about">Why I built GateBlitzz</a></p></div><section class="auth-panel" aria-labelledby="auth-title"><h2 id="auth-title">${signup?'Create your student account':forgot?'Reset your password':reset?'Set your new password':'Log in to GATEBlitzz'}</h2><p>${signup?'Your own space to prepare and grow.':forgot?'We’ll send a recovery link to your email.':reset?'Use a strong password you haven’t used before.':'Continue your preparation from any device.'}</p>${!forgot&&!reset?`<nav class="auth-tabs" aria-label="Student account"><a href="#login" ${!signup?'aria-current="page"':''}>Log in</a><a href="#signup" ${signup?'aria-current="page"':''}>Sign up</a></nav>`:''}<form id="student-auth-form">${signup?'<label class="field">Your name<input name="name" autocomplete="name" maxlength="80" required></label>':''}${!reset?'<label class="field">Email address<input name="email" type="email" autocomplete="email" maxlength="254" required></label>':''}${!forgot?`<label class="field">${reset?'New password':'Password'}<span class="auth-password"><input name="password" type="password" autocomplete="${signup||reset?'new-password':'current-password'}" ${signup||reset?'minlength="8"':''} maxlength="128" required><button type="button" class="password-reveal" aria-label="Show password" aria-pressed="false">Show</button></span></label>${signup||reset?'<p class="field-hint">Use at least 8 characters.</p>':''}`:''}${signup?signupDeclarationMarkup():''}<p class="auth-message" role="status" aria-live="polite"></p><button class="btn auth-submit" type="submit">${signup?'Create account':forgot?'Send recovery link':reset?'Save new password':'Log in'}</button></form>${!signup&&!forgot&&!reset?'<a class="auth-forgot" href="#forgot-password">Forgot password?</a>':''}${forgot?'<a class="auth-forgot" href="#login">Back to login</a>':''}<p class="auth-privacy">Your progress belongs to your account. Other students cannot access it.</p><nav class="site-policy-links" aria-label="Policies and help"><a href="/gate">Free study guides</a><a href="/about">About</a><a href="/help">Help Centre</a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms</a></nav></section></div></section>`;
 const form=main.querySelector('form');if(signup)mountSignupDeclarations(form);const message=form.querySelector('.auth-message'),submit=form.querySelector('[type=submit]');
 form.querySelector('.password-reveal')?.addEventListener('click',event=>{const input=form.elements.password,show=input.type==='password';input.type=show?'text':'password';event.currentTarget.textContent=show?'Hide':'Show';event.currentTarget.setAttribute('aria-label',show?'Hide password':'Show password');event.currentTarget.setAttribute('aria-pressed',String(show));});
 form.addEventListener('submit',async event=>{event.preventDefault();if(!form.reportValidity())return;submit.disabled=true;form.setAttribute('aria-busy','true');message.textContent='Please wait…';message.classList.remove('error');
  try{
   const api=getStudentClient(),email=form.elements.email?.value.trim(),password=form.elements.password?.value;
   let result;
   if(signup){const name=form.elements.name.value.trim();if(!name)throw new Error('Enter your name.');result=await api.auth.signUp({email,password,options:{data:{display_name:name,...signupDeclarations(form)},emailRedirectTo:studentConfig.siteURL+'/'}});if(result.error)throw result.error;
    if(!result.data.session){message.textContent='Check your email to confirm your account, then log in. If you already have an account, use Log in or reset your password.';form.reset();return;}
   }else if(forgot){result=await api.auth.resetPasswordForEmail(email,{redirectTo:studentConfig.siteURL+'/'});if(result.error)throw result.error;message.textContent='If an account can receive mail at this address, a recovery link is on its way. Check your inbox and spam folder.';return;}
   else if(reset){result=await api.auth.updateUser({password});if(result.error)throw result.error;recovery=false;}
   else {result=await api.auth.signInWithPassword({email,password});if(result.error)throw result.error;}
   form.reset();location.hash='branches';location.reload();
  }catch(error){message.classList.add('error');message.textContent=error.status===429?'Too many attempts. Please wait a little and try again.':/invalid login/i.test(error.message)?'Email or password is incorrect. Please try again.':/email not confirmed/i.test(error.message)?'Confirm your email before logging in. Check your inbox and spam folder.':error.message||'Could not connect. Please try again.';}
  finally{submit.disabled=false;form.removeAttribute('aria-busy');}
 });
}
export const escapeStudentText=e;
