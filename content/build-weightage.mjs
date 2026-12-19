import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {ecCore} from '../DRDO-Preparation-Website/dist/ec-bank-index.js';
import {subjects as meSubjects} from '../DRDO-Preparation-Website/dist/me-content.js';
import {meIsroPyqs} from '../DRDO-Preparation-Website/dist/me-isro-pyqs.js';
import {csBankPapers} from '../DRDO-Preparation-Website/dist/cs-bank-index.js';
import {isroCSBankPapers} from '../DRDO-Preparation-Website/dist/isro-cs-bank-index.js';
const dir=new URL('../DRDO-Preparation-Website/dist/',import.meta.url);
const read=p=>JSON.parse(readFileSync(new URL(p,dir)));
const ecNames=Object.fromEntries(ecCore.topics.map(t=>[t.id,t.name]));
const meNames=Object.fromEntries(meSubjects.map(t=>[t.id,t.name]));
const data={method:'Each paper contributes equally to the average. Ranges show the lowest and highest shares across the listed papers. Subject tags are approximate study classifications; cross-topic questions may be grouped differently elsewhere.',branches:{}};
function summarize(papers,unit,note){
 const names=[...new Set(papers.flatMap(p=>p.questions.map(q=>q.subject)))];
 const rows=names.map(subject=>{
  const values=papers.map(p=>{
   const total=p.questions.reduce((n,q)=>n+q.weight,0);
   return 100*p.questions.filter(q=>q.subject===subject).reduce((n,q)=>n+q.weight,0)/total;
  });
  return {subject,average:values.reduce((n,x)=>n+x,0)/values.length,min:Math.min(...values),max:Math.max(...values)};
 }).sort((a,b)=>b.average-a.average);
 return {unit,note,rows,papers:papers.map(({questions,...p})=>({...p,questionCount:questions.length,total:questions.reduce((n,q)=>n+q.weight,0)}))};
}
function local(file){return new URL(file,'https://www.gateblitzz.com/').href}
data.branches.ec={gate:summarize(ecCore.catalog.filter(p=>p.exam==='gate'&&+p.id.split('-')[1]>=2021).map(p=>{
 const q=read('ec-bank/'+p.id+'.json'),t=read('ec-bank/tests-gate.json').find(t=>t.id===p.id);
 return {id:p.id,title:p.id.toUpperCase().replace('GATE-','GATE EC '),source:q[0].file.startsWith('https:')?q[0].file:local('papers/'+q[0].file),questions:q.map(x=>({subject:Number(x.id.split('-').at(-1))<=10?'General Aptitude':x.topic==='apt'?'Other / unclassified':ecNames[x.topic]||'Other / unclassified',weight:t.items[Number(x.id.split('-').at(-1))-1].marks}))};
}),'marks','Recent GATE papers, normalised to a 100-mark paper. These are historical subject estimates.'),
 isro:summarize(['isro-2020','isro-2024-a','isro-2025'].map(id=>{
 const qs=read('ec-bank/'+id+'.json').filter(q=>q.number<=80);
 return {id,title:id.toUpperCase().replace('ISRO-','ISRO EC '),source:qs[0].file.startsWith('https:')?qs[0].file:local('papers/'+qs[0].file),questions:qs.map(q=>({subject:ecNames[q.topic]||'Other / unclassified',weight:1}))};
 }),'technical questions','Technical section only. Aptitude is excluded so papers with different aptitude formats remain comparable.'),
 drdo:summarize([{id:'drdo-2008-2',title:'DRDO Electronics · 2008 archived memory-based sample',source:local('papers/'+read('ec-bank/drdo-2008-2.json')[0].file),questions:read('ec-bank/drdo-2008-2.json').map(q=>({subject:ecNames[q.topic]||'Other / unclassified',weight:1}))}],'sample questions','Limited evidence: one archived memory-based sample. This sample has limited predictive value for other recruitments.')
};
data.branches.me={
 gate:summarize(readdirSync(new URL('me-gate-bank/',dir)).filter(f=>+f.split('-')[2].slice(0,4)>=2021).map(f=>{
 const qs=read('me-gate-bank/'+f);return {id:f.replace('.json',''),title:f.replace('.json','').replace('me-gate-','GATE ME '),source:local('papers/'+qs[0].file),questions:qs.map(q=>({subject:q.number<=10?'General Aptitude':q.topic==='me-apt'?'Other / unclassified':meNames[q.topic]||'Other / unclassified',weight:q.marks??(q.number<=5||q.number>=11&&q.number<=35?1:2)}))};
 }),'marks','Recent GATE papers, normalised to a 100-mark paper. These are historical subject estimates.'),
 isro:summarize([{id:'me-isro-2025',title:'ISRO ME · 2025 · Set A',source:local('papers/'+meIsroPyqs[0].file),questions:meIsroPyqs.filter(q=>q.number<=80).map(q=>({subject:meNames[q.topic]||'Other / unclassified',weight:1}))}],'technical questions','One available technical paper. A single-paper estimate has limited predictive value; aptitude is excluded.')
};
data.branches.cs={};
for(const [exam,papers]of [['gate',csBankPapers.filter(p=>p.year>=2021)],['isro',isroCSBankPapers]]){
 data.branches.cs[exam]=summarize(papers.map(p=>{
 const qs=read(p.data.replace(/^\.\//,'')).filter(q=>exam==='gate'||q.number<=80);
 return {id:p.id,title:(exam==='gate'?'GATE CS · ':'')+p.title,source:local(p.path),questions:qs.map(q=>({subject:exam==='gate'&&q.section==='GA'?'General Aptitude':exam==='gate'&&q.topic==='General Aptitude'?'Other / unclassified':({'Databases':'Database Management Systems','Data Structures':'Programming and Data Structures','Programming':'Programming and Data Structures','Computer Organization':'Computer Organization and Architecture','Machine Learning':'Artificial Intelligence'}[q.topic]||q.topic||'Other / unclassified'),weight:exam==='gate'?q.marks:1}))};
 }),exam==='gate'?'marks':'technical questions',exam==='gate'?'Recent GATE papers, normalised to a 100-mark paper. These are historical subject estimates.':'Technical section only. Officially excluded questions still appear in the topic distribution because this describes paper coverage, not scoring.');
}
writeFileSync(new URL('subject-weightage.json',dir),JSON.stringify(data));
console.log(Object.fromEntries(Object.entries(data.branches).map(([b,exams])=>[b,Object.fromEntries(Object.entries(exams).map(([e,x])=>[e,{papers:x.papers.length,total:x.rows.reduce((n,r)=>n+r.average,0)}]))])));
