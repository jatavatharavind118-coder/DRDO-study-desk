"""Independent calculated answer checks for the newly explained papers."""
import json,math
from pathlib import Path
from itertools import permutations,product,combinations
from collections import deque
from functools import cache
root=Path(__file__).resolve().parents[1]/'DRDO-Preparation-Website/dist'
qs={f'{q["year"]}-{q["session"]}-{q["number"]}':q for p in (root/'cs-bank').glob('*.json')for q in json.loads(p.read_text())};checks=[]
def nat(y,s,n,v):
 k=qs[f'{y}-{s}-{n}']['key'];assert any(a-1e-8<=v<=b+1e-8 for a,b in k['ranges']),(y,s,n,v,k);checks.append((y,s,n))
for stem in ['2020-1','2021-1','2021-2','2022-1']:
 for n in range(1,66):assert len(qs[f'{stem}-{n}']['solution']['steps'])>=2
assert sum(bool(q['solution'])for q in qs.values())==1205
assert sum(not q['solution']for q in qs.values())==780
for n,v in [(27,2**6/2**9),(29,math.ceil(math.log2(32))),(30,10+1024),(31,round(3+.06*(20+31*5),1)),(33,(90%23+1+90%19)%23),(34,3+1+3),(35,1+5),(52,len({p for p in permutations('LILAC')if all(a!=b for a,b in zip(p,'LILAC'))})),(53,2/((1+.3*.05*50+.1*.5*2)/2)),(54,16-8//4),(55,.5),(56,sum(sum(range(i,6))for i in range(1,6))),(57,math.ceil(1023/2)-1),(58,3**4),(59,99),(63,.95*120+.05*.9*220+.05*.1*6220),(65,32+6*2)]:nat(2020,1,n,v)
burst=[8,7,2,4];t=0;finish=[]
for b in sorted(burst):t+=b;finish.append(t)
sjf=sum(finish)/4;rem=burst[:];q=deque(range(4));finish=[0]*4;t=0
while q:
 i=q.popleft();d=min(4,rem[i]);rem[i]-=d;t+=d
 if rem[i]:q.append(i)
 else:finish[i]=t
nat(2020,1,60,sum(finish)/4-sjf)
for x,y,z in product([False,True],repeat=3):
 F=(x or y or z)and(not x or y)and(not y or z)
 assert (not F)==((x and not y)or not z)
for p,q,r in product([False,True],repeat=3):assert (not(p and q)or r)==(not(p and q)or(not q or r))
for n,v in [(26,8+5-2),(28,round(math.exp(-1),2)),(29,3**4-2**4),(30,.25),(31,62+24),(32,32-9-6),(33,1200*(2/3+1/20-(2/3)*(1/20))),(34,-(1+15/16)*4),(35,(0+10+26)/3),(58,2**10-1),(59,math.ceil(.5*(2+100+.01+100)/2)),(61,sum(a>100-a for a in range(101))),(63,104*165),(64,.03/(.03+.72))]:nat(2021,1,n,v)
state=(0,0,0);trace=[]
for _ in range(3):
 p,q,r=state;state=(p^r,q^(1-p),r^(1-q));trace.append(state)
assert trace==[(0,1,1),(1,0,1),(0,0,0)]
@cache
def foo(x,y,q):
 if x<=0 and y<=0:return q
 if x<=0:return foo(x,y-q,q)
 if y<=0:return foo(x-q,y,q)
 return foo(x,y-q,q)+foo(x-q,y,q)
nat(2021,2,59,foo(15,15,10))
for n,v in [(27,2**8),(28,1+2),(29,(2048/64)/2**(32-22-6)),(30,2e6*.005*8),(31,math.ceil(150000/(4096//19))),(32,round(math.sqrt(1000*.4*.6),2)),(33,math.gcd(15,255)),(34,5-1),(35,7+2*6),(58,(1024+2+1)*4),(60,3**10),(61,1+7),(63,30/16),(64,round(1000*math.exp(-2))),(65,sum([1,9,1,9,9,9,81,81,729]))]:nat(2021,2,n,v)
v=0b11000<<3
while v.bit_length()>=4:v^=0b1011<<(v.bit_length()-4)
assert v==0b100
# Enumerate valid implicants and covers rather than trusting a selected SOP.
forced={}
for w,x,y,z in product([0,1],repeat=4):
 if x==0 and y==0:forced[(w,x,y,z)]=1
 if w==1 and y==1:forced[(w,x,y,z)]=x or z
 if x==1:forced[(w,x,y,z)]=(w and z)or y
ones={p for p,v in forced.items()if v};zeros={p for p,v in forced.items()if not v};cubes=[]
for cube in product([-1,0,1],repeat=4):
 covered={p for p in product([0,1],repeat=4)if all(a==-1 or a==b for a,b in zip(cube,p))}
 if not(covered&zeros)and covered&ones:cubes.append((covered&ones,sum(a!=-1 for a in cube)))
best=99
for n in range(1,4):
 for cs in combinations(cubes,n):
  if set.union(*(c[0]for c in cs))==ones:best=min(best,sum(c[1]for c in cs))
assert best==6;nat(2021,2,62,best)
assert qs['2020-1-17']['key']['allMarks'];assert qs['2021-1-9']['key']['answers']==['C','D']
assert qs['2020-1-31']['key']['ranges']==[[13.3,13.3],[13.5,13.5]]
for n,v in [(30,math.comb(9,2)),(31,2**3),(32,sum(a+b+c==6 for a in range(7)for b in range(a+1)for c in range(b+1))),(33,(115-30)/100),(34,-.5),(58,math.factorial(4)),(59,round(2100e3/3e8*1000+8000/100e6*1000,2)),(60,math.ceil(math.log2(1e9/8*60))),(61,round(1.6/1.12,2)),(63,50*2+1+50+2),(65,20*(10/5)*((8/2)/2))]:nat(2022,1,n,v)
A=[[-9,-6,-2,-4],[-8,-6,-3,-1],[20,15,8,5],[32,21,7,12]];good=[]
for letter,vec in zip('ABCD',[[-1,1,0,1],[1,0,-1,0],[-1,0,2,2],[0,1,-3,0]]):
 out=[sum(a*b for a,b in zip(row,vec))for row in A];i=next(i for i,a in enumerate(vec)if a)
 if all(a*vec[i]==out[i]*b for a,b in zip(out,vec)):good.append(letter)
assert good==qs['2022-1-53']['key']['answers']
seq=[7,2,7,3,2,5,3,4,6,7,7,1,5,6,1];lru=[];faults=0
for x in seq:
 if x in lru:lru.remove(x)
 else:
  faults+=1
  if len(lru)==4:lru.pop(0)
 lru.append(x)
nat(2022,1,64,faults/len(seq))
print(f'PASS 258 new solution records; {len(checks)} calculated key comparisons; truth tables, SOP minimization, CRC, LRU, scheduling and key alternatives')
