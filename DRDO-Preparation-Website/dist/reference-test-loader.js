const pending=new Map(),pages=new Map(),seen=new WeakSet();
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function pack(path){
 if(!pending.has(path))pending.set(path,fetch(path).then(async r=>{
  if(!r.ok)throw Error('Question artwork could not load. Please retry.');
  const bytes=await r.arrayBuffer(),head=new Uint8Array(bytes);
  const text=head[0]===31&&head[1]===139?await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text():new TextDecoder().decode(bytes);
  const value=JSON.parse(text);
  if(!Object.values(value).every(svg=>typeof svg==='string'&&svg.startsWith('<svg')))throw Error('Incomplete question artwork.');
  pages.set(path,value);return value;
 }).catch(error=>{pending.delete(path);throw error;}));
 return pending.get(path);
}
function image(region,svg){
 const full='<svg xmlns="http://www.w3.org/2000/svg" width="'+region.width+'" height="'+region.height+'" viewBox="'+[region.left,region.top,region.width,region.height].join(' ')+'">'+svg+'</svg>';
 return '<div class="td-art"><img src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(full)+'" alt="Original paper question, page '+region.page+'" loading="lazy"></div>';
}
function artwork(regions){
 return regions.map(region=>pages.has(region.pack)?image(region,pages.get(region.pack)[region.page]):
 '<div class="td-art" data-reference-region="'+e(JSON.stringify(region))+'" role="status">Loading original question…</div>').join('');
}
export async function loadReferenceTest(test){
 const r=await fetch('./reference-bank/'+test.id+'.json?v=1');
 if(!r.ok)throw Error('The paper could not load. Please retry.');
 const data=await r.json();
 if(data.id!==test.id||data.minutes!==test.minutes||data.items.length!==test.questionCount||data.items.some((q,i)=>q.number!==i+1||!q.why||!q.regions?.length))throw Error('Paper metadata is incomplete.');
 const regions=data.items[0].regions;
 await Promise.all([...new Set(regions.map(r=>r.pack))].map(pack));
 test.items=data.items.map(item=>({...item,art:()=>artwork(item.regions)}));
}
let observer;
async function hydrate(node){
 if(!node.isConnected)return;
 const region=JSON.parse(node.dataset.referenceRegion);
 try{
  const value=await pack(region.pack);if(!value[region.page])throw Error('Source page missing.');
  if(node.isConnected)node.outerHTML=image(region,value[region.page]);
 }catch(error){
  if(!node.isConnected)return;
  node.textContent=error.message+' ';
  const retry=document.createElement('button');retry.type='button';retry.className='btn secondary';retry.textContent='Retry artwork';retry.onclick=()=>hydrate(node);node.append(retry);
 }
}
export function hydrateReferences(main){
 if(typeof IntersectionObserver!=='undefined'){
  observer??=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){observer.unobserve(entry.target);hydrate(entry.target);}},{rootMargin:'250px'});
 }
 for(const node of main.querySelectorAll('[data-reference-region]')){
  if(seen.has(node))continue;seen.add(node);
  if(observer)observer.observe(node);else hydrate(node);
 }
}
