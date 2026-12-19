const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n.toFixed(2));
export function testSummary(rows,{started,submitted,deadline,until,flagged={},expired=false}={}){
 const end=deadline??until;
 const elapsed=Number.isFinite(started)&&Number.isFinite(submitted)?Math.max(0,Math.min(submitted,end??submitted)-started):null;
 const answered=r=>Array.isArray(r.answer)?r.answer.some(v=>String(v).trim()):String(r.answer??'').trim()!=='';
 const possible=rows.reduce((n,r)=>n+r.possible,0),score=rows.reduce((n,r)=>n+r.score,0);
 const counts={correct:0,incorrect:0,unanswered:0,excluded:0,dependent:0};
 for(const r of rows){if(r.status==='unverified'||r.status==='Review needed')counts.excluded++;else if(!answered(r)&&!['awarded','Awarded'].includes(r.status))counts.unanswered++;else if(['correct','awarded','Correct','Awarded'].includes(r.status))counts.correct++;else if(['dependent','Linked prerequisite not correct'].includes(r.status))counts.dependent++;else counts.incorrect++;}
 const lost=-rows.reduce((n,r)=>n+Math.min(0,r.score),0),marked=Object.values(flagged).filter(Boolean).length;
 const groups=[...new Set(rows.map(r=>r.section||'Paper'))].map(section=>{const r=rows.filter(x=>(x.section||'Paper')===section);return {section,score:r.reduce((n,x)=>n+x.score,0),possible:r.reduce((n,x)=>n+x.possible,0)};});
 return {score:fmt(score),possible,percentage:possible?fmt(score/possible*100):null,counts,lost:fmt(lost),marked,elapsed,groups,expired};
}
export function summaryHTML(s){
 const clock=s.elapsed==null?'Not recorded for this earlier attempt':Math.floor(s.elapsed/60000)+' min '+Math.floor(s.elapsed/1000)%60+' sec';
 return '<section class="card test-summary"><h2>Test summary</h2>'+(s.note?'<p>'+e(s.note)+'</p>':'')+'<p class="cs-score"><strong>'+s.score+' / '+s.possible+' marks</strong>'+(s.percentage==null?'':' · '+s.percentage+'%')+'</p><p>'+s.counts.correct+' correct or awarded · '+s.counts.incorrect+' incorrect · '+s.counts.unanswered+' unanswered'+(s.counts.dependent?' · '+s.counts.dependent+' linked answers not credited':'')+(s.counts.excluded?' · '+s.counts.excluded+' excluded':'')+'</p><p>Negative marking · '+s.lost+' marks lost</p><p>Time taken · '+clock+(s.expired?' · Submitted when time expired':'')+'</p><p>'+s.marked+' marked for review</p>'+(s.counts.excluded?'<p>Excluded questions do not contribute to the score or maximum marks.</p>':'')+(s.groups.length>1?'<ul>'+s.groups.map(g=>'<li>'+e(g.section)+' · '+fmt(g.score)+' / '+g.possible+' marks</li>').join('')+'</ul>':'')+'</section>';
}
