from pathlib import Path
import fitz,json,gzip,re,hashlib,sys
root=Path(__file__).resolve().parents[2]
out=root/'DRDO-Preparation-Website/dist/reference-bank'
out.mkdir(exist_ok=True)
source=Path(sys.argv[1]);keyfile=Path(sys.argv[2])
doc=fitz.open(source);kd=fitz.open(keyfile)
keys={}
for page in kd:
 for line in page.get_text(sort=True).splitlines():
  m=re.match(r'^\s*(\d+)\.\s+\(([a-d])\)',line)
  if m:keys[int(m[1])]=m[2].upper()
assert len(keys)==94 and 55 not in keys,len(keys)
steps={}
for line in Path(__file__).with_name('solutions-2023.txt').read_text().splitlines():
 n,text=line.split('|',1);steps[int(n)]=text.split(' // ')
assert sorted(steps)==list(range(1,96))
starts=[]
for pi,page in enumerate(doc):
 for w in page.get_text('words'):
  if 300<w[0]<313 and w[1]>145 and re.fullmatch(r'\d+\.',w[4]):
   n=int(w[4][:-1])
   if 1<=n<=95:starts.append((n,pi,w[1]))
assert [n for n,_,_ in starts]==list(range(1,96))
pages={str(i+1):p.get_svg_image(text_as_path=True) for i,p in enumerate(doc) if i<=50}
items=[]
for i,(n,pi,y) in enumerate(starts):
 endp,endy=starts[i+1][1:] if i<94 else (pi,775)
 regions=[]
 for p in range(pi,endp+1):
  top=y-5 if p==pi else 150
  bottom=endy-6 if p==endp else 775
  if bottom>top:regions.append(dict(page=p+1,left=300,top=round(top,3),width=275,height=round(bottom-top,3)))
 raw='\n'.join(doc[r['page']-1].get_text(clip=fitz.Rect(r['left'],r['top'],575,r['top']+r['height']),sort=True) for r in regions)
 marks=2 if n in [83,86,89,92,95] else 1
 items.append(dict(id=f'me-isro-2023-q{n}',number=n,label=('Technical ' if n<=80 else 'Aptitude ')+str(n if n<=80 else n-80),kind='MCQ',key=keys.get(n,''),marks=marks,penalty=1/3 if n<=80 else 0,manualReview=n==55,why='\n\n'.join(steps[n]),regions=regions,prompt=raw))
packs=[]
for begin in range(1,52,4):
 name=f'me-isro-2023-art-{begin}.bin'
 pack=gzip.compress(json.dumps({str(p):pages[str(p)] for p in range(begin,min(begin+4,52))}).encode(),mtime=0)
 (out/name).write_bytes(pack);packs.append(len(pack))
for item in items:
 for region in item['regions']:
  region['pack']='./reference-bank/me-isro-2023-art-'+str((region['page']-1)//4*4+1)+'.bin'
old=out/'me-isro-2023-art.bin'
if old.exists():old.unlink()
(out/'me-isro-2023.json').write_text(json.dumps(dict(id='me-isro-2023',minutes=120,items=items),ensure_ascii=False,separators=(',',':')))
manifest=dict(paperSha256=hashlib.sha256(source.read_bytes()).hexdigest(),keySha256=hashlib.sha256(keyfile.read_bytes()).hexdigest(),keySource='https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2024_March/MECHANICAL.pdf',excluded=[55],marks=99,questions=95,minutes=120)
Path(__file__).with_name('manifest-2023.json').write_text(json.dumps(manifest,indent=2))
print('95 questions, 94 keys,',sum(packs),'artwork bytes across',len(packs),'packs; largest',max(packs))
