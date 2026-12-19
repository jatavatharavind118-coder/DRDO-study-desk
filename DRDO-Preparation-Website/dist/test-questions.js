// Keys use section numbering in older EC papers, but bank IDs use absolute position.
export async function prepareQuestions(test,mechanical,bank,loadEC){
 if(test.reference||!test.paper||test.manual||test.items[0]?.nativeQuestion)return;
 if(/^gate-2014-[234]$/.test(test.id)){
  const r=await fetch('./ec-bank/'+test.id+'.bin');
  if(!r.ok)throw Error('Question artwork unavailable. Please retry.');
  const {pages,regions}=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
  if(regions.length!==test.items.length||regions.some(([n])=>!pages[n]))throw Error('Incomplete paper');
  test.items=test.items.map((item,i)=>({...item,art:()=>{
   const [n,y,h]=regions[i];
   const svg='<svg xmlns="http://www.w3.org/2000/svg" width="520" height="'+h+'" viewBox="40 '+y+' 520 '+h+'">'+pages[n]+'</svg>';
   return '<div class="td-art"><img style="background:white" alt="Original question '+item.number+'" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)+'"></div>';
  }}));return;
 }
 const isro=test.id.includes('isro');
 const rows=mechanical?bank.filter(q=>q.paperId===test.id):await loadEC(test.id==='isro-2025-a'?'isro-2025':test.id);
 const byNumber=new Map(rows.map(q=>[mechanical?q.number:Number(q.id.split('-').at(-1)),q]));
 test.items=test.items.map((item,i)=>{
  const q=byNumber.get(isro?item.number:i+1);
  if(!q?.prompt||q.response?.type!==item.kind)throw Error('Question and scoring records do not match. Please retry.');
  return {...item,prompt:q.prompt,choices:q.response.choices,why:q.steps?.join('\n\n'),...(mechanical?{nativeQuestion:q}:{ecQuestion:q})};
 });
}
