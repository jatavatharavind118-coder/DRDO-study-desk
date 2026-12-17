"""Independent, executable checks; expected answers are calculated, not copied from keys."""
from itertools import permutations,product
from functools import cache
import json,math,collections
from pathlib import Path
bank=Path(__file__).resolve().parents[1]/'DRDO-Preparation-Website/dist/cs-bank'
questions=[q for p in bank.glob('*.json') for q in json.loads(p.read_text())]
keys={f"{q['year']}-{q['session']}-{q['number']}":q['key'] for q in questions if q['key']}
sol={f"{q['year']}-{q['session']}-{q['number']}":q['solution'] for q in questions if q['solution']}
checked=[]
def check(y,n,answer):
 assert keys[f'{y}-1-{n}']['answers']==[answer],(y,n,answer,keys.get(f'{y}-1-{n}'));checked.append((y,n))
# Enumerate truth tables against minterms and independently implement representative circuits.
mt=lambda f:[i for i,v in enumerate(product([0,1],repeat=4)) if f(*v)]
F=[0,4,5,7,8,9,13,15]
assert mt(lambda w,x,y,z:(not x and not y and not z)or(not w and x and not y)or(w and not y and z)or(x and z))==F
assert mt(lambda w,x,y,z:(not w and not y and not z)or(w and not x and not y)or(x and z))==F
assert mt(lambda w,x,y,z:(not w and not y and not z)or(w and not x and not y)or(x and y and z)or(x and not y and z))==F
assert mt(lambda w,x,y,z:(not x and not y and not z)or(w and not x and not y)or(not w and y))==[0,2,3,6,7,8,9]
check(2007,32,'D')
for x,y in product([False,True],repeat=2):
 xn=lambda a,b:a==b
 z=xn(x,y);assert xn(y,z)==x and xn(x,z)==y and xn(xn(x,y),z)
check(2007,33,'D')
# Count parse trees, rather than matching an answer-letter table.
prod={'S':['aB','bA'],'A':['a','aS','bAA'],'B':['b','bS','aBB']}
@cache
def trees(sym,word):
 if sym not in prod:return int(sym==word)
 total=0
 for rhs in prod[sym]:
  def split(i,start):
   if i==len(rhs):return int(start==len(word))
   return sum(trees(rhs[i],word[start:end])*split(i+1,end) for end in range(start+1,len(word)+1))
  total+=split(0,0)
 return total
assert [trees('S',w) for w in ['aaaabb','aabbbb','aabbab','abbbba']]==[0,0,2,0]
check(2007,78,'C');check(2007,79,'B')
def faults(seq,n,optimal=False):
 cache=[];f=0
 for i,x in enumerate(seq):
  if x not in cache:
   f+=1
   if len(cache)==n:
    if optimal:
     future=seq[i+1:];v=max(cache,key=lambda p:future.index(p) if p in future else math.inf);cache.remove(v)
    else:cache.pop(0)
  elif not optimal:cache.remove(x)
  if x not in cache:cache.append(x)
 return f
seq=[1,2,1,3,7,4,5,6,3,1];assert faults(seq,3,True)==7 and faults(seq,3)==9
check(2007,82,'A');check(2007,83,'C')
def direct_cache(seq):
 cache={};miss=0
 for b in seq:
  if cache.get(b%32)!=b:miss+=1;cache[b%32]=b
 return miss
assert direct_cache(list(range(68,108))*2)==56;check(2007,80,'C')
def crc(v,g):
 while v.bit_length()>=g.bit_length():v^=g<<(v.bit_length()-g.bit_length())
 return v
assert crc(int('11001001',2)<<3,0b1001)==3 and crc(int('11001001011',2),0b1001)==0
check(2007,68,'B')
assert math.comb(20,10)-math.comb(8,4)*math.comb(11,5)==152416;check(2007,85,'D')
# Count lower-bound NOR circuits with unrestricted reuse of previous nodes, excluding free inversion.
rows=list(product([0,1],repeat=3));inputs=[sum(v[j]<<i for i,v in enumerate(rows)) for j in range(3)];mask=255
target=sum(((a and b)or c)<<i for i,(a,b,c) in enumerate(rows))
possible={tuple(inputs)}
for gates in [1,2]:
 nextsets=set()
 for signals in possible:
  for i,a in enumerate(signals):
   for b in signals[i:]:nextsets.add(signals+((~(a|b))&mask,))
 possible=nextsets
 assert all(target not in p[3:] for p in possible)
a,b,c=inputs;assert (~(((~(a|c))&mask)|((~(b|c))&mask)))&mask==target
check(2009,6,'B')
# Cache LRU, finite-state search and pipeline recurrence.
sets=collections.defaultdict(list)
for b in [0,255,1,4,3,8,133,159,216,129,63,8,48,32,73,92,155]:
 s=sets[b%4]
 if b in s:s.remove(b)
 elif len(s)==4:s.pop(0)
 s.append(b)
assert 216 not in sum(sets.values(),[]) and all(b in sum(sets.values(),[]) for b in [3,8,129]);check(2009,29,'D')
table={(0,0):(0,1),(1,0):(2,0),(2,0):(1,0),(3,0):(2,0),(0,1):(1,0),(1,1):(0,1),(2,1):(1,1),(3,1):(0,1)}
first=None
for length in range(1,6):
 for bits in product([0,1],repeat=length):
  state=0
  for bit in bits:state,out=table[state,bit]
  if state==1 and out==1:first=length;break
 if first:break
