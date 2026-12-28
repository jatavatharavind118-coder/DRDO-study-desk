import {signupDeclarationMarkup,mountSignupDeclarations,signupDeclarations} from './signup-declarations.js';
import {studentConfig} from './student-config.js';
export function renderAdminAuth(app,api,{mode='login',onSignedIn=()=>location.reload()}={}){
 const signup=mode==='signup',forgot=mode==='forgot-password';
 app.innerHTML=`<main class="login" id="main"><img class="login-logo" src="assets/gateblitzz.png" alt="GateBlitzz logo"><div class="eyebrow">GateBlitzz · Administration</div><h1>${signup?'Create your account':forgot?'Reset your password':'Welcome back'}</h1><p class="muted">${signup?'Choose a new password for your GateBlitzz account. Admin access requires separate approval.':forgot?'Enter your account email to receive a password-reset link.':'Sign in with your approved admin account.'}</p><nav class="tabs" aria-label="Account options"><a class="button" href="#login" ${!signup&&!forgot?'aria-current="page"':''}>Sign in</a><a class="button" href="#signup" ${signup?'aria-current="page"':''}>Create account</a></nav><form id="login">${signup?'<label for="name">Your name</label><input id="name" name="name" required maxlength="80" autocomplete="name">':''}<label for="email">Email</label><input id="email" name="email" type="email" required maxlength="254" autocomplete="${signup||forgot?'email':'username'}">${!forgot?`<label for="password">${signup?'Choose a new password':'Password'}</label><input id="password" name="password" type="password" required maxlength="128" ${signup?'minlength="8"':''} autocomplete="${signup?'new-password':'current-password'}">${signup?'<p class="muted"><small>Use at least 8 characters. Keep your password private.</small></p>':''}`:''}${signup?signupDeclarationMarkup():''}<button class="primary" type="submit">${signup?'Create account':forgot?'Send reset link':'Sign in'}</button><p class="error" role="alert"></p><p class="auth-status" role="status" aria-live="polite"></p></form><p style="margin-top:20px"><a href="#forgot-password">Forgot password?</a></p><p><a href="/">Back to study desk</a></p><nav class="site-policy-links" aria-label="Policies and help"><a href="/help">Help Centre</a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms</a></nav></main>`;
 const form=app.querySelector('form');if(signup)mountSignupDeclarations(form);
 form.onsubmit=async event=>{
  event.preventDefault();const button=form.querySelector('[type=submit]'),message=form.querySelector('.auth-status'),errorBox=form.querySelector('.error');button.disabled=true;errorBox.textContent='';message.textContent='Please wait…';
  const email=form.elements.namedItem('email').value.trim();
  try{
   if(signup){
    const name=form.elements.namedItem('name').value.trim();if(!name)throw Error('Enter your name.');
    const result=await api.auth.signUp({email,password:form.elements.namedItem('password').value,options:{data:{display_name:name,...signupDeclarations(form)},emailRedirectTo:studentConfig.siteURL+'/'}});if(result.error)throw result.error;
    form.elements.namedItem('password').value='';
    message.textContent='Check your email to confirm your account. Then return to this admin page and sign in. Admin access must be approved separately. If you already have an account, use Sign in or Forgot password.';
    if(result.data?.session)message.textContent='Your account is signed in. Admin access must still be approved. Return to Sign in after access is enabled.';
   }else if(forgot){
    const {error}=await api.auth.resetPasswordForEmail(email,{redirectTo:studentConfig.siteURL+'/'});if(error)throw error;
    message.textContent='If an account can receive email at this address, a reset link is on its way. Check your inbox and spam folder.';
   }else{
    const {error}=await api.auth.signInWithPassword({email,password:form.elements.namedItem('password').value});if(error)throw error;
    onSignedIn();
   }
  }catch(error){message.textContent='';errorBox.textContent=error.status===429?'Too many attempts. Please wait before trying again.':/invalid login/i.test(error.message)?'Email or password is incorrect. Use Create account if you have not registered yet, or Forgot password to reset it.':error.message||'Could not connect. Please try again.';
  }finally{button.disabled=false;}
 };
}
