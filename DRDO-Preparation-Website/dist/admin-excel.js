// Keep the large spreadsheet library off the admin login and normal routes.
let pending;
export function loadExcelReader(){
 if(globalThis.XLSX)return Promise.resolve(globalThis.XLSX);
 if(!pending)pending=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src='./vendor/xlsx/xlsx.full.min.js';script.async=true;
  script.onload=()=>{if(globalThis.XLSX)resolve(globalThis.XLSX);else{script.remove();reject(Error('Excel reader could not load. Try again or use CSV.'));}};
  script.onerror=()=>{script.remove();reject(Error('Excel reader could not load. Check your connection and retry, or use CSV.'));};
  document.head.append(script);
 }).catch(error=>{pending=null;throw error;});
 return pending;
}
