// Rebuild lossless per-paper data from the preserved original question module.
import {nativeGateQuestions as questions,nativeGatePapers as papers} from '../../DRDO-Preparation-Website/dist/me-native-gate.js';
import {mkdirSync,writeFileSync} from 'node:fs';
const root=new URL('../../DRDO-Preparation-Website/dist/',import.meta.url);
mkdirSync(new URL('me-gate-bank/',root),{recursive:true});
const index=papers.map(p=>({...p,questionIds:questions.filter(q=>q.paperId===p.id).map(q=>q.id)}));
writeFileSync(new URL('me-gate-index.js',root),'export const nativeGatePapers = '+JSON.stringify(index)+';\n');
for(const paper of papers)writeFileSync(new URL('me-gate-bank/'+paper.id+'.json',root),JSON.stringify(questions.filter(q=>q.paperId===paper.id)));
console.log(`Wrote ${papers.length} paper chunks preserving ${questions.length} complete question records`);
