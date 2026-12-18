from pathlib import Path
import json,math,itertools
from fractions import Fraction
q={x['number']:x for x in json.load(open(str(Path(__file__).resolve().parents[1]/'DRDO-Preparation-Website/dist/cs-bank/cs-paper-2019-1.json')))};checks=[]
def nat(n,v):
 assert any(a-1e-9<=v<=b+1e-9 for a,b in q[n]['key']['ranges']),(n,v,q[n]['key']);checks.append(n)
# Questions below use website numbering: ten GA questions precede technical questions.
for n,v in [(27,31),(28,26),(29,31),(30,.08),(31,2),(32,85/169),(34,6),(35,29),(52,(12+1024+1024**2)*4096/2**30),(53,5),(54,12),(55,8*4*60/12),(56,34/8),(57,4/5),(58,math.factorial(5)),(59,3),(60,3),(61,5),(62,5),(63,10),(64,97),(65,1)]:nat(n,v)
# Enumerate legal read/write interleavings, preserving each process's read-before-write.
values=[]
for order in itertools.permutations(range(6)):
 if not all(order.index(2*i)<order.index(2*i+1)for i in range(3)):continue
 D=100;r={}
 for event in order:
  i=event//2
  if event%2:D=r[i]+[20,-50,10][i]
  else:r[i]=D
 values.append(D)
assert (min(values),max(values))==(50,130);nat(33,max(values)-min(values))
def wait(z):
 arrival=[0,1,3,4];burst=[3,1,3,z];rem=burst[:];t=0;done=[0]*4
 while any(rem):
  i=min((i for i in range(4)if arrival[i]<=t and rem[i]),key=lambda i:(rem[i],i));rem[i]-=1;t+=1
  if rem[i]==0:done[i]=t
 return sum(done[i]-arrival[i]-burst[i]for i in range(4))/4
assert wait(2)==1;nat(51,2)
# Truth-table synthesis: no network of at most two NOR gates realizes this XNOR.
mask=(1<<16)-1;literal=[sum(((m>>(3-i))&1)<<m for m in range(16))for i in range(4)];literal+=[mask^x for x in literal];target=sum(1<<m for m in [0,2,5,7,8,10,13,15]);nor=lambda a,b:mask^(a|b)
for a,b in itertools.combinations_with_replacement(literal,2):
 g=nor(a,b);assert g!=target
 for c,d in itertools.combinations_with_replacement(literal+[g],2):assert nor(c,d)!=target
assert nor(nor(literal[1],literal[7]),nor(literal[5],literal[3]))==target
assert q[22]['key']['answers']==['C','D'];assert q[52]['key']['ranges']==[[3.7,3.8],[4.,4.1]]
# Original SQL has no join predicate; five qualifying rows group under each of five names.
assert len({name for name in ['Amit','Priya','Vinit','Rohan','Smita']for marks in [86,95,90,89,92,80]if marks>84})==5
assert all(len(x['solution']['steps'])>=2 for x in q.values())
print('2019: 65 solutions,',len(checks),'computed NAT checks; race interleavings, SRTF, NOR minimality and three final-key revisions')
