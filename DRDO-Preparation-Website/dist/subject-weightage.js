import {context} from './desk-profile.js?v=20261218-auth1';
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let bank;
async function read(){
 if(!bank)bank=fetch('./subject-weightage.json?v=1').then(r=>{if(!r.ok)throw Error('Weightage could not load. Please try again.');return r.json();}).catch(error=>{bank=null;throw error;});
 return bank;
}
const pct=n=>n.toFixed(1)+'%';
export async function showWeightage(trigger){
 const data=await read(),branch=context()?.branch||'ec',exams=data.branches[branch];
 if(!exams)throw Error('Weightage is not available for this branch.');
 document.querySelector('#subject-weightage')?.remove();
 if(!document.querySelector('#weightage-css')){
  const css=document.createElement('link');css.id='weightage-css';css.rel='stylesheet';css.href='./subject-weightage.css';document.head.append(css);
 }
 const dialog=document.createElement('dialog');dialog.id='subject-weightage';dialog.setAttribute('aria-labelledby','weightage-title');
 dialog.innerHTML='<header><div><p class="eyebrow">GATE '+(branch==='ec'?'ECE':branch.toUpperCase())+'</p><h2 id="weightage-title">Approximate subject weightage</h2></div><button type="button" class="btn secondary" data-weightage-close aria-label="Close subject weightage">✕</button></header><label class="field">Exam<select aria-label="Weightage exam">'+Object.keys(exams).map(exam=>'<option value="'+exam+'">'+exam.toUpperCase()+'</option>').join('')+'</select></label><div data-weightage-body></div>';
 const draw=()=>{
  const exam=dialog.querySelector('select').value,info=exams[exam];
  dialog.querySelector('[data-weightage-body]').innerHTML='<p class="weightage-note">'+e(info.note)+'</p>'+
   (exam==='gate'?'<p class="meta">Official GATE pattern reference (2026) · GA 15 marks, Engineering Mathematics 13 marks and subject questions 72 marks. <a href="https://gate2026.iitg.ac.in/question-paper-pattern.html" target="_blank" rel="noopener">Official pattern ↗</a></p>':'')+
   '<p>Based on '+info.papers.length+' '+(info.papers.length===1?'paper':'papers')+' · Percentage of '+e(info.unit)+'.</p>'+
   '<table><caption class="sr-only">Historical subject distribution</caption><thead><tr><th scope="col">Subject</th><th scope="col">Average</th><th scope="col">Observed range</th></tr></thead><tbody>'+info.rows.map(r=>'<tr><th scope="row">'+e(r.subject)+'<progress max="100" value="'+r.average+'" aria-label="'+e(r.subject)+' average share">'+pct(r.average)+'</progress></th><td>'+pct(r.average)+'</td><td>'+pct(r.min)+'–'+pct(r.max)+'</td></tr>').join('')+'</tbody></table>'+
   '<p class="meta">Subject weightage varies by year. '+e(data.method)+'</p>'+
   '<details><summary>Papers used for this estimate</summary><ul>'+info.papers.map(p=>'<li><a href="'+e(p.source)+'" target="_blank" rel="noopener">'+e(p.title)+'</a> · '+p.questionCount+' questions</li>').join('')+'</ul></details>';
 };
 const close=()=>dialog.close();
 dialog.querySelector('select').addEventListener('change',draw);
 dialog.querySelector('[data-weightage-close]').addEventListener('click',close);
 dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close();}});
 const onRoute=()=>close();window.addEventListener('hashchange',onRoute);
 dialog.addEventListener('close',()=>{window.removeEventListener('hashchange',onRoute);dialog.remove();if(trigger?.isConnected)trigger.focus();});
 document.body.append(dialog);draw();dialog.showModal();
}
