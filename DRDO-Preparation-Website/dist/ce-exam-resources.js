import {civilAdditionalPractice} from './ce-additional-practice.js?v=ce2';
const sources={
 isroPaper:'https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2025_June/Civil-2023_merge.pdf',
 isroKey:'https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2024_February/Civil.pdf',
 isroArchive:'https://www.isro.gov.in/ICRB_Recruitment10.html',
 rac:'https://rac.gov.in/',rac2025:'https://rac.gov.in/download/advt_156_v3.pdf'
};
function set(exam,n){
 const questions=Array.from({length:30},(_,i)=>civilAdditionalPractice[i*10+n]);
 return {id:'ce-original-'+exam+'-'+(n+1),title:exam.toUpperCase()+' Civil preparation · Original practice '+(n+1),minutes:45,questionCount:30,manual:false,
 notice:'Authored practice, not a previous-year paper. This set awards 1 mark per correct MCQ, deducts 1/3 for an incorrect MCQ and gives 0 for blanks. Check the current official notice for real exam rules.',
 items:questions.map((q,i)=>({number:i+1,kind:'MCQ',key:'ABCD'[q.key],marks:1,penalty:1/3,prompt:q.prompt,choices:q.choices,why:q.why}))};
}
export const civilOriginalTests=Object.fromEntries(['gate','isro','drdo'].map(exam=>[exam,Array.from({length:3},(_,n)=>set(exam,n+(exam==='isro'?3:exam==='drdo'?6:0)))]));
export function renderCivilResources(exam,e){
 const a=(url,label)=>'<a class="btn secondary" target="_blank" rel="noopener" href="'+e(url)+'">'+e(label)+'</a>';
 if(exam==='isro')return '<section class="heading"><h1>ISRO Civil papers and preparation</h1><p class="sub">Use the official paper and final answer key, then practise Civil calculations with authored test sets.</p></section><section class="card"><h2>Scientist/Engineer SC · Civil · 2023 recruitment paper</h2><p>The official ISRO archive supplies this paper and the revised final key for the test held on 7 January 2024. The links open ISRO’s original documents.</p><div class="actions">'+a(sources.isroPaper,'Open official Civil paper')+a(sources.isroKey,'Open revised final answer key')+a(sources.isroArchive,'Official recruitment archive')+'</div><p class="meta">The complete paper is available from the official source. It is not represented as a completed onsite worked-solution bank here.</p></section><section class="card section"><h2>Additional ISRO-oriented Civil practice</h2><p>Three original 30-question calculation sets, each covering all 30 authored calculation templates across 10 subjects. These are practice variants, not official ISRO papers.</p><a class="btn" href="#isro-tests">Open original practice test series</a></section>';
 return '<section class="heading"><h1>DRDO Civil preparation</h1><p class="sub">Civil subject practice, GATE preparation and interview revision, with official recruitment references.</p></section><section class="card"><h2>Check the recruitment route</h2><p>RAC’s 2025 Advertisement 156 describes selection using GATE scores and an interview. This statement refers to that advertisement; consult the current notice for your post and year.</p><div class="actions">'+a(sources.rac2025,'Read RAC Advertisement 156 (2025)')+a(sources.rac,'Current RAC notices')+'</div><p class="notice">No verified separate DRDO Civil past paper has been supplied for this collection. The tests below are clearly labelled original practice and are not presented as official papers.</p></section><section class="card section"><h2>Civil technical practice</h2><div class="actions"><a class="btn" href="#drdo-tests">Original DRDO preparation tests</a><a class="btn secondary" href="#gate">GATE Civil worked papers</a><a class="btn secondary" href="#interview">Interview practice</a><a class="btn secondary" href="#aptitude">Shared aptitude practice</a></div></section>';
}