assert first==3;check(2009,27,'A')
T=[]
for i,durations in enumerate([[2,1,1,1],[1,3,2,2],[2,1,1,3],[1,2,2,2]]*2):
 row=[]
 for j,d in enumerate(durations):row.append(max(T[i-1][j] if i else 0,row[j-1] if j else 0)+d)
 T.append(row)
assert T[-1][-1]==23;check(2009,28,'B')
# Linear probing permutations, graph shortest paths and combinatorial digit enumeration.
def hashed(order):
 tab=[None]*10
 for x in order:
  i=x%10
  while tab[i] is not None:i=(i+1)%10
  tab[i]=x
 return tab
expected=[None,None,42,23,34,52,46,33,None,None]
assert hashed([46,34,42,23,52,33])==expected
assert sum(hashed(p)==expected for p in permutations([42,23,34,52,46,33]))==30
check(2010,52,'C');check(2010,53,'C')
def unused(edges):
 d=[[0 if i==j else math.inf for j in range(6)]for i in range(6)]
 for a,b,w in edges:d[a-1][b-1]=d[b-1][a-1]=w
 for k in range(6):
  for i in range(6):
   for j in range(6):d[i][j]=min(d[i][j],d[i][k]+d[k][j])
 return [(a,b) for a,b,w in edges if d[a-1][b-1]<w]
edges=[(1,2,6),(1,3,3),(2,3,2),(2,4,7),(3,5,9),(4,5,1),(4,6,8),(5,6,4)]
assert unused(edges)==[(1,2),(4,6)];check(2010,54,'C')
updated=[(a,b,2 if (a,b) in unused(edges) else w)for a,b,w in edges]
assert unused(updated)==[(5,6)];check(2010,55,'B')
nums={p for p in permutations([2,2,3,3,3,4,4,4],4)if p[0]>=3};assert len(nums)==50;check(2010,65,'A')
# Test all admissible sibling orders/gaps, not just a convenient example.
valid=set()
for order in permutations('HGIS'):
 for gaps in product([1,2],repeat=3):
  ages={order[3]:1}
  for i in [2,1,0]:ages[order[i]]=ages[order[i+1]]+gaps[i]
  if ages['H']+ages['G']>ages['I']+ages['S'] and abs(ages['G']-ages['S'])==1 and order[0]!='G' and order[-1]!='S':valid.add(''.join(order))
options=['HSIG','SGHI','IGSH','IHSG'];assert [o for o in options if o in valid]==['SGHI'];check(2010,62,'B')
# Confirm identified source defects with minimal counterexamples.
for n in [1,2,4,8]:
 j=1;comparisons=0
 while True:
  comparisons+=1
  if j>n:break
  j*=2
 assert comparisons==math.floor(math.log2(n))+2
assert '2007-1-15' not in keys
f=[0,1]
for i in range(2,9):f.append(2*f[-1]+3*f[-2])
assert f[8]==1640;check(2008,75,'C')
assert sum('00' not in ''.join(x) for x in product('01',repeat=5))==13
assert '2008-1-79' not in keys
# Option A of Q85 still misses the final endpoint, so do not publish it as a verified repair.
def offered_fix(arr,x):
 i,j=0,len(arr)-1
 while True:
  k=(i+j)//2
  if arr[k]<x:i=k+1
  else:j=k-1
  if not(arr[k]!=x and i<j):return arr[k]==x
assert offered_fix(list(range(1,11)),10)==False and '2008-1-85' not in keys
for y,count in [(2007,85),(2008,85),(2009,60),(2010,65)]:
 assert all(f'{y}-1-{n}' in sol for n in range(1,count+1))
# Verify worked numerical results in the later fully explained papers too.
for y in [2011,2012,2013]:assert all(f'{y}-1-{n}' in sol for n in range(1,66))
assert len(keys)==1977 and len(sol)==1205
assert sum(q.get('reviewNote') is not None for q in questions)==8
# A fresh optimal-policy simulation of the 2012 trace gives 5 faults; FIFO 6; LRU 9.
seq=[1,2,3,2,4,1,3,2,4,1]
assert faults(seq,3,True)==5 and faults(seq,3)==9
fifo=[];count=0
for x in seq:
 if x not in fifo:
  count+=1
  if len(fifo)==3:fifo.pop(0)
  fifo.append(x)
assert count==6
assert 'OPTIMAL=5,FIFO=6,LRU=9' in ' '.join(sol['2012-1-42']['steps'])
# Matrix-chain costs are calculated by dynamic programming over all split points.
dims=[10,100,20,5,80]
@cache
def chain(i,j):
 if i==j:return 0
 return min(chain(i,k)+chain(k+1,j)+dims[i]*dims[k+1]*dims[j+1] for k in range(i,j))
assert chain(0,3)==19000
assert '19000' in ' '.join(sol['2011-1-38']['steps'])
# Original source-key values and marks-to-all remain distinct from explanations.
assert keys['2012-1-15']['answers']==['C']
assert 'modern' in ' '.join(sol['2012-1-15']['steps'])
assert all(keys[f'2012-1-{n}'].get('allMarks') for n in [3,29,38,39,45,60])
assert keys['2014-1-56']['ranges']==[[-2,-2]]
assert keys['2020-1-31']['ranges']==[[13.3,13.3],[13.5,13.5]]
print(f'PASS {len(checked)} executable answer checks; 490 worked analyses for 2007–2013; 1205 total solutions; 8 source-defect counterexamples/provenance checks')
