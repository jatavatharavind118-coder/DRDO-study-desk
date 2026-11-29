import fs from 'node:fs';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const directory=path.join(root,'scripts/native-assets');
const allowed=path.join(root,'dist/native-figures')+path.sep;
let count=0;
for(const file of fs.readdirSync(directory).filter(x=>x.endsWith('.tar.gz')).sort()){
 const tar=gunzipSync(fs.readFileSync(path.join(directory,file)));
 for(let offset=0;offset+512<=tar.length;){
  const header=tar.subarray(offset,offset+512);if(header.every(x=>!x))break;
  const field=(at,n)=>header.subarray(at,at+n).toString('utf8').replace(/\0.*$/s,'').trim();
  const name=field(0,100),prefix=field(345,155),type=field(156,1),size=parseInt(field(124,12)||'0',8);
  const target=path.resolve(root,prefix?prefix+'/'+name:name);
  if(!target.startsWith(allowed)||!target.endsWith('.svg')||!['','0'].includes(type)||!Number.isSafeInteger(size)||size<0||offset+512+size>tar.length)throw Error('Invalid native diagram archive');
  const content=tar.subarray(offset+512,offset+512+size);if(/<script|onload=|onerror=/i.test(content.toString('utf8')))throw Error('Unexpected active SVG content');
  fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,content);count++;offset+=512+Math.ceil(size/512)*512;
 }
}
for(const entry of JSON.parse(fs.readFileSync(path.join(directory,'manifest.json'),'utf8'))){
 const target=path.resolve(root,entry.path);if(!target.startsWith(allowed)||createHash('sha256').update(fs.readFileSync(target)).digest('hex')!==entry.sha256)throw Error('Native diagram integrity check failed');
}
console.log(`Prepared ${count} diagram-only source crops, verified byte-for-byte.`);
