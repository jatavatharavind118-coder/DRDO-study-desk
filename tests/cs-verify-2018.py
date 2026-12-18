from pathlib import Path
import json,itertools,math
from functools import cache
q={x['number']:x for x in json.load(open(str(Path(__file__).resolve().parents[1]/'DRDO-Preparation-Website/dist/cs-bank/cs-paper-2018-1.json')))};checks=[]
def nat(n,v):
 assert any(a-1e-8<=v<=b+1e-8 for a,b in q[n]['key']['ranges']),(n,v);checks.append(n)
for n,v in [(25,5/216),(26,.5*math.sin((3.14/4)**2)),(27,3),(28,3),(29,42),(30,4),(31,4),(32,2),(33,round(100*(1-2**14*50/2e6))),(34,2),(35,round(2**32*8/1e9)),(53,99+10),(54,.08/.133),(55,1023*10),(56,math.comb(6,3)*4),(58,16),(59,3),(60,40*3+35*2+25+4),(61,(2**16-4*16**3-8*64**2-14*16*64)//64),(62,2),(64,2*(580//8)),(65,50)]:nat(n,v)
# The diagram is three-colorable, but contains triangle a,b,c.
edges=['ab','ac','ae','bc','bd','bf','cd','ce','df','ef'];colors=dict(zip('abcdef',[0,1,2,0,1,2]));assert all(colors[a]!=colors[b]for a,b in edges)
# Enumerate every spanning tree and x around the tie point.
edges=[(0,1,4),(1,2,4),(0,2,1),(0,3,3),(2,3,4),(0,4,None),(3,4,5)]
def mst(x):
 trees=[]
 for es in itertools.combinations(edges,4):
  parent=list(range(5))
  def find(a):
   while parent[a]!=a:a=parent[a]
   return a
  good=True;weight=0
  for a,b,w in es:
   aa,bb=find(a),find(b)
   if aa==bb:good=False;break
   parent[aa]=bb;weight+=x if w is None else w
  if good:trees.append(weight)
 best=min(trees);return trees.count(best)
assert max(mst(x)for x in range(1,10))==mst(5)==4;nat(57,4)
# Reconstruct height from independent traversal recursion.
def height(ino,post):
 if not ino:return -1
 root=post[-1];k=ino.index(root)
 return 1+max(height(ino[:k],post[:k]),height(ino[k+1:],post[k:-1]))
assert height([8,6,9,4,7,2,5,1,3],[8,9,6,7,4,5,2,3,1])==4
# Independent matrix-chain dynamic program.
d=[2,25,3,16,1,1000]
@cache
def cost(i,j):
 if i==j:return (0,str(i+1))
 return min((cost(i,k)[0]+cost(k+1,j)[0]+d[i]*d[k+1]*d[j+1],'('+cost(i,k)[1]+cost(k+1,j)[1]+')')for k in range(i,j))
assert cost(0,4)==(2173,'((1(2(34)))5)')
# Exhaustive 0/1 knapsack on sixteen subsets.
w=[10,7,4,2];v=[60,28,20,24];best=max(sum(v[i]for i in range(4)if mask>>i&1)for mask in range(16)if sum(w[i]for i in range(4)if mask>>i&1)<=11);assert best==60
# Prime implicants from all 3^4 cubes.
ones={0,2,5,7,9,11};allowed=ones|{3,8,10,12,14};cubes=[]
for c in itertools.product([-1,0,1],repeat=4):
 covered={m for m in range(16)if all(a==-1 or a==((m>>(3-i))&1)for i,a in enumerate(c))}
 if covered<=allowed and covered&ones:cubes.append(covered)
pr=[v for v in cubes if not any(v<u for u in cubes)];assert len([v for v in pr if any(sum(m in u for u in pr)==1 for m in v&ones)])==3
# SSTF trace and direction reversals.
pending=[72,134,20,86,116,16];position=80;direction=1;distance=turns=0
while pending:
 dest=min(pending,key=lambda x:abs(position-x));step=1 if dest>position else -1;turns+=step!=direction;direction=step;distance+=abs(dest-position);position=dest;pending.remove(dest)
assert (distance,turns)==(200,3);nat(63,distance*.2+turns*15)
assert all(len(x['solution']['steps'])>=2 for x in q.values())
print('2018:',len(checks),'computed NAT checks; graph coloring/MST enumeration, matrix chain, knapsack, implicants, traversals and SSTF')
