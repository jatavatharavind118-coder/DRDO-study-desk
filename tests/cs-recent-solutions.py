"""Computed answer checks for the new 2023–2025 solutions."""
from pathlib import Path
from itertools import permutations,product,combinations
import json,math,re,struct
root=Path(__file__).resolve().parents[1]/'DRDO-Preparation-Website/dist'
qs={f'{q["year"]}-{q["session"]}-{q["number"]}':q for p in (root/'cs-bank').glob('*.json') for q in json.loads(p.read_text())}
checked=[]
def nat(y,s,n,v):
 k=qs[f'{y}-{s}-{n}']['key'];assert any(a-1e-9<=v<=b+1e-9 for a,b in k['ranges']),(y,s,n,v);checked.append((y,s,n))
def mc(y,s,n,a):
 assert qs[f'{y}-{s}-{n}']['key']['answers']==list(a);checked.append((y,s,n))
for stem in ['2023-1','2024-1','2024-2','2025-1','2025-2']:
 for n in range(1,66):
  sol=qs[f'{stem}-{n}']['solution'];assert sol['method']=='independent-derivation' and len(sol['steps'])>=2
  assert all(step.strip() for step in sol['steps'])
assert sum(bool(q['solution'])for q in qs.values())==1205
for start in product([0,1],repeat=4):
 state=start;seen=set()
 while state not in seen:seen.add(state);state=(1-state[3],state[0],state[1],state[2])
 assert len(seen)==8
nat(2025,1,60,8)
for n,v in [(30,3**5-3*2**4),(33,math.comb(30,2)),(51,17*(65536-4)-2**20),(53,.95*10+.05*.85*20+.05*.15*200),(56,round(.99**5,3)),(58,round(19/63,3))]:nat(2025,1,n,v)
tab=[None]*11
for key in [63,50,25,79,67,24]:
 i=0
 while tab[(key%11+i*(1+key%7))%11] is not None:i+=1
 pos=(key%11+i*(1+key%7))%11;tab[pos]=key
nat(2025,1,65,pos)
bits='1010010010101010';nat(2025,2,32,sum(a!=b for a,b in zip(bits,bits[1:]+'0')))
for n,v in [(55,1+.1*(10+.2*100)),(56,1004*260/1000),(58,32-12-9),(61,6.3/(2*2.25+5*1.20+4*1.65+3*1.30)*10),(62,50+51+10),(63,sum(2*n+20 for n in [1,2])),(65,.4-.4**2/2+(1-.4**2)/2)]:nat(2025,2,n,v)
x,y,z=[struct.unpack('!f',bytes.fromhex(x))[0]for x in ['C1100000','40C00000','41400000']]
mc(2025,2,49,''.join(l for l,v in zip('ABCD',[4*(x+y)+z,2*y-z,4*x+3*z,x+y+z])if v==0))
def srtf(arr,burst):
 rem=burst[:];finish=[0]*len(arr);t=0
 while any(rem):
  av=[i for i in range(len(arr))if arr[i]<=t and rem[i]]
  if not av:t+=1;continue
  i=min(av,key=lambda i:(rem[i],arr[i]));rem[i]-=1;t+=1
  if not rem[i]:finish[i]=t
 return [finish[i]-arr[i]for i in range(len(arr))]
assert sum(srtf([0,1,2,8],[10,13,6,9]))/4==19;mc(2025,2,26,'D')
assert sum(a-b for a,b in zip(srtf([0,2,4,6],[10,6,3,7]),[10,6,3,7]))/4==6;mc(2024,2,37,'B')
out=set()
for order in permutations(range(4)):
 if order.index(0)>order.index(1)or order.index(2)>order.index(3):continue
 a=b=1
 for op in order:
  if op==0:a+=1
  if op==1:b+=1
  if op==2:b*=2
  if op==3:a*=2
 out.add((a,b))
assert out=={(4,4),(4,3),(3,3)};mc(2024,1,40,'A')
for n,v in [(32,sum(n<=n*n<=2*n for n in range(1,20))),(33,18//((9-(4-(7-6)))//2)),(54,2**39/2**27),(55,min(range(1,40),key=lambda p:90/p+10*p)),(56,(2+.02*100+.25*.08*100)/2),(57,sum(2**i for i in range(1,4))),(59,2*90-1),(60,100-40),(62,3*2048+2500%2048),(63,9/24)]:nat(2024,1,n,v)
strings=[''.join(x)for n in range(6)for x in product('01',repeat=n)]
nat(2024,1,61,sum(not re.fullmatch(r'0*|1*|01*|10*',w)for w in strings))
def fragments(payload,mtu):
 cap=(mtu-20)//8*8;out=[]
 while payload>mtu-20:out.append(cap);payload-=cap
 return out+[payload]
nat(2024,1,65,sum(len(fragments(p,360))for p in fragments(1400,542)))
nat(2024,2,34,sum(p.index(1)<p.index(2)and p.index(3)<p.index(2)and p.index(3)<p.index(4)for p in permutations([1,2,3,4])))
nat(2024,2,56,sum(1 in a and 2 in a for a in product(range(3),repeat=4)))
f1={0,2,3,5,7,8,11,13};f2={1,3,5,7,11,13,15};f3={0,1,4,11};f4={0,2,6,13}
assert (f1&f2)^(f3|f4)==set(range(8));mc(2024,2,50,'CD')
edges=[('a','b',1),('a','f',1),('c','d',1),('d','e',1),('b','c',3),('f','e',3)]+[(v,'g',2)for v in 'abcdef']
weights=[]
for es in combinations(edges,6):
 seen={'a'}
 for _ in range(7):
  for a,b,w in es:
   if a in seen or b in seen:seen|={a,b}
 if len(seen)==7:weights.append(sum(e[2]for e in es))
nat(2024,2,59,weights.count(min(weights)))
nat(2024,2,61,6+2*8+12);nat(2024,2,62,sum(w.count('a')%2 for n in range(5)for w in map(''.join,product('ab',repeat=n))))
nat(2024,2,63,sum(all(2*v%m==0 for v,m in zip(t,[2,3,4]))for t in product(range(2),range(3),range(4))))
nat(2024,2,64,1+math.ceil(2000/1024)+1+1024)
state=(0,1,1);seen=set()
while state not in seen:
 seen.add(state);a,b,c=state;state=(a^(1-c),a,c^b)
assert (0,0,1)not in seen and {(1,0,0),(1,0,1),(1,1,1)}<=seen;mc(2023,1,43,'A')
for n,v in [(33,102*20),(34,(100*100+200)/1000),(56,math.factorial(7)),(58,(57-12)/9),(60,2+3/8),(62,math.ceil(math.log2(math.ceil(2500/51))))]:nat(2023,1,n,v)
lru=[];faults=0
for i in range(128):
 for j in range(128):
  page=(j*128+i)//512
  if page in lru:lru.remove(page)
  else:
   faults+=1
   if len(lru)==30:lru.pop(0)
  lru.append(page)
nat(2023,1,57,faults)
print(f'PASS 325 solution records; {len(checked)} computed key comparisons; SRTF, LRU, circuits, hashing, graphs, interleavings and fragmentation')
