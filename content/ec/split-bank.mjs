import {topics,papers,questions,drills,interview} from '../../DRDO-Preparation-Website/dist/data.js';
import {examArchive} from '../../DRDO-Preparation-Website/dist/exam-archive.js';
import {examSeries} from '../../DRDO-Preparation-Website/dist/exam-series-data.js';
import {mkdirSync,writeFileSync} from 'node:fs';
const root=new URL('../../DRDO-Preparation-Website/dist/',import.meta.url);
mkdirSync(new URL('ec-bank/',root),{recursive:true});
const paperId=q=>q.paperId||q.exam+'-'+q.ref.match(/\b(20\d{2})\b/)?.[1]+(q.ref.match(/(?:Set|Session)\s*(\d)/i)?'-'+q.ref.match(/(?:Set|Session)\s*(\d)/i)[1]:'');
const groups=Map.groupBy(questions,paperId),catalog=[];
for(const [id,qs]of groups){catalog.push({id,exam:qs[0].exam,count:qs.length,resolvedCount:qs.filter(q=>!q.unresolved).length,ids:qs.map(q=>q.id)});writeFileSync(new URL('ec-bank/'+id+'.json',root),JSON.stringify(qs));}
writeFileSync(new URL('ec-bank/practice.json',root),JSON.stringify(drills));
for(const [exam,tests]of Object.entries(examSeries))writeFileSync(new URL('ec-bank/tests-'+exam+'.json',root),JSON.stringify(tests));
const metadata=items=>items.map(({items,...test})=>({...test,questionCount:items?.length||0}));
const core={topics,papers,interview,catalog,practiceIds:drills.map(q=>q.id),archive:Object.fromEntries(Object.entries(examArchive).map(([exam,tests])=>[exam,metadata(tests)])),tests:Object.fromEntries(Object.entries(examSeries).map(([exam,tests])=>[exam,metadata(tests)]))};
writeFileSync(new URL('ec-bank-index.js',root),'export const ecCore = '+JSON.stringify(core)+';\n');
console.log(`Wrote ${questions.length} unchanged questions in ${groups.size} paper groups, ${drills.length} practice records and ${Object.values(examSeries).flat().length} tests`);
