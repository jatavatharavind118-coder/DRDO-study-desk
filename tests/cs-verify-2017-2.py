from pathlib import Path
import json,itertools,math,heapq,struct
q={x['number']:x for x in json.load(open(str(Path(__file__).resolve().parents[1]/'DRDO-Preparation-Website/dist/cs-bank/cs-paper-2017-2.json')))};checks=[]
def nat(n,v):
 assert any(a-1e-8<=v<=b+1e-8 for a,b in q[n]['key']['ranges']),(n,v);checks.append(n)
for n,v in [(19,0),(20,(40-3)//4),(21,0),(22,2),(23,50//3),(24,8),(25,8),(43,sorted([3,5,1,4,6,2],reverse=True)[3]),(45,.6*(2+.2*(8+.1*90))+.4*(2+.1*(8+.1*90))),(46,7),(47,math.comb(5,2)+math.comb(4,2)-1),(48,5+7**2),(49,520//10),(52,5),(53,32-5-9),(54,0),(55,len('GATECSIT2017'[ord('T')-ord('I')-1:]))]:nat(n,v)
# Enumerate every interleaving and construct the actual conflict graph.
ops1=[('r','X'),('w','X'),('r','Y'),('w','Y')];ops2=[('r','Y'),('w','Y'),('r','Z'),('w','Z')];counts={1:0,2:0,0:0}
for positions in itertools.combinations(range(8),4):
 positions=set(positions);i=j=0;ops=[]
 for k in range(8):
  if k in positions:ops.append((1,*ops1[i]));i+=1
  else:ops.append((2,*ops2[j]));j+=1
 edges=set()
 for k,a in enumerate(ops):
  for b in ops[k+1:]:
   if a[0]!=b[0]and a[2]==b[2]and'w'in[a[1],b[1]]:edges.add((a[0],b[0]))
 if len(edges)==1:counts[next(iter(edges))[0]]+=1
 else:counts[0]+=1
assert counts=={1:1,2:53,0:16};nat(44,counts[1]+counts[2])
# Huffman merge cost in hundredths of a probability, directly equals bits per 100 chars.
h=[22,34,17,19,8];heapq.heapify(h);total=0
while len(h)>1:
 z=heapq.heappop(h)+heapq.heappop(h);total+=z;heapq.heappush(h,z)
nat(50,total)
# Simulate preemptive priority scheduler from the original source table.
arrival=[0,5,12,2,9];burst=[11,28,2,10,16];priority=[2,0,3,1,4];rem=burst[:];done=[0]*5;t=0
while any(rem):
 i=min((i for i in range(5)if arrival[i]<=t and rem[i]),key=lambda i:priority[i]);rem[i]-=1;t+=1
 if not rem[i]:done[i]=t
nat(51,sum(done[i]-arrival[i]-burst[i]for i in range(5))/5)
assert oct(0xBCA9)=='0o136251'
value=struct.unpack('!f',int('00111110011011010000000000000000',2).to_bytes(4,'big'))[0];assert value==.2314453125
assert math.isclose(2/3/(5/6),.8)
# Complete reachable DFA for third-symbol-a, length at least six; partition refinement.
trans={i:{c:(i+1 if i!=2 else 3 if c=='a'else 7)for c in'ab'}for i in range(6)};trans[6]={c:6 for c in'ab'};trans[7]={c:7 for c in'ab'};parts=[{6},set(range(8))-{6}]
while True:
 groups={s:i for i,g in enumerate(parts)for s in g};new=[]
 for g in parts:
  split={}
  for st in g:split.setdefault(tuple(groups[trans[st][c]]for c in'ab'),set()).add(st)
  new.extend(split.values())
 if len(new)==len(parts):break
 parts=new
assert len(parts)==8
# Saturating counter excitation equations, every possible current state.
for state in range(4):
 a,b=state>>1,state&1;nextstate=min(state+1,3);assert (a^(not a and b))*2+(b^((not a)or(not b)))==nextstate
# Epsilon closure/transitions, directly transcribed from the table.
eps={0:{2},1:{2},2:{0},3:set()};a={0:{1},1:{2},2:set(),3:set()};b={0:{0},1:{3},2:set(),3:{2}}
def closure(S):
 old=set()
 while old!=S:old=S.copy();S|=set().union(*(eps[x]for x in S))
 return S
S=closure({2})
for c in'aba':S=closure(set().union(*((a if c=='a'else b)[x]for x in S)))
assert S=={0,1,2};assert all(len(v['solution']['steps'])>=2 for v in q.values())
print('2017 set 2:',len(checks),'NAT checks; schedule enumeration, priority timing, Huffman, DFA minimization, epsilon closure and flip-flop truth tables')
