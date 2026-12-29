"""Preserve supplied CE PDFs; record validated sessions and embedded source keys."""
import json,hashlib,re,shutil
from pathlib import Path
import pymupdf as fitz
fitz.TOOLS.mupdf_display_errors(False);fitz.TOOLS.mupdf_display_warnings(False)
root=Path(__file__).resolve().parents[1]/'dist';source=Path('/Users/aravind/Downloads/CE')
out=root/'papers'/'civil';out.mkdir(parents=True,exist_ok=True)
# Page ranges refer to the original PDF (one based, inclusive). No source is rewritten.
specs=[('CE2014.pdf',2014,[(1,1,21),(2,22,40)]),('CE2015.pdf',2015,[(1,1,27),(2,28,48)]),('CE2016.pdf',2016,[(1,1,19),(2,20,39)]),*[(f'CE2-{y}.pdf',y,[(2,1,None)]) for y in range(2017,2024)],('CE12024.pdf',2024,[(1,1,None)]),('CE22024.pdf',2024,[(2,1,None)]),('CE12025.pdf',2025,[(1,1,None)]),('CE22025.pdf',2025,[(2,1,None)])]
files=[];papers=[]
for name,year,sessions in specs:
 raw=(source/name).read_bytes();assert raw.startswith(b'%PDF') and b'%%EOF' in raw[-2048:],name
 d=fitz.open(source/name)
 # Force every page to parse; fail rather than silently publish corrupt originals.
 for p in d:p.get_displaylist()
 shutil.copyfile(source/name,out/name)
 files.append(dict(file=name,bytes=len(raw),sha256=hashlib.sha256(raw).hexdigest(),pages=len(d)))
 for session,start,end in sessions:
  end=end or len(d);p=dict(id=f'ce-gate-{year}-{session}',year=year,session=session,title=f'GATE CE {year} · Session {session}',file='civil/'+name,startPage=start,endPage=end,pages=len(d),questionCount=65,minutes=180,keys=[],keyPages=[])
  # These source tables have an explicit number, type, section, key and marks.
  # 2014/2015 layouts and scanned papers remain manual until independently checked.
  key_pages=([18,19] if session==1 else [38,39]) if year==2016 else [26,27] if year==2017 else [16,17,18] if year==2018 else [18,19] if year==2020 else []
  for page in key_pages:
   text=d[page-1].get_text()
   text=text.replace('\u00a0',' ').replace('‐','-').replace('−','-')
   # Column-major line breaks are normalized only in extracted metadata, never in PDFs.
   text=re.sub(r'\s+',' ',text)
   pattern=r'(?<!\d)(\d{1,2})\s+'+(r'8\s+' if year==2020 else '')+r'(MCQ|NAT|MSQ)\s+(GA|CE(?:-[12])?)\s+(.+?)\s+([12])(?=\s+\d{1,2}\s+(?:8\s+)?(?:MCQ|NAT|MSQ)|\s+(?:Copyright|GATE 2020|Q\.|$)|$)'
   for m in re.finditer(pattern,text):
    number,kind,section,key,marks=m.groups();number=int(number);marks=int(marks)
    if section=='GA':number=number
    elif year!=2017:number+=10
    key=key.strip();raw_key=key
    if re.fullmatch(r'MTA|Mark[s]? to all',key,re.I):key='MTA'
    elif kind=='MCQ' and re.fullmatch(r'[ABCD](?:\s+or\s+[ABCD])*',key):key='|'.join(re.findall('[ABCD]',key))
    elif kind=='NAT':
     # Reject ambiguous tables rather than guessing a number/range.
     ranges=re.findall(r'(-?\d+(?:\.\d+)?)\s*(?:to|:)\s*(-?\d+(?:\.\d+)?)',key)
     if ranges:key='|'.join(a+':'+b for a,b in ranges)
     elif re.fullmatch(r'-?\d+(?:\.\d+)?',key):key=key+':'+key
     else:continue
    else:continue
    p['keys'].append(dict(number=number,kind=kind,key=key,marks=marks,section='GA' if section=='GA' else 'CE',sourcePage=page,sourceKey=raw_key))
  p['keys'].sort(key=lambda q:q['number'])
  if len(p['keys'])==65 and [q['number'] for q in p['keys']]==list(range(1,66)) and sum(q['marks'] for q in p['keys'])==100:
   p['keyPages']=key_pages
  else:
   if key_pages:print(p['id'],'incomplete key extraction',len(p['keys']),[n for n in range(1,66) if n not in [q['number'] for q in p['keys']]])
   p['keys']=[]
  p['scoring']='source-key' if p['keys'] else 'manual'
  p['numbering']='Technical 1–55, then GA 56–65' if year==2017 else 'GA 1–10, then CE 1–55 (answer sheet positions 11–65)'
  papers.append(p)
manifest=dict(version=1,branch='ce',files=files,papers=sorted(papers,key=lambda p:(-p['year'],p['session'])),notice='Original supplied PDFs. Automatic marking is available only for fully validated embedded keys. Other papers use saved answers and manual review; no answer key or solution is invented.')
(root/'ce-bank.json').write_text(json.dumps(manifest,ensure_ascii=False,separators=(',',':'))+'\n')
print(json.dumps(dict(files=len(files),sessions=len(papers),scored=[p['id'] for p in papers if p['keys']],bytes=sum(p['bytes'] for p in files)),indent=2))
