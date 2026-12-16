export const csSubjects = [
  {
    "id": "cs-programming",
    "name": "Programming and Data Structures",
    "scope": "C programming, recursion, arrays, lists, stacks, queues, trees and hashing",
    "topics": [
      {
        "title": "C expressions and parameter passing",
        "theory": "A variable names a stored value. C passes function arguments by value: changing an ordinary parameter does not change the caller’s variable. A pointer parameter can be used to modify the pointed-to object. Integer division truncates toward zero when both operands are integers. Avoid expressions that modify the same scalar without the sequencing required by C.",
        "example": "For int x=7, the expression x/2 evaluates to 3. Calling f(x) with void f(int a){a=0;} leaves x equal to 7.",
        "quiz": {
          "question": "In C, what does 7/2 evaluate to when both operands are int?",
          "correct": "3",
          "distractors": [
            "3.5",
            "4",
            "Undefined in every case"
          ],
          "reason": "Both operands are integers, so division truncates toward zero."
        },
        "terms": [
          [
            "Variable",
            "A named object holding a value"
          ],
          [
            "Pointer",
            "A value representing an address"
          ],
          [
            "Pass by value",
            "A function receives a copy of an argument value"
          ],
          [
            "Recursion",
            "A function solves a problem using smaller calls to itself"
          ]
        ]
      },
      {
        "title": "Stacks, queues and binary search trees",
        "theory": "A stack removes the most recently inserted element. A queue removes the earliest inserted element. A binary search tree keeps smaller keys on the left and larger keys on the right for distinct keys. Its search time is proportional to height, so an unbalanced tree can take linear time. A balanced search tree keeps height logarithmic.",
        "example": "Push 4 then 9 onto a stack: the next pop returns 9. Enqueue 4 then 9: the next dequeue returns 4.",
        "quiz": {
          "question": "Push 2, push 5, pop, then push 8. Which value is popped next?",
          "correct": "8",
          "distractors": [
            "2",
            "5",
            "The stack is empty"
          ],
          "reason": "After popping 5, the stack contains 2; pushing 8 makes 8 the top."
        },
        "terms": [
          [
            "Stack",
            "A last-in first-out data structure"
          ],
          [
            "Queue",
            "A first-in first-out data structure"
          ],
          [
            "Tree height",
            "The number of edges on a longest root-to-leaf path"
          ],
          [
            "Hash collision",
            "Different keys map to the same table slot"
          ]
        ]
      }
    ],
    "matches": [
      [
        "Variable",
        "A named object holding a value"
      ],
      [
        "Pointer",
        "A value representing an address"
      ],
      [
        "Pass by value",
        "A function receives a copy of an argument value"
      ],
      [
        "Recursion",
        "A function solves a problem using smaller calls to itself"
      ],
      [
        "Stack",
        "A last-in first-out data structure"
      ],
      [
        "Queue",
        "A first-in first-out data structure"
      ],
      [
        "Tree height",
        "The number of edges on a longest root-to-leaf path"
      ],
      [
        "Hash collision",
        "Different keys map to the same table slot"
      ]
    ]
  },
  {
    "id": "cs-algorithms",
    "name": "Algorithms",
    "scope": "Asymptotics, searching, sorting, divide and conquer, greedy methods, dynamic programming and graphs",
    "topics": [
      {
        "title": "Growth rates and binary search",
        "theory": "Asymptotic analysis describes how resource use grows with input size. Big O is an upper bound, Omega a lower bound and Theta a tight bound. Binary search repeatedly halves an ordered search interval; it needs a sorted array or equivalent ordered random access. Linear search may inspect every element.",
        "example": "After k halvings the remaining size is about n/2^k. Requiring this to reach 1 gives k about log2(n).",
        "quiz": {
          "question": "What is the tight worst-case comparison bound for binary search on a sorted array?",
          "correct": "Theta(log n)",
          "distractors": [
            "Theta(n)",
            "Theta(n log n)",
            "Theta(n squared)"
          ],
          "reason": "Each comparison halves the remaining interval."
        },
        "terms": [
          [
            "Big O",
            "An asymptotic upper bound"
          ],
          [
            "Theta",
            "An asymptotically tight bound"
          ],
          [
            "Binary search",
            "Search by repeatedly halving an ordered interval"
          ],
          [
            "Divide and conquer",
            "Solve subproblems and combine their results"
          ]
        ]
      },
      {
        "title": "Graph traversal and shortest paths",
        "theory": "Breadth-first search explores vertices by distance in number of edges using a queue. Depth-first search follows a path before backtracking, using recursion or a stack. With adjacency lists both traversals take O(V+E). BFS gives shortest paths by edge count in an unweighted graph. Dijkstra’s algorithm requires nonnegative edge weights for its usual correctness guarantee.",
        "example": "In edges A-B, A-C and B-D, BFS from A visits A, then B and C, then D. D has distance 2.",
        "quiz": {
          "question": "Which algorithm finds shortest paths by edge count in an unweighted graph?",
          "correct": "Breadth-first search",
          "distractors": [
            "Depth-first search in all cases",
            "Binary search",
            "Heap sort"
          ],
          "reason": "BFS explores increasing edge-distance layers."
        },
        "terms": [
          [
            "BFS",
            "Traversal using a queue and distance layers"
          ],
          [
            "DFS",
            "Traversal that explores deeply before backtracking"
          ],
          [
            "Relaxation",
            "Update a distance using a potentially shorter path"
          ],
          [
            "Dynamic programming",
            "Reuse stored solutions to overlapping subproblems"
          ]
        ]
      }
    ],
    "matches": [
      [
        "Big O",
        "An asymptotic upper bound"
      ],
      [
        "Theta",
        "An asymptotically tight bound"
      ],
      [
        "Binary search",
        "Search by repeatedly halving an ordered interval"
      ],
      [
        "Divide and conquer",
        "Solve subproblems and combine their results"
      ],
      [
        "BFS",
        "Traversal using a queue and distance layers"
      ],
      [
        "DFS",
        "Traversal that explores deeply before backtracking"
      ],
      [
        "Relaxation",
        "Update a distance using a potentially shorter path"
      ],
      [
        "Dynamic programming",
        "Reuse stored solutions to overlapping subproblems"
      ]
    ]
  },
  {
    "id": "cs-digital",
    "name": "Digital Logic",
    "scope": "Boolean algebra, minimization, number representations, combinational and sequential circuits",
    "topics": [
      {
        "title": "Boolean algebra and logic gates",
        "theory": "Boolean variables take values 0 and 1. AND is 1 only when all inputs are 1; OR is 1 when at least one input is 1. NOT complements a bit. De Morgan’s laws exchange AND and OR when complementing each input. A truth table lists the output for every input combination.",
        "example": "For A=1 and B=0, A AND B=0 while A OR B=1. NOT(A AND B) equals (NOT A) OR (NOT B).",
        "quiz": {
          "question": "Which expression equals NOT(A AND B)?",
          "correct": "(NOT A) OR (NOT B)",
          "distractors": [
            "(NOT A) AND (NOT B)",
            "A OR B",
            "A AND (NOT B)"
          ],
          "reason": "De Morgan’s law complements each operand and changes AND to OR."
        },
        "terms": [
          [
            "AND",
            "A gate true only when every input is true"
          ],
          [
            "OR",
            "A gate true when at least one input is true"
          ],
          [
            "NOT",
            "A gate that complements its input"
          ],
          [
            "Truth table",
            "A table of outputs for all input combinations"
          ]
        ]
      },
      {
        "title": "Two’s complement and sequential state",
        "theory": "An n-bit two’s-complement integer ranges from -2^(n-1) to 2^(n-1)-1. Negate by complementing the bits and adding one, provided the result is representable. Combinational output depends only on current inputs. Sequential output or next state also depends on stored state. Flip-flops provide state storage.",
        "example": "In 4 bits, 3 is 0011. Complement to 1100 and add 1 to get 1101, representing -3.",
        "quiz": {
          "question": "What is the range of a 4-bit two’s-complement integer?",
          "correct": "-8 to 7",
          "distractors": [
            "-7 to 7",
            "0 to 15",
            "-8 to 8"
          ],
          "reason": "With four bits the bounds are -2^3 and 2^3-1."
        },
        "terms": [
          [
            "Two’s complement",
            "A signed binary representation with an asymmetric range"
          ],
          [
            "Flip-flop",
            "A clocked one-bit state storage element"
          ],
          [
            "Combinational circuit",
            "A circuit whose outputs depend only on present inputs"
          ],
          [
            "Sequential circuit",
            "A circuit whose behaviour depends on stored state"
          ]
        ]
      }
    ],
    "matches": [
      [
        "AND",
        "A gate true only when every input is true"
      ],
      [
        "OR",
        "A gate true when at least one input is true"
      ],
      [
        "NOT",
        "A gate that complements its input"
      ],
      [
        "Truth table",
        "A table of outputs for all input combinations"
      ],
      [
        "Two’s complement",
        "A signed binary representation with an asymmetric range"
      ],
      [
        "Flip-flop",
        "A clocked one-bit state storage element"
      ],
      [
        "Combinational circuit",
        "A circuit whose outputs depend only on present inputs"
      ],
      [
        "Sequential circuit",
        "A circuit whose behaviour depends on stored state"
      ]
    ]
  },
  {
    "id": "cs-architecture",
    "name": "Computer Organization and Architecture",
    "scope": "Instructions, addressing, CPU datapath, pipelining, cache and I/O",
    "topics": [
      {
        "title": "CPU performance and instruction execution",
        "theory": "A CPU fetches instructions, decodes them and executes operations. CPU time equals instruction count times average cycles per instruction times clock-cycle time. Clock frequency is the reciprocal of cycle time. Faster clock frequency alone does not guarantee faster execution if instruction count or CPI changes.",
        "example": "A program with 100 million instructions, CPI 2 and a 1 GHz clock takes 0.2 seconds of CPU time.",
        "quiz": {
          "question": "100 million instructions at CPI 2 on a 1 GHz CPU require how much CPU time?",
          "correct": "0.2 seconds",
          "distractors": [
            "0.1 seconds",
            "2 seconds",
            "20 seconds"
          ],
          "reason": "Time = 100 million × 2 / 1 billion = 0.2 seconds."
        },
        "terms": [
          [
            "Instruction count",
            "The number of executed instructions"
          ],
          [
            "CPI",
            "Average clock cycles per instruction"
          ],
          [
            "Clock period",
            "Time taken by one clock cycle"
          ],
          [
            "Pipeline hazard",
            "A condition preventing the next instruction step from proceeding normally"
          ]
        ]
      },
      {
        "title": "Cache and memory hierarchy",
        "theory": "A cache stores selected memory blocks near the processor. A hit finds a requested block in the cache; a miss requires a slower level. In a simple nonoverlapping model average memory access time is hit time plus miss rate times miss penalty. Associativity determines where a block may be placed.",
        "example": "Hit time 1 ns, miss rate 0.1 and extra miss penalty 50 ns give AMAT = 1 + 0.1 × 50 = 6 ns.",
        "quiz": {
          "question": "For hit time 2 ns, miss rate 0.05 and extra miss penalty 40 ns, what is AMAT?",
          "correct": "4 ns",
          "distractors": [
            "2 ns",
            "40 ns",
            "42 ns"
          ],
          "reason": "AMAT = 2 + 0.05 × 40 = 4 ns."
        },
        "terms": [
          [
            "Cache hit",
            "A requested block is found in the cache"
          ],
          [
            "Cache miss",
            "A requested block is absent from the cache"
          ],
          [
            "Locality",
            "Accesses tend to reuse nearby or recently used data"
          ],
          [
            "DMA",
            "A device transfers blocks to memory without CPU involvement for each word"
          ]
        ]
      }
    ],
    "matches": [
      [
        "Instruction count",
        "The number of executed instructions"
      ],
      [
        "CPI",
        "Average clock cycles per instruction"
      ],
      [
        "Clock period",
        "Time taken by one clock cycle"
      ],
      [
        "Pipeline hazard",
        "A condition preventing the next instruction step from proceeding normally"
      ],
      [
        "Cache hit",
        "A requested block is found in the cache"
      ],
      [
        "Cache miss",
        "A requested block is absent from the cache"
      ],
      [
        "Locality",
        "Accesses tend to reuse nearby or recently used data"
      ],
      [
        "DMA",
        "A device transfers blocks to memory without CPU involvement for each word"
      ]
    ]
  },
  {
    "id": "cs-os",
    "name": "Operating Systems",
    "scope": "Processes, threads, synchronization, deadlocks, scheduling, virtual memory and file systems",
    "topics": [
      {
        "title": "Processes and CPU scheduling",
        "theory": "A process is a program in execution with its execution state and address space. Threads within a process share resources but have their own execution state. Waiting time counts time ready but not running. Turnaround time is completion time minus arrival time. Scheduling policy determines which ready task runs next.",
        "example": "Two jobs arrive at time 0 with bursts 3 and 5. FCFS running the 3-unit job first gives waits 0 and 3, averaging 1.5 units.",
        "quiz": {
          "question": "Two jobs arriving at time 0 have CPU bursts 4 and 6. FCFS runs the 4-unit job first. What is average waiting time?",
          "correct": "2 time units",
          "distractors": [
            "0 time units",
            "5 time units",
            "4 time units"
          ],
          "reason": "The waits are 0 and 4, so their average is 2."
        },
        "terms": [
          [
            "Process",
            "A program in execution with its state and resources"
          ],
          [
            "Thread",
            "An execution flow within a process"
          ],
          [
            "Waiting time",
            "Time spent ready but not running"
          ],
          [
            "Turnaround time",
            "Completion time minus arrival time"
          ]
        ]
      },
      {
        "title": "Virtual memory and synchronization",
        "theory": "Paging divides a virtual address into a page number and an offset. Page tables translate page numbers to physical frames; the offset is unchanged. A critical section accesses shared state that needs protection. Mutual exclusion allows at most one participant into the protected section at a time. A mutex does not by itself prove deadlock freedom for an entire program.",
        "example": "With 4096-byte pages, the offset occupies 12 bits because 4096=2^12. A 32-bit virtual address then has a 20-bit page number.",
        "quiz": {
          "question": "With 4 KiB pages, how many bits are in the page offset?",
          "correct": "12",
          "distractors": [
            "4",
            "10",
            "20"
          ],
          "reason": "4 KiB = 4096 bytes = 2^12 bytes."
        },
        "terms": [
          [
            "Page table",
            "A mapping from virtual page numbers to physical frames"
          ],
          [
            "Page fault",
            "An access requiring operating-system handling for a nonpresent page"
          ],
          [
            "Critical section",
            "Code accessing shared state requiring controlled access"
          ],
          [
            "Mutual exclusion",
            "At most one participant enters a protected section at a time"
          ]
        ]
      }
    ],
    "matches": [
      [
        "Process",
        "A program in execution with its state and resources"
      ],
      [
        "Thread",
        "An execution flow within a process"
      ],
      [
        "Waiting time",
        "Time spent ready but not running"
      ],
      [
        "Turnaround time",
        "Completion time minus arrival time"
      ],
      [
        "Page table",
        "A mapping from virtual page numbers to physical frames"
      ],
      [
        "Page fault",
        "An access requiring operating-system handling for a nonpresent page"
      ],
      [
        "Critical section",
        "Code accessing shared state requiring controlled access"
      ],
      [
        "Mutual exclusion",
        "At most one participant enters a protected section at a time"
      ]
    ]
  },
  {
    "id": "cs-dbms",
    "name": "Database Management Systems",
    "scope": "Relational algebra, SQL, keys, dependencies, normalization, transactions and indexing",
    "topics": [
      {
        "title": "Keys and functional dependencies",
        "theory": "A functional dependency X → Y says tuples agreeing on X must agree on Y. A superkey uniquely identifies a tuple. A candidate key is a minimal superkey: removing any attribute loses the identifying property. Attribute closure repeatedly applies dependencies to find all attributes determined by a set.",
        "example": "For R(A,B,C), dependencies A → B and B → C imply A+ = {A,B,C}; A is a candidate key if no smaller set determines the relation.",
        "quiz": {
          "question": "For R(A,B,C) with A → B and B → C, what is A+?",
          "correct": "{A,B,C}",
          "distractors": [
            "{A}",
            "{A,B}",
            "{B,C}"
          ],
          "reason": "Start with A, add B using A → B, then C using B → C."
        },
        "terms": [
          [
            "Functional dependency",
            "Agreement on one attribute set forces agreement on another"
          ],
          [
            "Superkey",
            "An attribute set that uniquely identifies a tuple"
          ],
          [
            "Candidate key",
            "A minimal superkey"
          ],
          [
            "Normalization",
            "Organizing relations using dependencies to reduce anomalies"
          ]
        ]
      },
      {
        "title": "SQL joins and transactions",
        "theory": "A join combines rows satisfying a predicate. An inner join keeps matching pairs; a left outer join also preserves unmatched left rows with NULLs on the right. COUNT(*) counts rows, while COUNT(column) ignores NULL in that column. Transactions group operations; atomicity requires all-or-nothing effects and isolation controls interference between concurrent transactions.",
        "example": "For a column containing 2, NULL and 5, COUNT(*) is 3 and COUNT(column) is 2.",
        "quiz": {
          "question": "A table has three rows with values 1, NULL and 3 in column x. What is COUNT(x)?",
          "correct": "2",
          "distractors": [
            "0",
            "1",
            "3"
          ],
          "reason": "COUNT(x) counts only non-NULL values."
        },
        "terms": [
          [
            "Inner join",
            "Combine only rows satisfying the join predicate"
          ],
          [
            "Left outer join",
            "Preserve every left row and matching right rows"
          ],
          [
            "Atomicity",
            "A transaction has all-or-nothing effects"
          ],
          [
            "Isolation",
            "Concurrent transactions are controlled to limit interference"
          ]
        ]
      }
    ],
    "matches": [
      [
        "Functional dependency",
        "Agreement on one attribute set forces agreement on another"
      ],
      [
        "Superkey",
        "An attribute set that uniquely identifies a tuple"
      ],
      [
        "Candidate key",
        "A minimal superkey"
      ],
      [
        "Normalization",
        "Organizing relations using dependencies to reduce anomalies"
      ],
      [
        "Inner join",
        "Combine only rows satisfying the join predicate"
      ],
      [
        "Left outer join",
        "Preserve every left row and matching right rows"
      ],
      [
        "Atomicity",
        "A transaction has all-or-nothing effects"
      ],
      [
        "Isolation",
        "Concurrent transactions are controlled to limit interference"
      ]
    ]
  },
  {
    "id": "cs-networks",
    "name": "Computer Networks",
    "scope": "Layering, Ethernet, IP, routing, TCP/UDP, flow control and application protocols",
    "topics": [
      {
        "title": "Layering and IPv4 subnetting",
        "theory": "Layers separate responsibilities. IP provides addressing and forwarding across networks; TCP supplies a reliable ordered byte stream above IP. An IPv4 prefix /p leaves 32-p host bits. Under conventional subnet addressing, reserve the all-zero host part for the network and the all-one host part for broadcast; /31 and /32 have special uses.",
        "example": "A /24 block has 2^8 = 256 addresses and conventionally 254 assignable host addresses.",
        "quiz": {
          "question": "How many total IPv4 addresses are in a /26 block?",
          "correct": "64",
          "distractors": [
            "26",
            "62",
            "256"
          ],
          "reason": "There are 32-26=6 host bits, giving 2^6=64 total addresses."
        },
        "terms": [
          [
            "IP address",
            "A network-layer address identifying an interface"
          ],
          [
            "Subnet prefix",
            "The leading address bits identifying a network block"
          ],
          [
            "Router",
            "A device forwarding packets between networks"
          ],
          [
            "TCP",
            "A transport protocol providing an ordered reliable byte stream"
          ]
        ]
      },
      {
        "title": "Transmission delay and flow control",
        "theory": "Transmission delay is packet length divided by link rate. Propagation delay is distance divided by signal speed. They measure different things: serialization versus travel. A sliding window limits unacknowledged data. Ignoring headers and losses, a large enough window must cover the bandwidth-delay product to keep a link busy.",
        "example": "A 1000-byte packet contains 8000 bits. At 1 Mbps its transmission delay is 8000/1000000 = 8 ms.",
        "quiz": {
          "question": "What is the transmission delay for 1500 bytes at 1 Mbps?",
          "correct": "12 ms",
          "distractors": [
            "1.5 ms",
            "1500 ms",
            "0.012 ms"
          ],
          "reason": "1500 × 8 / 1000000 seconds equals 0.012 seconds."
        },
        "terms": [
          [
            "Transmission delay",
            "Time to put all packet bits on a link"
          ],
          [
            "Propagation delay",
            "Time for a signal to travel through a link"
          ],
          [
            "Sliding window",
            "A bound on outstanding unacknowledged data"
          ],
          [
            "UDP",
            "A datagram transport protocol without built-in reliable delivery"
          ]
        ]
      }
    ],
    "matches": [
      [
        "IP address",
        "A network-layer address identifying an interface"
      ],
      [
        "Subnet prefix",
        "The leading address bits identifying a network block"
      ],
      [
        "Router",
        "A device forwarding packets between networks"
      ],
      [
        "TCP",
        "A transport protocol providing an ordered reliable byte stream"
      ],
      [
        "Transmission delay",
        "Time to put all packet bits on a link"
      ],
      [
        "Propagation delay",
        "Time for a signal to travel through a link"
      ],
      [
        "Sliding window",
        "A bound on outstanding unacknowledged data"
      ],
      [
        "UDP",
        "A datagram transport protocol without built-in reliable delivery"
      ]
    ]
  },
  {
    "id": "cs-toc",
    "name": "Theory of Computation",
    "scope": "Regular languages, automata, grammars, pushdown automata, Turing machines and decidability",
    "topics": [
      {
        "title": "Finite automata and regular languages",
        "theory": "A deterministic finite automaton has a finite set of states and exactly one next state for each state-symbol pair. It accepts when input ends in an accepting state. Nondeterministic finite automata recognize the same language class as DFAs. Regular expressions also describe regular languages.",
        "example": "To recognize binary strings ending in 1, track whether the last symbol was 1. The start state is nonaccepting; the state for last symbol 1 accepts.",
        "quiz": {
          "question": "Which machine class recognizes exactly the regular languages?",
          "correct": "Finite automata",
          "distractors": [
            "Only Turing machines with infinite tape",
            "Only pushdown automata with two stacks",
            "Only nondeterministic Turing machines"
          ],
          "reason": "DFAs and NFAs both recognize exactly regular languages."
        },
        "terms": [
          [
            "DFA",
            "A finite automaton with one transition per state and input symbol"
          ],
          [
            "Accepting state",
            "A state that accepts if input ends there"
          ],
          [
            "Regular expression",
            "An algebraic description of a regular language"
          ],
          [
            "NFA",
            "A finite automaton allowing multiple possible next states"
          ]
        ]
      },
      {
        "title": "Context-free grammars and undecidability",
        "theory": "A context-free grammar replaces one nonterminal at a time using productions. A pushdown automaton adds a stack to finite control and recognizes context-free languages. The language a^n b^n for n at least zero is context-free but not regular. The halting problem has no algorithm deciding halting for every arbitrary program-input pair.",
        "example": "The grammar S → aSb | epsilon generates epsilon, ab, aabb and aaabbb by adding matched outer a and b symbols.",
        "quiz": {
          "question": "Which grammar generates a^n b^n for n at least zero?",
          "correct": "S → aSb | epsilon",
          "distractors": [
            "S → aS | bS | epsilon",
            "S → abS | epsilon",
            "S → aS | b"
          ],
          "reason": "Each recursive step adds one a before and one b after the previous string."
        },
        "terms": [
          [
            "Context-free grammar",
            "A grammar with a single nonterminal on each production left side"
          ],
          [
            "Pushdown automaton",
            "An automaton equipped with a stack"
          ],
          [
            "Decidable language",
            "A language with a decider that halts on every input"
          ],
          [
            "Halting problem",
            "The undecidable problem of whether an arbitrary program halts on an input"
          ]
        ]
      }
    ],
    "matches": [
      [
        "DFA",
        "A finite automaton with one transition per state and input symbol"
      ],
      [
        "Accepting state",
        "A state that accepts if input ends there"
      ],
      [
        "Regular expression",
        "An algebraic description of a regular language"
      ],
      [
        "NFA",
        "A finite automaton allowing multiple possible next states"
      ],
      [
        "Context-free grammar",
        "A grammar with a single nonterminal on each production left side"
      ],
      [
        "Pushdown automaton",
        "An automaton equipped with a stack"
      ],
      [
        "Decidable language",
        "A language with a decider that halts on every input"
      ],
      [
        "Halting problem",
        "The undecidable problem of whether an arbitrary program halts on an input"
      ]
    ]
  },
  {
    "id": "cs-compiler",
    "name": "Compiler Design",
    "scope": "Lexical analysis, parsing, syntax-directed translation, intermediate code and optimization",
    "topics": [
      {
        "title": "Lexical analysis and parsing",
        "theory": "A lexer groups source characters into tokens such as identifiers and operators. A parser checks how tokens fit grammatical structure and builds a syntax representation. Lexical errors and syntax errors occur at different stages. Operator precedence and associativity determine grouping when the grammar or parser resolves expressions.",
        "example": "For x = a + 3, tokens include identifier x, assignment, identifier a, plus and integer literal 3. Multiplication groups before addition in conventional arithmetic.",
        "quiz": {
          "question": "Which compiler phase converts a character stream into tokens?",
          "correct": "Lexical analysis",
          "distractors": [
            "Register allocation",
            "Code optimization",
            "Instruction scheduling"
          ],
          "reason": "The lexical analyzer recognizes token patterns in the input characters."
        },
        "terms": [
          [
            "Token",
            "A classified unit produced by lexical analysis"
          ],
          [
            "Parser",
            "A component that checks token structure against a grammar"
          ],
          [
            "Syntax tree",
            "A tree representing the syntactic structure of an expression or program"
          ],
          [
            "Precedence",
            "A rule determining which operators bind more tightly"
          ]
        ]
      },
      {
        "title": "Intermediate code and data-flow optimization",
        "theory": "Intermediate representations separate source analysis from machine-specific generation. Three-address code splits complex expressions into small operations. Common subexpression elimination reuses an earlier computed expression only when its operands have not changed and semantics permit it. Liveness analysis asks whether a value may be used on a future path before redefinition.",
        "example": "For x=(a+b)*(a+b), compute t1=a+b then x=t1*t1 if a and b are unchanged and the operations have no relevant side effects.",
        "quiz": {
          "question": "Which optimization reuses a previously computed a+b when a and b have not changed?",
          "correct": "Common subexpression elimination",
          "distractors": [
            "Lexical analysis",
            "Parsing",
            "Macro expansion"
          ],
          "reason": "The repeated expression has an available value that can be reused safely."
        },
        "terms": [
          [
            "Intermediate representation",
            "A program form between source syntax and target machine code"
          ],
          [
            "Three-address code",
            "An intermediate form with simple operations and explicit temporaries"
          ],
          [
            "Basic block",
            "A straight-line code region with one entry and one exit"
          ],
          [
            "Live variable",
            "A variable whose value may be read before being redefined"
          ]
        ]
      }
    ],
    "matches": [
      [
        "Token",
        "A classified unit produced by lexical analysis"
      ],
      [
        "Parser",
        "A component that checks token structure against a grammar"
      ],
      [
        "Syntax tree",
        "A tree representing the syntactic structure of an expression or program"
      ],
      [
        "Precedence",
        "A rule determining which operators bind more tightly"
      ],
      [
        "Intermediate representation",
        "A program form between source syntax and target machine code"
      ],
      [
        "Three-address code",
        "An intermediate form with simple operations and explicit temporaries"
      ],
      [
        "Basic block",
        "A straight-line code region with one entry and one exit"
      ],
      [
        "Live variable",
        "A variable whose value may be read before being redefined"
      ]
    ]
  },
  {
    "id": "cs-discrete",
    "name": "Discrete Mathematics",
    "scope": "Logic, sets, relations, combinatorics, graphs, recurrences and algebraic structures",
    "topics": [
      {
        "title": "Logic, sets and relations",
        "theory": "A proposition has a truth value. The implication P → Q is false only when P is true and Q is false. Its contrapositive is NOT Q → NOT P and has the same truth value. A relation is an equivalence relation when it is reflexive, symmetric and transitive. A partial order is reflexive, antisymmetric and transitive.",
        "example": "For implication rain → wet ground, a dry ground observation implies no rain under that stated rule. Wet ground alone does not imply rain.",
        "quiz": {
          "question": "When is P → Q false?",
          "correct": "P true and Q false",
          "distractors": [
            "P false and Q false",
            "P false and Q true",
            "P true and Q true"
          ],
          "reason": "An implication fails only when its premise holds but its conclusion does not."
        },
        "terms": [
          [
            "Implication",
            "A proposition false only for a true premise and false conclusion"
          ],
          [
            "Contrapositive",
            "The logically equivalent implication with both sides negated and reversed"
          ],
          [
            "Equivalence relation",
            "A reflexive symmetric transitive relation"
          ],
          [
            "Partial order",
            "A reflexive antisymmetric transitive relation"
          ]
        ]
      },
      {
        "title": "Counting and graph degrees",
        "theory": "Permutations count ordered choices; combinations count unordered choices. Choosing r elements from n distinct elements gives n!/(r!(n-r)!). In an undirected graph, the sum of vertex degrees is twice the number of edges because each edge contributes two incidences. A tree with n vertices has n-1 edges.",
        "example": "Choosing 2 people from 5 gives 5×4/2 = 10 groups. A tree with 6 vertices has 5 edges and degree sum 10.",
        "quiz": {
          "question": "How many unordered pairs can be chosen from 6 distinct objects?",
          "correct": "15",
          "distractors": [
            "6",
            "12",
            "30"
          ],
          "reason": "Choose(6,2) = 6×5/2 = 15."
        },
        "terms": [
          [
            "Permutation",
            "An ordered arrangement or selection"
          ],
          [
            "Combination",
            "An unordered selection"
          ],
          [
            "Vertex degree",
            "The number of edge incidences at a vertex"
          ],
          [
            "Tree",
            "A connected undirected graph without cycles"
          ]
        ]
      }
    ],
    "matches": [
      [
        "Implication",
        "A proposition false only for a true premise and false conclusion"
      ],
      [
        "Contrapositive",
        "The logically equivalent implication with both sides negated and reversed"
      ],
      [
        "Equivalence relation",
        "A reflexive symmetric transitive relation"
      ],
      [
        "Partial order",
        "A reflexive antisymmetric transitive relation"
      ],
      [
        "Permutation",
        "An ordered arrangement or selection"
      ],
      [
        "Combination",
        "An unordered selection"
      ],
      [
        "Vertex degree",
        "The number of edge incidences at a vertex"
      ],
      [
        "Tree",
        "A connected undirected graph without cycles"
      ]
    ]
  },
  {
    "id": "cs-math",
    "name": "Engineering Mathematics",
    "scope": "Linear algebra, calculus, probability and statistics",
    "topics": [
      {
        "title": "Matrices, determinants and eigenvalues",
        "theory": "A matrix represents a linear map. A square matrix is invertible exactly when its determinant is nonzero. An eigenvector is a nonzero vector whose direction is preserved by the map, with eigenvalue giving its scale factor. A diagonal matrix has its diagonal entries as eigenvalues.",
        "example": "The diagonal matrix diag(2,5) has determinant 10 and eigenvalues 2 and 5. Its inverse is diag(1/2,1/5).",
        "quiz": {
          "question": "What is the determinant of the matrix with rows (2,1) and (3,4)?",
          "correct": "5",
          "distractors": [
            "8",
            "11",
            "-5"
          ],
          "reason": "For a 2×2 matrix, determinant = ad-bc = 2×4-1×3 = 5."
        },
        "terms": [
          [
            "Determinant",
            "A scalar indicating signed volume scaling of a square linear map"
          ],
          [
            "Eigenvector",
            "A nonzero vector scaled by a linear transformation"
          ],
          [
            "Eigenvalue",
            "The scale factor associated with an eigenvector"
          ],
          [
            "Inverse matrix",
            "A matrix that reverses an invertible linear transformation"
          ]
        ]
      },
      {
        "title": "Conditional probability and expectation",
        "theory": "Conditional probability restricts attention to outcomes where the conditioning event occurred. For P(B)>0, P(A given B)=P(A and B)/P(B). Independence means P(A and B)=P(A)P(B). Expected value is a probability-weighted average, not necessarily a possible individual outcome.",
        "example": "A fair die has expected value (1+2+3+4+5+6)/6 = 3.5. Given an even result, the chance of a 6 is 1/3.",
        "quiz": {
          "question": "For a fair six-sided die, what is P(6 given an even outcome)?",
          "correct": "1/3",
          "distractors": [
            "1/6",
            "1/2",
            "2/3"
          ],
          "reason": "Conditioning leaves equally likely outcomes 2,4,6; one is a 6."
        },
        "terms": [
          [
            "Conditional probability",
            "A probability calculated within a conditioning event"
          ],
          [
            "Independence",
            "Events whose joint probability factors into their probabilities"
          ],
          [
            "Expectation",
            "A probability-weighted average of a random variable"
          ],
          [
            "Variance",
            "Expected squared deviation from the mean"
          ]
        ]
      }
    ],
    "matches": [
      [
        "Determinant",
        "A scalar indicating signed volume scaling of a square linear map"
      ],
      [
        "Eigenvector",
        "A nonzero vector scaled by a linear transformation"
      ],
      [
        "Eigenvalue",
        "The scale factor associated with an eigenvector"
      ],
      [
        "Inverse matrix",
        "A matrix that reverses an invertible linear transformation"
      ],
      [
        "Conditional probability",
        "A probability calculated within a conditioning event"
      ],
      [
        "Independence",
        "Events whose joint probability factors into their probabilities"
      ],
      [
        "Expectation",
        "A probability-weighted average of a random variable"
      ],
      [
        "Variance",
        "Expected squared deviation from the mean"
      ]
    ]
  }
];
