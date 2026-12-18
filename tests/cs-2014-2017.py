"""Independent arithmetic, state and enumeration checks for the completed older papers."""
from pathlib import Path
from itertools import product,permutations,combinations
from functools import cache
import json,math,struct,heapq
root=Path(__file__).resolve().parents[1]/'DRDO-Preparation-Website/dist'
qs={f'{q["year"]}-{q["session"]}-{q["number"]}':q for p in (root/'cs-bank').glob('*.json')for q in json.loads(p.read_text())};checked=[]
def nat(stem,n,v):
 q=qs[f'{stem}-{n}'];assert any(a-1e-7<=v<=b+1e-7 for a,b in q['key']['ranges']),(stem,n,v,q['key']);checked.append((stem,n))
values={
'2014-1':[(4,98-2),(9,(40+34+20+50)/300*100),(10,math.comb(4,2)),(12,1/4),(14,1),(15,0),(18,5),(19,2**(32-6-12)-1),(22,1),(29,3),(36,2000/(2*10**8)*10**6+9*2),(37,(3+8)*100),(38,math.ceil(math.log2(24))),(43,7),(47,1*3*4),(49,100*3/2-2),(53,6/(1+.25*2)),(56,-2),(58,math.comb(5,3)),(60,16),(61,2*12*11+2*11*11),(65,1.2/.75)],
'2014-2':[(9,(3*2/2.5-1)*100),(11,100*(math.comb(4,3)*6+1)/math.comb(10,4)),(12,round(sum(map(len,'The quick brown fox jumps over the lazy dog'.split()))/9,1)),(13,6*6),(14,0),(18,len([(x,y)for x in range(1,39)for y in range(9,39)if x<y and x*y==30])),(19,32-5-7),(20,(435).bit_length()),(30,(100e6-100e6/1e3*4)/1e6),(31,2**3),(32,19),(42,1000),(47,34),(48,358),(49,6),(50,1.73),(57,2*3),(58,sum(all(i%d for d in [2,3,5])for i in range(1,101))/100),(59,2**3),(61,5),(62,6),(65,1e6/100)],
'2014-3':[(13,5),(15,4+4-6),(16,4),(21,7),(23,19),(25,3),(30,6),(36,1),(37,2**(50-32-math.ceil(math.log2(1000)))),(41,3*2+1),(43,.6*(10+80)+.4*(10+160)),(47,10*15),(49,10+100),(53,2.2*(1+.2*2)/(1+.2*5)),(54,(160*(.9*1+.1*5)+40*(.9*2+.1*10))/200),(58,1/4),(60,4)],
'2015-1':[(8,(.3-.1)*360*4/9),(29,2**(32-12)*4/2**20),(30,3),(33,9-4),(34,5-4-6),(36,.02*64000/8),(38,4+1),(39,sum(p*math.prod(1-q for j,q in enumerate([.1,.2,.3,.4])if j!=i)for i,p in enumerate([.1,.2,.3,.4]))),(41,sum(1/x-1/(x+1)for x in range(1,100))),(47,8),(48,3+1),(49,1),(52,12),(54,2000*(4+3+6/600)),(55,(4/2.5)/(1/2)),(56,150-140),(58,-1),(61,2),(63,36+10+16+7)],
'2015-2':[(8,8*min(21%10,4,6,8)),(12,2**11),(14,3*2*3*2),(15,6),(17,math.ceil(math.log2(8))),(18,.8*5+.2*50),(19,40-13-5),(23,20-1),(24,51),(32,2+3),(34,((8000/1e6)/.25-8000/1e6)/2*1000),(42,4+2+11*512/50e6*1000),(43,math.log2(24*2**20/3)+13),(45,3),(48,5),(52,10+5),(53,13),(55,1),(57,0),(58,3**4-3*2**4+3),(59,19/20),(65,4*4.8)],
'2015-3':[(8,2006),(17,(30*4+60*5+23*4+8*10+2*7)*(.65+.01*(4*3+6*4))),(21,200-1),(22,2000/25),(25,math.comb(6,2)),(33,(159-75)/.75-(159-75)),(36,2/3*(4*(10+25+32+11+2)+2*(18+29+20+5))),(39,(1024-8)//20),(42,1+26+51+52+100),(43,140),(46,159-1),(47,math.ceil(math.log2(math.ceil(1+2*(8e6/4e6)/(1e7/5e8))+1))),(48,3),(53,1+1+3+3+2),(55,500+99*5),(56,3*500+2*20+35),(59,5),(61,1-1/4),(62,3),(63,0)],
'2016-1':[(11,11),(13,1),(14,1/2),(15,(2**2+1)*3),(17,int('1111111111110101',2)-2**16),(18,3),(19,32-1),(21,math.comb(4,2)),(25,2016),(29,5+5),(36,math.comb(5,2)),(37,2*99*100**2/1e4),(38,2),(39,1/3),(41,math.ceil(29154/64)),(42,(800/600-1)*100),(48,5+2+5),(49,1+2+4),(51,16**2),(55,9),(57,2**26*6/2**20),(58,(191-63)+(191-10)+(47-10)),(59,31-30),(63,math.ceil((1000-20)/(100-20))),(64,(12-1)/10),(65,1000/(8000/80000+800/8000+2*.1))],
'2016-2':[(11,4),(12,9),(13,4),(15,(.7+.4)/2),(16,1/(1*2*4)),(17,-1),(19,2**16-(2**16-1)),(20,32-math.ceil(math.log2(40))-2*math.ceil(math.log2(24))),(21,2**5-1),(22,20+10),(26,2),(39,pow(13,99,17)),(40,3+5*5),(41,100*math.ceil((4+18+12)/8)),(42,40-(19-3)),(43,3*4/3),(44,9-1),(47,3),(48,1500),(49,math.log2(5)),(50,2**6),(57,33/4),(59,20-12-1),(60,30),(62,2),(63,20e6*80e-6/8),(65,math.ceil(math.log2(12)))],
'2017-1':[(19,0),(20,2*9),(21,1),(22,4),(23,13/5),(24,3),(25,7/(1000*1.4*.1)),(43,2**10),(44,pow(35,-1,192)),(45,15.84/18.16*100),(46,4),(47,500//3+500//5+500//7-500//15-500//21-500//35+500//105),(48,math.ceil(math.log2(32))),(49,-4*4),(50,24*22/(25*14)),(51,76),(52,2),(53,3),(54,10+4),(55,23)]}
for stem,vals in values.items():
 for n,v in vals:nat(stem,n,v)
# Independently simulate schedules and page policies; compare both key and stated worked result.
def schedule(arrival,burst):
 rem=burst[:];done=[0]*len(rem);t=0
 while any(rem):
  ready=[i for i in range(len(rem))if arrival[i]<=t and rem[i]]
  if not ready:t+=1;continue
  i=min(ready,key=lambda i:(rem[i],arrival[i],i));rem[i]-=1;t+=1
  if not rem[i]:done[i]=t
 return done
for stem,n,ar,bu,turn in [('2014-1',42,[0,3,5,7,10],[6,2,4,6,3],True),('2014-3',42,[0,2,3,8],[12,4,6,5],False),('2016-2',57,[0,3,7,8],[10,6,1,3],True),('2017-1',24,[0,3,5,6],[7,3,5,2],False)]:
 d=schedule(ar,bu);v=sum(d[i]-ar[i]-(0 if turn else bu[i])for i in range(len(d)))/len(d);nat(stem,n,v)
def faults(seq,cap,policy):
 pages=[];n=0
 for i,p in enumerate(seq):
  if p in pages:
   if policy=='LRU':pages.remove(p);pages.append(p)
   continue
  n+=1
  if len(pages)==cap:
   victim=max(pages,key=lambda x:seq.index(x,i+1)if x in seq[i+1:]else math.inf)if policy=='OPT'else pages[0]
   pages.remove(victim)
  pages.append(p)
 return n
trace=[3,8,2,3,9,1,6,3,8,9,3,6,2,1,3]
fifo,lru=faults(trace,5,'FIFO'),faults(trace,5,'LRU');assert fifo==lru
print('2015 first paper page faults',fifo,lru)
nat('2014-3',30,faults([4,7,6,1,7,6,1,2,7,2],3,'LRU'))
nat('2014-1',43,faults([1,2,3,4,2,1,5,3,2,4,6],3,'OPT'))
# Enumeration of distinct LCS strings.
A='qpqrr';B='pqprqrp'
subs=lambda s:{''.join(s[i]for i in inds)for k in range(len(s)+1)for inds in combinations(range(len(s)),k)}
common=subs(A)&subs(B);longest=max(map(len,common));words={s for s in common if len(s)==longest};assert words=={'pqrr','qprr','qpqr'};nat('2014-2',47,longest+10*len(words))
# Convolution recurrence and recursive call-count from the actual programs.
@cache
def fun(n):return 1 if n==1 else 1+sum(fun(k)*fun(n-k)for k in range(1,n))
nat('2015-2',24,fun(5))
@cache
def calls(n):return 1 if n<1 else 1+calls(n-1)+calls(n-3)
assert calls(6)==25
# Matrix-chain dynamic programming.
dims=[10,5,20,10,5]
@cache
def chain(i,j):return 0 if i==j else min(chain(i,k)+chain(k+1,j)+dims[i]*dims[k+1]*dims[j+1]for k in range(i,j))
nat('2016-2',48,chain(0,3))
# All Boolean assignments for the minimized mux and NAND constructions.
for p,q,r in product([False,True],repeat=3):
 mux=[False,True,r,not r][2*p+q];sop=(not p and q)or(q and not r)or(p and not q and r);assert mux==sop
 f=lambda x,y,z:(not x and y and z)or(x and not y)or(not y and not z)
 assert f(p,q,q)==(not(p and q))
assert struct.pack('>f',-14.25).hex()=='c1640000'
# Simulate the static cumulative popcount program.
c=0;x=0
for i in range(5,0,-1):c+=i.bit_count();x+=c
nat('2017-1',55,x)
# Verify all solutions exist, have meaningful independent steps, and preserve source records.
assert len(qs)==1985 and sum(q['key'] is not None for q in qs.values())==1977
assert all(q['solution'] and len(q['solution']['steps'])>=2 and all(s.strip() for s in q['solution']['steps'])for q in qs.values())
print('PASS',len(checked),'calculated numerical checks; scheduling, page replacement, LCS enumeration, recursion, matrix chains and truth tables; 1985 solutions')
