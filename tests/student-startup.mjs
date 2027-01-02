import assert from 'node:assert/strict';
import {mkdtemp,writeFile,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
const dir=await mkdtemp(join(tmpdir(),'gateblitzz-startup-'));
const preloads=[];
globalThis.startupTrace=[];globalThis.studentReady=false;globalThis.branchReady=false;
const mark=name=>startupTrace.push(name);
globalThis.document={createElement:()=>({}),head:{append(link){assert.equal(link.rel,'modulepreload');assert.ok(branchReady,'Preload before branch assignment');preloads.push(link.href);}},body:{classList:{remove(){}}},querySelector:()=>({textContent:''})};globalThis.location={hash:'#dashboard'};
try{
 const modules={
 'student-auth.js':`export async function initializeStudentAuth(){await Promise.resolve();startupTrace.push('auth');studentReady=true;}export const getStudent=()=>studentReady?{id:'qa'}:null;export const isPasswordRecovery=()=>false;export function renderStudentAuth(){}export const escapeStudentText=s=>s;`,
 'desk-profile.js':`export function refreshDesk(){if(!studentReady)throw Error('Auth missing');startupTrace.push('profile');branchReady=true;}export const context=()=>branchReady?{branch:'cs',profile:'student:qa'}:null;export const readProfiles=()=>[{id:'student:qa'}];export const readBrowserProfiles=()=>[];export function selectDesk(){startupTrace.push('select');}export function leaveDesk(){}`,
 'student-branch.js':`export async function loadStudentBranch(){startupTrace.push('assignment');return {branch:'cs',locked:true};}export function chooseStudentBranch(){}export const studentBranchNames={cs:'CSE'};`,
 'student-sync.js':`export async function prepareStudentProgress(){if(!branchReady)throw Error('Branch missing');startupTrace.push('progress');}export function mountStudentSync(){startupTrace.push('mounted');}export function importBrowserProgress(){}`,
 'cs-app.js':`if(!branchReady)throw Error('CS modules loaded before branch');startupTrace.push('cs');`,
 'desk-layout.js':`if(!branchReady)throw Error('Curriculum loaded before branch');startupTrace.push('layout');export function setupMobileNavigation(){startupTrace.push('navigation');}`
 };
 await writeFile(join(dir,'package.json'),' {"type":"module"} ');
 for(const [name,content]of Object.entries(modules))await writeFile(join(dir,name),content);
 await writeFile(join(dir,'boot.js'),await readFile(new URL('../DRDO-Preparation-Website/dist/boot.js',import.meta.url),'utf8'));
 await import(pathToFileURL(join(dir,'boot.js')).href);
 for(let i=0;i<100&&!startupTrace.includes('mounted');i++)await new Promise(r=>setTimeout(r,5));
 assert.ok(preloads.includes('./cs-app.js?v=blank-attempt1'));assert.ok(!preloads.some(path=>/me-content|ec-data|ce-data/.test(path)));
 assert.deepEqual(startupTrace,['auth','profile','assignment','select','progress','cs','layout','navigation','mounted']);
 console.log('PASS account and branch restore before curriculum evaluation, progress hydration before app loading');
}finally{await rm(dir,{recursive:true,force:true});}
