// Authored numerical practice. Each family has ten parameter variations.
const families=[];
const add=(subject,topic,build)=>families.push({subject,topic,build});
const n=(value,unit='')=>String(Number(Number(value).toFixed(6)))+(unit?' '+unit:'');
const numeric=(question,value,reason,unit='')=>({question,correct:n(value,unit),distractors:[n(value+1,unit),n(value+2,unit),n(value+3,unit)],reason});
add('programming','Loop execution counts',i=>{
 const m=i+3;return numeric('A loop runs i from 1 through '+m+'. For each i, an inner loop runs j from 1 through i. How many times does the inner body execute?',m*(m+1)/2,'For i = 1, 2, …, '+m+', the body executes i times. Add the arithmetic sequence. Total = '+m+'('+m+' + 1)/2 = '+m*(m+1)/2+'. Both endpoints are included.');
});
add('programming','Row-major arrays',i=>{
 const cols=i+5,r=i+1,c=2,base=1000;return numeric('A zero-based row-major array has '+cols+' columns and 4-byte elements. Its base address is '+base+'. What is the byte address of element ['+r+']['+c+']?',base+4*(r*cols+c),'The element offset is row × columns + column = '+r+' × '+cols+' + '+c+' = '+(r*cols+c)+'. Multiply by 4 bytes, then add the base address. Address = '+base+' + '+(4*(r*cols+c))+'.');
});
add('programming','Stack operations',i=>{
 const m=i+6,k=i+2;return numeric('An empty stack receives pushes of integers 1 through '+m+' in order, followed by '+k+' pops. What value is now at the top?',m-k,'A stack removes the latest pushed value first. Popping '+k+' values removes '+m+' down through '+(m-k+1)+'. The next value is '+(m-k)+'. The stack is not empty.');
});
add('programming','Circular queues',i=>{
 const size=16,front=i+3,removed=7;return numeric('A circular queue uses indices 0 through '+(size-1)+'. Its front index is '+front+'. After '+removed+' valid dequeues, what is the front index?',(front+removed)%size,'Each dequeue advances front by one modulo the capacity. New front = ('+front+' + '+removed+') mod '+size+' = '+((front+removed)%size)+'. Assume sufficient elements are present.');
});
add('algorithms','Binary search',i=>{
 const k=i+3,size=2**k-1;return numeric('A sorted array contains '+size+' elements. Binary search always chooses the middle element. What is the maximum number of comparisons with array elements for a successful search?',k,'There are '+k+' levels in a complete binary search decision tree with '+size+' = 2^'+k+' − 1 elements. A deepest successful search compares one middle element per level, so it uses '+k+' comparisons.');
});
add('algorithms','Merge sort comparisons',i=>{
 const k=i+2,size=2**k;return numeric('Standard merge sort sorts '+size+' distinct elements by equal halves. A merge of two lists with a total of m elements uses at most m − 1 comparisons. What is the worst-case total?',size*k-size+1,'Let C(n) = 2C(n/2) + n − 1 with C(1)=0. For n = 2^k, summing the merge levels gives C(n)=n log₂ n − n + 1. Here n='+size+' and log₂ n='+k+', giving '+(size*k-size+1)+'.');
});
add('algorithms','Shortest paths',i=>{
 const a=i+2,b=i+5,c=i+4;return numeric('A directed graph has exactly these edges: S→A weight '+a+', A→T weight '+b+', S→B weight '+c+', B→T weight '+a+', and S→T weight '+(a+b+3)+'. What is the shortest S-to-T distance?',a+c,'Enumerate all S-to-T paths because there are no other edges. Via A the cost is '+(a+b)+', via B it is '+(a+c)+', and the direct edge costs '+(a+b+3)+'. The minimum is '+(a+c)+'.');
});
add('algorithms','Heap construction',i=>{
 const k=i+3,size=2**k-1;return numeric('A complete binary heap with '+size+' nodes has every level full. How many nodes are leaves?',2**(k-1),'A full binary tree with k levels has 2^(k−1) nodes on its last level. Here '+size+' = 2^'+k+' − 1, so all '+2**(k-1)+' nodes on level '+k+' are leaves.');
});
add('digital','Two’s-complement representation',i=>{
 const b=i+4;return numeric('What is the smallest integer representable in a '+b+'-bit two’s-complement word?',-(2**(b-1)),'Two’s complement uses the most significant bit with weight −2^(b−1). Setting it to 1 and every other bit to 0 gives the minimum, −2^'+(b-1)+' = '+(-(2**(b-1)))+'.');
});
add('digital','Multiplexers',i=>{
 const b=i+2;return numeric('A multiplexer selects exactly one of '+2**b+' data inputs. How many binary select inputs are required?',b,'With s select bits there are 2^s selection codes. To distinguish '+2**b+' inputs, 2^s = '+2**b+', so s='+b+'. Data inputs are not counted as select inputs.');
});
add('digital','Unsigned arithmetic',i=>{
 const b=i+4,a=2**b-3,c=i+7;return numeric('A '+b+'-bit unsigned adder computes '+a+' + '+c+' and discards the carry out. What unsigned value remains?',(a+c)%2**b,'The mathematical sum is '+(a+c)+'. Discarding the carry out retains the result modulo 2^'+b+' = '+2**b+'. The remainder is '+((a+c)%2**b)+'.');
});
add('digital','Decoders',i=>{
 const b=i+2;return numeric('An enabled binary decoder has '+b+' input bits and one output for every input combination. How many outputs does it have?',2**b,'There are 2 choices for each input bit. Thus '+b+' independent bits produce 2^'+b+' = '+2**b+' combinations, each mapped to a separate output.');
});
add('architecture','Page offsets',i=>{
 const b=i+8;return numeric('A byte-addressable machine uses pages of '+2**b+' bytes. How many address bits form the page offset?',b,'An offset chooses one byte within a page. A page of 2^'+b+' bytes needs '+b+' offset bits. The remaining address bits identify the page.');
});
add('architecture','Direct-mapped caches',i=>{
 const addr=24+i,index=6,offset=4;return numeric('A byte-addressable machine has '+addr+'-bit addresses. A direct-mapped cache has 64 lines and 16-byte blocks. How many address bits form the tag?',addr-index-offset,'The block offset requires log₂16=4 bits. The cache index requires log₂64=6 bits. Tag bits = '+addr+' − 4 − 6 = '+(addr-index-offset)+'.');
});
add('architecture','Instruction execution time',i=>{
 const count=(i+2)*1000,cpi=2,rate=100;return numeric('A processor executes '+count+' instructions at an average CPI of 2 and a 100 MHz clock. How many microseconds does execution take?',count*cpi/rate,'CPU cycles = instruction count × CPI = '+(count*cpi)+'. A 100 MHz clock performs 100 cycles per microsecond. Divide '+(count*cpi)+' by 100 to get '+count*cpi/rate+' microseconds.','µs');
});
add('architecture','Average memory access time',i=>{
 const hit=i+2,miss=5,penalty=80;return numeric('A cache has a '+hit+' ns hit time, a 5% miss rate and an 80 ns additional miss penalty. What is the average memory access time?',hit+miss/100*penalty,'AMAT = hit time + miss rate × additional miss penalty. Substitute '+hit+' + 0.05 × 80 = '+(hit+4)+' ns. The miss penalty is additional, so the hit time is counted once.','ns');
});
add('os','Round-robin scheduling',i=>{
 const jobs=i+3,quantum=4;return numeric(jobs+' processes arrive together at time 0 in queue order P1…P'+jobs+'. Every burst exceeds a 4 ms quantum, and context-switch time is zero. What is the first response time of the last process?',(jobs-1)*quantum,'Before the last process first runs, each of the '+(jobs-1)+' earlier processes uses exactly one quantum. First response time = '+(jobs-1)+' × 4 = '+((jobs-1)*4)+' ms.','ms');
});
add('os','Shortest-job-first scheduling',i=>{
 const a=i+2,b=a+2,c=b+3;return numeric('Three processes arrive at time 0 with CPU bursts '+a+', '+b+' and '+c+' ms. Under non-preemptive shortest-job-first with zero overhead, what is the waiting time of the longest job?',a+b,'SJF runs the bursts in ascending order: '+a+', '+b+', '+c+'. The longest job starts after the first two complete, so it waits '+a+' + '+b+' = '+(a+b)+' ms.','ms');
});
add('os','Page allocation',i=>{
 const bytes=(i+3)*4096+37;return numeric('A process needs '+bytes+' bytes, and each page holds 4096 bytes. What is the minimum number of pages needed?',i+4,'Divide the required space by page size and round upward. The process uses '+(i+3)+' complete pages and 37 bytes in another page, so it needs '+(i+4)+' pages. Internal fragmentation does not remove that final page.');
});
add('os','Address translation',i=>{
 const frame=i+5,size=1024,offset=i*17+9;return numeric('A virtual address translates to physical frame '+frame+' with byte offset '+offset+'. Frames are 1024 bytes and numbered from zero. What is the physical byte address?',frame*size+offset,'The base byte address of frame f is f × frame size. Add the byte offset: '+frame+' × 1024 + '+offset+' = '+(frame*size+offset)+'. The offset is smaller than one frame.');
});
add('dbms','Join cardinality',i=>{
 const parents=i+4,children=3;return numeric('Table Parent has '+parents+' rows with distinct primary keys. Child contains exactly three rows referencing each parent, and every reference is valid. How many rows result from Parent INNER JOIN Child on that key?',parents*children,'Each child row matches exactly one parent row because the parent key is unique. There are '+parents+' × 3 = '+parents*children+' child rows. Thus the inner join returns '+parents*children+' rows, with one result per child.');
});
add('dbms','Cartesian products',i=>{
 const a=i+3,b=i+7;return numeric('Relations R and S contain '+a+' and '+b+' tuples respectively. Under relational set semantics, with disjoint attribute names, how many tuples are in R × S?',a*b,'Every tuple of R pairs with every tuple of S. The disjoint attributes make each ordered pairing distinct. The product therefore has '+a+' × '+b+' = '+a*b+' tuples.');
});
add('dbms','Candidate key size',i=>{
 const extras=i+1;return numeric('Relation R has attributes A, B, C and '+extras+' additional attributes X1…X'+extras+'. The only nontrivial dependencies are A→B and B→C. How many attributes are in its only candidate key?',extras+1,'A cannot be derived from other attributes, so every key must include A. None of the X attributes appears on a dependency right-hand side, so each must also be included. A derives B and C through transitivity. The minimal key is A plus all '+extras+' X attributes, giving '+(extras+1)+'.');
});
add('networks','Packet serialization',i=>{
 const bytes=(i+2)*125,mbps=10;return numeric('A '+bytes+'-byte packet is sent over a 10 Mbit/s link. Ignore headers, propagation and queuing. What is its serialization delay in microseconds?',bytes*8/mbps,'Convert bytes to bits: '+bytes+' × 8 = '+bytes*8+'. A 10 Mbit/s link sends 10 bits per microsecond. Delay = '+bytes*8+' / 10 = '+bytes*8/mbps+' µs.','µs');
});
add('networks','IPv4 subnet capacity',i=>{
 const prefix=20+i;return numeric('An IPv4 subnet has prefix /'+prefix+'. Under conventional subnetting, excluding its network and broadcast addresses, how many host addresses are usable?',2**(32-prefix)-2,'There are 32 − '+prefix+' = '+(32-prefix)+' host bits, giving 2^'+(32-prefix)+' total addresses. Reserve one network address and one broadcast address, so usable hosts = '+(2**(32-prefix)-2)+'. This prefix is shorter than /31.');
});
add('networks','Bandwidth-delay product',i=>{
 const rate=i+2,rtt=20;return numeric('A link carries '+rate+' Mbit/s and has a 20 ms round-trip time. How many bits are in the bandwidth-delay product calculated using this RTT?',rate*20000,'Convert the rate to '+rate+' × 10⁶ bits/s and RTT to 0.020 seconds. Multiply to obtain '+rate+' × 10⁶ × 0.020 = '+rate*20000+' bits.','bits');
});
add('networks','Store-and-forward delay',i=>{
 const links=i+2,bytes=1000,rate=10;return numeric('A 1000-byte packet traverses '+links+' identical 10 Mbit/s links using store-and-forward switching. Ignore processing, propagation and queues. What is its end-to-end delay?',links*800,'One link serializes 8000 bits at 10 bits per microsecond, taking 800 µs. Each router waits for the complete packet before forwarding, so one packet incurs '+links+' serializations. Total = '+links+' × 800 = '+links*800+' µs.','µs');
});
add('toc','Counting fixed-length strings',i=>{
 const length=i+2;return numeric('How many distinct strings of length '+length+' exist over the alphabet {a,b,c}?',3**length,'At each of '+length+' positions there are 3 independent choices. Apply the multiplication rule: 3^'+length+' = '+3**length+'. The empty string is irrelevant because the specified length is positive.');
});
add('toc','Subset construction',i=>{
 const states=i+3;return numeric('An NFA has '+states+' states. In subset construction, what is the maximum number of DFA states before unreachable subsets are removed?',2**states,'A DFA state represents a subset of NFA states. A set of '+states+' states has 2^'+states+' subsets, including the empty subset. Hence '+2**states+' is the upper bound, whether or not every subset is reachable.');
});
add('toc','DFA state lower bounds',i=>{
 const mod=i+2;return numeric('For a unary alphabet {a}, what is the minimum number of DFA states recognizing strings whose length is divisible by '+mod+'?',mod,'Track the current length modulo '+mod+'. This constructs a '+mod+'-state DFA. Every two distinct remainders are distinguishable by appending enough a symbols to make one remainder 0, so fewer states cannot suffice.');
});
add('compiler','Common subexpression elimination',i=>{
 const uses=i+3;return numeric('A straight-line block assigns '+uses+' results y1…y'+uses+', each using the expression (a+b) multiplied by a different nonzero constant. Without algebraic rewrites, after sharing the common (a+b), how many arithmetic operations remain?',uses+1,'Compute a+b once with one addition. Each of the '+uses+' results still needs one multiplication by its own constant. Total arithmetic operations = 1 + '+uses+' = '+(uses+1)+'. Only common-subexpression sharing is applied.');
});
add('compiler','Expression tree evaluation',i=>{
 const height=i+1;return numeric('A full balanced binary expression tree has '+height+' operator levels, with distinct variable leaves. Using two-address operations, no spilling and an optimal evaluation order, how many registers does the Sethi–Ullman scheme require?',height+1,'A leaf needs one register. When both child subtrees require the same number r of registers, their parent requires r+1 because one child result must be kept while evaluating the other. Starting at 1 and applying '+height+' levels gives '+(height+1)+'.');
});
add('compiler','Postfix evaluation stack',i=>{
 const operands=i+4;return numeric('A postfix evaluator reads '+operands+' operands first, followed by '+(operands-1)+' binary + operators. What is the maximum operand-stack depth?',operands,'Each operand is pushed, so after reading all operands the depth is '+operands+'. Every binary addition pops two values and pushes one, reducing the depth by one. Therefore the maximum occurs immediately before the first addition.');
});
add('discrete','Complete graphs',i=>{
 const vertices=i+4;return numeric('How many edges are in an undirected simple complete graph on '+vertices+' vertices?',vertices*(vertices-1)/2,'Each edge corresponds to an unordered pair of distinct vertices. Count pairs with n(n−1)/2. Here '+vertices+' × '+(vertices-1)+' / 2 = '+vertices*(vertices-1)/2+'. Self-loops and parallel edges are excluded.');
});
add('discrete','Trees',i=>{
 const vertices=i+7;return numeric('An undirected tree contains '+vertices+' vertices. How many edges does it contain?',vertices-1,'Every finite tree is connected and acyclic. Such a graph has exactly n−1 edges. Substituting n='+vertices+' gives '+(vertices-1)+'. Adding one more edge would create a cycle.');
});
add('discrete','Power sets',i=>{
 const elements=i+3;return numeric('A set S contains '+elements+' elements. How many subsets does S have, including the empty set and S itself?',2**elements,'For each element independently choose whether to include it. This gives 2 choices at each of '+elements+' positions, or 2^'+elements+' = '+2**elements+' subsets.');
});
add('discrete','Ordered selections',i=>{
 const choices=i+5;return numeric('From '+choices+' distinct candidates, one chair and one different secretary are chosen. How many assignments are possible?',choices*(choices-1),'There are '+choices+' choices for chair. Once the chair is selected, '+(choices-1)+' candidates remain for secretary. The roles differ, so order matters. Multiply to get '+choices*(choices-1)+'.');
});
add('math','Determinants',i=>{
 const a=i+2,b=i+4;return numeric('What is the determinant of the matrix with rows ('+a+', 2) and (3, '+b+')?',a*b-6,'For a 2×2 matrix, det = ad − bc. Here ad = '+a+' × '+b+' = '+a*b+' and bc = 2 × 3 = 6. Subtract to obtain '+(a*b-6)+'.');
});
add('math','Polynomial differentiation',i=>{
 const power=i+2;return numeric('If f(x)=x^'+power+', what is f′(2)?',power*2**(power-1),'The power rule gives f′(x)='+power+'x^'+(power-1)+'. Evaluate at x=2: '+power+' × 2^'+(power-1)+' = '+power*2**(power-1)+'.');
});
add('math','Definite integrals',i=>{
 const a=i+3,b=i+2;return numeric('Evaluate the definite integral of '+a+'x with respect to x from 0 to '+b+'.',a*b*b/2,'An antiderivative is '+a+'x²/2. Substitute the upper and lower limits: '+a+'('+b+'² − 0²)/2 = '+a*b*b/2+'.');
});
export const extendedCSQuestions=families.flatMap(({subject,topic,build},family)=>Array.from({length:10},(_,i)=>({
 id:'cs-extra-v1-'+(family+1)+'-'+(i+1),subject:'cs-'+subject,topic,...build(i)
})));
