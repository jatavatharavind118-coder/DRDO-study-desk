export const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const date=value=>value?new Date(value).toLocaleString():'—';
export const branch=value=>({ec:'ECE',me:'ME',cs:'CS',ce:'Civil',all:'All branches'}[value]||value);
export const pill=(text,active=true)=>`<span class="pill${active?'':' neutral'}">${esc(text)}</span>`;
export const options=(items,value)=>items.map(([v,label])=>`<option value="${esc(v)}"${v===value?' selected':''}>${esc(label)}</option>`).join('');
export const localDate=value=>{if(!value)return '';const d=new Date(value);return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,16);};
export const isoDate=value=>value?new Date(value).toISOString():null;
export function contentPayload(form,record={}){const v=Object.fromEntries(new FormData(form));const choices=v.kind==='question'?v.choices.split('\n').map(s=>s.trim()).filter(Boolean):[];if(v.kind==='question'&&(choices.length<2||choices.length>6||!Number.isInteger(Number(v.correct_index))||Number(v.correct_index)<1||Number(v.correct_index)>choices.length))throw Error('Questions need 2–6 choices and a valid correct choice number.');return {...v,id:record.id||null,version:record.version||0,choices,correct_index:v.kind==='question'?Number(v.correct_index)-1:null};}
