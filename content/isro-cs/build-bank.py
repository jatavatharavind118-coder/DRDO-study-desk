import fitz,re,json,gzip
from pathlib import Path
repo=Path(__file__).resolve().parents[2];root=repo/'DRDO-Preparation-Website/dist';out=repo/'tmp/pdfs/isro';out.mkdir(parents=True,exist_ok=True)
(root/'isro-cs-bank').mkdir(exist_ok=True);(root/'isro-cs-source-pages').mkdir(exist_ok=True)
for year in [2023,2025]:
 d=fitz.open(root/f'papers/isro-cs/ISRO_CS_{year}.pdf');anchors=[];expected=1
 for pi,p in enumerate(d):
  if year==2025 and pi<2:continue
  for w in sorted(p.get_text('words'),key=lambda w:(w[1],w[0])):
   if 300<w[0]<312 and 145<w[1]<790 and w[4]==str(expected)+'.':
    anchors.append(dict(number=expected,page=pi+1,top=w[1]-4));expected+=1
 assert expected==96,(year,expected)
 for a in anchors:
  if (year,a['number'])==(2023,41):a['top']=383
  if (year,a['number'])==(2025,56):a['top']=169
 kd=fitz.open(root/f'papers/isro-cs/ISRO_CS_{year}_final_key.pdf');keys={}
 for pi,p in enumerate(kd):
  rows=[]
  for w in p.get_text('words'):
   m=re.fullmatch(r'(\d{1,2})(?:\(\*\))?\.',w[4])
   if m and 45<w[0]<115 and w[1]>165:rows.append((int(m[1]),w[1]))
  rows.sort(key=lambda x:x[1])
  for i,(n,top)in enumerate(rows):
   if n in keys:continue
   text=p.get_text(clip=fitz.Rect(115,top-1,195,rows[i+1][1]-1 if i+1<len(rows) else 810),sort=True)
   if 'Excluded' in text:answers=None
   else:
    match=re.search(r'\(([^)]+)\)',text);assert match,(year,n,text);answers=[x.upper() for x in re.findall(r'\b[a-d]\b',match[1])];assert answers,(year,n,text)
   keys[n]={'answers':answers,'page':pi+1,'text':text.strip()}
 assert len(keys)==95,(year,len(keys))
 bank=[];english=[]
 for i,a in enumerate(anchors):
  nexta=anchors[i+1]if i+1<len(anchors)else dict(page=a['page'],top=790);regions=[];texts=[]
  for page in range(a['page'],nexta['page']+1):
   top=a['top']if page==a['page']else 150;bottom=nexta['top']if page==nexta['page']else 795
   if bottom-top<2 or (page!=a['page'] and bottom-top<35):continue
   p=d[page-1];regions.append(dict(page=page,top=round(top,3),bottom=round(bottom,3),left=300,right=580,width=float(p.rect.width),height=float(p.rect.height),bundle=f'./isro-cs-source-pages/isro-cs-{year}-{(page-1)//5+1}.json.gz'))
   texts.append(p.get_text(clip=fitz.Rect(300,top,p.rect.width-20,bottom),sort=True))
  n=a['number'];text='\n'.join(texts);marks=1
  if n>80:
   matches=re.findall(r'\((\d)\s*[Mm]arks?\)',text);assert matches,(year,n,text);marks=int(matches[-1])
  k=keys[n];q={'id':f'isro-cs-{year}-a-q{n:02}','paperId':f'isro-cs-{year}-a','year':year,'session':'A','number':n,'sourceNumber':n,'page':a['page'],'section':'Part A · Computer Science'if n<=80 else'Part B · Aptitude','topic':'Computer Science'if n<=80 else'General Aptitude','type':'MCQ','marks':marks,'penalty':(1/3 if year==2023 else .33)if n<=80 else 0,'prompt':text.strip(),'regions':regions,'contextRegions':[],'key':None,'solution':None}
  if k['answers']is None:q['reviewNote']='The revised final official key excludes this question from evaluation. It is available for study, but contributes neither marks nor a negative penalty.'
  else:q['key']={'answers':k['answers'],'marks':marks,'type':'MCQ','keyStatus':'published-source','keySource':f'./papers/isro-cs/ISRO_CS_{year}_final_key.pdf#page={k["page"]}','keyPage':k['page']}
  bank.append(q);english.append(f'Q{n} | key={k["answers"]} | marks={marks} | page={a["page"]}\n{text}')
 assert sum(q['marks']for q in bank)==100,(year,sum(q['marks']for q in bank))
 (out/f'{year}-questions.txt').write_text('\n\n'.join(english));(out/f'{year}-keys.json').write_text(json.dumps(keys,indent=2));(root/f'isro-cs-bank/isro-cs-{year}-a.json').write_text(json.dumps(bank,ensure_ascii=False,indent=2))
 for group in range((max(a['page'] for a in anchors)+4)//5):
  pages={str(pi+1):d[pi].get_svg_image(text_as_path=True)for pi in range(group*5,min(group*5+5,max(a['page']for a in anchors)))}
  (root/f'isro-cs-source-pages/isro-cs-{year}-{group+1}.json.gz').write_bytes(gzip.compress(json.dumps(pages,ensure_ascii=False).encode(),mtime=0))
 print(year,len(bank),'excluded',[q['number']for q in bank if not q['key']],'multiple',{q['number']:q['key']['answers']for q in bank if q['key']and len(q['key']['answers'])>1})

# Attach authored analyses only after all question boundaries and keys validate.
import runpy,hashlib
solutions=runpy.run_path(str(Path(__file__).with_name('solutions.py')))['solutions']
index=[];manifest={}
notes={2023:{25,47,63,79,89},2025:{5,13,19,29,40,47,54,64,68,72}}
for year in [2023,2025]:
 path=root/f'isro-cs-bank/isro-cs-{year}-a.json';qs=json.loads(path.read_text())
 assert set(solutions[year])==set(range(1,96))
 for q in qs:
  entry=solutions[year][q['number']];assert len(entry['steps'])>=3
  q['solution']={'steps':entry['steps']};q['topic']=entry['topic']
  if q['number']in notes[year]:q['analysisNote']='This question has a wording, convention or final-key interpretation caveat. Read the worked analysis before treating the published choice as a general technical rule.'
 path.write_text(json.dumps(qs,ensure_ascii=False,indent=2))
 index.append({'id':f'isro-cs-{year}-a','year':year,'session':'A','exam':'ISRO','examDate':'2024-01-07'if year==2023 else'2025-10-26','title':f'ISRO CS · {year} · Set A','path':f'./papers/isro-cs/ISRO_CS_{year}.pdf','file':f'ISRO_CS_{year}.pdf','data':f'./isro-cs-bank/isro-cs-{year}-a.json','count':95,'marks':100,'scored':sum(bool(q['key'])for q in qs),'sourceKeys':sum(bool(q['key'])for q in qs),'reviewedKeys':0,'reviewedUnscored':sum(not q['key']for q in qs),'solutions':95,'durationMinutes':120,'penalty':1/3 if year==2023 else .33,'keyPath':f'./papers/isro-cs/ISRO_CS_{year}_final_key.pdf'})
 manifest[str(year)]={'paperSHA256':hashlib.sha256((root/f'papers/isro-cs/ISRO_CS_{year}.pdf').read_bytes()).hexdigest(),'keySHA256':hashlib.sha256((root/f'papers/isro-cs/ISRO_CS_{year}_final_key.pdf').read_bytes()).hexdigest(),'answers':{str(q['number']):q['key']['answers']if q['key']else None for q in qs},'marks':{str(q['number']):q['marks']for q in qs},'scoringSource':'https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2023_May/Advt_EMC_2023WebsiteBilingual_V1.pdf'if year==2023 else'./papers/isro-cs/ISRO_CS_2025.pdf#page=48'}
(root/'isro-cs-bank-index.js').write_text('export const isroCSBankPapers = '+json.dumps(index,ensure_ascii=False,indent=2)+';\n')
(Path(__file__).with_name('key-manifest.json')).write_text(json.dumps(manifest,indent=2))
print('Built 190 individual questions with authored worked analyses and lossless SVG source regions')
