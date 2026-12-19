"""Build the three EC 2014 test-only vector packs from the original archive PDF."""
from pathlib import Path
import fitz, gzip, json, re, sys
out=Path(__file__).resolve().parents[2]/'DRDO-Preparation-Website/dist/ec-bank'
doc=fitz.open(sys.argv[1])
for session,start,end in [(2,25,38),(3,45,61),(4,68,82)]:
    regions=[]
    pages={}
    for n in range(start,end+1):
        page=doc[n-1]
        pages[n]=page.get_svg_image(text_as_path=True)
        labels=sorted((w[1],int(w[4][2:])) for w in page.get_text('words') if w[0]<90 and re.fullmatch(r'Q\.\d+',w[4]))
        for j,(top,num) in enumerate(labels):
            k=len(regions)
            assert num==(k+1 if k<10 else k-9),(session,n,num,k)
            bottom=labels[j+1][0]-6 if j+1<len(labels) else 790
            regions.append([n,round(top-6),round(bottom-top+6)])
    assert len(regions)==65
    (out/f'gate-2014-{session}.bin').write_bytes(gzip.compress(json.dumps(dict(pages=pages,regions=regions)).encode(),mtime=0))
