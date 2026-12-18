"""Independent numerical/algorithm checks for the authored ISRO analyses."""
from itertools import combinations,permutations
from fractions import Fraction as F
from math import comb
from datetime import date
# 2023: Kruskal, serialization, overhead, pointer arithmetic and recurrence.
edges=sorted([(1,'A','B'),(2,'D','E'),(3,'B','E'),(4,'B','D'),(5,'B','C')]); parent={c:c for c in 'ABCDE'}
def find(x):
 while parent[x]!=x:x=parent[x]
 return x
chosen=[]
for w,a,b in edges:
 a,b=find(a),find(b)
 if a!=b:parent[a]=b;chosen.append(w)
assert chosen==[1,2,3,5] and sum(chosen)==11
assert 1500*8/F(8,10**6)==1500000000
assert F(5*6,270+5*6)==F(1,10)
assert 200+3*2==206
v=1
for _ in range(6):v=2*v+1
assert v==127
assert F(125-105,105)*100==F(400,21)
assert 155**2==24025
# 2025: extended Euclid/RSA, bandwidth-delay, subsets, replacement and FP.
assert pow(7,-1,160)==23
assert 8192000*F(32,1000)/8==32768
assert sum(all(not(a+1 in s) for a in s) for n in range(13) for s in combinations(range(1,13),n))==377
seq=[6,0,5,2,0,3,0,4,2,3,0,3,2,5,2];frames=[];faults=[]
for i,x in enumerate(seq):
 if x in frames:continue
 faults.append(i+1)
 if len(frames)==3:
  rest=seq[i+1:];frames.remove(max(frames,key=lambda p:rest.index(p) if p in rest else float('inf')))
 frames.append(x)
assert faults==[1,2,3,4,6,8,11,14]
assert F(578)*F(107,100)==F(30923,50)
assert F(-6)*F(2**4-1,4)==F(-45,2)
# Serial database schedule is a counterexample to the printed Q47 key claim.
balance=5000;balance*=F(11,10);balance-=500
assert balance==5000
# No negative marking in aptitude, and excluded questions never earn marks,
# are verified exhaustively in isro-cs.mjs rather than inferred from examples.
print('PASS independent MST, network units, arithmetic, subset enumeration, optimal replacement, function points, integral and source-key counterexample')
