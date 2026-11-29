export const nativeGateQuestions = [
  {
    "number": 1,
    "topic": "me-apt",
    "prompt": "He did not manage to fix the car himself, so he _______ in the garage.",
    "type": "MCQ",
    "choices": [
      "got it fixed",
      "getting it fixed",
      "gets fixed",
      "got fixed"
    ],
    "key": "A",
    "unit": "",
    "places": 2,
    "answer": "A — got it fixed",
    "page": 1,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Past-tense event:he did not manage to fix the car himself."
      ],
      "find": "Choose the grammatically and contextually correct phrase.",
      "principle": "Use the causative construction get + object + past participle when someone arranges for another person to perform a task.",
      "steps": [
        {
          "title": "Identify the time reference",
          "text": "The first clause says “did not manage”, so the completed event is in the past."
        },
        {
          "title": "Identify who receives the action",
          "text": "The car is the object being repaired. The pronoun “it” must therefore appear after “got”."
        },
        {
          "title": "Build the causative phrase",
          "text": "“He got it fixed” means he arranged for a mechanic to repair the car, rather than repairing it himself."
        },
        {
          "title": "Reject the alternatives",
          "text": "“Getting” lacks a finite verb; “gets fixed” changes tense and loses the object; “got fixed” incorrectly makes “he” the object of repair."
        }
      ],
      "check": "The full sentence reads naturally: “...so he got it fixed in the garage.”",
      "trap": "Do not confuse “got it fixed” with “got fixed”: the object changes the meaning."
    },
    "diagrams": [],
    "id": "me-g23-1",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q1",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "got it fixed",
        "getting it fixed",
        "gets fixed",
        "got fixed"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The first clause says “did not manage”, so the completed event is in the past.",
      "The car is the object being repaired. The pronoun “it” must therefore appear after “got”.",
      "“He got it fixed” means he arranged for a mechanic to repair the car, rather than repairing it himself.",
      "“Getting” lacks a finite verb; “gets fixed” changes tense and loses the object; “got fixed” incorrectly makes “he” the object of repair."
    ]
  },
  {
    "number": 2,
    "topic": "me-apt",
    "prompt": "Planting : Seed : : Raising : _____ (By word meaning)",
    "type": "MCQ",
    "choices": [
      "Child",
      "Temperature",
      "Height",
      "Lift"
    ],
    "key": "A",
    "unit": "",
    "places": 2,
    "answer": "A — Child",
    "page": 1,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Analogy:Planting : Seed."
      ],
      "find": "Complete the analogy.",
      "principle": "An analogy must preserve the same relationship between the first pair and the second pair.",
      "steps": [
        {
          "title": "Read the first pair as an action and its object",
          "text": "A seed is what one plants; planting begins its growth and development."
        },
        {
          "title": "Apply the same relation to raising",
          "text": "A child is someone one raises, nurtures and brings up."
        },
        {
          "title": "Check semantic consistency",
          "text": "“Raising a child” parallels “planting a seed” as fostering growth, not merely moving something upwards."
        },
        {
          "title": "Compare the distractors",
          "text": "Temperature and height can be increased, and a lift can be raised, but those meanings do not preserve the growth-and-nurture analogy as directly."
        }
      ],
      "check": "Both pairs describe an action applied to something living at an early stage of development.",
      "trap": "Matching a secondary dictionary meaning without preserving the relation can produce a tempting but weaker analogy."
    },
    "diagrams": [],
    "id": "me-g23-2",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q2",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Child",
        "Temperature",
        "Height",
        "Lift"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A seed is what one plants; planting begins its growth and development.",
      "A child is someone one raises, nurtures and brings up.",
      "“Raising a child” parallels “planting a seed” as fostering growth, not merely moving something upwards.",
      "Temperature and height can be increased, and a lift can be raised, but those meanings do not preserve the growth-and-nurture analogy as directly."
    ]
  },
  {
    "number": 3,
    "topic": "me-apt",
    "prompt": "A country has 504 universities and 25951 colleges. The pie charts classify universities into Grades I, II and III as 31%, 62% and 7%, respectively, and colleges as 9%, 68% and 23%, respectively. What percentage of all higher-education institutions falls into Grade III? Give the answer correct to one decimal place.",
    "type": "MCQ",
    "choices": [
      "22.7",
      "23.7",
      "15.0",
      "66.8"
    ],
    "key": "A",
    "unit": "%",
    "places": 1,
    "answer": "A — 22.7%",
    "page": 2,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "504universities;7%inGradeIII.",
        "25951colleges;23%inGradeIII."
      ],
      "find": "Percentage of combined institutions in Grade III.",
      "principle": "Combine the Grade III counts, then divide by the total number of institutions; the group percentages require weighting by their different group sizes.",
      "steps": [
        {
          "title": "Calculate the university contribution",
          "text": "The Grade III share of 504 universities is 7%.",
          "equation": "N_{U,III}=504(0.07)=35.28"
        },
        {
          "title": "Calculate the college contribution",
          "text": "The Grade III share of 25951 colleges is 23%. The chart percentages are used as the given statistical proportions.",
          "equation": "N_{C,III}=25951(0.23)=5968.73"
        },
        {
          "title": "Form the weighted percentage",
          "text": "Add both Grade III contributions and divide by the combined institutional count.",
          "equation": "p=100\\frac{35.28+5968.73}{504+25951}=22.69518\\%"
        },
        {
          "title": "Round at the end",
          "text": "Rounding 22.69518 to one decimal gives 22.7, which is option A."
        }
      ],
      "check": "The result is close to 23% because colleges vastly outnumber universities. It must lie between 7% and 23%.",
      "trap": "The simple average (7+23)/2=15% ignores the unequal population sizes."
    },
    "diagrams": [],
    "id": "me-g23-3",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q3",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "22.7",
        "23.7",
        "15.0",
        "66.8"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The Grade III share of 504 universities is 7%. N_{U,III}=504(0.07)=35.28",
      "The Grade III share of 25951 colleges is 23%. The chart percentages are used as the given statistical proportions. N_{C,III}=25951(0.23)=5968.73",
      "Add both Grade III contributions and divide by the combined institutional count. p=100\\frac{35.28+5968.73}{504+25951}=22.69518\\%",
      "Rounding 22.69518 to one decimal gives 22.7, which is option A."
    ]
  },
  {
    "number": 4,
    "topic": "me-apt",
    "prompt": "The minute-hand and second-hand of a clock cross each other how many times between 09:15:00 AM and 09:45:00 AM on a day?",
    "type": "MCQ",
    "choices": [
      "30",
      "15",
      "29",
      "31"
    ],
    "key": "A",
    "unit": "",
    "places": 0,
    "answer": "A — 30 times",
    "page": 3,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Time interval:09:15:00–09:45:00.",
        "Second-hand speed360°/min;minute-hand speed6°/min."
      ],
      "find": "Number of hand coincidences in the stated interval.",
      "principle": "Two rotating hands coincide whenever their relative angular displacement reaches an integer multiple of one full revolution.",
      "steps": [
        {
          "title": "Find relative angular speed",
          "text": "The second hand moves 360°/minute while the minute hand moves 6°/minute.",
          "equation": "\\omega_{rel}=360-6=354^\\circ/\\mathrm{min}"
        },
        {
          "title": "Include the initial separation",
          "text": "At 09:15:00 the minute hand is at 90° while the second hand is at 0°. If t is minutes after that instant, their angle difference is 354 t−90 degrees."
        },
        {
          "title": "Solve the coincidence condition",
          "text": "Require 354 t−90=360 k, so t=(90+360 k)/354. The open interval 0<t<30 gives k=0, 1, ..., 29.",
          "equation": "t_k=\\frac{90+360k}{354},\\quad k=0,1,\\ldots,29"
        },
        {
          "title": "Count valid events",
          "text": "There are 30 integers from 0 through 29. Neither endpoint is a coincidence, so endpoint convention does not alter the count."
        }
      ],
      "check": "In 30 minutes the second hand gains 29.5 revolutions on the minute hand; its starting phase allows 30 crossings.",
      "trap": "Counting second-hand revolutions without considering the moving minute hand can give the wrong count in another interval."
    },
    "diagrams": [],
    "id": "me-g23-4",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q4",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "30",
        "15",
        "29",
        "31"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The second hand moves 360°/minute while the minute hand moves 6°/minute. \\omega_{rel}=360-6=354^\\circ/\\mathrm{min}",
      "At 09:15:00 the minute hand is at 90° while the second hand is at 0°. If t is minutes after that instant, their angle difference is 354 t−90 degrees.",
      "Require 354 t−90=360 k, so t=(90+360 k)/354. The open interval 0<t<30 gives k=0, 1, ..., 29. t_k=\\frac{90+360k}{354},\\quad k=0,1,\\ldots,29",
      "There are 30 integers from 0 through 29. Neither endpoint is a coincidence, so endpoint convention does not alter the count."
    ]
  },
  {
    "number": 5,
    "topic": "me-apt",
    "prompt": "The symbols ○, *, △ and □ are to be filled, one in each box of the grid. Every row and column must contain all four symbols, and every bold-outlined 2×2 square must contain all four. Which symbol occupies the box marked “?”?",
    "type": "MCQ",
    "choices": [
      "○",
      "*",
      "△",
      "□"
    ],
    "key": "B",
    "unit": "",
    "places": 2,
    "answer": "B — *",
    "page": 4,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Four symbols:○,*,△,□.",
        "Each row,column and bold2×2block must contain all four."
      ],
      "find": "Symbol in row 1, column 2.",
      "principle": "Use row, column and 2×2-block exclusions to determine forced cells, without guessing.",
      "steps": [
        {
          "title": "Use the last row",
          "text": "The last row already contains *, △ and ○. Its remaining cell in column 2 must therefore be□."
        },
        {
          "title": "Restrict column 2",
          "text": "Column 2 now contains○ in row 2 and□ in row 4. Its row 1 and row 3 cells must be* and△ in some order."
        },
        {
          "title": "Use row 3",
          "text": "Row 3 already has□ and*. The remaining symbols in that row are○ and△; therefore its column 2 cell cannot be* and must be△."
        },
        {
          "title": "Determine the target",
          "text": "Column 2 now contains○, △ and□ in rows 2–4. The missing row 1 symbol at“?” is*."
        }
      ],
      "check": "The chosen symbol does not duplicate any symbol in its row, column or upper-left 2×2 block.",
      "trap": "A cell must satisfy all three constraints simultaneously, not just its own row."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-5-diagram-1.svg",
        "alt": "Four-by-four symbol grid with the target in row 1, column 2"
      }
    ],
    "id": "me-g23-5",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q5",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "○",
        "*",
        "△",
        "□"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The last row already contains *, △ and ○. Its remaining cell in column 2 must therefore be□.",
      "Column 2 now contains○ in row 2 and□ in row 4. Its row 1 and row 3 cells must be* and△ in some order.",
      "Row 3 already has□ and*. The remaining symbols in that row are○ and△; therefore its column 2 cell cannot be* and must be△.",
      "Column 2 now contains○, △ and□ in rows 2–4. The missing row 1 symbol at“?” is*."
    ]
  },
  {
    "number": 6,
    "topic": "me-apt",
    "prompt": "In a parent-teacher meeting, the teachers had very few complaints about Ravi, a hardworking and kind student. Almost all of Ravi’s friends were hardworking and kind too. The teachers drew attention to Ravi’s complete lack of interest in sports. They believed that Ravi, along with some friends showing similar disinterest, needed sports for overall development. Based only on this information, which statement follows with certainty?",
    "type": "MCQ",
    "choices": [
      "All of Ravi’s friends are hardworking and kind.",
      "No one who is not a friend of Ravi is hardworking and kind.",
      "None of Ravi’s friends are interested in sports.",
      "Some of Ravi’s friends are hardworking and kind."
    ],
    "key": "D",
    "unit": "",
    "places": 2,
    "answer": "D — Some of Ravi’s friends are hardworking and kind",
    "page": 5,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Almost all of Ravi’s friends are hardworking and kind.",
        "Only some friends are stated to lack interest in sports."
      ],
      "find": "Statement logically implied by the passage.",
      "principle": "A valid inference cannot strengthen a qualified statement or make claims about people outside the stated group.",
      "steps": [
        {
          "title": "Identify the explicit quantifier",
          "text": "The passage says“almost all”of Ravi’s friends are hardworking and kind. This entails that some friends have those traits."
        },
        {
          "title": "Reject option A",
          "text": "“All”is stronger than“almost all”; the passage leaves room for exceptions."
        },
        {
          "title": "Reject options B and C",
          "text": "Nothing is said about all non-friends. Only some friends are described as uninterested in sports, not every friend."
        },
        {
          "title": "Retain the entailed statement",
          "text": "Option D repeats a weaker statement necessarily supported by“almost all”, so it is the only certain inference."
        }
      ],
      "check": "The answer does not assume that kindness, friendship and sporting interest imply one another.",
      "trap": "Do not turn“almost all”into“all”or“some do not”into“none do”."
    },
    "diagrams": [],
    "id": "me-g23-6",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q6",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "All of Ravi’s friends are hardworking and kind.",
        "No one who is not a friend of Ravi is hardworking and kind.",
        "None of Ravi’s friends are interested in sports.",
        "Some of Ravi’s friends are hardworking and kind."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The passage says“almost all”of Ravi’s friends are hardworking and kind. This entails that some friends have those traits.",
      "“All”is stronger than“almost all”; the passage leaves room for exceptions.",
      "Nothing is said about all non-friends. Only some friends are described as uninterested in sports, not every friend.",
      "Option D repeats a weaker statement necessarily supported by“almost all”, so it is the only certain inference."
    ]
  },
  {
    "number": 7,
    "topic": "me-apt",
    "prompt": "Positive integers p and q satisfy \\(p^2-4q<4\\) and \\(3p+2q<6\\). What is \\(p+q\\)?",
    "type": "MCQ",
    "choices": [
      "2",
      "1",
      "3",
      "4"
    ],
    "key": "A",
    "unit": "",
    "places": 0,
    "answer": "A — 2",
    "page": 6,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(p,q\\in\\mathbb Z_{>0}\\)",
        "\\(p^2-4q<4,\\quad3p+2q<6\\)"
      ],
      "find": "p+q.",
      "principle": "Use positivity and integrality to turn the strict inequality into a small finite set of possibilities.",
      "steps": [
        {
          "title": "Apply the smallest allowed q",
          "text": "Since q≥1, the second inequality implies 3 p+2<6, hence p<4/3.",
          "equation": "3p+2<6\\Rightarrow p<\\frac43"
        },
        {
          "title": "Use integrality of p",
          "text": "The only positive integer below 4/3 is p=1."
        },
        {
          "title": "Determine q",
          "text": "Substitute p=1 into 3 p+2 q<6: 2 q<3. The only positive integer possibility is q=1.",
          "equation": "3+2q<6\\Rightarrow q<\\frac32"
        },
        {
          "title": "Verify both inequalities",
          "text": "At(p, q)=(1, 1), p²−4 q=−3<4 and 3 p+2 q=5<6. Therefore p+q=2.",
          "equation": "p=q=1\\Rightarrow p+q=2"
        }
      ],
      "check": "The candidate satisfies both original strict inequalities, not merely the stronger constraint.",
      "trap": "Treating p or q as real-valued allows many possibilities; the positive-integer condition is essential."
    },
    "diagrams": [],
    "id": "me-g23-7",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q7",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "2",
        "1",
        "3",
        "4"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Since q≥1, the second inequality implies 3 p+2<6, hence p<4/3. 3p+2<6\\Rightarrow p<\\frac43",
      "The only positive integer below 4/3 is p=1.",
      "Substitute p=1 into 3 p+2 q<6: 2 q<3. The only positive integer possibility is q=1. 3+2q<6\\Rightarrow q<\\frac32",
      "At(p, q)=(1, 1), p²−4 q=−3<4 and 3 p+2 q=5<6. Therefore p+q=2. p=q=1\\Rightarrow p+q=2"
    ]
  },
  {
    "number": 8,
    "topic": "me-apt",
    "prompt": "Which sentence sequence creates a coherent narrative? (i) I could not bring myself to knock. (ii) There was a murmur of unfamiliar voices coming from the big drawing room and the door was firmly shut. (iii) The passage was dark for a bit, but then it suddenly opened into a bright kitchen. (iv) I decided I would rather wander down the passage.",
    "type": "MCQ",
    "choices": [
      "(iv), (i), (iii), (ii)",
      "(iii), (i), (ii), (iv)",
      "(ii), (i), (iv), (iii)",
      "(i), (iii), (ii), (iv)"
    ],
    "key": "C",
    "unit": "",
    "places": 2,
    "answer": "C — (ii), (i), (iv), (iii)",
    "page": 7,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Four supplied sentences describing a closed room and an alternative passage."
      ],
      "find": "Coherent sentence order.",
      "principle": "Arrange sentences so that setting precedes reaction, decision and the consequence of that decision.",
      "steps": [
        {
          "title": "Establish the setting",
          "text": "Sentence(ii) introduces the closed drawing-room door and unfamiliar voices."
        },
        {
          "title": "Follow with the reaction",
          "text": "Sentence(i) explains why the narrator does not enter: the narrator cannot bring themself to knock."
        },
        {
          "title": "Follow with the alternative decision",
          "text": "Sentence(iv) then supplies a coherent alternative: wandering down the passage."
        },
        {
          "title": "End with the result of moving",
          "text": "Sentence(iii) describes what happens while following that passage: darkness gives way to a bright kitchen."
        }
      ],
      "check": "Each sentence now explains or follows naturally from the previous one.",
      "trap": "Starting with the passage’s destination before the decision to enter it breaks the narrative’s cause-and-effect sequence."
    },
    "diagrams": [],
    "id": "me-g23-8",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q8",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "(iv), (i), (iii), (ii)",
        "(iii), (i), (ii), (iv)",
        "(ii), (i), (iv), (iii)",
        "(i), (iii), (ii), (iv)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Sentence(ii) introduces the closed drawing-room door and unfamiliar voices.",
      "Sentence(i) explains why the narrator does not enter: the narrator cannot bring themself to knock.",
      "Sentence(iv) then supplies a coherent alternative: wandering down the passage.",
      "Sentence(iii) describes what happens while following that passage: darkness gives way to a bright kitchen."
    ]
  },
  {
    "number": 9,
    "topic": "me-apt",
    "prompt": "How many ordered pairs of sets (S, T), chosen from subsets of \\(\\{1, 2, 3, 4, 5, 6\\}\\), satisfy \\(S\\subseteq T\\)?",
    "type": "MCQ",
    "choices": [
      "729",
      "728",
      "665",
      "664"
    ],
    "key": "A",
    "unit": "",
    "places": 0,
    "answer": "A — 729",
    "page": 8,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Six distinct elements.",
        "Every element ofS must also be inT;empty and equal sets are allowed."
      ],
      "find": "Number of ordered subset pairs.",
      "principle": "Count independent membership states for each element under the subset constraint.",
      "steps": [
        {
          "title": "List the permitted states for one element",
          "text": "An element may belong to neither set, to T only, or to both S and T."
        },
        {
          "title": "Exclude the forbidden state",
          "text": "It cannot be in S while absent from T, because that would violate S⊆T."
        },
        {
          "title": "Apply the product rule",
          "text": "Each of the six distinct elements independently has three permitted states.",
          "equation": "N=3^6=729"
        },
        {
          "title": "Include the boundary cases",
          "text": "The empty sets and equal sets are allowed by“subset”, so no pair is removed from this total."
        }
      ],
      "check": "The alternative sum∑ C(6, t)2^t=(1+2)^6 gives the same count.",
      "trap": "Subtracting one would incorrectly exclude the pair(∅, ∅)."
    },
    "diagrams": [],
    "id": "me-g23-9",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q9",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "729",
        "728",
        "665",
        "664"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "An element may belong to neither set, to T only, or to both S and T.",
      "It cannot be in S while absent from T, because that would violate S⊆T.",
      "Each of the six distinct elements independently has three permitted states. N=3^6=729",
      "The empty sets and equal sets are allowed by“subset”, so no pair is removed from this total."
    ]
  },
  {
    "number": 10,
    "topic": "me-apt",
    "prompt": "An opaque pyramid with a square base and isosceles triangular faces is suspended in a parallel beam of light. Its shadow falls on a screen perpendicular to the beam. The pyramid may be reoriented arbitrarily. Which shadow P, Q, R or S shown is NOT possible?",
    "type": "MCQ",
    "choices": [
      "P",
      "Q",
      "R",
      "S"
    ],
    "key": "B",
    "unit": "",
    "places": 2,
    "answer": "B — Q",
    "page": 9,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "A convex square-based pyramid and parallel illumination."
      ],
      "find": "Impossible parallel-projection shadow.",
      "principle": "A parallel projection of a convex solid is convex; no reorientation can produce a concave silhouette.",
      "steps": [
        {
          "title": "Identify the relevant geometric property",
          "text": "A square pyramid is a convex solid: every segment between two points in it lies inside it."
        },
        {
          "title": "Preserve convexity under projection",
          "text": "Parallel projection is a linear map. A linear map sends any segment to a segment, so its projected region remains convex."
        },
        {
          "title": "Inspect the candidate silhouettes",
          "text": "Q has an inward notch, which makes it concave. P, R and S have no inward notch and are compatible with projections of a convex pyramid."
        },
        {
          "title": "Choose the impossible shadow",
          "text": "Reorientation changes the projection direction but cannot break convexity. Hence Q, option B, is impossible."
        }
      ],
      "check": "For example, a view along the pyramid axis gives a square, showing why S is possible.",
      "trap": "A complex-looking convex outline can be possible; an inward notch is the decisive obstruction."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-10-diagram-1.svg",
        "alt": "Square pyramid and the four candidate shadow silhouettes P, Q, R, S"
      }
    ],
    "id": "me-g23-10",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q10",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "P",
        "Q",
        "R",
        "S"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A square pyramid is a convex solid: every segment between two points in it lies inside it.",
      "Parallel projection is a linear map. A linear map sends any segment to a segment, so its projected region remains convex.",
      "Q has an inward notch, which makes it concave. P, R and S have no inward notch and are compatible with projections of a convex pyramid.",
      "Reorientation changes the projection direction but cannot break convexity. Hence Q, option B, is impossible."
    ]
  },
  {
    "number": 11,
    "topic": "me-math",
    "prompt": "A machine produces a defective component with probability 0.015. The number of defective components in a box of 200 components is modelled as Poisson. What are the mean and variance?",
    "type": "MCQ",
    "choices": [
      "3 and 3, respectively",
      "√3 and√3, respectively",
      "0.015 and 0.015, respectively",
      "3 and 9, respectively"
    ],
    "key": "A",
    "unit": "",
    "places": 2,
    "answer": "A — mean 3 and variance 3",
    "page": 10,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(n=200,\\quad p=0.015\\)",
        "The problem stipulates aPoisson count model."
      ],
      "find": "Mean and variance of the stated Poisson distribution.",
      "principle": "For a Poisson variable with rate parameterλ, both expectation and variance equalλ.",
      "steps": [
        {
          "title": "Identify the count parameter",
          "text": "The expected number of defects is the number of trials times the defect probability.",
          "equation": "\\lambda=np=200(0.015)=3"
        },
        {
          "title": "Use the Poisson mean",
          "text": "Because the question explicitly supplies a Poisson model, E[X]=λ=3 defects.",
          "equation": "\\mathbb E[X]=\\lambda=3"
        },
        {
          "title": "Use the Poisson variance",
          "text": "For the same model, Var(X)=λ=3. The standard deviation would be√3, but that is not the variance.",
          "equation": "\\operatorname{Var}(X)=\\lambda=3"
        },
        {
          "title": "Select the matching pair",
          "text": "The required pair is(3, 3), which is option A."
        }
      ],
      "check": "The underlying binomial variance would be np(1−p)=2.955, but the stated Poisson approximation uses 3.",
      "trap": "Do not confuse the varianceλ with its square root, the standard deviation."
    },
    "diagrams": [],
    "id": "me-g23-11",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q11",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "3 and 3, respectively",
        "√3 and√3, respectively",
        "0.015 and 0.015, respectively",
        "3 and 9, respectively"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The expected number of defects is the number of trials times the defect probability. \\lambda=np=200(0.015)=3",
      "Because the question explicitly supplies a Poisson model, E[X]=λ=3 defects. \\mathbb E[X]=\\lambda=3",
      "For the same model, Var(X)=λ=3. The standard deviation would be√3, but that is not the variance. \\operatorname{Var}(X)=\\lambda=3",
      "The required pair is(3, 3), which is option A."
    ]
  },
  {
    "number": 12,
    "topic": "me-math",
    "prompt": "The figure plots a function over [-4, 4]. Which expression identifies the plotted function?",
    "type": "MCQ",
    "choices": [
      "\\(|2-x|\\)",
      "\\(|2-|x||\\)",
      "\\(|2+|x||\\)",
      "\\(2-|x|\\)"
    ],
    "key": "B",
    "unit": "",
    "places": 2,
    "answer": "B — \\(|2-|x||\\)",
    "page": 11,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Graph is even,has zeros at±2,and remains nonnegative."
      ],
      "find": "Expression corresponding to the plotted function.",
      "principle": "Use symmetry, zeros and sign changes to distinguish nested absolute-value functions.",
      "steps": [
        {
          "title": "Observe symmetry",
          "text": "The graph is unchanged when x is replaced by−x, so the expression must be even. Option A is not even."
        },
        {
          "title": "Locate the zeros",
          "text": "The graph touches zero at x=−2 and x=2. Both B and D have these zeros, but C never vanishes."
        },
        {
          "title": "Check outside the zeros",
          "text": "For|x|>2, the graph rises and remains nonnegative. Expression 2−|x|would instead become negative."
        },
        {
          "title": "Apply the outer absolute value",
          "text": "Taking|2−|x||reflects those negative outer parts above the axis, producing exactly the shown W-shaped piecewise-linear graph."
        }
      ],
      "check": "At x=0 the value is 2 and at x=±4 it is 2, matching the plot.",
      "trap": "The outer absolute value is essential; omitting it changes the signs outside[-2, 2]."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-12-diagram-1.svg",
        "alt": "Even W-shaped plot with zeros at x=−2 and x=2"
      }
    ],
    "id": "me-g23-12",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q12",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(|2-x|\\)",
        "\\(|2-|x||\\)",
        "\\(|2+|x||\\)",
        "\\(2-|x|\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The graph is unchanged when x is replaced by−x, so the expression must be even. Option A is not even.",
      "The graph touches zero at x=−2 and x=2. Both B and D have these zeros, but C never vanishes.",
      "For|x|>2, the graph rises and remains nonnegative. Expression 2−|x|would instead become negative.",
      "Taking|2−|x||reflects those negative outer parts above the axis, producing exactly the shown W-shaped piecewise-linear graph."
    ]
  },
  {
    "number": 13,
    "topic": "me-industrial",
    "prompt": "With reference to the Economic Order Quantity model, which option correctly labels curves P1, P2, P3 and P4 in the cost-per-unit versus order-quantity graph?",
    "type": "MCQ",
    "choices": [
      "P1: Total cost; P2: Holding cost; P3: Setup cost; P4: Production cost.",
      "P1: Holding cost; P2: Setup cost; P3: Production cost; P4: Total cost.",
      "P1: Production cost; P2: Holding cost; P3: Total cost; P4: Setup cost.",
      "P1: Total cost; P2: Production cost; P3: Holding cost; P4: Setup cost."
    ],
    "key": "A",
    "unit": "",
    "places": 2,
    "answer": "A",
    "page": 12,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Fixed-demandEOQmodel with no unit-cost quantity discount."
      ],
      "find": "Correct classification of the four cost curves.",
      "principle": "At fixed demand, the variable holding cost grows with lot size while setup/ordering cost falls as lot size increases.",
      "steps": [
        {
          "title": "Identify the increasing curve",
          "text": "Average cycle stock is Q/2, so holding cost is proportional to Q. The rising straight curve P2 is holding cost."
        },
        {
          "title": "Identify the decreasing curve",
          "text": "Orders per period areD/Q, so setup cost is proportional to 1/Q. The descending curve P3 is setup cost."
        },
        {
          "title": "Identify the constant curve",
          "text": "With a fixed purchase/production unit cost and no quantity discounts, the per-unit production cost does not depend onQ. This is P4."
        },
        {
          "title": "Identify the sum",
          "text": "Adding the increasing, decreasing and constant contributions produces the U-shaped total-cost curve P1. This matches option A."
        }
      ],
      "check": "At the EOQ, the sum of ordering and holding costs is minimized; the fixed production cost does not shift the optimum.",
      "trap": "A constant production-cost term cannot be the rising holding-cost curve."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-13-diagram-1.svg",
        "alt": "EOQ per-unit cost graph showing P1 through P4"
      }
    ],
    "id": "me-g23-13",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q13",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "P1: Total cost; P2: Holding cost; P3: Setup cost; P4: Production cost.",
        "P1: Holding cost; P2: Setup cost; P3: Production cost; P4: Total cost.",
        "P1: Production cost; P2: Holding cost; P3: Total cost; P4: Setup cost.",
        "P1: Total cost; P2: Production cost; P3: Holding cost; P4: Setup cost."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Average cycle stock is Q/2, so holding cost is proportional to Q. The rising straight curve P2 is holding cost.",
      "Orders per period areD/Q, so setup cost is proportional to 1/Q. The descending curve P3 is setup cost.",
      "With a fixed purchase/production unit cost and no quantity discounts, the per-unit production cost does not depend onQ. This is P4.",
      "Adding the increasing, decreasing and constant contributions produces the U-shaped total-cost curve P1. This matches option A."
    ]
  },
  {
    "number": 14,
    "topic": "me-or",
    "prompt": "Which labelled region is feasible for the linear program: Maximize \\(45X_1+60X_2\\), subject to \\(X_1\\le45\\), \\(X_2\\le50\\), \\(10X_1+10X_2\\ge600\\), and \\(25X_1+5X_2\\le750\\)?",
    "type": "MCQ",
    "choices": [
      "Region P",
      "Region Q",
      "Region R",
      "RegionS"
    ],
    "key": "B",
    "unit": "",
    "places": 2,
    "answer": "B — Region Q",
    "page": 13,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(X_1\\le45,\\ X_2\\le50\\)",
        "\\(X_1+X_2\\ge60,\\ 5X_1+X_2\\le150\\)"
      ],
      "find": "The common feasible region.",
      "principle": "The feasible set is the intersection of all constraint half-planes; the objective function does not determine feasibility.",
      "steps": [
        {
          "title": "Simplify the sloping constraints",
          "text": "Divide the third and fourth inequalities by 10 and 5, respectively.",
          "equation": "X_1+X_2\\ge60,\\qquad5X_1+X_2\\le150"
        },
        {
          "title": "Determine the correct sides",
          "text": "A feasible point must lie above the lineX2=60−X1, below X2=150−5 X1, and below the horizontal lineX2=50."
        },
        {
          "title": "Find the small common intersection",
          "text": "The sloping lines meet at (22.5, 37.5). AtX2=50, the allowed X1 range is 10 to 20. These bound the triangular region with vertices(10, 50), (20, 50), (22.5, 37.5).",
          "equation": "(X_1,X_2)=(10,50),(20,50),(22.5,37.5)"
        },
        {
          "title": "Match the labelled diagram",
          "text": "This common triangle is labelled Region Q. For example, (15, 48) satisfies all four inequalities and lies in Q."
        }
      ],
      "check": "The additional bound X1≤45 is automatically satisfied by every point of that triangle.",
      "trap": "Do not optimize the objective before identifying the feasible region; the question asks only for feasibility."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-14-diagram-1.svg",
        "alt": "Constraint lines with labelled regions P, Q, R, S"
      }
    ],
    "id": "me-g23-14",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q14",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Region P",
        "Region Q",
        "Region R",
        "RegionS"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Divide the third and fourth inequalities by 10 and 5, respectively. X_1+X_2\\ge60,\\qquad5X_1+X_2\\le150",
      "A feasible point must lie above the lineX2=60−X1, below X2=150−5 X1, and below the horizontal lineX2=50.",
      "The sloping lines meet at (22.5, 37.5). AtX2=50, the allowed X1 range is 10 to 20. These bound the triangular region with vertices(10, 50), (20, 50), (22.5, 37.5). (X_1,X_2)=(10,50),(20,50),(22.5,37.5)",
      "This common triangle is labelled Region Q. For example, (15, 48) satisfies all four inequalities and lies in Q."
    ]
  },
  {
    "number": 15,
    "topic": "me-manufacturing",
    "prompt": "A cuboidal part must first be accurately positioned by arresting six degrees of freedom and then clamped for machining. Cylindrical locating pins with hemispherical tips are arranged in configurations P1–P4 as shown. Which statement is correct?",
    "type": "MCQ",
    "choices": [
      "P1 arrests 6 degrees of freedom; P2 and P4 are over-constrained; P3 is under-constrained.",
      "P2 arrests 6 degrees of freedom; P1 and P3 are over-constrained; P4 is under-constrained.",
      "P3 arrests 6 degrees of freedom; P2 and P4 are over-constrained; P1 is under-constrained.",
      "P4 arrests 6 degrees of freedom; P1 and P3 are over-constrained; P2 is under-constrained."
    ],
    "key": "A",
    "unit": "",
    "places": 2,
    "answer": "A",
    "page": 14,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Rigid cuboidal part.",
        "Locators establish its six-degree-of-freedom position before clamping."
      ],
      "find": "Correct locating-constraint classification.",
      "principle": "The 3–2–1 locating principle uses six independent contacts on three mutually perpendicular datum planes.",
      "steps": [
        {
          "title": "Start with the primary datum",
          "text": "Three non-collinear contacts on the primary plane remove translation normal to that plane and two tilting rotations."
        },
        {
          "title": "Add secondary and tertiary locators",
          "text": "Two properly separated contacts on the secondary plane remove another translation and rotation; one tertiary contact removes the remaining translation."
        },
        {
          "title": "Inspect the four arrangements",
          "text": "P1 has the required 3–2–1 independent-contact pattern. P2 adds a redundant primary-plane contact and P4 has additional redundant contacts. P3 lacks one independent locating constraint."
        },
        {
          "title": "Distinguish locating from clamping",
          "text": "Locators establish position; clamps keep the part seated against them. Extra locators do not improve the independent constraint count and can cause rocking or interference."
        }
      ],
      "check": "Only P1 provides the intended six independent locating constraints without redundancy.",
      "trap": "Counting pins alone is insufficient; their positions and independent contact normals determine the constraint rank."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-15-diagram-1.svg",
        "alt": "The four locating-pin configurations P1, P2, P3 and P4"
      }
    ],
    "id": "me-g23-15",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q15",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "P1 arrests 6 degrees of freedom; P2 and P4 are over-constrained; P3 is under-constrained.",
        "P2 arrests 6 degrees of freedom; P1 and P3 are over-constrained; P4 is under-constrained.",
        "P3 arrests 6 degrees of freedom; P2 and P4 are over-constrained; P1 is under-constrained.",
        "P4 arrests 6 degrees of freedom; P1 and P3 are over-constrained; P2 is under-constrained."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Three non-collinear contacts on the primary plane remove translation normal to that plane and two tilting rotations.",
      "Two properly separated contacts on the secondary plane remove another translation and rotation; one tertiary contact removes the remaining translation.",
      "P1 has the required 3–2–1 independent-contact pattern. P2 adds a redundant primary-plane contact and P4 has additional redundant contacts. P3 lacks one independent locating constraint.",
      "Locators establish position; clamps keep the part seated against them. Extra locators do not improve the independent constraint count and can cause rocking or interference."
    ]
  },
  {
    "number": 16,
    "topic": "me-strength",
    "prompt": "What is the effective transverse tip stiffness of a cantilever beam of length L and flexural rigidity EI, loaded by a tip force W?",
    "type": "MCQ",
    "choices": [
      "\\(3EI/L^3\\)",
      "\\(2EI/L^3\\)",
      "\\(L^3/(2EI)\\)",
      "\\(L^3/(3EI)\\)"
    ],
    "key": "A",
    "unit": "N/m",
    "places": 2,
    "answer": "A — \\(3EI/L^3\\)",
    "page": 15,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(\\text{Length}=L,\\quad\\text{flexural rigidity}=EI\\)",
        "\\(\\text{Tip force}=W\\)"
      ],
      "find": "Equivalent stiffness at the cantilever tip.",
      "principle": "Effective stiffness is force divided by displacement measured at the same load application point.",
      "steps": [
        {
          "title": "Use the appropriate beam model",
          "text": "For a uniform Euler–Bernoulli cantilever under a small transverse tip load, the free-end deflection is W L³/(3 EI).",
          "equation": "\\delta=\\frac{WL^3}{3EI}"
        },
        {
          "title": "Define the stiffness",
          "text": "The equivalent spring must produce the same force W for the same tip displacementδ.",
          "equation": "k_{eff}=\\frac W\\delta"
        },
        {
          "title": "Substitute the beam deflection",
          "text": "Replacingδby W L³/(3 EI) cancels W.",
          "equation": "k_{eff}=\\frac{W}{WL^3/(3EI)}=\\frac{3EI}{L^3}"
        },
        {
          "title": "Select the option",
          "text": "Option A has both the correct coefficient and the correct inverse-cubic dependence on beam length."
        }
      ],
      "check": "EI has units N·m², so EI/L³has units N/m, as a stiffness must.",
      "trap": "L³/(3 EI) is compliance, not stiffness."
    },
    "diagrams": [],
    "id": "me-g23-16",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q16",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(3EI/L^3\\)",
        "\\(2EI/L^3\\)",
        "\\(L^3/(2EI)\\)",
        "\\(L^3/(3EI)\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For a uniform Euler–Bernoulli cantilever under a small transverse tip load, the free-end deflection is W L³/(3 EI). \\delta=\\frac{WL^3}{3EI}",
      "The equivalent spring must produce the same force W for the same tip displacementδ. k_{eff}=\\frac W\\delta",
      "Replacingδby W L³/(3 EI) cancels W. k_{eff}=\\frac{W}{WL^3/(3EI)}=\\frac{3EI}{L^3}",
      "Option A has both the correct coefficient and the correct inverse-cubic dependence on beam length."
    ]
  },
  {
    "number": 17,
    "topic": "me-mechanics",
    "prompt": "The options show planar frames made of rigid bars connected by pin joints. Which frame is non-rigid?",
    "type": "MCQ",
    "choices": [
      "FrameA",
      "Frame B",
      "Frame C",
      "FrameD"
    ],
    "key": "C",
    "unit": "",
    "places": 2,
    "answer": "C — Frame C",
    "page": 16,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Rigid bars connected by ideal planar pin joints."
      ],
      "find": "Frame with an internal shape-changing mechanism.",
      "principle": "A pin-jointed quadrilateral can change shape unless it is triangulated or otherwise independently braced.",
      "steps": [
        {
          "title": "Recall the role of triangles",
          "text": "A triangle with fixed-length sides has a fixed shape; two-dimensional frames can be made rigid by connecting triangular subassemblies properly."
        },
        {
          "title": "Inspect frame C",
          "text": "The left and right end regions are triangulated, but the central four-sided panel has no diagonal brace."
        },
        {
          "title": "Identify a compatible motion",
          "text": "The central panel can shear into a parallelogram while the end triangular assemblies remain rigid and every bar retains its length. This is an internal mechanism."
        },
        {
          "title": "Compare the other frames",
          "text": "Frames A, B and D have sufficient triangulation to prevent that relative panel motion under the intended planar pin-jointed idealization."
        }
      ],
      "check": "The test concerns internal rigidity, not whether the entire unsupported frame can translate or rotate as a rigid body.",
      "trap": "Having many triangles somewhere in a structure does not guarantee that an unbraced middle panel is rigid."
    },
    "diagrams": [],
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g23-17-choice-1.svg",
        "alt": "Pin-jointedframeA"
      },
      {
        "src": "./native-figures/me-g23-17-choice-2.svg",
        "alt": "Pin-jointedframeB"
      },
      {
        "src": "./native-figures/me-g23-17-choice-3.svg",
        "alt": "Pin-jointedframeC"
      },
      {
        "src": "./native-figures/me-g23-17-choice-4.svg",
        "alt": "Pin-jointedframeD"
      }
    ],
    "id": "me-g23-17",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q17",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "FrameA",
        "Frame B",
        "Frame C",
        "FrameD"
      ]
    },
    "steps": [
      "A triangle with fixed-length sides has a fixed shape; two-dimensional frames can be made rigid by connecting triangular subassemblies properly.",
      "The left and right end regions are triangulated, but the central four-sided panel has no diagonal brace.",
      "The central panel can shear into a parallelogram while the end triangular assemblies remain rigid and every bar retains its length. This is an internal mechanism.",
      "Frames A, B and D have sufficient triangulation to prevent that relative panel motion under the intended planar pin-jointed idealization."
    ]
  },
  {
    "number": 18,
    "topic": "me-design",
    "prompt": "The S–N curve from a fatigue test on steel is shown. Which labelled stress is the endurance limit?",
    "type": "MCQ",
    "choices": [
      "\\(S_{ut}\\)",
      "\\(S_2\\)",
      "\\(S_3\\)",
      "\\(S_4\\)"
    ],
    "key": "D",
    "unit": "",
    "places": 2,
    "answer": "D — \\(S_4\\)",
    "page": 17,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "The supplied steelS–Ncurve has a horizontal high-cycle plateau."
      ],
      "find": "Endurance-limit stress label.",
      "principle": "The idealized endurance limit of steel is the stress amplitude at the horizontal long-life portion of its S–N curve.",
      "steps": [
        {
          "title": "Read the axes",
          "text": "The vertical axis is fatigue strengthS; the horizontal axis is the number of cycles to failure N."
        },
        {
          "title": "Distinguish finite-life strength",
          "text": "S2 and S3 correspond to particular finite values of N. They are fatigue strengths for those lives, not the limiting long-life plateau."
        },
        {
          "title": "Locate the plateau",
          "text": "The curve approaches the horizontal level labelled S4 as N becomes large. That level is the idealized endurance limit."
        },
        {
          "title": "Reject the tensile-strength distractor",
          "text": "\\(S_{ut}\\) is ultimate tensile strength from a monotonic tension test and is not the endurance-limit plateau."
        }
      ],
      "check": "The endurance-limit plateau is below the finite-cycle strengths, as the drawn curve indicates.",
      "trap": "Do not equate the endurance limit to ultimate tensile strength or to the stress at an arbitrary cycle count."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-18-diagram-1.svg",
        "alt": "SteelS–N curve with long-life plateau at S4"
      }
    ],
    "id": "me-g23-18",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q18",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(S_{ut}\\)",
        "\\(S_2\\)",
        "\\(S_3\\)",
        "\\(S_4\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The vertical axis is fatigue strengthS; the horizontal axis is the number of cycles to failure N.",
      "S2 and S3 correspond to particular finite values of N. They are fatigue strengths for those lives, not the limiting long-life plateau.",
      "The curve approaches the horizontal level labelled S4 as N becomes large. That level is the idealized endurance limit.",
      "\\(S_{ut}\\) is ultimate tensile strength from a monotonic tension test and is not the endurance-limit plateau."
    ]
  },
  {
    "number": 19,
    "topic": "me-fluids",
    "prompt": "Air with density \\(1.2\\, kg/m^3\\) and kinematic viscosity \\(1.5\\times10^{-5}\\, m^2/s\\) flows over a flat plate at \\(2\\, m/s\\). The wall shear stress 15 mm from the leading edge is \\(\\tau_w\\). What is the shear stress 30 mm from the leading edge?",
    "type": "MCQ",
    "choices": [
      "\\(\\tau_w/2\\)",
      "\\(\\sqrt2\\tau_w\\)",
      "\\(2\\tau_w\\)",
      "\\(\\tau_w/\\sqrt2\\)"
    ],
    "key": "D",
    "unit": "",
    "places": 2,
    "answer": "D — \\(\\tau_w/\\sqrt2\\)",
    "page": 18,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(U=2\\,\\mathrm{m/s},\\quad\\nu=1.5\\times10^{-5}\\,\\mathrm{m^2/s}\\)",
        "\\(x_1=15\\,\\mathrm{mm},\\quad x_2=30\\,\\mathrm{mm}\\)"
      ],
      "find": "Wall shear stress at 30 mm.",
      "principle": "For the laminar Blasius boundary layer, the local skin-friction coefficient varies as \\(Re_{x}\\)^−1/2, so local wall shear varies asx^−1/2 at fixed free-stream conditions.",
      "steps": [
        {
          "title": "Check the boundary-layer regime",
          "text": "At 30 mm, the local Reynolds number is \\(Re_{x}\\)=Ux/ν=2(0.03)/(1.5×10^−5)=4000. This is well below the usual transition range.",
          "equation": "Re_{0.03}=\\frac{2(0.03)}{1.5\\times10^{-5}}=4000"
        },
        {
          "title": "Write the local shear scaling",
          "text": "Since Cf, x=0.664/√\\(Re_{x}\\) andτw, x=(ρU²/2) Cf, x, the common fluid and velocity factors cancel in a ratio.",
          "equation": "C_{f,x}=\\frac{0.664}{\\sqrt{Re_x}}"
        },
        {
          "title": "Take the position ratio",
          "text": "The second location is twice as far from the leading edge.",
          "equation": "\\frac{\\tau_w(30)}{\\tau_w(15)}=\\sqrt{\\frac{15}{30}}=\\frac1{\\sqrt2}"
        },
        {
          "title": "Interpret the result",
          "text": "The boundary layer becomes thicker downstream, so the wall velocity gradient and local shear decrease. Option D has this behavior."
        }
      ],
      "check": "A decreasing shear stress is physically consistent with growth of a laminar boundary layer.",
      "trap": "The local coefficient is not the average coefficient over a plate length; use the local x^−1/2 scaling."
    },
    "diagrams": [],
    "id": "me-g23-19",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q19",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(\\tau_w/2\\)",
        "\\(\\sqrt2\\tau_w\\)",
        "\\(2\\tau_w\\)",
        "\\(\\tau_w/\\sqrt2\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "At 30 mm, the local Reynolds number is \\(Re_{x}\\)=Ux/ν=2(0.03)/(1.5×10^−5)=4000. This is well below the usual transition range. Re_{0.03}=\\frac{2(0.03)}{1.5\\times10^{-5}}=4000",
      "Since Cf, x=0.664/√\\(Re_{x}\\) andτw, x=(ρU²/2) Cf, x, the common fluid and velocity factors cancel in a ratio. C_{f,x}=\\frac{0.664}{\\sqrt{Re_x}}",
      "The second location is twice as far from the leading edge. \\frac{\\tau_w(30)}{\\tau_w(15)}=\\sqrt{\\frac{15}{30}}=\\frac1{\\sqrt2}",
      "The boundary layer becomes thicker downstream, so the wall velocity gradient and local shear decrease. Option D has this behavior."
    ]
  },
  {
    "number": 20,
    "topic": "me-fluids",
    "prompt": "Air with \\(\\gamma=1.4\\) flows isentropically through the gradually diverging duct shown. Cross-sectional variations are negligible. At location 1, \\(P_1=100\\, kPa\\), \\(\\rho_1=1.2\\, kg/m^3\\) and \\(u_1=400\\, m/s\\). At location 2, \\(A_2=2A_1\\). Which statement about \\(u_2\\) and \\(P_2\\) is true?",
    "type": "MCQ",
    "choices": [
      "\\(u_2<u_1, \\ P_2<P_1\\)",
      "\\(u_2<u_1, \\ P_2>P_1\\)",
      "\\(u_2>u_1, \\ P_2<P_1\\)",
      "\\(u_2>u_1, \\ P_2>P_1\\)"
    ],
    "key": "C",
    "unit": "",
    "places": 2,
    "answer": "C — velocity rises and pressure falls",
    "page": 19,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(\\gamma=1.4,\\ P_1=100\\,\\mathrm{kPa},\\ \\rho_1=1.2\\,\\mathrm{kg/m^3}\\)",
        "\\(u_1=400\\,\\mathrm{m/s},\\quad A_2=2A_1\\)",
        "Isentropic quasi-one-dimensional flow."
      ],
      "find": "Signs of the velocity and pressure changes.",
      "principle": "The sign of the isentropic area–velocity relation depends on whether the inlet flow is subsonic or supersonic.",
      "steps": [
        {
          "title": "Find the inlet speed of sound",
          "text": "For a perfect gas, a 1=√(γP1/ρ1)=√(1.4×100000/1.2)≈341.6 m/s.",
          "equation": "a_1=\\sqrt{\\frac{\\gamma P_1}{\\rho_1}}=341.6\\,\\mathrm{m/s}"
        },
        {
          "title": "Classify the inlet flow",
          "text": "M1=u 1/a 1≈400/341.6≈1.17, so the entering flow is supersonic.",
          "equation": "M_1=\\frac{400}{341.6}=1.17>1"
        },
        {
          "title": "Apply the area–velocity relation",
          "text": "For quasi-one-dimensional isentropic flow, an area increase accelerates a supersonic stream.",
          "equation": "\\frac{dA}{A}=(M^2-1)\\frac{du}{u}"
        },
        {
          "title": "Use the momentum-pressure relation",
          "text": "Along the accelerating isentropic stream, dp=−ρu, du. Thus u 2>u 1 and P2<P1, matching C.",
          "equation": "dp=-\\rho u\\,du\\Rightarrow u_2>u_1,\\ P_2<P_1"
        }
      ],
      "check": "A diverging duct decelerates subsonic flow, but the computed Mach number shows that this is not that case.",
      "trap": "Do not assume every expanding duct acts as a diffuser; the Mach number must be checked first."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-20-diagram-1.svg",
        "alt": "Gradually diverging duct with locations 1 and 2"
      }
    ],
    "id": "me-g23-20",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q20",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(u_2<u_1, \\ P_2<P_1\\)",
        "\\(u_2<u_1, \\ P_2>P_1\\)",
        "\\(u_2>u_1, \\ P_2<P_1\\)",
        "\\(u_2>u_1, \\ P_2>P_1\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For a perfect gas, a 1=√(γP1/ρ1)=√(1.4×100000/1.2)≈341.6 m/s. a_1=\\sqrt{\\frac{\\gamma P_1}{\\rho_1}}=341.6\\,\\mathrm{m/s}",
      "M1=u 1/a 1≈400/341.6≈1.17, so the entering flow is supersonic. M_1=\\frac{400}{341.6}=1.17>1",
      "For quasi-one-dimensional isentropic flow, an area increase accelerates a supersonic stream. \\frac{dA}{A}=(M^2-1)\\frac{du}{u}",
      "Along the accelerating isentropic stream, dp=−ρu, du. Thus u 2>u 1 and P2<P1, matching C. dp=-\\rho u\\,du\\Rightarrow u_2>u_1,\\ P_2<P_1"
    ]
  },
  {
    "number": 21,
    "topic": "me-heat",
    "prompt": "Incompressible laminar flow of a constant-property Newtonian fluid in an isothermal circular tube is steady and has fully developed velocity and temperature profiles. The Nusselt number depends on which quantities?",
    "type": "MCQ",
    "choices": [
      "Neither Reynolds number nor Prandtl number",
      "Both Reynolds and Prandtl numbers",
      "Reynolds number, but not Prandtl number",
      "Prandtl number, but not Reynolds number"
    ],
    "key": "A",
    "unit": "",
    "places": 2,
    "answer": "A — neither Re nor Pr",
    "page": 20,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Constant properties and wall temperature.",
        "Laminar flow;both velocity and temperature profiles fully developed."
      ],
      "find": "Which dimensionless groups determine Nu in the given regime.",
      "principle": "Fully developed laminar convection in a circular tube with constant wall temperature has a constant Nusselt number for the stated constant-property model.",
      "steps": [
        {
          "title": "Identify the thermal boundary condition",
          "text": "“Isothermal tube”means its wall temperature is constant along the flow."
        },
        {
          "title": "Recognize both developed profiles",
          "text": "No hydrodynamic or thermal entrance-region correction is required because both velocity and temperature profiles are fully developed."
        },
        {
          "title": "Use the classical constant",
          "text": "For this case, \\(Nu_{D}\\)=hD/k≈3.66, independent of Re and Pr within the stated model.",
          "equation": "Nu_D=\\frac{hD}{k}=3.66"
        },
        {
          "title": "Choose the dependence",
          "text": "Re and Pr influence entrance lengths and other regimes, but not this fully developed constant-wall-temperature result. Therefore A is correct."
        }
      ],
      "check": "A constant heat-flux tube would have another constant, about 4.36; that is a different boundary condition.",
      "trap": "Using an entrance-region or turbulent correlation introduces dependencies excluded by the question’s assumptions."
    },
    "diagrams": [],
    "id": "me-g23-21",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q21",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Neither Reynolds number nor Prandtl number",
        "Both Reynolds and Prandtl numbers",
        "Reynolds number, but not Prandtl number",
        "Prandtl number, but not Reynolds number"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "“Isothermal tube”means its wall temperature is constant along the flow.",
      "No hydrodynamic or thermal entrance-region correction is required because both velocity and temperature profiles are fully developed.",
      "For this case, \\(Nu_{D}\\)=hD/k≈3.66, independent of Re and Pr within the stated model. Nu_D=\\frac{hD}{k}=3.66",
      "Re and Pr influence entrance lengths and other regimes, but not this fully developed constant-wall-temperature result. Therefore A is correct."
    ]
  },
  {
    "number": 22,
    "topic": "me-thermo",
    "prompt": "A heat engine receives \\(Q_H\\) from a 1000 K reservoir, rejects \\(Q_L\\) to a 100 K reservoir, and produces work W. Which combination is thermodynamically allowed?",
    "type": "MCQ",
    "choices": [
      "\\(Q_H=2000J, Q_L=500J, W=1000J\\)",
      "\\(Q_H=2000J, Q_L=750J, W=1250J\\)",
      "\\(Q_H=6000J, Q_L=500J, W=5500J\\)",
      "\\(Q_H=6000J, Q_L=600J, W=5500J\\)"
    ],
    "key": "B",
    "unit": "",
    "places": 2,
    "answer": "B",
    "page": 21,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(T_H=1000\\,\\mathrm K,\\quad T_L=100\\,\\mathrm K\\)"
      ],
      "find": "Combination satisfying both first and second laws.",
      "principle": "A cyclic heat engine must satisfy both energy conservation and the Carnot efficiency bound.",
      "steps": [
        {
          "title": "Set the first-law requirement",
          "text": "For a cycle, there is no net energy storage, so W=QH−QL. Options A and D fail this equality.",
          "equation": "W=Q_H-Q_L"
        },
        {
          "title": "Calculate the maximum possible efficiency",
          "text": "A reversible engine between these two reservoirs hasηmax=1−TL/TH=1−100/1000=0.9.",
          "equation": "\\eta_{max}=1-\\frac{100}{1000}=0.9"
        },
        {
          "title": "Check option C",
          "text": "C conserves energy, butη=5500/6000≈0.9167 exceeds 0.9. It violates the second law.",
          "equation": "\\eta_C=\\frac{5500}{6000}=0.9167>0.9"
        },
        {
          "title": "Check option B",
          "text": "B conserves energy: 2000−750=1250 J. Its efficiency 1250/2000=0.625 is below 0.9, so it is allowed.",
          "equation": "\\eta_B=\\frac{1250}{2000}=0.625<0.9"
        }
      ],
      "check": "ForB, the reservoir entropy change is 750/100−2000/1000=5.5 J/K≥0.",
      "trap": "Passing the energy balance alone is not enough; C shows why the second-law check is necessary."
    },
    "diagrams": [],
    "id": "me-g23-22",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q22",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(Q_H=2000J, Q_L=500J, W=1000J\\)",
        "\\(Q_H=2000J, Q_L=750J, W=1250J\\)",
        "\\(Q_H=6000J, Q_L=500J, W=5500J\\)",
        "\\(Q_H=6000J, Q_L=600J, W=5500J\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For a cycle, there is no net energy storage, so W=QH−QL. Options A and D fail this equality. W=Q_H-Q_L",
      "A reversible engine between these two reservoirs hasηmax=1−TL/TH=1−100/1000=0.9. \\eta_{max}=1-\\frac{100}{1000}=0.9",
      "C conserves energy, butη=5500/6000≈0.9167 exceeds 0.9. It violates the second law. \\eta_C=\\frac{5500}{6000}=0.9167>0.9",
      "B conserves energy: 2000−750=1250 J. Its efficiency 1250/2000=0.625 is below 0.9, so it is allowed. \\eta_B=\\frac{1250}{2000}=0.625<0.9"
    ]
  },
  {
    "number": 23,
    "topic": "me-manufacturing",
    "prompt": "Two surfaces P and Q are to be joined. In which joining operation(s) is there no melting of the two surfaces themselves to create the joint?",
    "type": "MSQ",
    "choices": [
      "Arc welding",
      "Brazing",
      "Adhesive bonding",
      "Spot welding"
    ],
    "key": "BC",
    "unit": "",
    "places": 2,
    "answer": "B and C",
    "page": 22,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "The condition concerns melting the parent surfaces,not a separate filler."
      ],
      "find": "All joining processes that leave the parent surfaces unmelted.",
      "principle": "Distinguish melting the parent surfaces from melting a separate filler or bonding agent.",
      "steps": [
        {
          "title": "Examine arc welding",
          "text": "Conventional arc fusion welding melts local parent metal at the joint, so A does not meet the condition."
        },
        {
          "title": "Examine brazing",
          "text": "Brazing melts a lower-melting filler that wets the surfaces; the parent surfaces themselves remain solid. Thus B is correct."
        },
        {
          "title": "Examine adhesive bonding",
          "text": "An adhesive creates the bond through wetting and curing or solidification; melting the two parent surfaces is not required. Thus C is correct."
        },
        {
          "title": "Examine spot welding",
          "text": "Resistance spot welding normally produces a fused nugget by local melting of the parent sheets, so D is not selected."
        }
      ],
      "check": "The wording concerns the two parent surfaces, not whether any material whatsoever melts during joining.",
      "trap": "Excluding brazing because its filler melts confuses filler behavior with parent-metal behavior."
    },
    "diagrams": [],
    "id": "me-g23-23",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q23",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MSQ",
      "choices": [
        "Arc welding",
        "Brazing",
        "Adhesive bonding",
        "Spot welding"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Conventional arc fusion welding melts local parent metal at the joint, so A does not meet the condition.",
      "Brazing melts a lower-melting filler that wets the surfaces; the parent surfaces themselves remain solid. Thus B is correct.",
      "An adhesive creates the bond through wetting and curing or solidification; melting the two parent surfaces is not required. Thus C is correct.",
      "Resistance spot welding normally produces a fused nugget by local melting of the parent sheets, so D is not selected."
    ]
  },
  {
    "number": 24,
    "topic": "me-strength",
    "prompt": "A beam is in pure bending. The material has the elastic–perfectly plastic stress–strain curve shown, with yield stress \\(\\sigma_Y\\). Which displayed cross-sectional bending-stress distribution(s) can occur after plastic yielding?",
    "type": "MSQ",
    "choices": [
      "Distribution A",
      "Distribution B",
      "Distribution C",
      "Distribution D"
    ],
    "key": "CD",
    "unit": "",
    "places": 2,
    "answer": "C and D",
    "page": 23,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Pure bending and an elastic–perfectly plastic material law."
      ],
      "find": "All distributions admissible after yielding.",
      "principle": "An elastic–perfectly plastic material cannot carry a local stress magnitude aboveσY, and yielded outer fibers are capped at±σY.",
      "steps": [
        {
          "title": "Relate strain to distance from the neutral axis",
          "text": "Under the usual plane-sections beam model, bending strain varies linearly through the depth."
        },
        {
          "title": "Apply the material law",
          "text": "Unyielded inner fibers obeyσ=Eε. Outer fibers that have yielded carry±σY rather than continuing along the elastic straight line."
        },
        {
          "title": "Identify the admissible stages",
          "text": "D shows a partially yielded section: an elastic linear core with yielded outer zones. C shows the fully plastic limiting block distribution."
        },
        {
          "title": "Reject A and B",
          "text": "Their entirely linear distributions have extreme magnitudes belowσY, which describe pre-yield elastic states, not a section after plastic yielding."
        }
      ],
      "check": "Both selected distributions respect the stress cap and the tensile/compressive symmetry of pure bending.",
      "trap": "Do not keep extending the elastic triangle after the outer fibers have yielded."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-24-diagram-1.svg",
        "alt": "Pure bending and the elastic–perfectly plastic material law"
      }
    ],
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g23-24-choice-1.svg",
        "alt": "Option A: stress distribution diagram"
      },
      {
        "src": "./native-figures/me-g23-24-choice-2.svg",
        "alt": "Option B: stress distribution diagram"
      },
      {
        "src": "./native-figures/me-g23-24-choice-3.svg",
        "alt": "Option C: stress distribution diagram"
      },
      {
        "src": "./native-figures/me-g23-24-choice-4.svg",
        "alt": "Option D: stress distribution diagram"
      }
    ],
    "id": "me-g23-24",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q24",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MSQ",
      "choices": [
        "Distribution A",
        "Distribution B",
        "Distribution C",
        "Distribution D"
      ]
    },
    "steps": [
      "Under the usual plane-sections beam model, bending strain varies linearly through the depth.",
      "Unyielded inner fibers obeyσ=Eε. Outer fibers that have yielded carry±σY rather than continuing along the elastic straight line.",
      "D shows a partially yielded section: an elastic linear core with yielded outer zones. C shows the fully plastic limiting block distribution.",
      "Their entirely linear distributions have extreme magnitudes belowσY, which describe pre-yield elastic states, not a section after plastic yielding."
    ]
  },
  {
    "number": 25,
    "topic": "me-manufacturing",
    "prompt": "In metal casting, both patterns and moulds provide shape by dictating where material should or should not go. Which statements correctly describe the mould and pattern?",
    "type": "MSQ",
    "choices": [
      "Mould walls bound the region allowed for molten part material; pattern walls bound a region not allowed for mould material.",
      "Moulds can be used to make patterns.",
      "Pattern walls bound the region allowed for molten part material; mould walls bound regions not allowed for mould material.",
      "Patterns can be used to make moulds."
    ],
    "key": "ABD",
    "unit": "",
    "places": 2,
    "answer": "A, B and D",
    "page": 24,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Complementary positive-pattern and negative-mould geometries."
      ],
      "find": "All correct statements about moulds and patterns.",
      "principle": "The pattern is a positive form that creates negative mould space; manufacturing one shape from the complementary shape can work in either direction.",
      "steps": [
        {
          "title": "Understand a normal pattern-to-mould operation",
          "text": "Packing mould material around a pattern excludes mould material from the pattern’s occupied volume. After pattern withdrawal, that negative cavity receives molten metal."
        },
        {
          "title": "Evaluate A and D",
          "text": "A correctly describes these complementary boundaries, and D states the usual use of patterns to make moulds. Both are correct."
        },
        {
          "title": "Evaluate B",
          "text": "A suitably shaped mould or die can also be used to cast or form a pattern, for example for repeatable expendable-pattern production. The reverse manufacturing route is possible."
        },
        {
          "title": "Reject C",
          "text": "C incorrectly interchanges the functional boundaries: the pattern is not itself the mould cavity into which part metal is normally poured."
        }
      ],
      "check": "The selected statements distinguish the positive pattern from the negative cavity rather than treating the two as synonyms.",
      "trap": "The word“can”in B expresses a possible manufacturing route, not a claim that every mould is normally used to make a pattern."
    },
    "diagrams": [],
    "id": "me-g23-25",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q25",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MSQ",
      "choices": [
        "Mould walls bound the region allowed for molten part material; pattern walls bound a region not allowed for mould material.",
        "Moulds can be used to make patterns.",
        "Pattern walls bound the region allowed for molten part material; mould walls bound regions not allowed for mould material.",
        "Patterns can be used to make moulds."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Packing mould material around a pattern excludes mould material from the pattern’s occupied volume. After pattern withdrawal, that negative cavity receives molten metal.",
      "A correctly describes these complementary boundaries, and D states the usual use of patterns to make moulds. Both are correct.",
      "A suitably shaped mould or die can also be used to cast or form a pattern, for example for repeatable expendable-pattern production. The reverse manufacturing route is possible.",
      "C incorrectly interchanges the functional boundaries: the pattern is not itself the mould cavity into which part metal is normally poured."
    ]
  },
  {
    "number": 26,
    "topic": "me-design",
    "prompt": "At a material point, the principal stresses are 70 MPa, −70 MPa and 0. The material yield stress is 100 MPa. Which predictions are correct?",
    "type": "MSQ",
    "choices": [
      "Maximum normalstress theory predicts failure.",
      "Maximum shear stress theory predicts failure.",
      "Maximum normalstress theory predicts no failure.",
      "Maximum shear stress theory predicts no failure."
    ],
    "key": "BC",
    "unit": "",
    "places": 2,
    "answer": "B and C",
    "page": 25,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\((\\sigma_1,\\sigma_2,\\sigma_3)=(70,0,-70)\\,\\mathrm{MPa}\\)",
        "\\(S_Y=100\\,\\mathrm{MPa}\\)"
      ],
      "find": "Correct failure predictions under both stated criteria.",
      "principle": "Compare each criterion with the corresponding uniaxial-yield calibration: normalstress against Sy, and maximum shear against Sy/2.",
      "steps": [
        {
          "title": "Order the principal stresses",
          "text": "The largest is 70 MPa, the smallest is−70 MPa, and the third is 0."
        },
        {
          "title": "Apply maximum normalstress theory",
          "text": "The greatest principal-stress magnitude is 70 MPa, less than 100 MPa. This theory predicts no failure, so C is correct and A is false.",
          "equation": "\\max_i|\\sigma_i|=70<100\\,\\mathrm{MPa}"
        },
        {
          "title": "Apply maximum shear stress theory",
          "text": "The actual maximum shear is(70−(−70))/2=70 MPa. The uniaxial-yield shear limit is 100/2=50 MPa.",
          "equation": "\\tau_{max}=\\frac{70-(-70)}2=70\\,\\mathrm{MPa}>\\frac{100}2"
        },
        {
          "title": "Compare and select",
          "text": "Since 70>50, the maximum shear theory predicts failure. Bis correct and D is false; the answer is B, C."
        }
      ],
      "check": "The equivalent Tresca stress isσ_max−σ_min=140 MPa, which also exceeds 100 MPa.",
      "trap": "Comparing actual shear directly with the tensile yield stress instead of Sy/2 would give the wrong conclusion."
    },
    "diagrams": [],
    "id": "me-g23-26",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q26",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MSQ",
      "choices": [
        "Maximum normalstress theory predicts failure.",
        "Maximum shear stress theory predicts failure.",
        "Maximum normalstress theory predicts no failure.",
        "Maximum shear stress theory predicts no failure."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The largest is 70 MPa, the smallest is−70 MPa, and the third is 0.",
      "The greatest principal-stress magnitude is 70 MPa, less than 100 MPa. This theory predicts no failure, so C is correct and A is false. \\max_i|\\sigma_i|=70<100\\,\\mathrm{MPa}",
      "The actual maximum shear is(70−(−70))/2=70 MPa. The uniaxial-yield shear limit is 100/2=50 MPa. \\tau_{max}=\\frac{70-(-70)}2=70\\,\\mathrm{MPa}>\\frac{100}2",
      "Since 70>50, the maximum shear theory predicts failure. Bis correct and D is false; the answer is B, C."
    ]
  },
  {
    "number": 27,
    "topic": "me-strength",
    "prompt": "Which plots M1, M2, M3 and M4 can represent valid Mohr circles of a plane-stress state? Each circle’s centre is marked O.",
    "type": "MSQ",
    "choices": [
      "M1",
      "M2",
      "M3",
      "M4"
    ],
    "key": "AC",
    "unit": "",
    "places": 2,
    "answer": "A and C — M1 and M3",
    "page": 26,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Plane-stressMohrcircles with their centres markedO."
      ],
      "find": "All valid Mohr circle plots.",
      "principle": "In the normal-stress–shear-stress Mohr plane, the centre of a stress circle is on the normal-stress axis.",
      "steps": [
        {
          "title": "Write the centre coordinates",
          "text": "For in-plane stressesσx, σy, τxy, the circle centre is((σx+σy)/2, 0). Its shear coordinate is always zero.",
          "equation": "C=\\left(\\frac{\\sigma_x+\\sigma_y}{2},0\\right)"
        },
        {
          "title": "Inspect M1 and M3",
          "text": "InM1 and M3, the marked centres lie on the horizontalσaxis, so these are geometrically admissible stress circles."
        },
        {
          "title": "Inspect M2 and M4",
          "text": "Their marked centres have nonzeroτcoordinates, which is incompatible with the stress-transformation equations."
        },
        {
          "title": "Confirm the shear symmetry",
          "text": "A valid circle is symmetric aboutτ=0, because the transformed shear on perpendicular planes has equal magnitude and opposite sign. M1 and M3 meet this condition."
        }
      ],
      "check": "The centre may be at zero, positive or negative normalstress; it need not be at the origin.",
      "trap": "Do not reject a circle simply because it crossesσ=0; the essential requirement here is its centre’s shear coordinate."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-27-diagram-1.svg",
        "alt": "Four candidate Mohr circles M1 through M4 with their centres"
      }
    ],
    "id": "me-g23-27",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q27",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MSQ",
      "choices": [
        "M1",
        "M2",
        "M3",
        "M4"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For in-plane stressesσx, σy, τxy, the circle centre is((σx+σy)/2, 0). Its shear coordinate is always zero. C=\\left(\\frac{\\sigma_x+\\sigma_y}{2},0\\right)",
      "InM1 and M3, the marked centres lie on the horizontalσaxis, so these are geometrically admissible stress circles.",
      "Their marked centres have nonzeroτcoordinates, which is incompatible with the stress-transformation equations.",
      "A valid circle is symmetric aboutτ=0, because the transformed shear on perpendicular planes has equal magnitude and opposite sign. M1 and M3 meet this condition."
    ]
  },
  {
    "number": 28,
    "topic": "me-heat",
    "prompt": "A laterally insulated rod has length L and constant thermal conductivity. Assuming one-dimensional steady heat conduction and no internal heat generation, which displayed temperature profile(s) can occur?",
    "type": "MSQ",
    "choices": [
      "Profile A",
      "Profile B",
      "Profile C",
      "ProfileD"
    ],
    "key": "AB",
    "unit": "",
    "places": 2,
    "answer": "A and B",
    "page": 27,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Constant conductivity;laterally insulated rod.",
        "Steady1Dconduction and zero internal heat generation."
      ],
      "find": "All temperature profiles consistent with the model.",
      "principle": "The steady one-dimensional heat equation with constant k, no generation and the uniform rod model reduces tod²T/dx²=0.",
      "steps": [
        {
          "title": "Use the steady energy balance",
          "text": "No heat enters through the insulated sides and there is no generation, so the axial heat rate is constant."
        },
        {
          "title": "Apply Fourier’s law",
          "text": "For the stated rod model, constant heat rate and constant conductivity imply a constant temperature gradient.",
          "equation": "\\frac{d^2T}{dx^2}=0"
        },
        {
          "title": "Integrate the equation",
          "text": "The general profile is T(x)=C1 x+C2. It may slope upward or downward depending on which end is hotter.",
          "equation": "T(x)=C_1x+C_2"
        },
        {
          "title": "Match the candidates",
          "text": "A and B are straight lines and therefore possible. C and D have varying curvature and cannot satisfy the governing equation without added physics."
        }
      ],
      "check": "Changing end temperatures changes slope and intercept, not the requirement of a straight line.",
      "trap": "Lateral side insulation does not require the whole rod to be isothermal; heat may enter and leave through its ends."
    },
    "diagrams": [],
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g23-28-choice-1.svg",
        "alt": "Straighttemperatureprofileincreasingwithx"
      },
      {
        "src": "./native-figures/me-g23-28-choice-2.svg",
        "alt": "Straighttemperatureprofiledecreasingwithx"
      },
      {
        "src": "./native-figures/me-g23-28-choice-3.svg",
        "alt": "Curvedsingle-maximumtemperatureprofile"
      },
      {
        "src": "./native-figures/me-g23-28-choice-4.svg",
        "alt": "Nonlinearoscillatingtemperatureprofile"
      }
    ],
    "id": "me-g23-28",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q28",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MSQ",
      "choices": [
        "Profile A",
        "Profile B",
        "Profile C",
        "ProfileD"
      ]
    },
    "steps": [
      "No heat enters through the insulated sides and there is no generation, so the axial heat rate is constant.",
      "For the stated rod model, constant heat rate and constant conductivity imply a constant temperature gradient. \\frac{d^2T}{dx^2}=0",
      "The general profile is T(x)=C1 x+C2. It may slope upward or downward depending on which end is hotter. T(x)=C_1x+C_2",
      "A and B are straight lines and therefore possible. C and D have varying curvature and cannot satisfy the governing equation without added physics."
    ]
  },
  {
    "number": 29,
    "topic": "me-machines",
    "prompt": "Two meshing spur gears have diametral pitch 8 teeth/mm and angular speed ratio \\(|\\omega_2|/|\\omega_1|=1/4\\). Their centres are 30 mm apart. How many teeth are on the driver, gear 1? Give an integer.",
    "type": "NAT",
    "choices": [],
    "key": "95.999:96.001",
    "unit": "teeth",
    "places": 0,
    "answer": "96 teeth",
    "page": 28,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(P_d=8\\,\\mathrm{teeth/mm},\\quad C=30\\,\\mathrm{mm}\\)",
        "\\(|\\omega_2|/|\\omega_1|=1/4\\)"
      ],
      "find": "Driver tooth count.",
      "principle": "For external spur gears, equal pitch line speed makes the angular speed ratio inverse to the tooth-number ratio; the centre distance is half the sum of pitch diameters.",
      "steps": [
        {
          "title": "Relate tooth numbers",
          "text": "|ω2|/|ω1|=Z1/Z2=1/4, hence Z2=4 Z1.",
          "equation": "\\frac{|\\omega_2|}{|\\omega_1|}=\\frac{Z_1}{Z_2}=\\frac14\\Rightarrow Z_2=4Z_1"
        },
        {
          "title": "Use the diametral pitch",
          "text": "With Pd=Z/d=8 teeth/mm, the diameters ared 1=Z1/8 and d 2=4 Z1/8 in mm."
        },
        {
          "title": "Apply the centre distance",
          "text": "30=(d 1+d 2)/2=(5 Z1/8)/2=5 Z1/16.",
          "equation": "30=\\frac{d_1+d_2}{2}=\\frac{5Z_1}{16}"
        },
        {
          "title": "Solve for the driver",
          "text": "Z1=30×16/5=96. The driven gear has 384 teeth, and diameters 12 mm and 48 mm give the required 30 mm centre distance.",
          "equation": "Z_1=96"
        }
      ],
      "check": "The driven gear has four times as many teeth and rotates at one quarter of the driver’s speed.",
      "trap": "The given quantity is diametral pitch, not module; diameter equals Z/Pd, not Z×Pd."
    },
    "diagrams": [],
    "id": "me-g23-29",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q29",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "teeth",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "|ω2|/|ω1|=Z1/Z2=1/4, hence Z2=4 Z1. \\frac{|\\omega_2|}{|\\omega_1|}=\\frac{Z_1}{Z_2}=\\frac14\\Rightarrow Z_2=4Z_1",
      "With Pd=Z/d=8 teeth/mm, the diameters ared 1=Z1/8 and d 2=4 Z1/8 in mm.",
      "30=(d 1+d 2)/2=(5 Z1/8)/2=5 Z1/16. 30=\\frac{d_1+d_2}{2}=\\frac{5Z_1}{16}",
      "Z1=30×16/5=96. The driven gear has 384 teeth, and diameters 12 mm and 48 mm give the required 30 mm centre distance. Z_1=96"
    ]
  },
  {
    "number": 30,
    "topic": "me-vibrations",
    "prompt": "A 20 kg block is attached to two identical 1000 N/m linear springs in parallel, as shown. It oscillates freely on a frictionless horizontal surface. What time is needed for ten oscillations? Use π=3.14 and round to two decimal places.",
    "type": "NAT",
    "choices": [],
    "key": "6.27:6.29",
    "unit": "s",
    "places": 2,
    "answer": "6.28 s",
    "page": 29,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(m=20\\,\\mathrm{kg},\\quad k_1=k_2=1000\\,\\mathrm{N/m}\\)",
        "Parallel springs;free undamped vibration."
      ],
      "find": "Time for ten complete oscillations.",
      "principle": "Parallel springs experience the same displacement and their restoring forces add; the free-vibration period is 2π√(m/keq).",
      "steps": [
        {
          "title": "Combine the springs",
          "text": "When the block moves by x, each spring exerts a restoring force k x. The total is 2 kx, so keq=2000 N/m.",
          "equation": "k_{eq}=k+k=2000\\,\\mathrm{N/m}"
        },
        {
          "title": "Find the natural angular frequency",
          "text": "\\(\\omega_n=\\sqrt{k_{eq}/m}=\\sqrt{2000/20}=10\\, rad/s\\).",
          "equation": "\\omega_n=\\sqrt{\\frac{2000}{20}}=10\\,\\mathrm{rad/s}"
        },
        {
          "title": "Find one period",
          "text": "\\(T=2\\pi/\\omega_n=2(3.14)/10=0.628\\, s\\).",
          "equation": "T=\\frac{2(3.14)}{10}=0.628\\,\\mathrm s"
        },
        {
          "title": "Scale to ten oscillations",
          "text": "\\(t_{10}=10T=6.28\\, s\\). The answer already has two decimal places.",
          "equation": "t_{10}=10T=6.28\\,\\mathrm s"
        }
      ],
      "check": "The units inside√(m/k) are seconds², and the total time exceeds a single period by exactly ten.",
      "trap": "Treating these parallel springs as a series pair incorrectly reduces, rather than increases, the stiffness."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-30-diagram-1.svg",
        "alt": "Two identical parallel springs attached to a block on a frictionless plane"
      }
    ],
    "id": "me-g23-30",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q30",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "s",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "When the block moves by x, each spring exerts a restoring force k x. The total is 2 kx, so keq=2000 N/m. k_{eq}=k+k=2000\\,\\mathrm{N/m}",
      "\\(\\omega_n=\\sqrt{k_{eq}/m}=\\sqrt{2000/20}=10\\, rad/s\\). \\omega_n=\\sqrt{\\frac{2000}{20}}=10\\,\\mathrm{rad/s}",
      "\\(T=2\\pi/\\omega_n=2(3.14)/10=0.628\\, s\\). T=\\frac{2(3.14)}{10}=0.628\\,\\mathrm s",
      "\\(t_{10}=10T=6.28\\, s\\). The answer already has two decimal places. t_{10}=10T=6.28\\,\\mathrm s"
    ]
  },
  {
    "number": 31,
    "topic": "me-math",
    "prompt": "The vector field \\(\\mathbf B=x\\hat i+y\\hat j-2z\\hat k\\) is defined over a cone of height 2 and base radius 3. The base lies in the xy plane and is centred at the origin; the apex lies on the z-axis. If n is the outward unit normal of the curved surface S, find \\(\\int_S\\mathbf B\\cdot\\mathbf n\\, dS\\). Give an integer.",
    "type": "NAT",
    "choices": [],
    "key": "-0.001:0.001",
    "unit": "",
    "places": 0,
    "answer": "0",
    "page": 30,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(\\mathbf B=x\\hat i+y\\hat j-2z\\hat k\\)",
        "Cone base atz=0;height2;baseradius3."
      ],
      "find": "Outward flux through the curved cone.",
      "principle": "Close the curved surface with its base and use the divergence theorem; the base contribution can be evaluated directly.",
      "steps": [
        {
          "title": "Compute the divergence",
          "text": "\\(\\nabla\\cdot\\mathbf B=\\partial x/\\partial x+\\partial y/\\partial y+\\partial(-2z)/\\partial z=1+1-2=0\\).",
          "equation": "\\nabla\\cdot\\mathbf B=1+1-2=0"
        },
        {
          "title": "Apply the divergence theorem",
          "text": "The flux through the closed cone, including its base, is the volume integral of zero, so it is zero.",
          "equation": "\\iint_{S\\cup B}\\mathbf B\\cdot\\mathbf n\\,dS=0"
        },
        {
          "title": "Evaluate the base flux",
          "text": "At the base, z=0 and the outward normal is−k. The field has Bz=−2 z=0 there, so the base contributes no flux.",
          "equation": "\\mathbf B\\cdot(-\\hat k)=2z=0\\quad(z=0)"
        },
        {
          "title": "Isolate the curved surface",
          "text": "Closed flux=curved flux+base flux=0 and base flux=0. Therefore the requested curved flux is 0.",
          "equation": "\\iint_S\\mathbf B\\cdot\\mathbf n\\,dS=0"
        }
      ],
      "check": "The result is independent of the supplied height and radius because both the divergence and the base flux vanish.",
      "trap": "Using the divergence theorem directly on an open surface without accounting for the base is generally invalid."
    },
    "diagrams": [],
    "id": "me-g23-31",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q31",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "\\(\\nabla\\cdot\\mathbf B=\\partial x/\\partial x+\\partial y/\\partial y+\\partial(-2z)/\\partial z=1+1-2=0\\). \\nabla\\cdot\\mathbf B=1+1-2=0",
      "The flux through the closed cone, including its base, is the volume integral of zero, so it is zero. \\iint_{S\\cup B}\\mathbf B\\cdot\\mathbf n\\,dS=0",
      "At the base, z=0 and the outward normal is−k. The field has Bz=−2 z=0 there, so the base contributes no flux. \\mathbf B\\cdot(-\\hat k)=2z=0\\quad(z=0)",
      "Closed flux=curved flux+base flux=0 and base flux=0. Therefore the requested curved flux is 0. \\iint_S\\mathbf B\\cdot\\mathbf n\\,dS=0"
    ]
  },
  {
    "number": 32,
    "topic": "me-math",
    "prompt": "A linear transformation maps \\((x, y)\\) to \\((\\hat x, \\hat y)\\) by \\(\\hat x=3y\\), \\(\\hat y=2x\\). What is the area of the image of the unit disc \\(x^2+y^2\\le1\\)? Use π=3.14 and round to two decimals.",
    "type": "NAT",
    "choices": [],
    "key": "18.80:18.90",
    "unit": "square units",
    "places": 2,
    "answer": "18.84 square units",
    "page": 31,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(\\hat x=3y,\\quad\\hat y=2x\\)",
        "\\(x^2+y^2\\le1,\\quad\\pi=3.14\\)"
      ],
      "find": "Area of the transformed disc.",
      "principle": "A planar linear transformation scales area by the absolute value of its determinant.",
      "steps": [
        {
          "title": "Write the transformation matrix",
          "text": "The mapping has matrix A=[[0, 3], [2, 0]].",
          "equation": "A=\\begin{pmatrix}0&3\\\\2&0\\end{pmatrix}"
        },
        {
          "title": "Calculate the area scale factor",
          "text": "\\(\\det A=0(0)-3(2)=-6\\), so the unsigned area scale factor is|−6|=6.",
          "equation": "|\\det A|=|-6|=6"
        },
        {
          "title": "Find the original area",
          "text": "The unit disc has radius 1, so its area isπ=3.14 square units."
        },
        {
          "title": "Apply the scale factor",
          "text": "\\(A_{image}=6(3.14)=18.84\\) square units. The minus sign of the determinant indicates orientation reversal, not negative area.",
          "equation": "A_{image}=6\\pi=6(3.14)=18.84"
        }
      ],
      "check": "The image is an ellipse with semi axes 3 and 2, whose areaπ×3×2 also equals 18.84.",
      "trap": "Area scales with|det A|, not the trace or the length scale factor of only one axis."
    },
    "diagrams": [],
    "id": "me-g23-32",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q32",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "square units",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "The mapping has matrix A=[[0, 3], [2, 0]]. A=\\begin{pmatrix}0&3\\\\2&0\\end{pmatrix}",
      "\\(\\det A=0(0)-3(2)=-6\\), so the unsigned area scale factor is|−6|=6. |\\det A|=|-6|=6",
      "The unit disc has radius 1, so its area isπ=3.14 square units.",
      "\\(A_{image}=6(3.14)=18.84\\) square units. The minus sign of the determinant indicates orientation reversal, not negative area. A_{image}=6\\pi=6(3.14)=18.84"
    ]
  },
  {
    "number": 33,
    "topic": "me-math",
    "prompt": "For \\(z=x+iy\\), find the integer k that makes \\(f(z)=e^{-kx}(\\cos2y-i\\sin2y)\\) analytic.",
    "type": "NAT",
    "choices": [],
    "key": "1.999:2.001",
    "unit": "",
    "places": 0,
    "answer": "2",
    "page": 31,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(f(z)=e^{-kx}(\\cos2y-i\\sin2y)\\)"
      ],
      "find": "Integer k for analyticity.",
      "principle": "Analyticity requires the real and imaginary parts to satisfy the Cauchy–Riemann equations in an open region.",
      "steps": [
        {
          "title": "Separate real and imaginary parts",
          "text": "Write the real part as u=e^(−kx)cos(2y) and the imaginary part as v=−e^(−kx)sin(2y).",
          "equation": "u=e^{-kx}\\cos2y,\\qquad v=-e^{-kx}\\sin2y"
        },
        {
          "title": "Apply the first Cauchy–Riemann equation",
          "text": "Differentiate u with respect to x and v with respect to y. Equality throughout an open region requires their coefficients −k and −2 to be equal.",
          "equation": "u_x=-ke^{-kx}\\cos2y=v_y=-2e^{-kx}\\cos2y"
        },
        {
          "title": "Verify the second equation",
          "text": "The second Cauchy–Riemann equation also holds when k=2,as shown by the displayed derivatives.",
          "equation": "u_y=-2e^{-kx}\\sin2y=-v_x=-ke^{-kx}\\sin2y"
        },
        {
          "title": "Recognize the analytic function",
          "text": "For k=2,the expression is the complex exponential e^(−2z),which is analytic everywhere.",
          "equation": "k=2,\\qquad f(z)=e^{-2z}"
        }
      ],
      "check": "Recognizing the resulting entire exponential provides a second check on both Cauchy–Riemann equations.",
      "trap": "The negative imaginary part corresponds to e^(−2iy),rather than e^(+2iy)."
    },
    "diagrams": [],
    "id": "me-g23-33",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q33",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Write the real part as u=e^(−kx)cos(2y) and the imaginary part as v=−e^(−kx)sin(2y). u=e^{-kx}\\cos2y,\\qquad v=-e^{-kx}\\sin2y",
      "Differentiate u with respect to x and v with respect to y. Equality throughout an open region requires their coefficients −k and −2 to be equal. u_x=-ke^{-kx}\\cos2y=v_y=-2e^{-kx}\\cos2y",
      "The second Cauchy–Riemann equation also holds when k=2,as shown by the displayed derivatives. u_y=-2e^{-kx}\\sin2y=-v_x=-ke^{-kx}\\sin2y",
      "For k=2,the expression is the complex exponential e^(−2z),which is analytic everywhere. k=2,\\qquad f(z)=e^{-2z}"
    ]
  },
  {
    "number": 34,
    "topic": "me-mechanics",
    "prompt": "The belt brake shown slows a clockwise-rotating pulley by applying force P. The belt wrapping angle is 270° and the coefficient of friction is 0.3. Neglect centrifugal effects. Find \\(T_1/T_2\\), round to two decimals. Use π=3.14.",
    "type": "NAT",
    "choices": [],
    "key": "4.05:4.15",
    "unit": "",
    "places": 2,
    "answer": "4.11",
    "page": 32,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(\\mu=0.3,\\quad\\theta=270^\\circ,\\quad\\pi=3.14\\)",
        "Clockwise pulley rotation;negligible centrifugal effects."
      ],
      "find": "Tight-to-slack tension ratio.",
      "principle": "At limiting belt friction, the tight-to-slack-tension ratio is e^(μθ), with the wrap angle in radians.",
      "steps": [
        {
          "title": "Identify the tight side",
          "text": "For the shown clockwise rotation and belt anchor arrangement, T1 is the tight side tension and T2 is the slack side."
        },
        {
          "title": "Convert the contact angle",
          "text": "\\(\\theta=270^\\circ\\frac{\\pi}{180^\\circ}=\\frac{3\\pi}{2}=4.71\\, rad\\).",
          "equation": "\\theta=270^\\circ\\frac{\\pi}{180^\\circ}=4.71\\,\\mathrm{rad}"
        },
        {
          "title": "Apply the belt friction law",
          "text": "\\(T_1/T_2=e^{\\mu\\theta}=e^{0.3(4.71)}=e^{1.413}\\).",
          "equation": "\\frac{T_1}{T_2}=e^{\\mu\\theta}=e^{0.3(4.71)}"
        },
        {
          "title": "Calculate and round",
          "text": "e^1.413≈4.1083, so T1/T2=4.11. The tension ratio is dimensionless.",
          "equation": "\\frac{T_1}{T_2}=4.11"
        }
      ],
      "check": "The ratio exceeds one, as required for the tight tension divided by the slack tension.",
      "trap": "Putting 270 directly into the exponential instead of converting to radians produces an unphysical ratio."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-34-diagram-1.svg",
        "alt": "Clockwise pulley belt brake with T1 left, T2 right and force P"
      }
    ],
    "id": "me-g23-34",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q34",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "For the shown clockwise rotation and belt anchor arrangement, T1 is the tight side tension and T2 is the slack side.",
      "\\(\\theta=270^\\circ\\frac{\\pi}{180^\\circ}=\\frac{3\\pi}{2}=4.71\\, rad\\). \\theta=270^\\circ\\frac{\\pi}{180^\\circ}=4.71\\,\\mathrm{rad}",
      "\\(T_1/T_2=e^{\\mu\\theta}=e^{0.3(4.71)}=e^{1.413}\\). \\frac{T_1}{T_2}=e^{\\mu\\theta}=e^{0.3(4.71)}",
      "e^1.413≈4.1083, so T1/T2=4.11. The tension ratio is dimensionless. \\frac{T_1}{T_2}=4.11"
    ]
  },
  {
    "number": 35,
    "topic": "me-heat",
    "prompt": "A counter-flow heat exchanger has inlet temperatures \\(T_{1, in}=300K\\), \\(T_{2, in}=350K\\), heat capacity rates \\(C_1=1000W/K\\), \\(C_2=400W/K\\), and effectiveness 0.5. Find the actual heat transfer rate in kW. Give an integer.",
    "type": "NAT",
    "choices": [],
    "key": "9.999:10.001",
    "unit": "kW",
    "places": 0,
    "answer": "10 kW",
    "page": 32,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(T_{c,in}=300\\,\\mathrm K,\\quad T_{h,in}=350\\,\\mathrm K\\)",
        "\\(C_1=1000\\,\\mathrm{W/K},\\ C_2=400\\,\\mathrm{W/K},\\ \\varepsilon=0.5\\)"
      ],
      "find": "Actual heat transfer rate.",
      "principle": "Effectiveness is the actual heat transfer rate divided by the maximum possible rate \\(C_{min}\\)(Th, in−Tc, in).",
      "steps": [
        {
          "title": "Identify the hot and cold streams",
          "text": "Stream 2 enters hotter at 350 K; stream 1 enters at 300 K. The inlet temperature difference is 50 K."
        },
        {
          "title": "Choose the minimum heat capacity rate",
          "text": "Cmin=min(1000, 400)=400 W/K. This stream limits the maximum possible temperature exchange.",
          "equation": "C_{min}=400\\,\\mathrm{W/K}"
        },
        {
          "title": "Compute the maximum heat rate",
          "text": "\\(Q_{max}=400(350-300)=20000W\\).",
          "equation": "Q_{max}=400(350-300)=20000\\,\\mathrm W"
        },
        {
          "title": "Apply effectiveness and convert units",
          "text": "\\(Q=\\varepsilon Q_{max}=0.5(20000)=10000W=10kW\\).",
          "equation": "Q=0.5(20000)=10\\,\\mathrm{kW}"
        }
      ],
      "check": "The hot outlet is 350−10000/400=325 K and the cold outlet is 300+10000/1000=310 K, consistent with counter flow operation.",
      "trap": "Using \\(C_{max}\\) rather than \\(C_{min}\\) overestimates the maximum possible heat rate."
    },
    "diagrams": [],
    "id": "me-g23-35",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q35",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kW",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Stream 2 enters hotter at 350 K; stream 1 enters at 300 K. The inlet temperature difference is 50 K.",
      "Cmin=min(1000, 400)=400 W/K. This stream limits the maximum possible temperature exchange. C_{min}=400\\,\\mathrm{W/K}",
      "\\(Q_{max}=400(350-300)=20000W\\). Q_{max}=400(350-300)=20000\\,\\mathrm W",
      "\\(Q=\\varepsilon Q_{max}=0.5(20000)=10000W=10kW\\). Q=0.5(20000)=10\\,\\mathrm{kW}"
    ]
  },
  {
    "number": 36,
    "topic": "me-math",
    "prompt": "Which expression is the inverse Laplace transform of \\(1/(s^3-s)\\)? Here \\(u(t)\\) is the unit-step function.",
    "type": "MCQ",
    "choices": [
      "\\((-1+\\tfrac12e^{-t}+\\tfrac12e^t) u(t)\\)",
      "\\((\\tfrac13e^{-t}-e^t) u(t)\\)",
      "\\((-1+\\tfrac12e^{-(t-1)}+\\tfrac12e^{t-1}) u(t-1)\\)",
      "\\((-1-\\tfrac12e^{-(t-1)}-\\tfrac12e^{t-1}) u(t-1)\\)"
    ],
    "key": "A",
    "unit": "",
    "places": 2,
    "answer": "A",
    "page": 33,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(F(s)=1/(s^3-s)\\)",
        "Causal inverse transform."
      ],
      "find": "Causal inverse Laplace transform.",
      "principle": "Factor the denominator and use partial fractions before applying elementary causal inverse transforms.",
      "steps": [
        {
          "title": "Factor the cubic",
          "text": "The denominator is s(s−1)(s+1), so the response contains a constant, a decaying exponential and a growing exponential."
        },
        {
          "title": "Resolve the partial fractions",
          "text": "Multiplying through by s(s−1)(s+1) and evaluating at the three poles gives the coefficients −1, 1/2, 1/2.",
          "equation": "\\frac1{s(s-1)(s+1)}=-\\frac1s+\\frac{1/2}{s-1}+\\frac{1/2}{s+1}"
        },
        {
          "title": "Invert each term",
          "text": "The causal inverses of 1/s, 1/(s−1) and 1/(s+1) are u(t), e^tu(t) and e^−tu(t), respectively."
        },
        {
          "title": "Assemble the response",
          "text": "The inverse is [−1+(e^t+e^−t)/2]u(t), which is option A. There is no time-delay factor e^−s to justify a shift by one second.",
          "equation": "f(t)=\\left(-1+\\frac12e^t+\\frac12e^{-t}\\right)u(t)"
        }
      ],
      "check": "Transforming the assembled expression back gives −1/s+s/(s²−1)=1/[s(s²−1)].",
      "trap": "A pole at s=1 produces a growing exponential; it does not produce a one-second delay."
    },
    "diagrams": [],
    "id": "me-g23-36",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q36",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\((-1+\\tfrac12e^{-t}+\\tfrac12e^t) u(t)\\)",
        "\\((\\tfrac13e^{-t}-e^t) u(t)\\)",
        "\\((-1+\\tfrac12e^{-(t-1)}+\\tfrac12e^{t-1}) u(t-1)\\)",
        "\\((-1-\\tfrac12e^{-(t-1)}-\\tfrac12e^{t-1}) u(t-1)\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The denominator is s(s−1)(s+1), so the response contains a constant, a decaying exponential and a growing exponential.",
      "Multiplying through by s(s−1)(s+1) and evaluating at the three poles gives the coefficients −1, 1/2, 1/2. \\frac1{s(s-1)(s+1)}=-\\frac1s+\\frac{1/2}{s-1}+\\frac{1/2}{s+1}",
      "The causal inverses of 1/s, 1/(s−1) and 1/(s+1) are u(t), e^tu(t) and e^−tu(t), respectively.",
      "The inverse is [−1+(e^t+e^−t)/2]u(t), which is option A. There is no time-delay factor e^−s to justify a shift by one second. f(t)=\\left(-1+\\frac12e^t+\\frac12e^{-t}\\right)u(t)"
    ]
  },
  {
    "number": 37,
    "topic": "me-mechanics",
    "prompt": "A spherical ball of mass 2 kg is dropped from rest through 4.9 m onto the fixed inclined surface shown. The surface slopes downward to the right at 30° to the horizontal. The collision is perfectly elastic. Find the momentum vector just after impact. Use g=9.8 m/s²; \\(\\hat i\\) points right and \\(\\hat j\\) points upward.",
    "type": "MCQ",
    "choices": [
      "\\(19.6\\hat i\\)",
      "\\(19.6\\hat j\\)",
      "\\(17.0\\hat i+9.8\\hat j\\)",
      "\\(9.8\\hat i+17.0\\hat j\\)"
    ],
    "key": "C",
    "unit": "kg·m/s",
    "places": 1,
    "answer": "C — \\(17.0\\hat i+9.8\\hat j\\) kg·m/s",
    "page": 34,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(m=2\\,\\mathrm{kg},\\quad h=4.9\\,\\mathrm m,\\quad g=9.8\\,\\mathrm{m/s^2}\\)",
        "30°inclined impact face;perfectly elastic impact."
      ],
      "find": "Post-impact momentum vector.",
      "principle": "For a smooth fixed surface, a perfectly elastic impact reverses the normal velocity while preserving the tangential component.",
      "steps": [
        {
          "title": "Find the incident speed",
          "text": "Energy conservation during free fall gives v=√(2 gh)=√[2(9.8)(4.9)]=9.8 m/s, so \\(v_{before}\\)=(0, −9.8).",
          "equation": "v=\\sqrt{2gh}=9.8\\,\\mathrm{m/s}"
        },
        {
          "title": "Choose the surface normal",
          "text": "For a face descending to the right at 30°, an upward normal is n=(sin 30°, cos 30°)=(0.5, √3/2).",
          "equation": "\\mathbf n=\\left(\\frac12,\\frac{\\sqrt3}2\\right)"
        },
        {
          "title": "Reflect the velocity in the surface",
          "text": "Using \\(v_{after}\\)=\\(v_{before}\\)−2(\\(v_{before}\\)·n) n gives components(8.487, 4.900) m/s. The tangential component is unchanged and the normal component changes sign.",
          "equation": "\\mathbf v^+=\\mathbf v^--2(\\mathbf v^-\\cdot\\mathbf n)\\mathbf n=(8.487,4.900)"
        },
        {
          "title": "Convert velocity into momentum",
          "text": "Multiply by the 2 kg mass: \\(p_{after}\\)=(16.974, 9.800) kg·m/s, which rounds to 17.0 i+9.8 j and matches C.",
          "equation": "\\mathbf p^+=2\\mathbf v^+=(17.0\\hat i+9.8\\hat j)\\,\\mathrm{kg\\,m/s}"
        }
      ],
      "check": "The outgoing speed remains 9.8 m/s, as required for a perfectly elastic impact against an immovable smooth surface.",
      "trap": "Reversing the whole velocity would be correct only for a horizontal impact face, not the inclined face here."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-37-diagram-1.svg",
        "alt": "Ball dropped onto a 30° downward-sloping fixed surface with i, j axes"
      }
    ],
    "id": "me-g23-37",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q37",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(19.6\\hat i\\)",
        "\\(19.6\\hat j\\)",
        "\\(17.0\\hat i+9.8\\hat j\\)",
        "\\(9.8\\hat i+17.0\\hat j\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Energy conservation during free fall gives v=√(2 gh)=√[2(9.8)(4.9)]=9.8 m/s, so \\(v_{before}\\)=(0, −9.8). v=\\sqrt{2gh}=9.8\\,\\mathrm{m/s}",
      "For a face descending to the right at 30°, an upward normal is n=(sin 30°, cos 30°)=(0.5, √3/2). \\mathbf n=\\left(\\frac12,\\frac{\\sqrt3}2\\right)",
      "Using \\(v_{after}\\)=\\(v_{before}\\)−2(\\(v_{before}\\)·n) n gives components(8.487, 4.900) m/s. The tangential component is unchanged and the normal component changes sign. \\mathbf v^+=\\mathbf v^--2(\\mathbf v^-\\cdot\\mathbf n)\\mathbf n=(8.487,4.900)",
      "Multiply by the 2 kg mass: \\(p_{after}\\)=(16.974, 9.800) kg·m/s, which rounds to 17.0 i+9.8 j and matches C. \\mathbf p^+=2\\mathbf v^+=(17.0\\hat i+9.8\\hat j)\\,\\mathrm{kg\\,m/s}"
    ]
  },
  {
    "number": 38,
    "topic": "me-machines",
    "prompt": "A wheel of radius 3 m rolls without slipping with angular velocity \\(\\omega_1\\). A rigid bar PQ is pinned to the wheel at P, which is 2 m horizontally to the right of the wheel centre at the instant shown. Q slides on the floor, and the horizontal separation between P and Q is 8 m. What is the magnitude of the bar angular velocity \\(\\omega_2\\)?",
    "type": "MCQ",
    "choices": [
      "\\(2\\omega_1\\)",
      "\\(\\omega_1\\)",
      "\\(0.5\\omega_1\\)",
      "\\(0.25\\omega_1\\)"
    ],
    "key": "D",
    "unit": "",
    "places": 2,
    "answer": "D — \\(0.25\\omega_1\\)",
    "page": 35,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Wheel radius3m;P is2m horizontally from its centre.",
        "HorizontalP–Qseparation8m;Qslides horizontally."
      ],
      "find": "Bar angular speed relative to the wheel speed.",
      "principle": "Use the vertical component of relative velocity for the bar; the sliding end Q has no vertical velocity.",
      "steps": [
        {
          "title": "Find the wheel-centre motion",
          "text": "Rolling without slipping makes the centre translate horizontally; its vertical velocity is zero."
        },
        {
          "title": "Find the vertical velocity of P",
          "text": "The vector from the centre to P is horizontal with length 2 m. Rotation of the wheel therefore gives |\\(v_{P}\\), y|=2|ω1|.",
          "equation": "|v_{P,y}|=2|\\omega_1|"
        },
        {
          "title": "Apply rigid-bar relative velocity",
          "text": "For bar PQ, vP−vQ=ω2×\\(r_{P}\\)/Q. Since vQ, y=0, the vertical component has magnitude |ω2| times the horizontal separation 8 m.",
          "equation": "|v_{P,y}|=8|\\omega_2|"
        },
        {
          "title": "Equate the two descriptions",
          "text": "8|ω2|=2|ω1|, so |ω2|=|ω1|/4. The 3 m wheel radius affects horizontal translation but not this vertical-component equation.",
          "equation": "|\\omega_2|=\\frac14|\\omega_1|"
        }
      ],
      "check": "Only the 2 m radial offset and 8 m bar horizontal span enter this component calculation.",
      "trap": "Do not use the total bar length in place of its horizontal projection for the vertical velocity component."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-38-diagram-1.svg",
        "alt": "Rolling wheel of radius 3 m, point P2 m right of centre, and 8 m horizontal P–Q separation"
      }
    ],
    "id": "me-g23-38",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q38",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(2\\omega_1\\)",
        "\\(\\omega_1\\)",
        "\\(0.5\\omega_1\\)",
        "\\(0.25\\omega_1\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Rolling without slipping makes the centre translate horizontally; its vertical velocity is zero.",
      "The vector from the centre to P is horizontal with length 2 m. Rotation of the wheel therefore gives |\\(v_{P}\\), y|=2|ω1|. |v_{P,y}|=2|\\omega_1|",
      "For bar PQ, vP−vQ=ω2×\\(r_{P}\\)/Q. Since vQ, y=0, the vertical component has magnitude |ω2| times the horizontal separation 8 m. |v_{P,y}|=8|\\omega_2|",
      "8|ω2|=2|ω1|, so |ω2|=|ω1|/4. The 3 m wheel radius affects horizontal translation but not this vertical-component equation. |\\omega_2|=\\frac14|\\omega_1|"
    ]
  },
  {
    "number": 39,
    "topic": "me-strength",
    "prompt": "A cantilever beam of length L is loaded by a uniform load q in the xy-plane and a tip force P parallel to the z-axis, with directions shown. Which option gives the qualitatively correct bending-moment distributions \\(M_y\\) and \\(M_z\\) along x?",
    "type": "MCQ",
    "choices": [
      "Moment plots A",
      "Moment plots B",
      "Moment plots C",
      "Moment plots D"
    ],
    "key": "B",
    "unit": "",
    "places": 2,
    "answer": "B",
    "page": 36,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Cantilever lengthL.",
        "Uniformy-directed loadq andz-directed tip loadP,with signs shown."
      ],
      "find": "Correct qualitative bending-moment plots.",
      "principle": "A transverse point load gives a linear bending-moment distribution, whereas a uniform load gives a quadratic distribution; their axes and signs follow the shown coordinate convention.",
      "steps": [
        {
          "title": "Isolate the free-end segment",
          "text": "At a section x, the remaining span to the free end is L−x. Both bending moments must vanish at x=L."
        },
        {
          "title": "Handle the tip force",
          "text": "The z-directed force creates bending about y. Its lever arm is L−x, so My varies linearly inx, with the sign shown in option B.",
          "equation": "M_y\\propto L-x"
        },
        {
          "title": "Handle the uniform load",
          "text": "The resultant load on the free segment isq(L−x), acting at half that length. Thus |Mz|=q(L−x)²/2, a parabola, with the shown negative sign.",
          "equation": "M_z=-\\frac q2(L-x)^2"
        },
        {
          "title": "Match shapes and signs",
          "text": "Option B combines a straight triangular My diagram and a negative parabolic Mz diagram, each reaching zero at the free end."
        }
      ],
      "check": "The uniform-load bending moment has zero slope at the free end; the point-load moment has a constant nonzero slope.",
      "trap": "Interchanging the load direction with its bending axis swaps My and Mz and gives the wrong plot."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-39-diagram-1.svg",
        "alt": "Cantilever axes, uniform y-directed load q, and z-directed tip force P"
      }
    ],
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g23-39-choice-1.svg",
        "alt": "Option A: bending moment diagrams"
      },
      {
        "src": "./native-figures/me-g23-39-choice-2.svg",
        "alt": "Option B: bending moment diagrams"
      },
      {
        "src": "./native-figures/me-g23-39-choice-3.svg",
        "alt": "Option C: bending moment diagrams"
      },
      {
        "src": "./native-figures/me-g23-39-choice-4.svg",
        "alt": "Option D: bending moment diagrams"
      }
    ],
    "id": "me-g23-39",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q39",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Moment plots A",
        "Moment plots B",
        "Moment plots C",
        "Moment plots D"
      ]
    },
    "steps": [
      "At a section x, the remaining span to the free end is L−x. Both bending moments must vanish at x=L.",
      "The z-directed force creates bending about y. Its lever arm is L−x, so My varies linearly inx, with the sign shown in option B. M_y\\propto L-x",
      "The resultant load on the free segment isq(L−x), acting at half that length. Thus |Mz|=q(L−x)²/2, a parabola, with the shown negative sign. M_z=-\\frac q2(L-x)^2",
      "Option B combines a straight triangular My diagram and a negative parabolic Mz diagram, each reaching zero at the free end."
    ]
  },
  {
    "number": 40,
    "topic": "me-strength",
    "prompt": "A thin-walled open-top cylindrical vessel of radius r and thickness t is suspended from its brim. It contains a liquid of constant density ρ to height h. Ignore atmospheric pressure, vessel weight and bending stresses. Let y be depth measured downward from the free liquid surface. Which plot correctly shows axial stress magnitude \\(\\sigma_1\\) and circumferential stress magnitude \\(\\sigma_2\\) versus y?",
    "type": "MCQ",
    "choices": [
      "Stress plot A",
      "Stress plot B",
      "Stress plot C",
      "Stress plot D"
    ],
    "key": "A",
    "unit": "",
    "places": 2,
    "answer": "A",
    "page": 37,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Vessel suspended at the brim;liquidheight h.",
        "Radiusr,wallthickness t;depthy measured downward from free surface."
      ],
      "find": "Correct axial and hoop stress dependence on depth.",
      "principle": "Hydrostatic pressure varies with depth, but the axial wall force is the fixed weight of liquid carried by the base and transmitted to the brim.",
      "steps": [
        {
          "title": "Write the hydrostatic pressure",
          "text": "At depth y, the liquid gauge pressure isp=ρgy.",
          "equation": "p(y)=\\rho gy"
        },
        {
          "title": "Determine the circumferential stress",
          "text": "Thin-cylinder hoop equilibrium givesσ2=pr/t=ρgry/t. This increases linearly from zero at the free surface.",
          "equation": "\\sigma_2(y)=\\frac{\\rho gry}{t}"
        },
        {
          "title": "Determine the axial stress",
          "text": "The base supports liquid weightρgπr²h. This same axial force is transmitted through the wall at every height, soσ1=(ρgπr²h)/(2πrt)=ρgrh/(2 t), constant.",
          "equation": "\\sigma_1=\\frac{\\rho g\\pi r^2h}{2\\pi rt}=\\frac{\\rho grh}{2t}"
        },
        {
          "title": "Locate the crossing",
          "text": "Settingσ1=σ2 gives y=h/2. Option A shows a constant axial stress and a linear hoop stress crossing halfway down.",
          "equation": "\\sigma_1=\\sigma_2\\Rightarrow y=\\frac h2"
        }
      ],
      "check": "At the bottom, σ2(h)=2σ1, which agrees with option A.",
      "trap": "The familiar closed-vessel relationσhoop=2σaxial at each pressure cannot be applied locally to this open-top suspended hydrostatic vessel."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-40-diagram-1.svg",
        "alt": "Open-top cylindrical vessel showing r, t, depth y and liquid height h"
      }
    ],
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g23-40-choice-1.svg",
        "alt": "Option A: stress distribution diagram"
      },
      {
        "src": "./native-figures/me-g23-40-choice-2.svg",
        "alt": "Option B: stress distribution diagram"
      },
      {
        "src": "./native-figures/me-g23-40-choice-3.svg",
        "alt": "Option C: stress distribution diagram"
      },
      {
        "src": "./native-figures/me-g23-40-choice-4.svg",
        "alt": "Option D: stress distribution diagram"
      }
    ],
    "id": "me-g23-40",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q40",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Stress plot A",
        "Stress plot B",
        "Stress plot C",
        "Stress plot D"
      ]
    },
    "steps": [
      "At depth y, the liquid gauge pressure isp=ρgy. p(y)=\\rho gy",
      "Thin-cylinder hoop equilibrium givesσ2=pr/t=ρgry/t. This increases linearly from zero at the free surface. \\sigma_2(y)=\\frac{\\rho gry}{t}",
      "The base supports liquid weightρgπr²h. This same axial force is transmitted through the wall at every height, soσ1=(ρgπr²h)/(2πrt)=ρgrh/(2 t), constant. \\sigma_1=\\frac{\\rho g\\pi r^2h}{2\\pi rt}=\\frac{\\rho grh}{2t}",
      "Settingσ1=σ2 gives y=h/2. Option A shows a constant axial stress and a linear hoop stress crossing halfway down. \\sigma_1=\\sigma_2\\Rightarrow y=\\frac h2"
    ]
  },
  {
    "number": 41,
    "topic": "me-thermo",
    "prompt": "Which statement is FALSE?",
    "type": "MCQ",
    "choices": [
      "For an ideal gas, enthalpy is independent of pressure.",
      "For a real gas undergoing an adiabatic reversible process, \\(PV^\\gamma=constant\\), where \\(\\gamma=C_p/C_v\\).",
      "For an ideal gas undergoing \\(PV^{1.5}=constant\\), the states satisfy \\(P/R=mT/V\\), where R is the specific gas constant.",
      "A real gas behaves approximately as an ideal gas at sufficiently low pressure or sufficiently high temperature."
    ],
    "key": "B",
    "unit": "",
    "places": 2,
    "answer": "B",
    "page": 38,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "One of four proposed thermodynamic statements is false."
      ],
      "find": "The false thermodynamic statement.",
      "principle": "The power law PV^γ=constant requires the calorically perfect ideal-gas model; adiabatic reversibility alone does not establish it for a real gas.",
      "steps": [
        {
          "title": "Evaluate the enthalpy statement",
          "text": "For an ideal gas, h=h(T), so enthalpy at a given temperature is independent of pressure. A is true in that model."
        },
        {
          "title": "Examine the real-gas process law",
          "text": "A reversible adiabatic process is isentropic, but deriving PV^γ=constant also uses the ideal-gas equation of state and appropriate specific-heat assumptions. A general real gas need not satisfy it."
        },
        {
          "title": "Check the ideal-gas state equation",
          "text": "PV=mRT can be rearranged to P/R=mT/V at any ideal-gas state, regardless of the polytropic exponent. Thus C is true."
        },
        {
          "title": "Select the false general claim",
          "text": "Dilute gases approach ideal-gas behavior under appropriate low-density conditions. The specifically invalid universal process relation is B."
        }
      ],
      "check": "For a real gas, the correct isentropic path must be obtained from its actual thermodynamic properties or equation of state.",
      "trap": "“Isentropic”and“PV^γ=constant”are not interchangeable statements for every substance."
    },
    "diagrams": [],
    "id": "me-g23-41",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q41",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "For an ideal gas, enthalpy is independent of pressure.",
        "For a real gas undergoing an adiabatic reversible process, \\(PV^\\gamma=constant\\), where \\(\\gamma=C_p/C_v\\).",
        "For an ideal gas undergoing \\(PV^{1.5}=constant\\), the states satisfy \\(P/R=mT/V\\), where R is the specific gas constant.",
        "A real gas behaves approximately as an ideal gas at sufficiently low pressure or sufficiently high temperature."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For an ideal gas, h=h(T), so enthalpy at a given temperature is independent of pressure. A is true in that model.",
      "A reversible adiabatic process is isentropic, but deriving PV^γ=constant also uses the ideal-gas equation of state and appropriate specific-heat assumptions. A general real gas need not satisfy it.",
      "PV=mRT can be rearranged to P/R=mT/V at any ideal-gas state, regardless of the polytropic exponent. Thus C is true.",
      "Dilute gases approach ideal-gas behavior under appropriate low-density conditions. The specifically invalid universal process relation is B."
    ]
  },
  {
    "number": 42,
    "topic": "me-thermo",
    "prompt": "A fully adiabatic piston-cylinder contains perfect-gas air behind a massless piston of area A. The piston is initially at L1, held by stop S1, with pressure P1≫P0, where P0 is atmospheric pressure. S1 is instantaneously removed and the piston moves to stop S2 at L2; the final internal pressure P2≫P0. What work does the piston do on the atmosphere?",
    "type": "MCQ",
    "choices": [
      "0",
      "\\(P_0A(L_2-L_1)\\)",
      "\\(P_1AL_1\\ln(L_1/L_2)\\)",
      "\\((P_2L_2-P_1L_1) A/(1-\\gamma)\\)"
    ],
    "key": "B",
    "unit": "J",
    "places": 2,
    "answer": "B — \\(P_0A(L_2-L_1)\\)",
    "page": 39,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Atmospheric pressureP0is constant.",
        "Piston areaA;motionfromL1toL2after sudden stop removal."
      ],
      "find": "Work done on the atmosphere.",
      "principle": "Work transferred specifically to a constant-pressure atmosphere is its pressure times the volume displaced, not an assumed reversible internal gas-work expression.",
      "steps": [
        {
          "title": "Identify the recipient of work",
          "text": "The question asks for work on the external atmosphere, which exerts the constant pressure P0."
        },
        {
          "title": "Find the atmospheric force",
          "text": "The resisting atmospheric force on the piston is P0 A throughout its travel.",
          "equation": "F_{atm}=P_0A"
        },
        {
          "title": "Integrate force over displacement",
          "text": "The piston moves from L1 to L2, so \\(W_{atm}\\)=∫P0 A, dL=P0 A(L2−L1).",
          "equation": "W_{atm}=\\int_{L_1}^{L_2}P_0A\\,dL=P_0A(L_2-L_1)"
        },
        {
          "title": "Reject the reversible-path shortcut",
          "text": "Removing a stop instantaneously against a much lower external pressure does not define a reversible isentropic path. Internal gas pressures P1, P2 are not the atmospheric pressure entering this work integral."
        }
      ],
      "check": "The result is positive for outward motion L2>L1 and has dimensions Pa·m³=J.",
      "trap": "An adiabatic boundary does not imply a reversible process; do not substitute a reversible gas-work formula for work delivered to the atmosphere."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-42-diagram-1.svg",
        "alt": "Adiabatic cylinder, piston stops S1 and S2, and external atmospheric pressure P0"
      }
    ],
    "id": "me-g23-42",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q42",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "0",
        "\\(P_0A(L_2-L_1)\\)",
        "\\(P_1AL_1\\ln(L_1/L_2)\\)",
        "\\((P_2L_2-P_1L_1) A/(1-\\gamma)\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The question asks for work on the external atmosphere, which exerts the constant pressure P0.",
      "The resisting atmospheric force on the piston is P0 A throughout its travel. F_{atm}=P_0A",
      "The piston moves from L1 to L2, so \\(W_{atm}\\)=∫P0 A, dL=P0 A(L2−L1). W_{atm}=\\int_{L_1}^{L_2}P_0A\\,dL=P_0A(L_2-L_1)",
      "Removing a stop instantaneously against a much lower external pressure does not define a reversible isentropic path. Internal gas pressures P1, P2 are not the atmospheric pressure entering this work integral."
    ]
  },
  {
    "number": 43,
    "topic": "me-heat",
    "prompt": "A cylindrical rod of length h and diameter d is wholly inside a cubic enclosure of side L. Let S denote the cube’s complete inner surface. What is the view factor \\(F_{S-S}\\)?",
    "type": "MCQ",
    "choices": [
      "0",
      "1",
      "\\((\\pi dh+\\pi d^2/2)/(6L^2)\\)",
      "\\(1-(\\pi dh+\\pi d^2/2)/(6L^2)\\)"
    ],
    "key": "D",
    "unit": "",
    "places": 2,
    "answer": "D",
    "page": 40,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Cube surface area6L².",
        "Convex internal cylinder with lateral surface and both ends exposed."
      ],
      "find": "View factor from the cube’s combined inner surface to itself.",
      "principle": "Use the enclosure summation rule together with reciprocity; the isolated convex rod cannot see itself.",
      "steps": [
        {
          "title": "Calculate the surface areas",
          "text": "The cube inner area is AS=6 L². The rod area includes its curved surface and both ends: Ar=πdh+2(πd²/4)=πdh+πd²/2.",
          "equation": "A_S=6L^2,\\quad A_r=\\pi dh+\\frac{\\pi d^2}{2}"
        },
        {
          "title": "Use the rod’s view-factor sum",
          "text": "Every ray leaving the convex rod reaches the surrounding cube, so \\(F_{r}\\)→S=1."
        },
        {
          "title": "Apply reciprocity",
          "text": "ASFS→r=\\(A_{r}\\) \\(F_{r}\\)→S=Ar, hence FS→r=Ar/(6 L²).",
          "equation": "F_{S\\to r}=\\frac{A_r}{A_S}"
        },
        {
          "title": "Complete the cube’s view-factor sum",
          "text": "Rays leavingS reach either another part of S or the rod: FS→S+FS→r=1. Therefore FS→S=1−(πdh+πd²/2)/(6 L²).",
          "equation": "F_{S\\to S}=1-\\frac{\\pi dh+\\pi d^2/2}{6L^2}"
        }
      ],
      "check": "Removing the rod drives its area to zero and makes FS→S approach 1, as a closed empty enclosure should.",
      "trap": "Although a single flat cube face has zero self-view factor, the union of all six interior faces has a nonzero view factor to itself."
    },
    "diagrams": [],
    "id": "me-g23-43",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q43",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "0",
        "1",
        "\\((\\pi dh+\\pi d^2/2)/(6L^2)\\)",
        "\\(1-(\\pi dh+\\pi d^2/2)/(6L^2)\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The cube inner area is AS=6 L². The rod area includes its curved surface and both ends: Ar=πdh+2(πd²/4)=πdh+πd²/2. A_S=6L^2,\\quad A_r=\\pi dh+\\frac{\\pi d^2}{2}",
      "Every ray leaving the convex rod reaches the surrounding cube, so \\(F_{r}\\)→S=1.",
      "ASFS→r=\\(A_{r}\\) \\(F_{r}\\)→S=Ar, hence FS→r=Ar/(6 L²). F_{S\\to r}=\\frac{A_r}{A_S}",
      "Rays leavingS reach either another part of S or the rod: FS→S+FS→r=1. Therefore FS→S=1−(πdh+πd²/2)/(6 L²). F_{S\\to S}=1-\\frac{\\pi dh+\\pi d^2/2}{6L^2}"
    ]
  },
  {
    "number": 44,
    "topic": "me-manufacturing",
    "prompt": "In ideal orthogonal cutting, the cutting speed is V=1 m/s, rake angle α=5°, and shear angle φ=45°. Two nearby material planes PQ and RS approach the thin shear zone shown; their perpendicular spacing is δ=25 μm. What is the shear strain rate in the shear zone?",
    "type": "MCQ",
    "choices": [
      "\\(1.84\\times10^4s^{-1}\\)",
      "\\(5.20\\times10^4s^{-1}\\)",
      "\\(0.71\\times10^4s^{-1}\\)",
      "\\(1.30\\times10^4s^{-1}\\)"
    ],
    "key": "B",
    "unit": "s^−1",
    "places": 2,
    "answer": "B — \\(5.20\\times10^4s^{-1}\\)",
    "page": 41,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(V=1\\,\\mathrm{m/s},\\ \\alpha=5^\\circ,\\ \\phi=45^\\circ\\)",
        "\\(\\delta=25\\,\\mu\\mathrm m\\)"
      ],
      "find": "Shear strain rate.",
      "principle": "In the ideal finite-thickness shear-zone interpretation, the shear strain rate is the relative shear velocity divided by the distance normal to the shearing planes.",
      "steps": [
        {
          "title": "Obtain the shear velocity",
          "text": "The orthogonal-cutting velocity triangle gives Vs=V cosα/cos(φ−α).",
          "equation": "V_s=\\frac{V\\cos\\alpha}{\\cos(\\phi-\\alpha)}"
        },
        {
          "title": "Substitute the angles",
          "text": "\\(V_s=1\\, \\cos5^\\circ/\\cos40^\\circ\\approx1.3005\\, m/s\\).",
          "equation": "V_s=\\frac{1\\cos5^\\circ}{\\cos40^\\circ}=1.3005\\,\\mathrm{m/s}"
        },
        {
          "title": "Convert the shear-plane spacing",
          "text": "The perpendicular spacing is δ=25×10^−6 m. It must be in metres to combine with Vs in m/s."
        },
        {
          "title": "Calculate the strain rate",
          "text": "\\(\\dot\\gamma=V_s/\\delta=1.3005/(25\\times10^{-6})\\approx5.20\\times10^4s^{-1}\\).",
          "equation": "\\dot\\gamma=\\frac{1.3005}{25\\times10^{-6}}=5.20\\times10^4\\,\\mathrm{s^{-1}}"
        }
      ],
      "check": "A strain rate has dimensions(m/s)/m=s^−1; the large value is typical of a very thin cutting shear zone.",
      "trap": "Dividing only the normal approach speed byδdoes not give the shear velocity gradient required here."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-44-diagram-1.svg",
        "alt": "Orthogonal cutting geometry, rake angle 5°, shear angle 45°, and spacingδnormal to adjacent material planes"
      }
    ],
    "id": "me-g23-44",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q44",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(1.84\\times10^4s^{-1}\\)",
        "\\(5.20\\times10^4s^{-1}\\)",
        "\\(0.71\\times10^4s^{-1}\\)",
        "\\(1.30\\times10^4s^{-1}\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The orthogonal-cutting velocity triangle gives Vs=V cosα/cos(φ−α). V_s=\\frac{V\\cos\\alpha}{\\cos(\\phi-\\alpha)}",
      "\\(V_s=1\\, \\cos5^\\circ/\\cos40^\\circ\\approx1.3005\\, m/s\\). V_s=\\frac{1\\cos5^\\circ}{\\cos40^\\circ}=1.3005\\,\\mathrm{m/s}",
      "The perpendicular spacing is δ=25×10^−6 m. It must be in metres to combine with Vs in m/s.",
      "\\(\\dot\\gamma=V_s/\\delta=1.3005/(25\\times10^{-6})\\approx5.20\\times10^4s^{-1}\\). \\dot\\gamma=\\frac{1.3005}{25\\times10^{-6}}=5.20\\times10^4\\,\\mathrm{s^{-1}}"
    ]
  },
  {
    "number": 45,
    "topic": "me-manufacturing",
    "prompt": "A CNC machine has a linear positioning axis consisting of a motor rotating a lead screw, which moves a nut carrying a table. The motor moves in discrete rotational steps of 50 steps per revolution. The screw pitch is 5 mm, and the total horizontal traverse length of the table is 100 mm. What is the total number of controllable locations at which the table can be positioned on this axis?",
    "type": "MCQ",
    "choices": [
      "5000",
      "2",
      "1000",
      "200"
    ],
    "key": "C",
    "unit": "",
    "places": 0,
    "answer": "C — 1000 positioning increments",
    "page": 42,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "50motor steps per revolution.",
        "5mmscrew pitch;100mmtravel."
      ],
      "find": "Positioning count corresponding to the official option.",
      "principle": "Linear resolution equals screw advance per revolution divided by motor steps per revolution.",
      "steps": [
        {
          "title": "Calculate one-step travel",
          "text": "Each revolution advances the nut 5 mm and contains 50 steps, soΔx=5/50=0.1 mm per step.",
          "equation": "\\Delta x=\\frac{5}{50}=0.1\\,\\mathrm{mm}"
        },
        {
          "title": "Divide the traverse by resolution",
          "text": "The 100 mm travel contains 100/0.1=1000 controllable increments.",
          "equation": "N=\\frac{100}{0.1}=1000"
        },
        {
          "title": "Match the official convention",
          "text": "The official answer counts these 1000 positioning intervals/increments and selects option C."
        },
        {
          "title": "Make the endpoint distinction explicit",
          "text": "If both physical endpoints are counted as distinct positions including the zero datum, the inclusive mathematical count would be 1001. That convention is not represented among the options; the official key uses 1000."
        }
      ],
      "check": "20 screw revolutions×50 steps/revolution also gives 1000 steps over the traverse.",
      "trap": "Do not multiply pitch by the step count; more steps per revolution improve resolution and reduce travel per step."
    },
    "diagrams": [],
    "id": "me-g23-45",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q45",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "5000",
        "2",
        "1000",
        "200"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Each revolution advances the nut 5 mm and contains 50 steps, soΔx=5/50=0.1 mm per step. \\Delta x=\\frac{5}{50}=0.1\\,\\mathrm{mm}",
      "The 100 mm travel contains 100/0.1=1000 controllable increments. N=\\frac{100}{0.1}=1000",
      "The official answer counts these 1000 positioning intervals/increments and selects option C.",
      "If both physical endpoints are counted as distinct positions including the zero datum, the inclusive mathematical count would be 1001. That convention is not represented among the options; the official key uses 1000."
    ]
  },
  {
    "number": 46,
    "topic": "me-strength",
    "prompt": "Bars P(left) and Q(right), with identical length L and cross-sectional area A, are perfectly bonded end-to-end between rigid supports. They are linear elastic and weightless. Q has twice P’s Young’s modulus and twice P’s coefficient of thermal expansion. After a uniform temperature rise ΔT, which statements are correct? Let σ1 and σ2 be the stress magnitudes in P and Q.",
    "type": "MSQ",
    "choices": [
      "The interface moves left after heating.",
      "The interface moves right after heating.",
      "\\(\\sigma_1<\\sigma_2\\)",
      "\\(\\sigma_1=\\sigma_2\\)"
    ],
    "key": "AD",
    "unit": "",
    "places": 2,
    "answer": "A and D",
    "page": 43,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(E_Q=2E_P,\\quad\\alpha_Q=2\\alpha_P\\)",
        "Equal-length,equal-area barsP andQin series between fixed supports."
      ],
      "find": "Correct interface motion and stress relation.",
      "principle": "Axial equilibrium requires the same compressive force in series bars; compatibility requires their total change in length to vanish.",
      "steps": [
        {
          "title": "Use equal forces and equal areas",
          "text": "The bars transmit the same axial force with no intermediate external load. Since their areas are equal, σ1=σ2=σ in magnitude, so D is correct.",
          "equation": "\\sigma_1=\\sigma_2=\\sigma"
        },
        {
          "title": "Write each total strain",
          "text": "Let P have modulus E and expansion coefficientα. ThenεP=αΔT−σ/E andεQ=2αΔT−σ/(2 E). Compression opposes free thermal expansion.",
          "equation": "\\varepsilon_P=\\alpha\\Delta T-\\frac\\sigma E,\\quad\\varepsilon_Q=2\\alpha\\Delta T-\\frac\\sigma{2E}"
        },
        {
          "title": "Impose support compatibility",
          "text": "Both bars have length L and the support separation is fixed, soεP+εQ=0. This gives 3αΔT−3σ/(2 E)=0, and henceσ=2 EαΔT.",
          "equation": "\\varepsilon_P+\\varepsilon_Q=0\\Rightarrow\\sigma=2E\\alpha\\Delta T"
        },
        {
          "title": "Determine the interface displacement",
          "text": "ThenεP=−αΔT, so the left bar shortens and its right endpoint moves left byαLΔT. Thus A is also correct and B, C are false.",
          "equation": "\\Delta L_P=-\\alpha L\\Delta T"
        }
      ],
      "check": "The right bar expands byαLΔT, the same amount that the left bar shortens, so the total support separation remains fixed.",
      "trap": "Equal total strain is not the compatibility condition for end-to-end bars; their length changes must add to zero."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-46-diagram-1.svg",
        "alt": "Equal-length bars P and Q in series between fixed supports"
      }
    ],
    "id": "me-g23-46",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q46",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MSQ",
      "choices": [
        "The interface moves left after heating.",
        "The interface moves right after heating.",
        "\\(\\sigma_1<\\sigma_2\\)",
        "\\(\\sigma_1=\\sigma_2\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The bars transmit the same axial force with no intermediate external load. Since their areas are equal, σ1=σ2=σ in magnitude, so D is correct. \\sigma_1=\\sigma_2=\\sigma",
      "Let P have modulus E and expansion coefficientα. ThenεP=αΔT−σ/E andεQ=2αΔT−σ/(2 E). Compression opposes free thermal expansion. \\varepsilon_P=\\alpha\\Delta T-\\frac\\sigma E,\\quad\\varepsilon_Q=2\\alpha\\Delta T-\\frac\\sigma{2E}",
      "Both bars have length L and the support separation is fixed, soεP+εQ=0. This gives 3αΔT−3σ/(2 E)=0, and henceσ=2 EαΔT. \\varepsilon_P+\\varepsilon_Q=0\\Rightarrow\\sigma=2E\\alpha\\Delta T",
      "ThenεP=−αΔT, so the left bar shortens and its right endpoint moves left byαLΔT. Thus A is also correct and B, C are false. \\Delta L_P=-\\alpha L\\Delta T"
    ]
  },
  {
    "number": 47,
    "topic": "me-heat",
    "prompt": "A large metal plate of thickness d and thermal conductivity k is cooled on both broad faces by air at 300 K with convection coefficient h. Its centre temperature is TP. In which cases is the lumped-capacitance model suitable?",
    "type": "MSQ",
    "choices": [
      "\\(h=10Wm^{-2}K^{-1}, k=100Wm^{-1}K^{-1}, d=1mm, T_P=350K\\)",
      "\\(h=100Wm^{-2}K^{-1}, k=100Wm^{-1}K^{-1}, d=1m, T_P=325K\\)",
      "\\(h=100Wm^{-2}K^{-1}, k=1000Wm^{-1}K^{-1}, d=1mm, T_P=325K\\)",
      "\\(h=1000Wm^{-2}K^{-1}, k=1Wm^{-1}K^{-1}, d=1m, T_P=350K\\)"
    ],
    "key": "AC",
    "unit": "",
    "places": 2,
    "answer": "A and C",
    "page": 44,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Two-sided convection on a large slab.",
        "Use characteristic lengthd/2for each listed material/convection case."
      ],
      "find": "Cases satisfying the lumped-capacitance applicability criterion.",
      "principle": "The lumped model requires internal conduction to be fast relative to surface convection, usually expressed as Bi=hLc/k<0.1.",
      "steps": [
        {
          "title": "Choose the characteristic length",
          "text": "For a very large plate cooled on both faces, Lc=volume/exposed area=d/2.",
          "equation": "Bi=\\frac{h(d/2)}{k}"
        },
        {
          "title": "Evaluate cases A and C",
          "text": "A: Bi=10(0.001/2)/100=0.00005. C: Bi=100(0.001/2)/1000=0.00005. Both are far below 0.1.",
          "equation": "Bi_A=Bi_C=5\\times10^{-5}<0.1"
        },
        {
          "title": "Evaluate cases B and D",
          "text": "B: Bi=100(1/2)/100=0.5. D: Bi=1000(1/2)/1=500. Both exceed the lumped-model criterion.",
          "equation": "Bi_B=0.5,\\quad Bi_D=500"
        },
        {
          "title": "Select the valid cases",
          "text": "A and C allow nearly uniform plate temperature during cooling. The given instantaneous TP values do not change these Biot numbers for the stated constant properties."
        }
      ],
      "check": "The criterion compares resistances, not merely whether the plate is hotter than the surrounding air.",
      "trap": "Using d rather than V/As=d/2 can be an error for a plate cooled on both faces, although it would not alter the selections here."
    },
    "diagrams": [],
    "id": "me-g23-47",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q47",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "MSQ",
      "choices": [
        "\\(h=10Wm^{-2}K^{-1}, k=100Wm^{-1}K^{-1}, d=1mm, T_P=350K\\)",
        "\\(h=100Wm^{-2}K^{-1}, k=100Wm^{-1}K^{-1}, d=1m, T_P=325K\\)",
        "\\(h=100Wm^{-2}K^{-1}, k=1000Wm^{-1}K^{-1}, d=1mm, T_P=325K\\)",
        "\\(h=1000Wm^{-2}K^{-1}, k=1Wm^{-1}K^{-1}, d=1m, T_P=350K\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For a very large plate cooled on both faces, Lc=volume/exposed area=d/2. Bi=\\frac{h(d/2)}{k}",
      "A: Bi=10(0.001/2)/100=0.00005. C: Bi=100(0.001/2)/1000=0.00005. Both are far below 0.1. Bi_A=Bi_C=5\\times10^{-5}<0.1",
      "B: Bi=100(1/2)/100=0.5. D: Bi=1000(1/2)/1=500. Both exceed the lumped-model criterion. Bi_B=0.5,\\quad Bi_D=500",
      "A and C allow nearly uniform plate temperature during cooling. The given instantaneous TP values do not change these Biot numbers for the stated constant properties."
    ]
  },
  {
    "number": 48,
    "topic": "me-math",
    "prompt": "What is the smallest perimeter of a rectangle whose area is 4 square units? Give an integer.",
    "type": "NAT",
    "choices": [],
    "key": "7.999:8.001",
    "unit": "units",
    "places": 0,
    "answer": "8 units",
    "page": 45,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Positive rectangle sides with area4squareunits."
      ],
      "find": "Minimum possible perimeter.",
      "principle": "For a fixed positive product, the sum of the two side lengths is minimized when they are equal.",
      "steps": [
        {
          "title": "Express the area constraint",
          "text": "Let the positive side lengths bea and b. Then ab=4 and the perimeter is P=2(a+b).",
          "equation": "ab=4,\\quad P=2(a+b)"
        },
        {
          "title": "Apply the arithmetic–geometric mean inequality",
          "text": "a+b≥2√(ab)=2√4=4.",
          "equation": "a+b\\ge2\\sqrt{ab}=4"
        },
        {
          "title": "Find the equality condition",
          "text": "Equality requires a=b, and with ab=4 this gives a=b=2."
        },
        {
          "title": "Calculate the minimum perimeter",
          "text": "\\(P_{min}\\)=2(2+2)=8 units. A 2×2 square achieves the bound, so the minimum is attainable.",
          "equation": "P_{min}=8"
        }
      ],
      "check": "The result is a length, not an area; its units are consistent with a perimeter.",
      "trap": "An arbitrarily long thin rectangle still has area 4, but its perimeter grows rather than shrinks."
    },
    "diagrams": [],
    "id": "me-g23-48",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q48",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "units",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Let the positive side lengths bea and b. Then ab=4 and the perimeter is P=2(a+b). ab=4,\\quad P=2(a+b)",
      "a+b≥2√(ab)=2√4=4. a+b\\ge2\\sqrt{ab}=4",
      "Equality requires a=b, and with ab=4 this gives a=b=2.",
      "\\(P_{min}\\)=2(2+2)=8 units. A 2×2 square achieves the bound, so the minimum is attainable. P_{min}=8"
    ]
  },
  {
    "number": 49,
    "topic": "me-math",
    "prompt": "For x≥1, the function y satisfies \\(x^2y^{\\prime\\prime}+xy^{\\prime}-y=0\\), with \\(y(1)=6\\) and \\(y^{\\prime}(1)=2\\). Find y(2). Give an integer.",
    "type": "NAT",
    "choices": [],
    "key": "8.999:9.001",
    "unit": "",
    "places": 0,
    "answer": "9",
    "page": 45,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(x^2y^{\\prime\\prime}+xy^\\prime-y=0\\)",
        "\\(y(1)=6,\\quad y^\\prime(1)=2\\)"
      ],
      "find": "y at x=2.",
      "principle": "This is a Cauchy–Euler equation; trial powers x^m convert it into an algebraic characteristic equation.",
      "steps": [
        {
          "title": "Try a power-law solution",
          "text": "Substitute y=x^m. Then x²y″+xy′−y=[m(m−1)+m−1]x^m=(m²−1) x^m.",
          "equation": "m(m-1)+m-1=m^2-1=0"
        },
        {
          "title": "Obtain the general solution",
          "text": "The characteristic roots are m=1 and m=−1, so y=C1 x+C2/x for x>0.",
          "equation": "y=C_1x+\\frac{C_2}{x}"
        },
        {
          "title": "Apply the initial conditions",
          "text": "Atx=1, C1+C2=6, and y′=C1−C2/x² gives C1−C2=2. Thus C1=4 and C2=2.",
          "equation": "C_1+C_2=6,\\quad C_1-C_2=2"
        },
        {
          "title": "Evaluate the requested value",
          "text": "y(2)=4(2)+2/2=8+1=9.",
          "equation": "y(2)=4(2)+\\frac22=9"
        }
      ],
      "check": "Atx=1, the solution gives 6 and its derivative gives 2, so both initial conditions are satisfied.",
      "trap": "This is not a constant-coefficient differential equation inx; the x²and x coefficients suggest the power-law trial."
    },
    "diagrams": [],
    "id": "me-g23-49",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q49",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Substitute y=x^m. Then x²y″+xy′−y=[m(m−1)+m−1]x^m=(m²−1) x^m. m(m-1)+m-1=m^2-1=0",
      "The characteristic roots are m=1 and m=−1, so y=C1 x+C2/x for x>0. y=C_1x+\\frac{C_2}{x}",
      "Atx=1, C1+C2=6, and y′=C1−C2/x² gives C1−C2=2. Thus C1=4 and C2=2. C_1+C_2=6,\\quad C_1-C_2=2",
      "y(2)=4(2)+2/2=8+1=9. y(2)=4(2)+\\frac22=9"
    ]
  },
  {
    "number": 50,
    "topic": "me-math",
    "prompt": "The initial-value problem \\(dy/dt+2y=0\\), \\(y(0)=1\\), is integrated by forward Euler with a positive constant step Δt. If yn is the value after n steps, what is the largest Δt for which \\(|y_{n+1}|\\le|y_n|\\) at every step? Give an integer.",
    "type": "NAT",
    "choices": [],
    "key": "0.999:1.001",
    "unit": "",
    "places": 0,
    "answer": "1",
    "page": 46,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(y^\\prime=-2y,\\quad y(0)=1\\)",
        "\\(\\Delta t>0,\\quad |y_{n+1}|\\le|y_n|\\)"
      ],
      "find": "Maximum permissible positive Euler step.",
      "principle": "The discrete amplification factor must have magnitude no greater than one for the numerical solution’s magnitude not to increase.",
      "steps": [
        {
          "title": "Write the forward Euler update",
          "text": "The slope isf(y)=−2 y, so yn+1=yn+Δt(−2 yn)=(1−2Δt) yn.",
          "equation": "y_{n+1}=(1-2\\Delta t)y_n"
        },
        {
          "title": "Form the magnitude condition",
          "text": "For nonzero yn, |yn+1|≤|yn|is equivalent to|1−2Δt|≤1.",
          "equation": "|1-2\\Delta t|\\le1"
        },
        {
          "title": "Solve both inequality sides",
          "text": "−1≤1−2Δt≤1 implies 0≤Δt≤1. Since the step is stipulated positive, the admissible interval is 0<Δt≤1.",
          "equation": "0<\\Delta t\\le1"
        },
        {
          "title": "Check the limiting step",
          "text": "AtΔt=1, the amplification factor is−1. The solution alternates sign but retains its magnitude, which satisfies the specified non-increase condition."
        }
      ],
      "check": "A requirement of strict decay would excludeΔt=1, but the question permits equality.",
      "trap": "Requiring a nonnegative amplification factor would imposeΔt≤0.5, which is stronger than the stated magnitude condition."
    },
    "diagrams": [],
    "id": "me-g23-50",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q50",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "The slope isf(y)=−2 y, so yn+1=yn+Δt(−2 yn)=(1−2Δt) yn. y_{n+1}=(1-2\\Delta t)y_n",
      "For nonzero yn, |yn+1|≤|yn|is equivalent to|1−2Δt|≤1. |1-2\\Delta t|\\le1",
      "−1≤1−2Δt≤1 implies 0≤Δt≤1. Since the step is stipulated positive, the admissible interval is 0<Δt≤1. 0<\\Delta t\\le1",
      "AtΔt=1, the amplification factor is−1. The solution alternates sign but retains its magnitude, which satisfies the specified non-increase condition."
    ]
  },
  {
    "number": 51,
    "topic": "me-materials",
    "prompt": "A hypothetical FCC metal has atomic radius \\((\\sqrt2/10) nm\\) and atomic weight 24.092 g/mol. Use Avogadro’s number \\(6.023\\times10^{23}\\) atoms/mol. Find its density in kg/m³. Give an integer.",
    "type": "NAT",
    "choices": [],
    "key": "2490:2510",
    "unit": "kg/m³",
    "places": 0,
    "answer": "2500 kg/m³",
    "page": 46,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(r=\\frac{\\sqrt2}{10}\\,\\mathrm{nm},\\quad M=24.092\\,\\mathrm{g/mol}\\)",
        "\\(N_A=6.023\\times10^{23}\\,\\mathrm{mol^{-1}}\\)"
      ],
      "find": "Metal density.",
      "principle": "An FCC unit cell contains four atoms, and face-diagonal contact relates its lattice parameter to the atomic radius.",
      "steps": [
        {
          "title": "Find the lattice parameter",
          "text": "For FCC, 4 r=√2 a. Hence r=(√2/10) nm gives a=2√2 r=0.4 nm=4×10^−10 m.",
          "equation": "a=2\\sqrt2r=0.4\\,\\mathrm{nm}"
        },
        {
          "title": "Calculate the unit-cell mass",
          "text": "Four atoms have mass 4 M/NA, using M=0.024092 kg/mol.",
          "equation": "m_{cell}=\\frac{4M}{N_A}"
        },
        {
          "title": "Calculate the cell volume",
          "text": "a³=(4×10^−10)³=6.4×10^−29 m³."
        },
        {
          "title": "Divide mass by volume",
          "text": "ρ=4(0.024092)/[(6.023×10^23)(6.4×10^−29)]=2500 kg/m³.",
          "equation": "\\rho=\\frac{4(0.024092)}{(6.023\\times10^{23})(4\\times10^{-10})^3}=2500\\,\\mathrm{kg/m^3}"
        }
      ],
      "check": "The corresponding density 2.5 g/cm³is consistent with 2500 kg/m³.",
      "trap": "Use four atoms per FCC cell, not eight corner atoms without accounting for sharing."
    },
    "diagrams": [],
    "id": "me-g23-51",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q51",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kg/m³",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "For FCC, 4 r=√2 a. Hence r=(√2/10) nm gives a=2√2 r=0.4 nm=4×10^−10 m. a=2\\sqrt2r=0.4\\,\\mathrm{nm}",
      "Four atoms have mass 4 M/NA, using M=0.024092 kg/mol. m_{cell}=\\frac{4M}{N_A}",
      "a³=(4×10^−10)³=6.4×10^−29 m³.",
      "ρ=4(0.024092)/[(6.023×10^23)(6.4×10^−29)]=2500 kg/m³. \\rho=\\frac{4(0.024092)}{(6.023\\times10^{23})(4\\times10^{-10})^3}=2500\\,\\mathrm{kg/m^3}"
    ]
  },
  {
    "number": 52,
    "topic": "me-materials",
    "prompt": "A 1.5 wt.%carbon steel is slowly cooled from 1100°C to just below 723°C. The supplied iron–cementite diagram gives the eutectoid austenite composition 0.8 wt.%C, ferrite composition 0.035 wt.%C, and cementite composition 6.7 wt.%C. Find the ratio of pro-eutectoid cementite to total cementite just below the eutectoid temperature. Round to two decimals.",
    "type": "NAT",
    "choices": [],
    "key": "0.53:0.55",
    "unit": "",
    "places": 2,
    "answer": "0.54",
    "page": 47,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Steel composition1.5wt.%C.",
        "Tie-line compositions:0.8%C(austenite),0.035%C(ferrite),6.7%C(cementite)."
      ],
      "find": "Pro-eutectoid-to-total cementite fraction ratio.",
      "principle": "Apply the lever rule once just above the eutectoid for pro-eutectoid cementite, and again just below it for total cementite.",
      "steps": [
        {
          "title": "Identify the steel as hypereutectoid",
          "text": "Its 1.5%C exceeds the 0.8%eutectoid composition. Cementite forms before the remaining austenite transforms to pearlite."
        },
        {
          "title": "Calculate pro-eutectoid cementite",
          "text": "Just above 723°C, the austenite–cementite tie line gives f pro=(1.5−0.8)/(6.7−0.8)=0.118644.",
          "equation": "f_{pro}=\\frac{1.5-0.8}{6.7-0.8}=0.118644"
        },
        {
          "title": "Calculate total cementite",
          "text": "Below 723°C, the ferrite–cementite tie line gives f total=(1.5−0.035)/(6.7−0.035)=0.219805.",
          "equation": "f_{total}=\\frac{1.5-0.035}{6.7-0.035}=0.219805"
        },
        {
          "title": "Take the requested ratio",
          "text": "f pro/f total=0.118644/0.219805=0.53977, which rounds to 0.54.",
          "equation": "\\frac{f_{pro}}{f_{total}}=0.53977\\approx0.54"
        }
      ],
      "check": "Pro-eutectoid cementite is only part of the final cementite; the rest is contained within the transformed pearlite, so the ratio must be below one.",
      "trap": "The denominator is total cementite, not the total steel mass or the pearlite fraction."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-52-diagram-1.svg",
        "alt": "Supplied Fe–Fe 3 C phase-diagram portion with compositions 0.035, 0.8, 1.5, and 6.7 wt.%C"
      }
    ],
    "id": "me-g23-52",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q52",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Its 1.5%C exceeds the 0.8%eutectoid composition. Cementite forms before the remaining austenite transforms to pearlite.",
      "Just above 723°C, the austenite–cementite tie line gives f pro=(1.5−0.8)/(6.7−0.8)=0.118644. f_{pro}=\\frac{1.5-0.8}{6.7-0.8}=0.118644",
      "Below 723°C, the ferrite–cementite tie line gives f total=(1.5−0.035)/(6.7−0.035)=0.219805. f_{total}=\\frac{1.5-0.035}{6.7-0.035}=0.219805",
      "f pro/f total=0.118644/0.219805=0.53977, which rounds to 0.54. \\frac{f_{pro}}{f_{total}}=0.53977\\approx0.54"
    ]
  },
  {
    "number": 53,
    "topic": "me-industrial",
    "prompt": "A high-volume part has the dimension chain \\(C=D_2-D_1\\). Sampling from its statistically controlled machining process shows D1 normally distributed with mean 20 mm and standard deviation 0.3 mm, and D2 normally distributed with mean 35 mm and standard deviation 0.4 mm. Dimension C is inspected in a sufficiently large number of parts. To be considered under six-sigma process control, what should be the upper limit of C? Round to one decimal place.",
    "type": "NAT",
    "choices": [],
    "key": "16.4:16.6",
    "unit": "mm",
    "places": 1,
    "answer": "16.5 mm",
    "page": 48,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(C=D_2-D_1\\)",
        "\\(\\mu_1=20,\\sigma_1=0.3,\\mu_2=35,\\sigma_2=0.4\\quad(\\mathrm{mm})\\)"
      ],
      "find": "Upper natural-process limit for C.",
      "principle": "For independent normal dimensions, the mean of a difference is the difference of means, and its variance is the sum of variances. The official result uses independent dimension variations and a total natural process spread of six standard deviations.",
      "steps": [
        {
          "title": "Calculate the mean dimension",
          "text": "μC=μD2−μD1=35−20=15 mm.",
          "equation": "\\mu_C=35-20=15\\,\\mathrm{mm}"
        },
        {
          "title": "Combine the independent uncertainties",
          "text": "σC²=σD2²+σD1²=0.4²+0.3²=0.25 mm², soσC=0.5 mm.",
          "equation": "\\sigma_C=\\sqrt{0.3^2+0.4^2}=0.5\\,\\mathrm{mm}"
        },
        {
          "title": "Interpret the six-sigma spread",
          "text": "The official convention here uses the full natural process width 6σ, that is limitsμ±3σ, without an assumed mean shift."
        },
        {
          "title": "Find the upper limit",
          "text": "UCL=15+3(0.5)=16.5 mm.",
          "equation": "C_{upper}=15+3(0.5)=16.5\\,\\mathrm{mm}"
        }
      ],
      "check": "The corresponding lower limit is 13.5 mm; the total width is 3 mm=6σC.",
      "trap": "Adding standard deviations directly or takingμ+6σwould not match the stated official process-spread convention."
    },
    "diagrams": [],
    "id": "me-g23-53",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q53",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "mm",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "μC=μD2−μD1=35−20=15 mm. \\mu_C=35-20=15\\,\\mathrm{mm}",
      "σC²=σD2²+σD1²=0.4²+0.3²=0.25 mm², soσC=0.5 mm. \\sigma_C=\\sqrt{0.3^2+0.4^2}=0.5\\,\\mathrm{mm}",
      "The official convention here uses the full natural process width 6σ, that is limitsμ±3σ, without an assumed mean shift.",
      "UCL=15+3(0.5)=16.5 mm. C_{upper}=15+3(0.5)=16.5\\,\\mathrm{mm}"
    ]
  },
  {
    "number": 54,
    "topic": "me-manufacturing",
    "prompt": "A coordinate measuring machine (CMM) determines the distance between surfaces SP and SQ of an approximately cuboidal part. Surface SP is the drawing datum. The measured points on SP are P1=(4, 0, 3), P2=(3, 0, 6), P3=(1.5, 0, 7), P4=(2, 0, 2), and the measured points on SQ are Q1=(4, 6, 3), Q2=(1, 6, 3), Q3=(1.5, 4, 7), Q4=(4, 4, 6), all in millimetres. A regression procedure fits the necessary planes. Find the distance between the fitted planes. Give an integer.",
    "type": "NAT",
    "choices": [],
    "key": "4.999:5.001",
    "unit": "mm",
    "places": 0,
    "answer": "5 mm",
    "page": 49,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "All datumPpoints havey=0.",
        "The oppositeQpoints haveycoordinates6,6,4,4mm."
      ],
      "find": "Datum-normal fitted face separation.",
      "principle": "The datum establishes the measurement normal; fit the opposite offset along that normal under the parallel-face interpretation of the dimension.",
      "steps": [
        {
          "title": "Establish the datum plane",
          "text": "Every P point has y=0, and the points are not collinear. Thus the datum plane isy=0 with normal along the y-axis.",
          "equation": "S_P:y=0"
        },
        {
          "title": "Express the opposite parallel plane",
          "text": "A plane parallel to the datum has equation y=b. Its least-squares residuals for Q points are yi−b."
        },
        {
          "title": "Fit its offset",
          "text": "Minimizing∑(yi−b)² gives b=mean(6, 6, 4, 4)=5 mm.",
          "equation": "b=\\frac{6+6+4+4}{4}=5\\,\\mathrm{mm}"
        },
        {
          "title": "Measure along the datum normal",
          "text": "The normal distance between y=0 andy=5 is 5 mm, which is the official answer. If an unconstrained tilted plane is fitted to SQ instead, there is no single constant separation from the datum; the key therefore uses this datum-parallel interpretation."
        }
      ],
      "check": "The equal-area four-point average has an offset of 5 mm, midway between the 6 mm and 4 mm measurements.",
      "trap": "An arbitrary unconstrained plane fit can tilt; do not silently treat intersecting nonparallel planes as having a unique everywhere-constant separation."
    },
    "diagrams": [],
    "id": "me-g23-54",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q54",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "mm",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Every P point has y=0, and the points are not collinear. Thus the datum plane isy=0 with normal along the y-axis. S_P:y=0",
      "A plane parallel to the datum has equation y=b. Its least-squares residuals for Q points are yi−b.",
      "Minimizing∑(yi−b)² gives b=mean(6, 6, 4, 4)=5 mm. b=\\frac{6+6+4+4}{4}=5\\,\\mathrm{mm}",
      "The normal distance between y=0 andy=5 is 5 mm, which is the official answer. If an unconstrained tilted plane is fitted to SQ instead, there is no single constant separation from the datum; the key therefore uses this datum-parallel interpretation."
    ]
  },
  {
    "number": 55,
    "topic": "me-manufacturing",
    "prompt": "The stepped polymer part shown is additively manufactured in square layers, starting at the bottom. The lower tier is \\(3a\\times3a\\times1.5a\\), the middle tier \\(2a\\times2a\\times a\\), and the upper tier \\(a\\times a\\times0.5a\\), with dimensions in mm. The nozzle diameter is a/10 mm, and the nozzle follows a linear serpentine path parallel to layer sides at feed rate a/5 mm/min. Ignore non-deposition movements and other delays. What is the fabrication time?",
    "type": "NAT",
    "choices": [],
    "key": "MTA",
    "unit": "min",
    "places": 0,
    "answer": "Official status: MTA — no unique fabrication time is determined by the supplied layer information.",
    "page": 50,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Part volume from the shown tiers.",
        "Nozzle diametera/10and traverse speeda/5.",
        "No explicit layer height is stated;official final statusMTA."
      ],
      "find": "Fabrication time, or why the final key awards marks to all.",
      "principle": "A deposition-time calculation requires path spacing and layer height or an equivalent volumetric deposition rate; nozzle diameter alone does not determine both.",
      "steps": [
        {
          "title": "Calculate the part volume",
          "text": "V=(3 a)²(1.5 a)+(2 a)²(a)+a²(0.5 a)=13.5 a³+4 a³+0.5 a³=18 a³.",
          "equation": "V=9a^2(1.5a)+4a^2(a)+a^2(0.5a)=18a^3"
        },
        {
          "title": "Identify the missing model input",
          "text": "The question gives nozzle diameter and horizontal feed rate, but does not explicitly specify layer height. Nozzle diameter is not by itself a universal layer-height law."
        },
        {
          "title": "Show the dependence rather than invent a value",
          "text": "If hatch spacing is assumed to equal d=a/10 and layer height is δ, the idealized pathlength is V/(dδ), so t=V/(dδv)=900 a/δminutes.",
          "equation": "t=\\frac{V}{d\\delta v}=\\frac{18a^3}{(a/10)\\delta(a/5)}=\\frac{900a}{\\delta}\\,\\mathrm{min}"
        },
        {
          "title": "Explain the official status",
          "text": "Assumingδ=a/10 would give 9000 minutes, but that is an additional assumption absent from the printed problem. The final official key labels Q55 MTA; the displayed answer should preserve that status rather than present 9000 as uniquely justified."
        }
      ],
      "check": "The derived expression changes if layer height changes, demonstrating why the provided data do not fix a unique time.",
      "trap": "Do not silently equate nozzle diameter, scan spacing and layer height; they are distinct process parameters."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-55-diagram-1.svg",
        "alt": "Three-tier square stepped part with side and height dimensions"
      }
    ],
    "marksToAll": true,
    "id": "me-g23-55",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q55",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "min",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "V=(3 a)²(1.5 a)+(2 a)²(a)+a²(0.5 a)=13.5 a³+4 a³+0.5 a³=18 a³. V=9a^2(1.5a)+4a^2(a)+a^2(0.5a)=18a^3",
      "The question gives nozzle diameter and horizontal feed rate, but does not explicitly specify layer height. Nozzle diameter is not by itself a universal layer-height law.",
      "If hatch spacing is assumed to equal d=a/10 and layer height is δ, the idealized pathlength is V/(dδ), so t=V/(dδv)=900 a/δminutes. t=\\frac{V}{d\\delta v}=\\frac{18a^3}{(a/10)\\delta(a/5)}=\\frac{900a}{\\delta}\\,\\mathrm{min}",
      "Assumingδ=a/10 would give 9000 minutes, but that is an additional assumption absent from the printed problem. The final official key labels Q55 MTA; the displayed answer should preserve that status rather than present 9000 as uniquely justified."
    ]
  },
  {
    "number": 56,
    "topic": "me-manufacturing",
    "prompt": "An optical flat measures the height difference between reference gauge A and gauge B. Using monochromatic light of wavelength 0.5 μm, 12 fringes are seen over 15 mm of B. The gauges are 45 mm apart, as shown. What is their height difference in μm? Give an integer.",
    "type": "NAT",
    "choices": [],
    "key": "8.999:9.001",
    "unit": "μm",
    "places": 0,
    "answer": "9μm",
    "page": 51,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(\\lambda=0.5\\,\\mu\\mathrm m\\)",
        "12fringes over15mm;gauge separation45mm."
      ],
      "find": "Gauge height difference.",
      "principle": "Adjacent equal-order interference fringes correspond to an air-film thickness change ofλ/2; the optical flat forms a small-angle wedge.",
      "steps": [
        {
          "title": "Convert the fringe count to a film-height change",
          "text": "Across 15 mm, the film-thickness difference is 12(λ/2)=12(0.5/2)=3μm.",
          "equation": "\\Delta h_{15}=12\\frac\\lambda2=3\\,\\mu\\mathrm m"
        },
        {
          "title": "Calculate the wedge slope",
          "text": "The film-height gradient is 3μm/15 mm=0.2μm/mm."
        },
        {
          "title": "Apply the gauge separation",
          "text": "Over 45 mm, the height difference is 0.2×45=9μm.",
          "equation": "\\Delta h_{45}=3\\frac{45}{15}=9\\,\\mu\\mathrm m"
        },
        {
          "title": "Check the wavelength factor",
          "text": "The factor 1/2 comes from the two-way optical path through the air film; using 12λwould double the inferred height."
        }
      ],
      "check": "The 45 mm spacing is three times 15 mm, so the height change is three times 3μm.",
      "trap": "Fringe spacing is a lateral distance; λ/2 is the corresponding normal film-height increment."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-56-diagram-1.svg",
        "alt": "Optical flat over reference gauge A and gauge B,showing45mm gauge spacing and15mm fringe-observation length."
      }
    ],
    "id": "me-g23-56",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q56",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "μm",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Across 15 mm, the film-thickness difference is 12(λ/2)=12(0.5/2)=3μm. \\Delta h_{15}=12\\frac\\lambda2=3\\,\\mu\\mathrm m",
      "The film-height gradient is 3μm/15 mm=0.2μm/mm.",
      "Over 45 mm, the height difference is 0.2×45=9μm. \\Delta h_{45}=3\\frac{45}{15}=9\\,\\mu\\mathrm m",
      "The factor 1/2 comes from the two-way optical path through the air film; using 12λwould double the inferred height."
    ]
  },
  {
    "number": 57,
    "topic": "me-materials",
    "prompt": "Ignoring the small elastic region, the post-yield true stress–true strain relation is \\(\\sigma=400\\varepsilon^{0.3}\\, MPa\\). What is the engineering ultimate tensile strength? Round to one decimal place.",
    "type": "NAT",
    "choices": [],
    "key": "206.0:207.0",
    "unit": "MPa",
    "places": 1,
    "answer": "206.5 MPa",
    "page": 52,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(\\sigma=400\\varepsilon^{0.3}\\,\\mathrm{MPa}\\)",
        "Small elastic region neglected."
      ],
      "find": "Engineering ultimate tensile strength.",
      "principle": "Diffuse necking begins at the maximum tensile load; for a power-law hardening material, the Considère criterion gives the uniform true strain equal to the hardening exponent.",
      "steps": [
        {
          "title": "Apply the maximum-load criterion",
          "text": "Before necking, volume constancy gives A=A 0 e^−ε, and load F=σA0 e^−ε. Maximum F requires dσ/dε=σ.",
          "equation": "\\frac{d\\sigma}{d\\varepsilon}=\\sigma"
        },
        {
          "title": "Use the power law",
          "text": "Forσ=Kε^n, dσ/dε=Knε^(n−1). Equating this to Kε^n givesεu=n=0.3.",
          "equation": "Kn\\varepsilon^{n-1}=K\\varepsilon^n\\Rightarrow\\varepsilon_u=n=0.3"
        },
        {
          "title": "Find the true stress at necking",
          "text": "σu, true=400(0.3)^0.3≈278.74 MPa.",
          "equation": "\\sigma_{u,true}=400(0.3)^{0.3}=278.74\\,\\mathrm{MPa}"
        },
        {
          "title": "Convert to engineering stress",
          "text": "Su=Fu/A 0=σu, true e^−εu=400(0.3)^0.3 e^−0.3≈206.494 MPa, which rounds to 206.5 MPa.",
          "equation": "S_u=400(0.3)^{0.3}e^{-0.3}=206.5\\,\\mathrm{MPa}"
        }
      ],
      "check": "Engineering UTS is lower than the simultaneous true stress because the engineering denominator remains the original area.",
      "trap": "400 MPa is the strength coefficient K, not the ultimate tensile strength."
    },
    "diagrams": [],
    "id": "me-g23-57",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q57",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "MPa",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "Before necking, volume constancy gives A=A 0 e^−ε, and load F=σA0 e^−ε. Maximum F requires dσ/dε=σ. \\frac{d\\sigma}{d\\varepsilon}=\\sigma",
      "Forσ=Kε^n, dσ/dε=Knε^(n−1). Equating this to Kε^n givesεu=n=0.3. Kn\\varepsilon^{n-1}=K\\varepsilon^n\\Rightarrow\\varepsilon_u=n=0.3",
      "σu, true=400(0.3)^0.3≈278.74 MPa. \\sigma_{u,true}=400(0.3)^{0.3}=278.74\\,\\mathrm{MPa}",
      "Su=Fu/A 0=σu, true e^−εu=400(0.3)^0.3 e^−0.3≈206.494 MPa, which rounds to 206.5 MPa. S_u=400(0.3)^{0.3}e^{-0.3}=206.5\\,\\mathrm{MPa}"
    ]
  },
  {
    "number": 58,
    "topic": "me-strength",
    "prompt": "A planar section extends from x=0 to x=12 m, and is symmetric about the x axis. Its total vertical depth increases linearly from 3 m at x=0 to 6 m at x=12 m. Find its area moment of inertia about the y-axis at x=0. Give an integer in m⁴.",
    "type": "NAT",
    "choices": [],
    "key": "3023.999:3024.001",
    "unit": "m⁴",
    "places": 0,
    "answer": "3024 m⁴",
    "page": 52,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Length12m;linearly varying total depth3mto6m.",
        "Required axis is theyaxis through the narrowend."
      ],
      "find": "Area moment of inertia about the end y axis.",
      "principle": "Use vertical strips: the area element is the local depth times dx, and its contribution about the y-axis isx²dA.",
      "steps": [
        {
          "title": "Write the linear depth variation",
          "text": "The depth rises by 3 mover 12 m, so h(x)=3+x/4 metres.",
          "equation": "h(x)=3+\\frac x4"
        },
        {
          "title": "Set up the strip integral",
          "text": "A vertical strip has dA=h(x) dx. Therefore Iy=∫0^12 x²(3+x/4) dx.",
          "equation": "I_y=\\int_0^{12}x^2\\left(3+\\frac x4\\right)dx"
        },
        {
          "title": "Integrate the polynomial",
          "text": "Iy=[x³+x⁴/16]0^12=12³+12⁴/16.",
          "equation": "I_y=\\left[x^3+\\frac{x^4}{16}\\right]_0^{12}"
        },
        {
          "title": "Evaluate the result",
          "text": "Iy=1728+1296=3024 m⁴.",
          "equation": "I_y=1728+1296=3024\\,\\mathrm{m^4}"
        }
      ],
      "check": "The units are x²×depth×dx=m²×m×m=m⁴, as required for an area second moment.",
      "trap": "They axis passes through the narrow end; using a centroidal rectangle formula without shifting the axis is inappropriate."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-58-diagram-1.svg",
        "alt": "Linearly tapered section 12 m long with total depth 3 mat left and 6 mat right"
      }
    ],
    "id": "me-g23-58",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q58",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "m⁴",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "The depth rises by 3 mover 12 m, so h(x)=3+x/4 metres. h(x)=3+\\frac x4",
      "A vertical strip has dA=h(x) dx. Therefore Iy=∫0^12 x²(3+x/4) dx. I_y=\\int_0^{12}x^2\\left(3+\\frac x4\\right)dx",
      "Iy=[x³+x⁴/16]0^12=12³+12⁴/16. I_y=\\left[x^3+\\frac{x^4}{16}\\right]_0^{12}",
      "Iy=1728+1296=3024 m⁴. I_y=1728+1296=3024\\,\\mathrm{m^4}"
    ]
  },
  {
    "number": 59,
    "topic": "me-strength",
    "prompt": "A uniform cylindrical bar of length 5 m and area 10 m² hangs vertically from its upper end. Its density is 2700 kg/m³ and Young’s modulus 70 GPa. It is in uniaxial tension under its own weight. Find its elastic strain energy. Use g=9.8 m/s² and round to two decimals.",
    "type": "NAT",
    "choices": [],
    "key": "2.00:2.16",
    "unit": "J",
    "places": 2,
    "answer": "2.08 J",
    "page": 53,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(L=5\\,\\mathrm m,\\ A=10\\,\\mathrm{m^2},\\ \\rho=2700\\,\\mathrm{kg/m^3}\\)",
        "\\(E=70\\,\\mathrm{GPa},\\quad g=9.8\\,\\mathrm{m/s^2}\\)"
      ],
      "find": "Elastic strain energy.",
      "principle": "The axial force varies along a self-weight-loaded bar; integrate N²/(2 EA) along its length rather than using the top force everywhere.",
      "steps": [
        {
          "title": "Define a convenient coordinate",
          "text": "Let x measure upward from the free lower end. The weight below a section is N(x)=ρAgx.",
          "equation": "N(x)=\\rho Agx"
        },
        {
          "title": "Write the energy element",
          "text": "For linear elastic axial loading, dU=N(x)²dx/(2 EA)=ρ²Ag²x²dx/(2 E).",
          "equation": "dU=\\frac{N(x)^2}{2EA}dx"
        },
        {
          "title": "Integrate from the free end to the support",
          "text": "U=ρ²Ag²L³/(6 E).",
          "equation": "U=\\frac{\\rho^2Ag^2L^3}{6E}"
        },
        {
          "title": "Substitute in SI units",
          "text": "U=[2700²×10×9.8²×5³]/[6×70×10^9]=2.083725 J, which rounds to 2.08 J.",
          "equation": "U=\\frac{2700^2(10)(9.8)^2(5)^3}{6(70\\times10^9)}=2.08\\,\\mathrm J"
        }
      ],
      "check": "The maximum stress occurs at the top, but the free-end stress is zero; the spatial integral captures that variation.",
      "trap": "Using N=ρA g L throughout the bar overestimates the strain energy by a factor of three."
    },
    "diagrams": [],
    "id": "me-g23-59",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q59",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "J",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Let x measure upward from the free lower end. The weight below a section is N(x)=ρAgx. N(x)=\\rho Agx",
      "For linear elastic axial loading, dU=N(x)²dx/(2 EA)=ρ²Ag²x²dx/(2 E). dU=\\frac{N(x)^2}{2EA}dx",
      "U=ρ²Ag²L³/(6 E). U=\\frac{\\rho^2Ag^2L^3}{6E}",
      "U=[2700²×10×9.8²×5³]/[6×70×10^9]=2.083725 J, which rounds to 2.08 J. U=\\frac{2700^2(10)(9.8)^2(5)^3}{6(70\\times10^9)}=2.08\\,\\mathrm J"
    ]
  },
  {
    "number": 60,
    "topic": "me-strength",
    "prompt": "A solid cylindrical transmission shaft has length 1.5 m, diameter 100 mm, and shear modulus 80 GPa. At 500 rpm its twist across the length is 0.5°. Find the transmitted power in kW. Use π=3.14 and round to two decimals.",
    "type": "NAT",
    "choices": [],
    "key": "237:240",
    "unit": "kW",
    "places": 2,
    "answer": "238.88 kW",
    "page": 53,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(L=1.5\\,\\mathrm m,\\quad d=0.1\\,\\mathrm m,\\quad G=80\\,\\mathrm{GPa}\\)",
        "\\(N=500\\,\\mathrm{rpm},\\quad\\theta=0.5^\\circ,\\quad\\pi=3.14\\)"
      ],
      "find": "Transmitted power.",
      "principle": "For a circular shaft in elastic torsion, θ=TL/(GJ), and transmitted power is torque times angular speed.",
      "steps": [
        {
          "title": "Convert geometry and angle",
          "text": "Use d=0.100 m andθ=0.5π/180=0.00872222 rad. Withπ=3.14, J=πd⁴/32=9.8125×10^−6 m⁴.",
          "equation": "J=\\frac{3.14(0.1)^4}{32}=9.8125\\times10^{-6}\\,\\mathrm{m^4}"
        },
        {
          "title": "Calculate the torque",
          "text": "T=GJθ/L=[80×10^9(9.8125×10^−6)(0.00872222)]/1.5≈4564.30 N·m.",
          "equation": "T=\\frac{GJ\\theta}{L}=4564.30\\,\\mathrm{N\\,m}"
        },
        {
          "title": "Convert the rotation rate",
          "text": "ω=2πN/60=2(3.14)(500)/60=52.3333 rad/s.",
          "equation": "\\omega=\\frac{2(3.14)(500)}{60}=52.3333\\,\\mathrm{rad/s}"
        },
        {
          "title": "Calculate power",
          "text": "P=Tω≈4564.30×52.3333=238882.28 W=238.88 kW.",
          "equation": "P=T\\omega=238.88\\,\\mathrm{kW}"
        }
      ],
      "check": "The product N·m×rad/s has power units; the radian is dimensionless.",
      "trap": "Using 0.5 as a radian twist or using rpm directly as angular speed causes large conversion errors."
    },
    "diagrams": [],
    "id": "me-g23-60",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q60",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kW",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Use d=0.100 m andθ=0.5π/180=0.00872222 rad. Withπ=3.14, J=πd⁴/32=9.8125×10^−6 m⁴. J=\\frac{3.14(0.1)^4}{32}=9.8125\\times10^{-6}\\,\\mathrm{m^4}",
      "T=GJθ/L=[80×10^9(9.8125×10^−6)(0.00872222)]/1.5≈4564.30 N·m. T=\\frac{GJ\\theta}{L}=4564.30\\,\\mathrm{N\\,m}",
      "ω=2πN/60=2(3.14)(500)/60=52.3333 rad/s. \\omega=\\frac{2(3.14)(500)}{60}=52.3333\\,\\mathrm{rad/s}",
      "P=Tω≈4564.30×52.3333=238882.28 W=238.88 kW. P=T\\omega=238.88\\,\\mathrm{kW}"
    ]
  },
  {
    "number": 61,
    "topic": "me-thermo",
    "prompt": "A container holds ideal gases X and Y with molar masses 10 and 20 kg/kmol, respectively. Its total pressure is 100 kPa, volume 10 m³ and temperature 300 K. The mass of X is 2 kg. Find the mass of Y. Use universal gas constant 8314 J/(kmol·K) and round to one decimal place.",
    "type": "NAT",
    "choices": [],
    "key": "3.9:4.1",
    "unit": "kg",
    "places": 1,
    "answer": "4.0 kg",
    "page": 54,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(P=100\\,\\mathrm{kPa},\\ V=10\\,\\mathrm{m^3},\\ T=300\\,\\mathrm K\\)",
        "\\(M_X=10,\\ M_Y=20\\ (\\mathrm{kg/kmol}),\\quad m_X=2\\,\\mathrm{kg}\\)"
      ],
      "find": "Mass of gas Y.",
      "principle": "The ideal-gas law determines total kilomoles; subtract the known kilomoles of X before converting Y’s kilomoles to mass.",
      "steps": [
        {
          "title": "Find the total amount of mixture",
          "text": "n total=PV/(RuT)=(100000×10)/(8314×300)≈0.400930 kmol.",
          "equation": "n_{total}=\\frac{10^5(10)}{8314(300)}=0.400930\\,\\mathrm{kmol}"
        },
        {
          "title": "Find the amount of gas X",
          "text": "nX=mX/MX=2/10=0.2 kmol.",
          "equation": "n_X=\\frac2{10}=0.2\\,\\mathrm{kmol}"
        },
        {
          "title": "Find the remaining amount of gas Y",
          "text": "nY=n total−nX≈0.200930 kmol.",
          "equation": "n_Y=0.200930\\,\\mathrm{kmol}"
        },
        {
          "title": "Convert kilomoles of Y to kilograms",
          "text": "mY=nY MY≈0.200930×20=4.01860 kg, which rounds to 4.0 kg.",
          "equation": "m_Y=n_YM_Y=4.01860\\,\\mathrm{kg}\\approx4.0\\,\\mathrm{kg}"
        }
      ],
      "check": "The masses differ because the molar masses differ, even though the two gases have nearly equal kilomole amounts.",
      "trap": "The 8314 constant is per kilomole, not per mole; keep the molar-mass units kg/kmol consistent."
    },
    "diagrams": [],
    "id": "me-g23-61",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q61",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kg",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "n total=PV/(RuT)=(100000×10)/(8314×300)≈0.400930 kmol. n_{total}=\\frac{10^5(10)}{8314(300)}=0.400930\\,\\mathrm{kmol}",
      "nX=mX/MX=2/10=0.2 kmol. n_X=\\frac2{10}=0.2\\,\\mathrm{kmol}",
      "nY=n total−nX≈0.200930 kmol. n_Y=0.200930\\,\\mathrm{kmol}",
      "mY=nY MY≈0.200930×20=4.01860 kg, which rounds to 4.0 kg. m_Y=n_YM_Y=4.01860\\,\\mathrm{kg}\\approx4.0\\,\\mathrm{kg}"
    ]
  },
  {
    "number": 62,
    "topic": "me-fluids",
    "prompt": "A steady two-dimensional flow has velocity \\(\\mathbf V=2(x\\hat i-y\\hat j)\\), with x in m, y in m and velocity in m/s. Gravity is negligible. The fluid density is 1000 kg/m³ and pressure at the origin is 100 kPa. Find the pressure at (2 m, 2 m), in kPa. Give an integer.",
    "type": "NAT",
    "choices": [],
    "key": "83.999:84.001",
    "unit": "kPa",
    "places": 0,
    "answer": "84 kPa",
    "page": 54,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(\\mathbf V=2(x\\hat i-y\\hat j)\\)",
        "\\(\\rho=1000\\,\\mathrm{kg/m^3},\\quad p(0,0)=100\\,\\mathrm{kPa}\\)"
      ],
      "find": "Pressure at (2 m, 2 m).",
      "principle": "This steady incompressible field is irrotational, and its viscous Laplacian vanishes; the pressure field follows from momentum or Bernoulli’s relation.",
      "steps": [
        {
          "title": "Evaluate velocity at both points",
          "text": "At the origin V=0. At(2, 2), V=(4, −4) m/s and|V|²=4²+(−4)²=32 m²/s².",
          "equation": "V^2=(2x)^2+(-2y)^2=32\\,\\mathrm{m^2/s^2}"
        },
        {
          "title": "Check the field property",
          "text": "The vorticity is∂v/∂x−∂u/∂y=0−0=0, and density is constant. With no gravitational change, the stagnation-pressure relation can be used across this connected field."
        },
        {
          "title": "Apply the pressure-speed balance",
          "text": "p+ρ|V|²/2=p 0+0, so p=100000−1000(32)/2=84000 Pa.",
          "equation": "p=100000-\\frac12(1000)(32)=84000\\,\\mathrm{Pa}"
        },
        {
          "title": "Convert the requested units",
          "text": "84000 Pa=84 kPa. The pressure drop supplies the increase in kinetic energy.",
          "equation": "p=84\\,\\mathrm{kPa}"
        }
      ],
      "check": "Direct integration of the Euler equations also gives p=p 0−ρk²(x²+y²)/2 with k=2 s^−1.",
      "trap": "The speed squared includes both velocity components; using only u²would halve the pressure drop."
    },
    "diagrams": [],
    "id": "me-g23-62",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q62",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kPa",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "At the origin V=0. At(2, 2), V=(4, −4) m/s and|V|²=4²+(−4)²=32 m²/s². V^2=(2x)^2+(-2y)^2=32\\,\\mathrm{m^2/s^2}",
      "The vorticity is∂v/∂x−∂u/∂y=0−0=0, and density is constant. With no gravitational change, the stagnation-pressure relation can be used across this connected field.",
      "p+ρ|V|²/2=p 0+0, so p=100000−1000(32)/2=84000 Pa. p=100000-\\frac12(1000)(32)=84000\\,\\mathrm{Pa}",
      "84000 Pa=84 kPa. The pressure drop supplies the increase in kinetic energy. p=84\\,\\mathrm{kPa}"
    ]
  },
  {
    "number": 63,
    "topic": "me-fluids",
    "prompt": "A unidirectional flow is \\(\\mathbf V=u(x, t)\\hat i\\), with \\(u(0, t)=1\\). Its spatially uniform density is \\(\\rho(t)=1+0.2e^{-t}\\). All quantities are dimensionless. Find u(2, 1), rounded to two decimals.",
    "type": "NAT",
    "choices": [],
    "key": "1.10:1.20",
    "unit": "",
    "places": 2,
    "answer": "1.14",
    "page": 54,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(\\rho(t)=1+0.2e^{-t},\\quad u(0,t)=1\\)",
        "Spatially homogeneous density;unidirectional flow."
      ],
      "find": "u(2, 1).",
      "principle": "Use the unsteady compressible continuity equation; spatially uniform density does not imply that the velocity gradient vanishes when density changes with time.",
      "steps": [
        {
          "title": "Simplify mass conservation",
          "text": "∂ρ/∂t+∂(ρu)/∂x=0 becomesρ′(t)+ρ(t)∂u/∂x=0 becauseρhas no x dependence.",
          "equation": "\\rho\\frac{\\partial u}{\\partial x}+\\frac{d\\rho}{dt}=0"
        },
        {
          "title": "Calculate the required velocity gradient",
          "text": "ρ′=−0.2 e^−t, so∂u/∂x=0.2 e^−t/(1+0.2 e^−t). This is constant with respect to x at a fixed t.",
          "equation": "\\frac{\\partial u}{\\partial x}=\\frac{0.2e^{-t}}{1+0.2e^{-t}}"
        },
        {
          "title": "Integrate using the inlet condition",
          "text": "u(x, t)=1+x[0.2 e^−t/(1+0.2 e^−t)]. The integration constant is 1 from u(0, t)=1.",
          "equation": "u(x,t)=1+x\\frac{0.2e^{-t}}{1+0.2e^{-t}}"
        },
        {
          "title": "Evaluate the point",
          "text": "u(2, 1)=1+2[0.2 e^−1/(1+0.2 e^−1)]=1.13706695≈1.14.",
          "equation": "u(2,1)=1.13706695\\approx1.14"
        }
      ],
      "check": "Density decreases with time, so a positive streamwise velocity gradient is needed for mass conservation; the result exceeds the inlet value 1.",
      "trap": "Setting∂u/∂x=0 would incorrectly impose incompressibility despite the specified time-dependent density."
    },
    "diagrams": [],
    "id": "me-g23-63",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q63",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "∂ρ/∂t+∂(ρu)/∂x=0 becomesρ′(t)+ρ(t)∂u/∂x=0 becauseρhas no x dependence. \\rho\\frac{\\partial u}{\\partial x}+\\frac{d\\rho}{dt}=0",
      "ρ′=−0.2 e^−t, so∂u/∂x=0.2 e^−t/(1+0.2 e^−t). This is constant with respect to x at a fixed t. \\frac{\\partial u}{\\partial x}=\\frac{0.2e^{-t}}{1+0.2e^{-t}}",
      "u(x, t)=1+x[0.2 e^−t/(1+0.2 e^−t)]. The integration constant is 1 from u(0, t)=1. u(x,t)=1+x\\frac{0.2e^{-t}}{1+0.2e^{-t}}",
      "u(2, 1)=1+2[0.2 e^−1/(1+0.2 e^−1)]=1.13706695≈1.14. u(2,1)=1.13706695\\approx1.14"
    ]
  },
  {
    "number": 64,
    "topic": "me-fluids",
    "prompt": "A vertical gate is hinged at its base and holds two immiscible fluids on one side. The upper layer is 1 m deep with density 1000 kg/m³, and the lower layer is 2 m deep with density 2000 kg/m³. The free surface and the opposite side of the gate are both exposed to atmospheric pressure 100 kPa. Find the net hydrostatic moment per unit width about the base hinge in kN·m/m. Use g=9.8 m/s² and round to one decimal place.",
    "type": "NAT",
    "choices": [],
    "key": "55.9:58.5",
    "unit": "kN·m/m",
    "places": 1,
    "answer": "57.2 kN·m/m",
    "page": 55,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "Upper layer:1mof1000kg/m³fluid.",
        "Lower layer:2mof2000kg/m³fluid.",
        "Equal atmospheric pressures on both sides;g=9.8m/s²."
      ],
      "find": "Net hydrostatic moment per unit gate width.",
      "principle": "Use gauge pressure so equal atmospheric contributions cancel, then integrate pressure times its vertical lever arm about the hinge.",
      "steps": [
        {
          "title": "Define depth and lever arm",
          "text": "Measure y downward from the top free surface. The gate is 3 m high, so a pressure force at depth y has lever arm 3−y about the bottom hinge."
        },
        {
          "title": "Write the piecewise pressure",
          "text": "For 0≤y≤1, p=1000 gy. For 1≤y≤3, p=1000 g+2000 g(y−1)=g(2000 y−1000). Pressure remains continuous at the interface.",
          "equation": "p(y)=\\begin{cases}1000gy,&0\\le y\\le1\\\\g(2000y-1000),&1\\le y\\le3\\end{cases}"
        },
        {
          "title": "Integrate the moment per unit width",
          "text": "M=g[∫0¹1000 y(3−y) dy+∫1³(2000 y−1000)(3−y) dy]. The bracketed integrals are 1166.667 and 4666.667, respectively.",
          "equation": "M=g\\left[\\int_0^1 1000y(3-y)dy+\\int_1^3(2000y-1000)(3-y)dy\\right]"
        },
        {
          "title": "Evaluate and convert",
          "text": "M=9.8(5833.333)=57166.667 N·m/m=57.1667 kN·m/m, which rounds to 57.2.",
          "equation": "M=57.1667\\,\\mathrm{kN\\,m/m}\\approx57.2\\,\\mathrm{kN\\,m/m}"
        }
      ],
      "check": "The top atmosphere cancels the atmosphere on the opposite gate face; it does not contribute a spurious additional moment.",
      "trap": "Using the average density for the whole 3 m layer loses the correct pressure distribution and force lever arms."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g23-64-diagram-1.svg",
        "alt": "Vertical base-hinged gate with 1 m upper 1000 kg/m³layer and 2 m lower 2000 kg/m³layer"
      }
    ],
    "id": "me-g23-64",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q64",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kN·m/m",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "Measure y downward from the top free surface. The gate is 3 m high, so a pressure force at depth y has lever arm 3−y about the bottom hinge.",
      "For 0≤y≤1, p=1000 gy. For 1≤y≤3, p=1000 g+2000 g(y−1)=g(2000 y−1000). Pressure remains continuous at the interface. p(y)=\\begin{cases}1000gy,&0\\le y\\le1\\\\g(2000y-1000),&1\\le y\\le3\\end{cases}",
      "M=g[∫0¹1000 y(3−y) dy+∫1³(2000 y−1000)(3−y) dy]. The bracketed integrals are 1166.667 and 4666.667, respectively. M=g\\left[\\int_0^1 1000y(3-y)dy+\\int_1^3(2000y-1000)(3-y)dy\\right]",
      "M=9.8(5833.333)=57166.667 N·m/m=57.1667 kN·m/m, which rounds to 57.2. M=57.1667\\,\\mathrm{kN\\,m/m}\\approx57.2\\,\\mathrm{kN\\,m/m}"
    ]
  },
  {
    "number": 65,
    "topic": "me-fluids",
    "prompt": "An explosion at time t=0 releases energy E at the origin in a gas of density ρ. A hemispherical blast wave propagates outward with radius \\(R=kt^aE^b\\rho^c\\), where k is dimensionless. What is the exponent a? Round to one decimal place.",
    "type": "NAT",
    "choices": [],
    "key": "0.39:0.41",
    "unit": "",
    "places": 1,
    "answer": "0.4",
    "page": 56,
    "sources": [
      "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/ME_ANS_GATE2023.pdf"
    ],
    "solution": {
      "given": [
        "\\(R=kt^aE^b\\rho^c\\)",
        "kdimensionless;[E]=ML²T^−2and[ρ]=ML^−3."
      ],
      "find": "Time exponent a.",
      "principle": "Equate mass, length and time dimensions on both sides of the proposed scaling law.",
      "steps": [
        {
          "title": "Write the input dimensions",
          "text": "[R]=L, [t]=T, [E]=ML²T^−2, and[ρ]=ML^−3.",
          "equation": "[E]=ML^2T^{-2},\\quad[\\rho]=ML^{-3}"
        },
        {
          "title": "Collect exponents on the right",
          "text": "[t^aE^bρ^c]=M^(b+c) L^(2 b−3 c) T^(a−2 b).",
          "equation": "L=M^{b+c}L^{2b-3c}T^{a-2b}"
        },
        {
          "title": "Match mass and length powers",
          "text": "b+c=0 and 2 b−3 c=1. With c=−b, the second relation gives 5 b=1, so b=1/5 and c=−1/5.",
          "equation": "b+c=0,\\quad2b-3c=1\\Rightarrow b=\\frac15"
        },
        {
          "title": "Match the time power",
          "text": "a−2 b=0, so a=2/5=0.4. The hemispherical geometry affects the dimensionless factor k, not these exponents.",
          "equation": "a=2b=\\frac25=0.4"
        }
      ],
      "check": "The resulting law R∝(Et²/ρ)^(1/5) has dimensions of length.",
      "trap": "The energy dimension contains T^−2; omitting that time power changes the exponent incorrectly."
    },
    "diagrams": [],
    "id": "me-g23-65",
    "paperId": "me-gate-2023",
    "ref": "GATE ME 2023 · Q65",
    "exam": "gate",
    "file": "me/ME2023.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "[R]=L, [t]=T, [E]=ML²T^−2, and[ρ]=ML^−3. [E]=ML^2T^{-2},\\quad[\\rho]=ML^{-3}",
      "[t^aE^bρ^c]=M^(b+c) L^(2 b−3 c) T^(a−2 b). L=M^{b+c}L^{2b-3c}T^{a-2b}",
      "b+c=0 and 2 b−3 c=1. With c=−b, the second relation gives 5 b=1, so b=1/5 and c=−1/5. b+c=0,\\quad2b-3c=1\\Rightarrow b=\\frac15",
      "a−2 b=0, so a=2/5=0.4. The hemispherical geometry affects the dimensionless factor k, not these exponents. a=2b=\\frac25=0.4"
    ]
  },
  {
    "number": 1,
    "page": 1,
    "prompt": "If ‘→’ denotes increasing order of intensity, then the meaning of the words [smile → giggle → laugh] is analogous to [disapprove → ________ → chide]. Which one of the given options is appropriate to fill the blank?",
    "choices": [
      "reprove",
      "praise",
      "reprise",
      "grieve"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-apt",
    "answer": "A — reprove",
    "solution": {
      "given": [
        "Intensity order: smile → giggle → laugh",
        "Required order: disapprove → ? → chide"
      ],
      "find": "The word that gives an increasing degree of disapproval.",
      "principle": "An analogy must preserve both meaning and direction of intensity.",
      "steps": [
        {
          "title": "Read the direction",
          "text": "The arrow means the emotional action becomes stronger, rather than merely being another word on the same topic. A smile is quieter than a giggle, and a giggle quieter than a laugh."
        },
        {
          "title": "Identify the target meaning",
          "text": "Disapprove expresses an unfavourable judgement. Chide means to scold or rebuke someone, which is a more direct expression of that judgement."
        },
        {
          "title": "Test the appropriate intermediate word",
          "text": "Reprove means to express disapproval or criticism. It belongs to the same semantic scale and fits between the two supplied endpoints in the intended analogy."
        },
        {
          "title": "Reject the other words",
          "text": "Praise has the opposite positive meaning; reprise means repeat a performance; grieve means experience sorrow. None preserves the scale of criticism."
        }
      ],
      "check": "The resulting sequence is disapprove → reprove → chide, so option A fits the intended analogy.",
      "trap": "Do not choose a word merely because it sounds similar; the direction and semantic category must both match."
    },
    "id": "me-g24-1",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q1",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "reprove",
        "praise",
        "reprise",
        "grieve"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The arrow means the emotional action becomes stronger, rather than merely being another word on the same topic. A smile is quieter than a giggle, and a giggle quieter than a laugh.",
      "Disapprove expresses an unfavourable judgement. Chide means to scold or rebuke someone, which is a more direct expression of that judgement.",
      "Reprove means to express disapproval or criticism. It belongs to the same semantic scale and fits between the two supplied endpoints in the intended analogy.",
      "Praise has the opposite positive meaning; reprise means repeat a performance; grieve means experience sorrow. None preserves the scale of criticism."
    ]
  },
  {
    "number": 2,
    "page": 1,
    "prompt": "Find the odd one out in the set: {19, 37, 21, 17, 23, 29, 31, 11}",
    "choices": [
      "21",
      "29",
      "37",
      "23"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-apt",
    "answer": "A — 21",
    "solution": {
      "given": [
        "Numbers: 19, 37, 21, 17, 23, 29, 31, 11"
      ],
      "find": "The number that differs in primality.",
      "principle": "A prime integer greater than one has no positive divisors other than one and itself.",
      "steps": [
        {
          "title": "Look for a shared property",
          "text": "All the numbers are odd, so oddness cannot distinguish a single entry. Test whether each is prime instead."
        },
        {
          "title": "Check the exceptional entry",
          "text": "The number 21 is divisible by 3 and by 7; it therefore has factors other than one and itself.",
          "equation": "21=3\\times7"
        },
        {
          "title": "Check the remaining entries",
          "text": "For each remaining number, testing prime divisors up to its square root finds no divisor. Thus 11, 17, 19, 23, 29, 31 and 37 are prime."
        },
        {
          "title": "Choose the odd one out",
          "text": "Only 21 is composite, so option A is the unique choice under this property."
        }
      ],
      "check": "29, 37 and 23, the other listed choices, are all prime.",
      "trap": "Being odd does not imply being prime; 21 is an immediate counterexample."
    },
    "id": "me-g24-2",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q2",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "21",
        "29",
        "37",
        "23"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "All the numbers are odd, so oddness cannot distinguish a single entry. Test whether each is prime instead.",
      "The number 21 is divisible by 3 and by 7; it therefore has factors other than one and itself. 21=3\\times7",
      "For each remaining number, testing prime divisors up to its square root finds no divisor. Thus 11, 17, 19, 23, 29, 31 and 37 are prime.",
      "Only 21 is composite, so option A is the unique choice under this property."
    ]
  },
  {
    "number": 3,
    "page": 2,
    "prompt": "In the following series, identify the number that needs to be changed to form the Fibonacci series. 1, 1, 2, 3, 6, 8, 13, 21,…",
    "choices": [
      "8",
      "21",
      "6",
      "13"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "C",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-apt",
    "answer": "C — replace 6 by 5",
    "solution": {
      "given": [
        "Sequence: 1, 1, 2, 3, 6, 8, 13, 21,…"
      ],
      "find": "The term inconsistent with the Fibonacci recurrence.",
      "principle": "Each Fibonacci term after the first two equals the sum of the preceding two.",
      "steps": [
        {
          "title": "Establish the rule",
          "text": "Starting with the two given ones, calculate each following value by adding its immediate two predecessors.",
          "equation": "F_n=F_{n-1}+F_{n-2}"
        },
        {
          "title": "Verify the early terms",
          "text": "The next terms are 1+1=2 and 1+2=3, so the first four entries are consistent."
        },
        {
          "title": "Locate the mismatch",
          "text": "After 2 and 3 the recurrence requires 5, not 6. With 5 in that position, the next term is 3+5=8."
        },
        {
          "title": "Check the rest of the sequence",
          "text": "The corrected sequence continues 5+8=13 and 8+13=21, so changing 6 alone repairs every displayed subsequent term."
        }
      ],
      "check": "The corrected sequence is 1, 1, 2, 3, 5, 8, 13, 21.",
      "trap": "Do not change a later correct term to accommodate an earlier erroneous term."
    },
    "id": "me-g24-3",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q3",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "8",
        "21",
        "6",
        "13"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Starting with the two given ones, calculate each following value by adding its immediate two predecessors. F_n=F_{n-1}+F_{n-2}",
      "The next terms are 1+1=2 and 1+2=3, so the first four entries are consistent.",
      "After 2 and 3 the recurrence requires 5, not 6. With 5 in that position, the next term is 3+5=8.",
      "The corrected sequence continues 5+8=13 and 8+13=21, so changing 6 alone repairs every displayed subsequent term."
    ]
  },
  {
    "number": 4,
    "page": 2,
    "prompt": "The real variables \\(x,y,z\\), and the real constants \\(p,q,r\\) satisfy \\[\\frac{x}{pq-r^2}=\\frac{y}{qr-p^2}=\\frac{z}{rp-q^2}.\\] Given that the denominators are non-zero, the value of \\(px+qy+rz\\) is",
    "choices": [
      "0",
      "1",
      "\\(pqr\\)",
      "\\(p^2+q^2+r^2\\)"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-apt",
    "answer": "A — 0",
    "solution": {
      "given": [
        "\\(x/(pq-r^2)=y/(qr-p^2)=z/(rp-q^2)\\)",
        "All three denominators are non-zero."
      ],
      "find": "\\(px+qy+rz\\).",
      "principle": "Set equal ratios to a common scalar and simplify the cyclic sum.",
      "steps": [
        {
          "title": "Introduce the common ratio",
          "text": "Call the common ratio λ. This expresses each unknown directly in terms of its denominator.",
          "equation": "x=\\lambda(pq-r^2),\\quad y=\\lambda(qr-p^2),\\quad z=\\lambda(rp-q^2)"
        },
        {
          "title": "Substitute into the requested sum",
          "text": "Multiply the three expressions by p, q, r respectively, preserving the order exactly.",
          "equation": "px+qy+rz=\\lambda[p(pq-r^2)+q(qr-p^2)+r(rp-q^2)]"
        },
        {
          "title": "Expand and pair equal products",
          "text": "The six products cancel in pairs because multiplication of real constants is commutative.",
          "equation": "\\lambda(p^2q-pr^2+q^2r-qp^2+r^2p-rq^2)=0"
        },
        {
          "title": "Interpret the result",
          "text": "The result is zero for any permitted λ, includingλ=0. No particular numerical values for p, q, r are needed."
        }
      ],
      "check": "Every positive cyclic product cancels an identical negative product.",
      "trap": "Do not replace a cyclic denominator by a symmetric one; keeping the correct p, q, r order is essential."
    },
    "id": "me-g24-4",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q4",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "0",
        "1",
        "\\(pqr\\)",
        "\\(p^2+q^2+r^2\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Call the common ratio λ. This expresses each unknown directly in terms of its denominator. x=\\lambda(pq-r^2),\\quad y=\\lambda(qr-p^2),\\quad z=\\lambda(rp-q^2)",
      "Multiply the three expressions by p, q, r respectively, preserving the order exactly. px+qy+rz=\\lambda[p(pq-r^2)+q(qr-p^2)+r(rp-q^2)]",
      "The six products cancel in pairs because multiplication of real constants is commutative. \\lambda(p^2q-pr^2+q^2r-qp^2+r^2p-rq^2)=0",
      "The result is zero for any permitted λ, includingλ=0. No particular numerical values for p, q, r are needed."
    ]
  },
  {
    "number": 5,
    "page": 3,
    "prompt": "Take two long dice (rectangular parallelepiped), each having four rectangular faces labelled as 2, 3, 5, and 7. If thrown, a long die cannot land on the square faces and has probability \\(1/4\\) of landing on any of the four rectangular faces. The label on the top face is the score. If thrown together, what is the probability that the sum of the two scores is greater than 11?",
    "choices": [
      "\\(3/8\\)",
      "\\(1/8\\)",
      "\\(1/16\\)",
      "\\(3/16\\)"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "D",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-apt",
    "answer": "D — 3/16",
    "solution": {
      "given": [
        "Each die has equiprobable scores 2, 3, 5, 7.",
        "The dice are thrown together independently."
      ],
      "find": "Probability that their sum exceeds 11.",
      "principle": "For two independent four-outcome dice, count favourable ordered pairs out of 16 equally likely pairs.",
      "steps": [
        {
          "title": "Count all equally likely outcomes",
          "text": "The first die has four possible scores and the second also four. Since the dice are distinguishable, outcomes such as(5, 7) and(7, 5) are different.",
          "equation": "N=4\\times4=16"
        },
        {
          "title": "List sums exceeding the threshold",
          "text": "The favourable pairs are(5, 7),(7, 5),(7, 7), with sums 12, 12 and 14. A sum equal to 11 is not included."
        },
        {
          "title": "Form the probability",
          "text": "There are three favourable ordered pairs among the sixteen equally likely possibilities.",
          "equation": "P(S>11)=\\frac{3}{16}"
        },
        {
          "title": "Match the option",
          "text": "Option D is 3/16. The rectangular shape changes the four-face sample space but does not change the stated equal probabilities."
        }
      ],
      "check": "The probability 0.1875 lies between zero and one; only a pair involving 7 can qualify.",
      "trap": "Counting(5, 7) only once would incorrectly treat two independent dice as an unordered selection."
    },
    "id": "me-g24-5",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q5",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(3/8\\)",
        "\\(1/8\\)",
        "\\(1/16\\)",
        "\\(3/16\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The first die has four possible scores and the second also four. Since the dice are distinguishable, outcomes such as(5, 7) and(7, 5) are different. N=4\\times4=16",
      "The favourable pairs are(5, 7),(7, 5),(7, 7), with sums 12, 12 and 14. A sum equal to 11 is not included.",
      "There are three favourable ordered pairs among the sixteen equally likely possibilities. P(S>11)=\\frac{3}{16}",
      "Option D is 3/16. The rectangular shape changes the four-face sample space but does not change the stated equal probabilities."
    ]
  },
  {
    "number": 6,
    "page": 4,
    "prompt": "In the given text, the blanks are numbered (i)−(iv). Select the best match for all the blanks. Prof. P (i) merely a man who narrated funny stories. (ii) in his blackest moments he was capable of self-deprecating humor. Prof. Q (iii) a man who hardly narrated funny stories. (iv) in his blackest moments was he able to find humor.",
    "choices": [
      "(i) was (ii) Only (iii) wasn’t (iv) Even",
      "(i) wasn’t (ii) Even (iii) was (iv) Only",
      "(i) was (ii) Even (iii) wasn’t (iv) Only",
      "(i) wasn’t (ii) Only (iii) was (iv) Even"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "B",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-apt",
    "answer": "B — wasn’t; Even; was; Only",
    "solution": {
      "given": [
        "P can find self-deprecating humour even in the darkest circumstances.",
        "For Q, finding humour occurs only in the darkest circumstances."
      ],
      "find": "The grammatically and semantically consistent four-word sequence.",
      "principle": "Use meaning and the inversion required after a fronted restrictive adverb such as only.",
      "steps": [
        {
          "title": "Complete P’s description",
          "text": "P is not merely a teller of funny stories: the next sentence describes a deeper ability to find humour under adversity. Therefore (i) is wasn’t."
        },
        {
          "title": "Complete the concessive sentence",
          "text": "Even in his blackest moments emphasises that P’s humour persists despite an unfavourable situation. Therefore (ii) is Even."
        },
        {
          "title": "Complete Q’s description",
          "text": "Q hardly narrates funny stories, so the natural affirmative link is was a man who hardly narrated funny stories. Therefore (iii) is was."
        },
        {
          "title": "Use the inversion clue",
          "text": "The second clause says was he able, an inverted order licensed by fronted Only. The non-inverted form would accompany Even. Thus (iv) is Only and option B fits all four blanks."
        }
      ],
      "check": "Read both completed descriptions aloud: P wasn’t merely…, Even…; Q was…, Only…was he….",
      "trap": "The crucial clue is “was he able”, not just the emotional meaning of the passage."
    },
    "id": "me-g24-6",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q6",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "(i) was (ii) Only (iii) wasn’t (iv) Even",
        "(i) wasn’t (ii) Even (iii) was (iv) Only",
        "(i) was (ii) Even (iii) wasn’t (iv) Only",
        "(i) wasn’t (ii) Only (iii) was (iv) Even"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "P is not merely a teller of funny stories: the next sentence describes a deeper ability to find humour under adversity. Therefore (i) is wasn’t.",
      "Even in his blackest moments emphasises that P’s humour persists despite an unfavourable situation. Therefore (ii) is Even.",
      "Q hardly narrates funny stories, so the natural affirmative link is was a man who hardly narrated funny stories. Therefore (iii) is was.",
      "The second clause says was he able, an inverted order licensed by fronted Only. The non-inverted form would accompany Even. Thus (iv) is Only and option B fits all four blanks."
    ]
  },
  {
    "number": 7,
    "page": 4,
    "prompt": "How many combinations of non-null sets \\(A,B,C\\) are possible from the subsets of \\(\\{2,3,5\\}\\), satisfying (i) \\(A\\) is a subset of \\(B\\), and (ii) \\(B\\) is a subset of \\(C\\)?",
    "choices": [
      "28",
      "27",
      "18",
      "19"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "MTA",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "officialStatus": "Marks to all candidates in the official final key.",
    "topic": "me-apt",
    "answer": "Marks to all — the ordinary subset interpretation gives 37, absent from the choices",
    "solution": {
      "given": [
        "\\(A\\subseteq B\\subseteq C\\subseteq\\{2,3,5\\}\\)",
        "A, B, C must be non-empty."
      ],
      "find": "The number of nested triples under the stated subset conditions.",
      "principle": "Classify each ground-set element by which nested levels contain it.",
      "steps": [
        {
          "title": "Encode membership consistently",
          "text": "An element can be outside C; in C but not B; in B and C but not A; or in A, B, C. These are four independent statuses per element."
        },
        {
          "title": "Count all nested triples",
          "text": "Three distinguishable elements each have four allowed statuses. This includes triples with A empty.",
          "equation": "N_{\\rm all}=4^3=64"
        },
        {
          "title": "Remove the forbidden empty-A cases",
          "text": "If A is empty, the fourth status is unavailable, leaving three statuses per element and 3³=27 assignments. Once A is non-empty, B and C are automatically non-empty.",
          "equation": "N=4^3-3^3=64-27=37"
        },
        {
          "title": "Respect the official correction",
          "text": "37 does not appear among 28, 27, 18, 19. The official final key awards marks to all for this question, so none of the supplied numerical choices should be taught as a valid unique answer."
        }
      ],
      "check": "This counting assumes the usual non-strict meaning of “subset”. Requiring all inclusions proper gives a different count, also not a listed option.",
      "trap": "Do not select 27 merely because it occurs as an intermediate excluded-case count."
    },
    "id": "me-g24-7",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q7",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "28",
        "27",
        "18",
        "19"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "An element can be outside C; in C but not B; in B and C but not A; or in A, B, C. These are four independent statuses per element.",
      "Three distinguishable elements each have four allowed statuses. This includes triples with A empty. N_{\\rm all}=4^3=64",
      "If A is empty, the fourth status is unavailable, leaving three statuses per element and 3³=27 assignments. Once A is non-empty, B and C are automatically non-empty. N=4^3-3^3=64-27=37",
      "37 does not appear among 28, 27, 18, 19. The official final key awards marks to all for this question, so none of the supplied numerical choices should be taught as a valid unique answer."
    ]
  },
  {
    "number": 8,
    "page": 5,
    "prompt": "The bar chart gives the batting averages of VK and RS for 11 calendar years from 2012 to 2022. Considering that 2015 and 2019 are world cup years, which one of the following options is true?",
    "choices": [
      "RS has a higher yearly batting average than VK in every world cup year.",
      "VK has a higher yearly batting average than RS in every world cup year.",
      "VK’s yearly batting average is consistently higher than RS between the two world cup years.",
      "RS’s yearly batting average is consistently higher than VK in the last three years."
    ],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-8-diagram-1.svg",
        "alt": "Bar chart comparing the yearly batting averages of VK and RS, 2012–2022"
      }
    ],
    "type": "MCQ",
    "key": "C",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-apt",
    "answer": "C",
    "solution": {
      "given": [
        "World-cup years: 2015 and 2019.",
        "The chart compares VK and RS for 2012–2022."
      ],
      "find": "The statement supported by all relevant bars.",
      "principle": "A claim with “every” or “consistently” must hold in each year in its stated interval.",
      "steps": [
        {
          "title": "Identify the interval between world cups",
          "text": "The years strictly between 2015 and 2019 are 2016, 2017, 2018. Compare the two bars separately in each of those years."
        },
        {
          "title": "Compare those three year pairs",
          "text": "VK’s bar is taller than RS’s in 2016, 2017 and 2018. Thus the consistency claim in option C holds throughout the interval."
        },
        {
          "title": "Check the world-cup claims",
          "text": "In2015, RS exceeds VK. In2019, the bars do not show VK strictly above RS, and the strict higher-average claims in A and B are not true in every world-cup year."
        },
        {
          "title": "Check the last-three-years claim",
          "text": "The last three years are2020,2021,2022. RS exceeds VK in some of them, but not in2021, when VK is higher. Therefore D is false."
        }
      ],
      "check": "Option C concerns all three intermediate years and is directly verified visually.",
      "trap": "Do not compare total runs or multi-year pooled averages: the chart shows a separate batting average for each calendar year."
    },
    "id": "me-g24-8",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q8",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "RS has a higher yearly batting average than VK in every world cup year.",
        "VK has a higher yearly batting average than RS in every world cup year.",
        "VK’s yearly batting average is consistently higher than RS between the two world cup years.",
        "RS’s yearly batting average is consistently higher than VK in the last three years."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The years strictly between 2015 and 2019 are 2016, 2017, 2018. Compare the two bars separately in each of those years.",
      "VK’s bar is taller than RS’s in 2016, 2017 and 2018. Thus the consistency claim in option C holds throughout the interval.",
      "In2015, RS exceeds VK. In2019, the bars do not show VK strictly above RS, and the strict higher-average claims in A and B are not true in every world-cup year.",
      "The last three years are2020,2021,2022. RS exceeds VK in some of them, but not in2021, when VK is higher. Therefore D is false."
    ]
  },
  {
    "number": 9,
    "page": 6,
    "prompt": "A planar rectangular paper has two V-shaped pieces attached as shown below. This piece of paper is folded to make the following closed three-dimensional object. The number of folds required to form the above object is",
    "choices": [
      "9",
      "7",
      "11",
      "8"
    ],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-9-diagram-1.svg",
        "alt": "Flat paper net with two V-shaped end pieces"
      },
      {
        "src": "./native-figures/me-g24-9-diagram-2.svg",
        "alt": "Closed V-shaped prismatic object obtained by folding the net"
      }
    ],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-apt",
    "answer": "A — 9 folds",
    "solution": {
      "given": [
        "The two attached end pieces are identical V-shaped polygons.",
        "The target is a closed prismatic object."
      ],
      "find": "The number of crease folds needed by the shown net.",
      "principle": "A prism with an n-edge cross-section has n rectangular lateral panels, with n−1 folds in an opened strip plus two end-cap folds.",
      "steps": [
        {
          "title": "Trace one V-shaped end piece",
          "text": "Follow its outside and inside boundary once. The concave V-profile has eight boundary edges, including the short closing edges at its two tips.",
          "equation": "n=8"
        },
        {
          "title": "Count lateral panels",
          "text": "Extruding that eight-edge profile produces eight rectangular side faces. The long strip must therefore be divided into eight panels."
        },
        {
          "title": "Count strip folds",
          "text": "An open chain of eight panels has seven internal shared boundaries. Those are the seven crease folds needed to wrap the strip around the V-profile.",
          "equation": "N_{\\rm strip}=8-1=7"
        },
        {
          "title": "Add the two end folds",
          "text": "Each attached V-shaped end piece must fold once at its attachment to close one end. Add these two folds; joining the final free strip edges is a seam, not an additional fold.",
          "equation": "N_{\\rm total}=7+2=9"
        }
      ],
      "check": "The result matches the eight-side-face prism and its two end caps.",
      "trap": "Do not count the glued or joined closing seam as another crease, and do not miss the short edges at the V tips."
    },
    "id": "me-g24-9",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q9",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "9",
        "7",
        "11",
        "8"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Follow its outside and inside boundary once. The concave V-profile has eight boundary edges, including the short closing edges at its two tips. n=8",
      "Extruding that eight-edge profile produces eight rectangular side faces. The long strip must therefore be divided into eight panels.",
      "An open chain of eight panels has seven internal shared boundaries. Those are the seven crease folds needed to wrap the strip around the V-profile. N_{\\rm strip}=8-1=7",
      "Each attached V-shaped end piece must fold once at its attachment to close one end. Add these two folds; joining the final free strip edges is a seam, not an additional fold. N_{\\rm total}=7+2=9"
    ]
  },
  {
    "number": 10,
    "page": 7,
    "prompt": "Four equilateral triangles are used to form a regular closed three-dimensional object by joining along the edges. The angle between any two faces is",
    "choices": [
      "30°",
      "60°",
      "45°",
      "90°"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "MTA",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "officialStatus": "Marks to all candidates in the official final key.",
    "topic": "me-apt",
    "answer": "Marks to all — the tetrahedron’s internal dihedral angle is about 70.53°, absent from the choices",
    "solution": {
      "given": [
        "Four equilateral triangles form a regular tetrahedron.",
        "Options: 30°, 60°, 45°, 90°."
      ],
      "find": "The angle between two adjacent faces.",
      "principle": "The dihedral angle of a regular tetrahedron is obtained from a section through an edge midpoint and the two opposite vertices.",
      "steps": [
        {
          "title": "Identify the solid",
          "text": "Four congruent equilateral triangular faces close into a regular tetrahedron, not a cube or triangular prism. The angle within one face is 60°, but that is not its face-to-face angle."
        },
        {
          "title": "Construct a normal cross-section",
          "text": "Take a midpoint M of a common edge AB and the other vertices C, D. MC and MD are altitudes of equilateral triangles, each√3 a/2, while CD=a. The angle CMD is the internal dihedral angle.",
          "equation": "MC=MD=\\frac{\\sqrt3}{2}a,\\qquad CD=a"
        },
        {
          "title": "Apply the cosine rule",
          "text": "Solve for the angle between those face altitudes.",
          "equation": "\\cos\\theta=\\frac{MC^2+MD^2-CD^2}{2MC\\,MD}=\\frac13"
        },
        {
          "title": "State the source limitation",
          "text": "θ=arccos(1/3)≈70.53°. The angle between outward normals is its supplement≈109.47°. Neither convention yields a listed choice; the final official key awards marks to all."
        }
      ],
      "check": "Both common angle conventions have been checked against all four options.",
      "trap": "The 60° angle inside each equilateral triangle is not the dihedral angle between two different faces."
    },
    "id": "me-g24-10",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q10",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "30°",
        "60°",
        "45°",
        "90°"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Four congruent equilateral triangular faces close into a regular tetrahedron, not a cube or triangular prism. The angle within one face is 60°, but that is not its face-to-face angle.",
      "Take a midpoint M of a common edge AB and the other vertices C, D. MC and MD are altitudes of equilateral triangles, each√3 a/2, while CD=a. The angle CMD is the internal dihedral angle. MC=MD=\\frac{\\sqrt3}{2}a,\\qquad CD=a",
      "Solve for the angle between those face altitudes. \\cos\\theta=\\frac{MC^2+MD^2-CD^2}{2MC\\,MD}=\\frac13",
      "θ=arccos(1/3)≈70.53°. The angle between outward normals is its supplement≈109.47°. Neither convention yields a listed choice; the final official key awards marks to all."
    ]
  },
  {
    "number": 11,
    "page": 8,
    "prompt": "To numerically solve \\(dy/dt=-y\\) for \\(t>0\\), with \\(y(0)=1\\), the following scheme is employed: \\[\\frac{y_{n+1}-y_n}{\\Delta t}=-\\frac12(y_{n+1}+y_n).\\] Here \\(\\Delta t\\) is the time step and \\(y_n=y(n\\Delta t)\\). The scheme yields a solution with non-physical oscillations for \\(\\Delta t>h\\). What is \\(h\\)?",
    "choices": [
      "\\(1/2\\)",
      "1",
      "\\(3/2\\)",
      "2"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "D",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-math",
    "answer": "D — 2",
    "solution": {
      "given": [
        "\\(y_{n+1}-y_n=-\\frac{\\Delta t}{2}(y_{n+1}+y_n)\\)",
        "Exact solution: positive monotone decay."
      ],
      "find": "The time-step threshold for sign-alternating numerical behaviour.",
      "principle": "The amplification factor controls both magnitude stability and sign changes of a one-step scheme.",
      "steps": [
        {
          "title": "Collect the new and old values",
          "text": "Move terms inyn+1 to the left and terms in yn to the right.",
          "equation": "(1+\\Delta t/2)y_{n+1}=(1-\\Delta t/2)y_n"
        },
        {
          "title": "Find the amplification factor",
          "text": "Each successive value is the previous value multiplied by G.",
          "equation": "G=\\frac{1-\\Delta t/2}{1+\\Delta t/2}"
        },
        {
          "title": "Identify non-physical oscillation",
          "text": "For positiveΔt the denominator is positive. IfΔt>2, the numerator is negative, so each numerical step reverses the sign even though the exact solution e^(−t)is positive.",
          "equation": "G<0\\iff\\Delta t>2"
        },
        {
          "title": "Match the threshold",
          "text": "Thus the critical h is 2. AtΔt=2 the numerical sequence becomes zero after the first step; the alternating-sign region begins strictly above 2.",
          "equation": "h=2"
        }
      ],
      "check": "The method remains bounded for every positiveΔt because|G|<1, but boundedness alone does not guarantee physically monotone decay.",
      "trap": "Do not confuse unconditional magnitude stability with absence of numerical oscillations."
    },
    "id": "me-g24-11",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q11",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(1/2\\)",
        "1",
        "\\(3/2\\)",
        "2"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Move terms inyn+1 to the left and terms in yn to the right. (1+\\Delta t/2)y_{n+1}=(1-\\Delta t/2)y_n",
      "Each successive value is the previous value multiplied by G. G=\\frac{1-\\Delta t/2}{1+\\Delta t/2}",
      "For positiveΔt the denominator is positive. IfΔt>2, the numerator is negative, so each numerical step reverses the sign even though the exact solution e^(−t)is positive. G<0\\iff\\Delta t>2",
      "Thus the critical h is 2. AtΔt=2 the numerical sequence becomes zero after the first step; the alternating-sign region begins strictly above 2. h=2"
    ]
  },
  {
    "number": 12,
    "page": 8,
    "prompt": "The value of the outward-oriented surface integral \\[\\oiint_S z\\,dx\\,dy,\\] where \\(S\\) is the external surface of the sphere \\(x^2+y^2+z^2=R^2\\), is",
    "choices": [
      "0",
      "\\(4\\pi R^3\\)",
      "\\(\\frac{4\\pi}{3}R^3\\)",
      "\\(\\pi R^3\\)"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "C",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-math",
    "answer": "C — \\(4\\pi R^3/3\\)",
    "solution": {
      "given": [
        "S is the outward-oriented sphere \\(x^2+y^2+z^2=R^2\\).",
        "Integral is \\(\\oiint_S z\\,dx\\,dy\\)."
      ],
      "find": "The flux-type surface integral.",
      "principle": "Interpret the integral as the outward flux of the vector field F=(0,0,z), then use the divergence theorem.",
      "steps": [
        {
          "title": "Recognize the oriented area element",
          "text": "For an oriented surface, dxdy=n_zdS. Thus the integral is flux through the complete sphere, not an un-oriented sum of projected areas.",
          "equation": "\\oiint_S z\\,dx\\,dy=\\oiint_S(0,0,z)\\cdot\\mathbf n\\,dS"
        },
        {
          "title": "Compute divergence",
          "text": "The x- and y-components of the vector field vanish. Differentiating its z-component with respect to z gives one.",
          "equation": "\\nabla\\cdot\\mathbf F=\\frac{\\partial z}{\\partial z}=1"
        },
        {
          "title": "Convert to the enclosed volume",
          "text": "The divergence theorem turns the outward flux into the integral of one over the ball.",
          "equation": "\\oiint_S\\mathbf F\\cdot\\mathbf n\\,dS=\\iiint_V1\\,dV"
        },
        {
          "title": "Evaluate and choose",
          "text": "The volume of a radius R sphere is 4πR³/3, giving option C.",
          "equation": "I=\\frac{4\\pi R^3}{3}"
        }
      ],
      "check": "The result has dimension length³, consistent with z multiplied by an area element.",
      "trap": "A symmetry argument giving zero overlooks that the z-component of the outward normal also changes sign on the lower hemisphere."
    },
    "id": "me-g24-12",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q12",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "0",
        "\\(4\\pi R^3\\)",
        "\\(\\frac{4\\pi}{3}R^3\\)",
        "\\(\\pi R^3\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For an oriented surface, dxdy=n_zdS. Thus the integral is flux through the complete sphere, not an un-oriented sum of projected areas. \\oiint_S z\\,dx\\,dy=\\oiint_S(0,0,z)\\cdot\\mathbf n\\,dS",
      "The x- and y-components of the vector field vanish. Differentiating its z-component with respect to z gives one. \\nabla\\cdot\\mathbf F=\\frac{\\partial z}{\\partial z}=1",
      "The divergence theorem turns the outward flux into the integral of one over the ball. \\oiint_S\\mathbf F\\cdot\\mathbf n\\,dS=\\iiint_V1\\,dV",
      "The volume of a radius R sphere is 4πR³/3, giving option C. I=\\frac{4\\pi R^3}{3}"
    ]
  },
  {
    "number": 13,
    "page": 9,
    "prompt": "Let \\(f(z)\\) be analytic, where \\(z=x+iy\\). If the real part of \\(f(z)\\) is \\(\\cosh x\\cos y\\), and the imaginary part is zero for \\(y=0\\), then \\(f(z)\\) is",
    "choices": [
      "\\(\\cosh x\\exp(-iy)\\)",
      "\\(\\cosh z\\exp z\\)",
      "\\(\\cosh z\\cos y\\)",
      "\\(\\cosh z\\)"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "D",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-math",
    "answer": "D — \\(\\cosh z\\)",
    "solution": {
      "given": [
        "\\(u(x,y)=\\cosh x\\cos y\\)",
        "\\(v(x,0)=0\\)"
      ],
      "find": "The analytic function f=u+iv.",
      "principle": "Use Cauchy–Riemann relations or the complex hyperbolic-cosine identity.",
      "steps": [
        {
          "title": "Differentiate the supplied real part",
          "text": "Differentiate the real part with respect to x and y before reconstructing its harmonic conjugate.",
          "equation": "u_x=\\sinh x\\cos y,\\qquad u_y=-\\cosh x\\sin y"
        },
        {
          "title": "Apply Cauchy–Riemann equations",
          "text": "For an analytic function, the Cauchy–Riemann conditions give v_y=u_x and v_x=−u_y. Integration with respect to y leaves an initially unknown function g(x).",
          "equation": "v=\\sinh x\\sin y+g(x)"
        },
        {
          "title": "Fix the integration term",
          "text": "The second Cauchy–Riemann equation requires g′(x)=0. The boundary condition v(x,0)=0 then sets that remaining constant to zero.",
          "equation": "v=\\sinh x\\sin y"
        },
        {
          "title": "Identify the complex expression",
          "text": "The real and imaginary parts now match the standard expansion of cosh(x+iy).",
          "equation": "f(z)=\\cosh x\\cos y+i\\sinh x\\sin y=\\cosh z"
        }
      ],
      "check": "At y=0, the function is cosh x, wholly real, satisfying the stated condition.",
      "trap": "The integration “constant” after integrating in y may depend on x until the second Cauchy–Riemann equation is enforced."
    },
    "id": "me-g24-13",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q13",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(\\cosh x\\exp(-iy)\\)",
        "\\(\\cosh z\\exp z\\)",
        "\\(\\cosh z\\cos y\\)",
        "\\(\\cosh z\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Differentiate the real part with respect to x and y before reconstructing its harmonic conjugate. u_x=\\sinh x\\cos y,\\qquad u_y=-\\cosh x\\sin y",
      "For an analytic function, the Cauchy–Riemann conditions give v_y=u_x and v_x=−u_y. Integration with respect to y leaves an initially unknown function g(x). v=\\sinh x\\sin y+g(x)",
      "The second Cauchy–Riemann equation requires g′(x)=0. The boundary condition v(x,0)=0 then sets that remaining constant to zero. v=\\sinh x\\sin y",
      "The real and imaginary parts now match the standard expansion of cosh(x+iy). f(z)=\\cosh x\\cos y+i\\sinh x\\sin y=\\cosh z"
    ]
  },
  {
    "number": 14,
    "page": 9,
    "prompt": "Consider \\[x+2y+z=5,\\qquad 2x+ay+4z=12,\\qquad 2x+4y+6z=b.\\] The values of \\(a,b\\) such that there exists a non-trivial null space and the system admits infinitely many solutions are",
    "choices": [
      "\\(a=8,b=14\\)",
      "\\(a=4,b=12\\)",
      "\\(a=8,b=12\\)",
      "\\(a=4,b=14\\)"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "D",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-math",
    "answer": "D — \\(a=4,b=14\\)",
    "solution": {
      "given": [
        "\\(x+2 y+z=5\\)",
        "\\(2 x+ay+4 z=12\\)",
        "\\(2 x+4 y+6 z=b\\)"
      ],
      "find": "Conditions for a non-trivial null space and infinitely many consistent solutions.",
      "principle": "A singular coefficient matrix must also have the same rank as its augmented matrix.",
      "steps": [
        {
          "title": "Eliminate x",
          "text": "Subtract twice the first equation from the second and third.",
          "equation": "(a-4)y+2z=2,\\qquad4z=b-10"
        },
        {
          "title": "Require a free unknown",
          "text": "If a≠4, the reduced equations first fix z and then y, after which the first original equation fixes x. A free variable and non-trivial null space therefore require a=4.",
          "equation": "a=4"
        },
        {
          "title": "Enforce consistency",
          "text": "With a=4, the second reduced equation requires z=1. The third must agree: 4=b−10.",
          "equation": "z=1,\\qquad b=14"
        },
        {
          "title": "Exhibit infinitely many solutions",
          "text": "The remaining equation is x+2y=4. Choose y=s freely. Then x=4−2s and z=1, explicitly exhibiting infinitely many solutions.",
          "equation": "(x,y,z)=(4-2s,s,1),\\qquad s\\in\\mathbb R"
        }
      ],
      "check": "Substituting (4−2s,s,1) in the three original left-hand sides gives5,12,14 for every real parameter s.",
      "trap": "Setting the determinant to zero is necessary but insufficient; an inconsistent singular system has no solution, not infinitely many."
    },
    "id": "me-g24-14",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q14",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(a=8,b=14\\)",
        "\\(a=4,b=12\\)",
        "\\(a=8,b=12\\)",
        "\\(a=4,b=14\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Subtract twice the first equation from the second and third. (a-4)y+2z=2,\\qquad4z=b-10",
      "If a≠4, the reduced equations first fix z and then y, after which the first original equation fixes x. A free variable and non-trivial null space therefore require a=4. a=4",
      "With a=4, the second reduced equation requires z=1. The third must agree: 4=b−10. z=1,\\qquad b=14",
      "The remaining equation is x+2y=4. Choose y=s freely. Then x=4−2s and z=1, explicitly exhibiting infinitely many solutions. (x,y,z)=(4-2s,s,1),\\qquad s\\in\\mathbb R"
    ]
  },
  {
    "number": 15,
    "page": 10,
    "prompt": "Let \\(f:\\mathbb R^2\\to\\mathbb R\\) be twice differentiable. For sufficiently small \\(\\mathbf p\\), \\[f(\\mathbf x_0+\\mathbf p)=f(\\mathbf x_0)+\\nabla f(\\mathbf x_0)^T\\mathbf p+\\tfrac12\\mathbf p^T\\nabla^2f(\\boldsymbol\\psi)\\mathbf p,\\] where \\(\\boldsymbol\\psi\\) lies between \\(\\mathbf x_0\\) and \\(\\mathbf x_0+\\mathbf p\\). If \\(\\mathbf x_0\\) is a strict local minimum, which statement is true for non-zero sufficiently small \\(\\mathbf p\\)?",
    "choices": [
      "\\(\\nabla f(\\mathbf x_0)^T\\mathbf p>0\\), and \\(\\mathbf p^T\\nabla^2f(\\boldsymbol\\psi)\\mathbf p=0\\)",
      "\\(\\nabla f(\\mathbf x_0)^T\\mathbf p=0\\), and \\(\\mathbf p^T\\nabla^2f(\\boldsymbol\\psi)\\mathbf p>0\\)",
      "Both terms are zero",
      "\\(\\nabla f(\\mathbf x_0)^T\\mathbf p=0\\), and \\(\\mathbf p^T\\nabla^2f(\\boldsymbol\\psi)\\mathbf p<0\\)"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "B",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-math",
    "answer": "B",
    "solution": {
      "given": [
        "\\(\\mathbf x_0\\) is an unconstrained strict local minimum.",
        "The stated Taylor formula uses an intermediate pointψ on the displacement segment."
      ],
      "find": "The signs of the first-order term and the stated Taylor remainder.",
      "principle": "At an interior differentiable minimum the gradient vanishes, and a strict minimum gives positive function increase for every sufficiently small non-zero displacement.",
      "steps": [
        {
          "title": "Use first-order stationarity",
          "text": "The domain is the whole plane, so the local minimum is an interior unconstrained point. Every directional derivative there must vanish.",
          "equation": "\\nabla f(\\mathbf x_0)=\\mathbf0\\ \\Rightarrow\\ \\nabla f(\\mathbf x_0)^T\\mathbf p=0"
        },
        {
          "title": "Use the meaning of strictness",
          "text": "For every sufficiently small non-zero displacement p, a strict local minimum gives a strictly positive change in function value.",
          "equation": "f(\\mathbf x_0+\\mathbf p)-f(\\mathbf x_0)>0"
        },
        {
          "title": "Apply the supplied remainder identity",
          "text": "Once the gradient term vanishes, the difference equals one-half of the quadratic form at the intermediateψ supplied by Taylor’s theorem.",
          "equation": "\\frac12\\mathbf p^T\\nabla^2f(\\boldsymbol\\psi)\\mathbf p>0"
        },
        {
          "title": "Select the compatible pair",
          "text": "The first-order term is zero, while the quadratic remainder at the intermediate point specified in Taylor’s theorem is positive. Therefore B is correct. This does not assert that the Hessian at the minimum itself is positive definite."
        }
      ],
      "check": "For example, a fourth-power function may have zero Hessian at a strict minimum. The question evaluates its remainder at an intermediate point, which is an essential distinction.",
      "trap": "Do not replace the intermediate point by the minimum and impose an unnecessarily strong positive-definite-Hessian condition."
    },
    "id": "me-g24-15",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q15",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(\\nabla f(\\mathbf x_0)^T\\mathbf p>0\\), and \\(\\mathbf p^T\\nabla^2f(\\boldsymbol\\psi)\\mathbf p=0\\)",
        "\\(\\nabla f(\\mathbf x_0)^T\\mathbf p=0\\), and \\(\\mathbf p^T\\nabla^2f(\\boldsymbol\\psi)\\mathbf p>0\\)",
        "Both terms are zero",
        "\\(\\nabla f(\\mathbf x_0)^T\\mathbf p=0\\), and \\(\\mathbf p^T\\nabla^2f(\\boldsymbol\\psi)\\mathbf p<0\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The domain is the whole plane, so the local minimum is an interior unconstrained point. Every directional derivative there must vanish. \\nabla f(\\mathbf x_0)=\\mathbf0\\ \\Rightarrow\\ \\nabla f(\\mathbf x_0)^T\\mathbf p=0",
      "For every sufficiently small non-zero displacement p, a strict local minimum gives a strictly positive change in function value. f(\\mathbf x_0+\\mathbf p)-f(\\mathbf x_0)>0",
      "Once the gradient term vanishes, the difference equals one-half of the quadratic form at the intermediateψ supplied by Taylor’s theorem. \\frac12\\mathbf p^T\\nabla^2f(\\boldsymbol\\psi)\\mathbf p>0",
      "The first-order term is zero, while the quadratic remainder at the intermediate point specified in Taylor’s theorem is positive. Therefore B is correct. This does not assert that the Hessian at the minimum itself is positive definite."
    ]
  },
  {
    "number": 16,
    "page": 10,
    "prompt": "The velocity field of a two-dimensional incompressible flow is \\[\\mathbf V=2\\sinh x\\,\\mathbf i+v(x,y)\\,\\mathbf j.\\] If \\(v(x,0)=\\cosh x\\), then \\(v(0,-1)\\) is",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "C",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-fluids",
    "answer": "C — 3",
    "solution": {
      "given": [
        "\\(u=2\\sinh x\\)",
        "\\(v(x,0)=\\cosh x\\)"
      ],
      "find": "The value v(0,−1).",
      "principle": "Two-dimensional incompressible continuity requires u_x+v_y=0.",
      "steps": [
        {
          "title": "Write continuity",
          "text": "Differentiate the known x velocity with respect to x.",
          "equation": "\\frac{\\partial v}{\\partial y}=-\\frac{\\partial u}{\\partial x}=-2\\cosh x"
        },
        {
          "title": "Integrate in y",
          "text": "Treat x as fixed and integrate. The integration term may depend on x.",
          "equation": "v(x,y)=-2y\\cosh x+g(x)"
        },
        {
          "title": "Use the boundary condition",
          "text": "At y=0, the given velocity fixes g(x)=cosh x.",
          "equation": "v(x,y)=(1-2y)\\cosh x"
        },
        {
          "title": "Evaluate the requested point",
          "text": "Substitute x=0 and y=−1 in the derived expression. Since cosh(0)=1, the requested value is3.",
          "equation": "v(0,-1)=[1-2(-1)]\\cosh0=3"
        }
      ],
      "check": "Differentiating the final expression gives v_y=−2 cosh x, which cancels u_x exactly.",
      "trap": "The integration term is a function of x; setting it to an arbitrary numerical constant would lose the prescribed boundary data."
    },
    "id": "me-g24-16",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q16",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "1",
        "2",
        "3",
        "4"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Differentiate the known x velocity with respect to x. \\frac{\\partial v}{\\partial y}=-\\frac{\\partial u}{\\partial x}=-2\\cosh x",
      "Treat x as fixed and integrate. The integration term may depend on x. v(x,y)=-2y\\cosh x+g(x)",
      "At y=0, the given velocity fixes g(x)=cosh x. v(x,y)=(1-2y)\\cosh x",
      "Substitute x=0 and y=−1 in the derived expression. Since cosh(0)=1, the requested value is3. v(0,-1)=[1-2(-1)]\\cosh0=3"
    ]
  },
  {
    "number": 17,
    "page": 11,
    "prompt": "A plane solid slab of thickness \\(L\\) has conductivity \\(k=A+Bx\\), with \\(A>0,B>0\\). Its walls are maintained at \\(T(0)=0\\) and \\(T(L)=T_0>0\\), and there are no internal heat sources. For one-dimensional steady heat transfer, which plot qualitatively depicts the temperature distribution?",
    "choices": [
      "Linear increase",
      "Increasing, concave downward",
      "Increasing, concave upward",
      "Increasing with alternating curvature"
    ],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-17-diagram-1.svg",
        "alt": "Slab with x-coordinate from the zero-temperature wall to the T0 wall"
      }
    ],
    "type": "MCQ",
    "key": "B",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-heat",
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g24-17-choice-1.svg",
        "alt": "Straight temperature line"
      },
      {
        "src": "./native-figures/me-g24-17-choice-2.svg",
        "alt": "Concave-down temperature curve"
      },
      {
        "src": "./native-figures/me-g24-17-choice-3.svg",
        "alt": "Concave-up temperature curve"
      },
      {
        "src": "./native-figures/me-g24-17-choice-4.svg",
        "alt": "S-shaped temperature curve"
      }
    ],
    "answer": "B — increasing and concave downward",
    "solution": {
      "given": [
        "\\(k=A+Bx\\), with A, B positive",
        "\\(T(0)=0,\\ T(L)=T_0>0\\)",
        "Steady one-dimensional conduction without generation."
      ],
      "find": "The qualitative temperature profile.",
      "principle": "Fourier conduction conserves constant heat flux when there is no volumetric heat source.",
      "steps": [
        {
          "title": "Write the steady governing equation",
          "text": "With no generation, the product kT′is constant, even though k itself varies with x.",
          "equation": "\\frac{d}{dx}\\left(k\\frac{dT}{dx}\\right)=0\\ \\Rightarrow\\ (A+Bx)T\\prime=C"
        },
        {
          "title": "Determine the slope sign",
          "text": "The right wall is hotter, soT increases with x and C>0. Its slope is C/(A+Bx), which decreases as x increases.",
          "equation": "T\\prime=\\frac{C}{A+Bx}>0"
        },
        {
          "title": "Determine curvature explicitly",
          "text": "Differentiate the slope. Since B, C positive, the second derivative is negative.",
          "equation": "T\\prime\\prime=-\\frac{BC}{(A+Bx)^2}<0"
        },
        {
          "title": "Match the graph",
          "text": "The profile starts at zero, ends atT 0, increases everywhere, and bends downward. This is graph B. An explicit normalized form also confirms its logarithmic shape.",
          "equation": "\\frac{T(x)}{T_0}=\\frac{\\ln[(A+Bx)/A]}{\\ln[(A+BL)/A]}"
        }
      ],
      "check": "Higher conductivity near the right wall requires a smaller temperature gradient there to transmit the same heat flux.",
      "trap": "A linear temperature profile applies to constant conductivity, not to a conductivity increasing with position."
    },
    "id": "me-g24-17",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q17",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Linear increase",
        "Increasing, concave downward",
        "Increasing, concave upward",
        "Increasing with alternating curvature"
      ]
    },
    "steps": [
      "With no generation, the product kT′is constant, even though k itself varies with x. \\frac{d}{dx}\\left(k\\frac{dT}{dx}\\right)=0\\ \\Rightarrow\\ (A+Bx)T\\prime=C",
      "The right wall is hotter, soT increases with x and C>0. Its slope is C/(A+Bx), which decreases as x increases. T\\prime=\\frac{C}{A+Bx}>0",
      "Differentiate the slope. Since B, C positive, the second derivative is negative. T\\prime\\prime=-\\frac{BC}{(A+Bx)^2}<0",
      "The profile starts at zero, ends atT 0, increases everywhere, and bends downward. This is graph B. An explicit normalized form also confirms its logarithmic shape. \\frac{T(x)}{T_0}=\\frac{\\ln[(A+Bx)/A]}{\\ln[(A+BL)/A]}"
    ]
  },
  {
    "number": 18,
    "page": 12,
    "prompt": "For incompressible laminar flow over a flat plate, the Nusselt number at freestream speed \\(u_\\infty\\) is \\(Nu_1\\). If the freestream speed doubles and the other conditions remain the same, the new Nusselt number is \\(Nu_2\\). Choose \\(Nu_2/Nu_1\\).",
    "choices": [
      "\\(\\sqrt2\\)",
      "2",
      "1.26",
      "1"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-heat",
    "answer": "A — \\(\\sqrt2\\)",
    "solution": {
      "given": [
        "Laminar forced flow over a flat plate",
        "Free stream speed changes from u∞to 2 u∞; geometry and fluid properties are unchanged."
      ],
      "find": "\\(Nu_2/Nu_1\\).",
      "principle": "The laminar flat-plate forced-convection correlation has Nu proportional to Re¹ᐟ²at fixed Pr and position.",
      "steps": [
        {
          "title": "Choose the applicable scaling",
          "text": "For a fixed location x under the standard laminar boundary-layer model, local Nu_x=0.332 Re_x^(1/2)Pr^(1/3). The average correlation has the same Reynolds exponent.",
          "equation": "Nu\\propto Re^{1/2}"
        },
        {
          "title": "Relate Reynolds number to speed",
          "text": "At unchanged length, density and viscosity, Reynolds number is directly proportional to freestream velocity. Doubling velocity therefore doubles Reynolds number.",
          "equation": "\\frac{Re_2}{Re_1}=\\frac{u_{\\infty,2}}{u_{\\infty,1}}=2"
        },
        {
          "title": "Take the Nusselt-number ratio",
          "text": "The common constants and Pr factors cancel.",
          "equation": "\\frac{Nu_2}{Nu_1}=\\left(\\frac{Re_2}{Re_1}\\right)^{1/2}=\\sqrt2"
        },
        {
          "title": "Check the regime assumption",
          "text": "The result assumes both cases remain laminar. A transition to turbulence would require another correlation, but is outside the stated laminar condition."
        }
      ],
      "check": "The heat-transfer coefficient increases sublinearly with speed in this regime, so a ratio about 1.414 is reasonable.",
      "trap": "Doubling velocity does not double Nusselt number; use the velocity exponent in the correct regime’s correlation."
    },
    "id": "me-g24-18",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q18",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(\\sqrt2\\)",
        "2",
        "1.26",
        "1"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For a fixed location x under the standard laminar boundary-layer model, local Nu_x=0.332 Re_x^(1/2)Pr^(1/3). The average correlation has the same Reynolds exponent. Nu\\propto Re^{1/2}",
      "At unchanged length, density and viscosity, Reynolds number is directly proportional to freestream velocity. Doubling velocity therefore doubles Reynolds number. \\frac{Re_2}{Re_1}=\\frac{u_{\\infty,2}}{u_{\\infty,1}}=2",
      "The common constants and Pr factors cancel. \\frac{Nu_2}{Nu_1}=\\left(\\frac{Re_2}{Re_1}\\right)^{1/2}=\\sqrt2",
      "The result assumes both cases remain laminar. A transition to turbulence would require another correlation, but is outside the stated laminar condition."
    ]
  },
  {
    "number": 19,
    "page": 12,
    "prompt": "Consider hydrodynamically fully developed laminar flow along the z-axis of a circular pipe. Let \\(T\\) be fluid temperature, \\(T_w\\) wall temperature, and \\(T_m\\) bulk mean temperature. Which statement is true?",
    "choices": [
      "For thermally fully developed flow, \\(\\partial T/\\partial z=0\\), always",
      "For constant wall temperature, \\(dT_m/dz\\) is constant",
      "Nusselt number varies linearly with z in thermally fully developed flow",
      "For constant wall temperature \\(T_w>T_m\\), \\(dT_m/dz\\) increases exponentially with z"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "MTA",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "officialStatus": "Marks to all candidates in the official final key.",
    "topic": "me-heat",
    "answer": "Marks to all — none of the statements is generally true",
    "solution": {
      "given": [
        "Hydrodynamically fully developed laminar pipe flow.",
        "Statements refer to thermally fully developed flow or constant wall temperature."
      ],
      "find": "Evaluate the four statements without confusing hydrodynamic and thermal development.",
      "principle": "Thermal full development fixes the shape of a normalized temperature profile, not an absolute temperature field that is independent ofz.",
      "steps": [
        {
          "title": "Check statement A",
          "text": "In thermally fully developed flow,[(Tw−T)/(Tw−Tm)]has a z-invariant shape. The fluid’s absolute temperature may still change downstream, so∂T/∂z need not be zero.",
          "equation": "\\frac{\\partial}{\\partial z}\\left(\\frac{T_w-T}{T_w-T_m}\\right)=0"
        },
        {
          "title": "Check the Nusselt claim",
          "text": "For fully developed laminar flow with specified constant-wall-temperature or constant-flux conditions and constant properties, Nu is a constant, not a linear function of z. Thus C is false."
        },
        {
          "title": "Check the constant-wall-temperature trends",
          "text": "For Tw>Tm, an energy balance gives d Tm/dz=K(Tw−Tm). The driving difference decays exponentially, so the derivative also decreases, not increases, and is not constant.",
          "equation": "T_w-T_m(z)=[T_w-T_m(0)]e^{-Kz},\\quad K>0"
        },
        {
          "title": "Use the final official status",
          "text": "A, B, C, D cannot provide a generally correct statement under these conditions. The final answer key marks this question MTA; award status must be shown instead of forcing an option."
        }
      ],
      "check": "The derivative tends toward zero as bulk water temperature approaches the constant wall temperature.",
      "trap": "A fully developed velocity profile does not establish that the temperature field is thermally fully developed."
    },
    "id": "me-g24-19",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q19",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "For thermally fully developed flow, \\(\\partial T/\\partial z=0\\), always",
        "For constant wall temperature, \\(dT_m/dz\\) is constant",
        "Nusselt number varies linearly with z in thermally fully developed flow",
        "For constant wall temperature \\(T_w>T_m\\), \\(dT_m/dz\\) increases exponentially with z"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "In thermally fully developed flow,[(Tw−T)/(Tw−Tm)]has a z-invariant shape. The fluid’s absolute temperature may still change downstream, so∂T/∂z need not be zero. \\frac{\\partial}{\\partial z}\\left(\\frac{T_w-T}{T_w-T_m}\\right)=0",
      "For fully developed laminar flow with specified constant-wall-temperature or constant-flux conditions and constant properties, Nu is a constant, not a linear function of z. Thus C is false.",
      "For Tw>Tm, an energy balance gives d Tm/dz=K(Tw−Tm). The driving difference decays exponentially, so the derivative also decreases, not increases, and is not constant. T_w-T_m(z)=[T_w-T_m(0)]e^{-Kz},\\quad K>0",
      "A, B, C, D cannot provide a generally correct statement under these conditions. The final answer key marks this question MTA; award status must be shown instead of forcing an option."
    ]
  },
  {
    "number": 20,
    "page": 13,
    "prompt": "A furnace can supply heat steadily at 1200 K at a rate of 24000 kJ/min. The maximum amount of power (in kW) that can be produced by using the heat supplied by this furnace in an environment at 300 K is",
    "choices": [
      "300",
      "150",
      "18000",
      "0"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-thermo",
    "answer": "A — 300 kW",
    "solution": {
      "given": [
        "\\(T_H=1200\\ \\mathrm K,\\ T_0=300\\ \\mathrm K\\)",
        "\\(\\dot Q_H=24000\\ \\mathrm{kJ/min}\\)"
      ],
      "find": "Maximum work rate from the furnace heat.",
      "principle": "A reversible heat engine operating between two fixed temperatures has the maximum Carnot efficiency.",
      "steps": [
        {
          "title": "Convert the heat-transfer rate",
          "text": "The requested power is in kW, which is kJ/s. Convert minutes before multiplying by efficiency.",
          "equation": "\\dot Q_H=\\frac{24000}{60}=400\\ \\mathrm{kW}"
        },
        {
          "title": "Find the maximum efficiency",
          "text": "Use absolute temperatures and the environment as the cold sink.",
          "equation": "\\eta_{\\max}=1-\\frac{T_0}{T_H}=1-\\frac{300}{1200}=0.75"
        },
        {
          "title": "Calculate the maximum power",
          "text": "Only the Carnot fraction of the heat input can be converted into work.",
          "equation": "\\dot W_{\\max}=0.75(400)=300\\ \\mathrm{kW}"
        },
        {
          "title": "Match and interpret",
          "text": "Option A is 300 kW. The other 100 kW must be rejected to the environment in this ideal engine; real engines yield less work."
        }
      ],
      "check": "The result is below the400kW heat input, consistent with the first and second laws.",
      "trap": "Using 24000 directly would leave power in kJ/min; 18000 kJ/min is 300 kW, not 18000 kW."
    },
    "id": "me-g24-20",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q20",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "300",
        "150",
        "18000",
        "0"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The requested power is in kW, which is kJ/s. Convert minutes before multiplying by efficiency. \\dot Q_H=\\frac{24000}{60}=400\\ \\mathrm{kW}",
      "Use absolute temperatures and the environment as the cold sink. \\eta_{\\max}=1-\\frac{T_0}{T_H}=1-\\frac{300}{1200}=0.75",
      "Only the Carnot fraction of the heat input can be converted into work. \\dot W_{\\max}=0.75(400)=300\\ \\mathrm{kW}",
      "Option A is 300 kW. The other 100 kW must be rejected to the environment in this ideal engine; real engines yield less work."
    ]
  },
  {
    "number": 21,
    "page": 13,
    "prompt": "Which one of the following statements regarding a Rankine cycle is FALSE?",
    "choices": [
      "Superheating the steam in the boiler increases the cycle efficiency.",
      "The pressure at the turbine outlet depends on the condenser temperature.",
      "Cycle efficiency increases as condenser pressure decreases.",
      "Cycle efficiency increases as boiler pressure decreases."
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "D",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-power",
    "answer": "D",
    "solution": {
      "given": [
        "Rankine-cycle options involve superheat, boiler pressure and condenser conditions."
      ],
      "find": "The false qualitative statement.",
      "principle": "For the standard simple Rankine-cycle comparison, raising average heat-addition temperature and lowering heat-rejection temperature improves thermal efficiency.",
      "steps": [
        {
          "title": "Check superheating",
          "text": "At otherwise comparable operating conditions, superheating raises average heat-addition temperature and typically increases turbine work and efficiency. Option A is the standard correct trend."
        },
        {
          "title": "Check the condenser link",
          "text": "At the turbine exhaust, condensing steam is at the condenser pressure, which is linked to its saturation temperature. Option B is consistent."
        },
        {
          "title": "Check lower condenser pressure",
          "text": "Reducing condenser pressure lowers the heat-rejection saturation temperature and extends useful turbine expansion; this improves efficiency under the standard comparison. Option C is true."
        },
        {
          "title": "Identify the reversed boiler-pressure trend",
          "text": "Raising, not lowering, boiler pressure usually raises the average heat-addition temperature when maximum temperature is held fixed. The claim that efficiency increases as boiler pressure decreases is therefore false: D."
        }
      ],
      "check": "The question seeks the false statement; the other three describe familiar ideal-cycle trends.",
      "trap": "Real-plant constraints such as blade moisture can limit pressure changes, but do not reverse the intended ideal Rankine trend in option D."
    },
    "id": "me-g24-21",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q21",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Superheating the steam in the boiler increases the cycle efficiency.",
        "The pressure at the turbine outlet depends on the condenser temperature.",
        "Cycle efficiency increases as condenser pressure decreases.",
        "Cycle efficiency increases as boiler pressure decreases."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "At otherwise comparable operating conditions, superheating raises average heat-addition temperature and typically increases turbine work and efficiency. Option A is the standard correct trend.",
      "At the turbine exhaust, condensing steam is at the condenser pressure, which is linked to its saturation temperature. Option B is consistent.",
      "Reducing condenser pressure lowers the heat-rejection saturation temperature and extends useful turbine expansion; this improves efficiency under the standard comparison. Option C is true.",
      "Raising, not lowering, boiler pressure usually raises the average heat-addition temperature when maximum temperature is held fixed. The claim that efficiency increases as boiler pressure decreases is therefore false: D."
    ]
  },
  {
    "number": 22,
    "page": 14,
    "prompt": "For a ball bearing, fatigue life in millions of revolutions is \\(L=(C/P)^n\\), where \\(P\\) is constant applied load and \\(C\\) the basic dynamic load rating. Which statement is true?",
    "choices": [
      "\\(n=3\\), inner race fixed and outer race rotating",
      "\\(n=1/3\\), inner race fixed and outer race rotating",
      "\\(n=3\\), outer race fixed and inner race rotating",
      "\\(n=1/3\\), outer race fixed and inner race rotating"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "C",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-design",
    "answer": "C",
    "solution": {
      "given": [
        "\\(L=(C/P)^n\\)",
        "Ball bearing; basic dynamic load-rating convention."
      ],
      "find": "The exponent and the catalogue configuration assumed by the given formula.",
      "principle": "Ball-bearing rating life uses exponent 3; the elementary stated load formula adopts the usual rotating-inner-race, stationary-outer-race convention.",
      "steps": [
        {
          "title": "Identify the rolling-element type",
          "text": "For ball bearings, the empirical rating-life exponent is 3. Roller bearings use 10/3; 1/3 would incorrectly invert the relation.",
          "equation": "L_{10}=\\left(\\frac{C}{P}\\right)^3"
        },
        {
          "title": "Check the load sensitivity",
          "text": "Cubing C/P means doubling the equivalent load reduces life by eight, consistent with the exponent being 3 rather than 1/3."
        },
        {
          "title": "Apply the stated rating convention",
          "text": "The usual elementary definition takes an outer race that is fixed and inner race that rotates. If the rotating-race arrangement changes, an equivalent dynamic load factor can be needed before using life equations."
        },
        {
          "title": "Select the complete statement",
          "text": "Both the required exponent and the standard race arrangement occur in option C."
        }
      ],
      "check": "The physical ball-bearing exponent remains 3; the race convention concerns how the external load is converted into the equivalent load P.",
      "trap": "Do not infer that merely rotating the outer race changes the ball-bearing exponent; it changes the appropriate equivalent-load treatment."
    },
    "id": "me-g24-22",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q22",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(n=3\\), inner race fixed and outer race rotating",
        "\\(n=1/3\\), inner race fixed and outer race rotating",
        "\\(n=3\\), outer race fixed and inner race rotating",
        "\\(n=1/3\\), outer race fixed and inner race rotating"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For ball bearings, the empirical rating-life exponent is 3. Roller bearings use 10/3; 1/3 would incorrectly invert the relation. L_{10}=\\left(\\frac{C}{P}\\right)^3",
      "Cubing C/P means doubling the equivalent load reduces life by eight, consistent with the exponent being 3 rather than 1/3.",
      "The usual elementary definition takes an outer race that is fixed and inner race that rotates. If the rotating-race arrangement changes, an equivalent dynamic load factor can be needed before using life equations.",
      "Both the required exponent and the standard race arrangement occur in option C."
    ]
  },
  {
    "number": 23,
    "page": 14,
    "prompt": "The change in kinetic energy \\(\\Delta E\\) of an engine is 300 J. Its minimum and maximum shaft speeds are \\(220\\) and \\(280\\ \\mathrm{rad/s}\\), respectively. Assume a purely harmonic torque-time function. To achieve a coefficient of fluctuation of 0.05, the moment of inertia of the flywheel to be mounted on the engine shaft is",
    "choices": [
      "\\(0.113\\ \\mathrm{kg\\,m^2}\\)",
      "\\(0.096\\ \\mathrm{kg\\,m^2}\\)",
      "\\(0.071\\ \\mathrm{kg\\,m^2}\\)",
      "\\(0.053\\ \\mathrm{kg\\,m^2}\\)"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "B",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-machines",
    "answer": "B — \\(0.096\\ \\mathrm{kg\\,m^2}\\)",
    "solution": {
      "given": [
        "\\(\\Delta E=300\\ \\mathrm J\\)",
        "\\(\\omega_{min}=220,\\omega_{max}=280\\ \\mathrm{rad/s}\\)",
        "Target \\(C_s=0.05\\)"
      ],
      "find": "Required flywheel inertia in the standard design relation.",
      "principle": "Maximum energy fluctuation is related to mean speed and coefficient of speed fluctuation byΔE=Iω̄²Cs.",
      "steps": [
        {
          "title": "Find the mean shaft speed",
          "text": "Use the mean of the given extremes for the standard flywheel design speed.",
          "equation": "\\bar\\omega=\\frac{280+220}{2}=250\\ \\mathrm{rad/s}"
        },
        {
          "title": "Derive the design equation",
          "text": "The difference in rotational energies is½I(ωmax²−ωmin²). Factor the difference of squares and use Cs=(ωmax−ωmin)/ω̄.",
          "equation": "\\Delta E=I\\bar\\omega^2C_s"
        },
        {
          "title": "Insert the specified target fluctuation",
          "text": "Use the desired Cs=0.05, not the pre-installation fluctuation(280−220)/250.",
          "equation": "I=\\frac{300}{250^2(0.05)}=0.096\\ \\mathrm{kg\\,m^2}"
        },
        {
          "title": "State the interpretation",
          "text": "The official answer uses the standard required-inertia relation and gives B. If an explicitly specified existing rotor inertia were to be credited toward a total, that contribution would need to be treated separately; the offered answer does not subtract one."
        }
      ],
      "check": "With I=0.096, the allowed energy fluctuation is 0.096×250²×0.05=300 J.",
      "trap": "Using the original speed difference as the target would ignore the requirement to reduce fluctuation to 0.05."
    },
    "id": "me-g24-23",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q23",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(0.113\\ \\mathrm{kg\\,m^2}\\)",
        "\\(0.096\\ \\mathrm{kg\\,m^2}\\)",
        "\\(0.071\\ \\mathrm{kg\\,m^2}\\)",
        "\\(0.053\\ \\mathrm{kg\\,m^2}\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Use the mean of the given extremes for the standard flywheel design speed. \\bar\\omega=\\frac{280+220}{2}=250\\ \\mathrm{rad/s}",
      "The difference in rotational energies is½I(ωmax²−ωmin²). Factor the difference of squares and use Cs=(ωmax−ωmin)/ω̄. \\Delta E=I\\bar\\omega^2C_s",
      "Use the desired Cs=0.05, not the pre-installation fluctuation(280−220)/250. I=\\frac{300}{250^2(0.05)}=0.096\\ \\mathrm{kg\\,m^2}",
      "The official answer uses the standard required-inertia relation and gives B. If an explicitly specified existing rotor inertia were to be credited toward a total, that contribution would need to be treated separately; the offered answer does not subtract one."
    ]
  },
  {
    "number": 24,
    "page": 15,
    "prompt": "A rectangular ram of length 9 m and breadth 2 m is suspended by two parallel ropes, each 7 m long. Its centre of mass is at its geometric centre. Taking \\(g=9.81\\ \\mathrm{m/s^2}\\), from what angle \\(\\theta\\) to the vertical should it be released from rest to strike P with horizontal speed 5 m/s?",
    "choices": [
      "\\(67.1^\\circ\\)",
      "\\(40.2^\\circ\\)",
      "\\(35.1^\\circ\\)",
      "\\(79.5^\\circ\\)"
    ],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-24-diagram-1.svg",
        "alt": "Ram suspended on two 7 m parallel ropes, released at angle theta and striking P at the lowest position"
      }
    ],
    "type": "MCQ",
    "key": "C",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-mechanics",
    "answer": "C — \\(35.1^\\circ\\)",
    "solution": {
      "given": [
        "Parallel ropes each 7 m; ram remains horizontal.",
        "Released from rest; required lowest-position speed 5 m/s."
      ],
      "find": "Release angle \\(\\theta\\).",
      "principle": "Parallel suspension gives pure translation; gravitational potential energy reduction becomes translational kinetic energy.",
      "steps": [
        {
          "title": "Identify the centre-of-mass motion",
          "text": "The two equal, parallel suspension ropes keep the ram horizontal. Its motion is translation, without rotation about its centroid, so the ram’s rotational moment of inertia is not needed."
        },
        {
          "title": "Find the vertical drop",
          "text": "As the ropes swing from angle θ to vertical, every point of the ram drops through7(1−cos θ). The9m length and2m breadth do not change this vertical drop.",
          "equation": "\\Delta h=7(1-\\cos\\theta)"
        },
        {
          "title": "Apply energy conservation",
          "text": "Mass cancels between potential energy decrease and kinetic energy gain.",
          "equation": "mg\\,7(1-\\cos\\theta)=\\tfrac12m(5)^2"
        },
        {
          "title": "Solve and choose",
          "text": "Use the given gravitational acceleration and take the inverse cosine to determine the release angle.",
          "equation": "\\theta=\\cos^{-1}\\left(1-\\frac{25}{2(9.81)(7)}\\right)\\approx35.1^\\circ"
        }
      ],
      "check": "The drop is 25/(2 g)≈1.274 m, smaller than the rope’s 7 m length, so a sensible angle below 90° results.",
      "trap": "The 9 m ram length is not a pendulum length; using it would model a different motion."
    },
    "id": "me-g24-24",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q24",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(67.1^\\circ\\)",
        "\\(40.2^\\circ\\)",
        "\\(35.1^\\circ\\)",
        "\\(79.5^\\circ\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The two equal, parallel suspension ropes keep the ram horizontal. Its motion is translation, without rotation about its centroid, so the ram’s rotational moment of inertia is not needed.",
      "As the ropes swing from angle θ to vertical, every point of the ram drops through7(1−cos θ). The9m length and2m breadth do not change this vertical drop. \\Delta h=7(1-\\cos\\theta)",
      "Mass cancels between potential energy decrease and kinetic energy gain. mg\\,7(1-\\cos\\theta)=\\tfrac12m(5)^2",
      "Use the given gravitational acceleration and take the inverse cosine to determine the release angle. \\theta=\\cos^{-1}\\left(1-\\frac{25}{2(9.81)(7)}\\right)\\approx35.1^\\circ"
    ]
  },
  {
    "number": 25,
    "page": 16,
    "prompt": "A linear spring-mass-dashpot system has mass \\(m=2\\ \\mathrm{kg}\\), natural frequency \\(f_n=15\\ \\mathrm{Hz}\\), and viscous damping. The amplitudes of two successive cycles are 7.75 and 7.20 mm. The viscous damping coefficient is",
    "choices": [
      "\\(4.41\\ \\mathrm{N\\,s/m}\\)",
      "\\(7.51\\ \\mathrm{N\\,s/m}\\)",
      "\\(2.52\\ \\mathrm{N\\,s/m}\\)",
      "\\(6.11\\ \\mathrm{N\\,s/m}\\)"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-vibrations",
    "answer": "A — \\(4.41\\ \\mathrm{N\\,s/m}\\)",
    "solution": {
      "given": [
        "\\(m=2\\ \\mathrm{kg}, f_n=15\\ \\mathrm{Hz}\\)",
        "Successive same-side amplitudes 7.75 mm and 7.20 mm."
      ],
      "find": "The viscous damping coefficient c.",
      "principle": "The logarithmic decrement of underdamped free vibration determines damping ratio; the damping coefficient follows from that ratio and the undamped angular natural frequency.",
      "steps": [
        {
          "title": "Calculate logarithmic decrement",
          "text": "Successive-cycle amplitude ratio is dimensionless, so the common millimetre unit cancels.",
          "equation": "\\delta=\\ln\\frac{7.75}{7.20}\\approx0.07361"
        },
        {
          "title": "Recover damping ratio",
          "text": "Use the exact single-mode viscous damping relation, rather than assuming the amplitudes decrease arithmetically.",
          "equation": "\\zeta=\\frac{\\delta}{\\sqrt{4\\pi^2+\\delta^2}}\\approx0.01171"
        },
        {
          "title": "Convert natural frequency",
          "text": "The coefficient formula uses angular frequency, not cycles per second.",
          "equation": "\\omega_n=2\\pi f_n=2\\pi(15)=94.248\\ \\mathrm{rad/s}"
        },
        {
          "title": "Compute the damping coefficient",
          "text": "Multiply the critical damping coefficient 2 mωn by the damping ratio.",
          "equation": "c=2m\\omega_n\\zeta\\approx2(2)(94.248)(0.01171)=4.41\\ \\mathrm{N\\,s/m}"
        }
      ],
      "check": "The damping ratio is much less than one, consistent with oscillations that lose only a small amount of amplitude during each cycle.",
      "trap": "Using15 directly as angular frequency misses the factor2π, because the given frequency is in hertz."
    },
    "id": "me-g24-25",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q25",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(4.41\\ \\mathrm{N\\,s/m}\\)",
        "\\(7.51\\ \\mathrm{N\\,s/m}\\)",
        "\\(2.52\\ \\mathrm{N\\,s/m}\\)",
        "\\(6.11\\ \\mathrm{N\\,s/m}\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Successive-cycle amplitude ratio is dimensionless, so the common millimetre unit cancels. \\delta=\\ln\\frac{7.75}{7.20}\\approx0.07361",
      "Use the exact single-mode viscous damping relation, rather than assuming the amplitudes decrease arithmetically. \\zeta=\\frac{\\delta}{\\sqrt{4\\pi^2+\\delta^2}}\\approx0.01171",
      "The coefficient formula uses angular frequency, not cycles per second. \\omega_n=2\\pi f_n=2\\pi(15)=94.248\\ \\mathrm{rad/s}",
      "Multiply the critical damping coefficient 2 mωn by the damping ratio. c=2m\\omega_n\\zeta\\approx2(2)(94.248)(0.01171)=4.41\\ \\mathrm{N\\,s/m}"
    ]
  },
  {
    "number": 26,
    "page": 16,
    "prompt": "Which one of the following failure theories is the most conservative design approach against fatigue failure?",
    "choices": [
      "Soderberg line",
      "Modified Goodman line",
      "Gerber line",
      "Yield line"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-design",
    "answer": "A — Soderberg line",
    "solution": {
      "given": [
        "Design against combined mean and alternating fatigue stress."
      ],
      "find": "The most conservative listed fatigue criterion.",
      "principle": "Compare the positive-mean-stress intercepts of the fatigue design lines and their safe regions.",
      "steps": [
        {
          "title": "Write the Soderberg boundary",
          "text": "The Soderberg boundary uses yield strength on the mean-stress axis and endurance limit on the alternating-stress axis.",
          "equation": "\\frac{\\sigma_a}{S_e}+\\frac{\\sigma_m}{S_y}=1"
        },
        {
          "title": "Compare with modified Goodman",
          "text": "The modified Goodman line instead uses the higher ultimate tensile strength on its positive mean-stress axis. For usual ductile metals, yield strength is smaller, so Soderberg allows less alternating stress at the same tensile mean stress.",
          "equation": "\\frac{\\sigma_a}{S_e}+\\frac{\\sigma_m}{S_{ut}}=1"
        },
        {
          "title": "Compare with Gerber",
          "text": "The Gerber parabola is normally less conservative than the linear Goodman boundary for tensile mean stress. A yield line checks static yielding, but is not by itself a complete endurance limit fatigue criterion."
        },
        {
          "title": "Choose the safe-side criterion",
          "text": "The Soderberg boundary therefore encloses the smallest usual safe region among the listed fatigue-design curves, making A the most conservative."
        }
      ],
      "check": "At zero mean stress, the criteria recover Se; the conservatism difference appears for positive mean stress.",
      "trap": "Do not confuse a check against maximum static stress with a fatigue endurance design criterion."
    },
    "id": "me-g24-26",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q26",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Soderberg line",
        "Modified Goodman line",
        "Gerber line",
        "Yield line"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The Soderberg boundary uses yield strength on the mean-stress axis and endurance limit on the alternating-stress axis. \\frac{\\sigma_a}{S_e}+\\frac{\\sigma_m}{S_y}=1",
      "The modified Goodman line instead uses the higher ultimate tensile strength on its positive mean-stress axis. For usual ductile metals, yield strength is smaller, so Soderberg allows less alternating stress at the same tensile mean stress. \\frac{\\sigma_a}{S_e}+\\frac{\\sigma_m}{S_{ut}}=1",
      "The Gerber parabola is normally less conservative than the linear Goodman boundary for tensile mean stress. A yield line checks static yielding, but is not by itself a complete endurance limit fatigue criterion.",
      "The Soderberg boundary therefore encloses the smallest usual safe region among the listed fatigue-design curves, making A the most conservative."
    ]
  },
  {
    "number": 27,
    "page": 17,
    "prompt": "A rigid massless tetrahedron is placed such that vertex O is at the origin and the other three vertices A, B, and C lie on the coordinate axes as shown in the figure. The body is acted on by three point loads, of which one is acting at A along 𝑥-axis and another at point B along 𝑦-axis. For the body to be in equilibrium, the third point load acting at point O must be",
    "choices": [
      "along 𝑧-axis",
      "in 𝑥−𝑦 plane but not along 𝑥 or 𝑦 axis",
      "in 𝑦−𝑧 plane but not along 𝑦 or 𝑧 axis",
      "in 𝑧−𝑥 plane but not along 𝑧 or 𝑥 axis"
    ],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-27-diagram-1.svg",
        "alt": "Tetrahedron OABC with O at origin and A, B, C on x, y, z axes"
      }
    ],
    "type": "MCQ",
    "key": "B",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-mechanics",
    "answer": "B — in the x–y plane, not along either axis",
    "solution": {
      "given": [
        "Non-zero point load at A along x axis.",
        "Non-zero point load at B along y axis.",
        "Third point load acts at O."
      ],
      "find": "The direction required of the third force.",
      "principle": "Concurrent forces in equilibrium have a vector sum of zero; the shown first two force lines pass through O.",
      "steps": [
        {
          "title": "Identify the force lines",
          "text": "A lies on the x-axis and B on the y-axis. The first two force lines therefore both pass through O, and both have zero moment about O."
        },
        {
          "title": "Use force equilibrium",
          "text": "The force applied at O must be the negative of the vector sum of the x-directed and y-directed loads.",
          "equation": "\\mathbf F_O=-F_x\\mathbf i-F_y\\mathbf j"
        },
        {
          "title": "Read its directional components",
          "text": "The third force has no z component. With both first loads present, it must have both nonzero x and nonzero y components, so it cannot lie along one axis alone.",
          "equation": "F_{O,z}=0"
        },
        {
          "title": "Choose the plane",
          "text": "A force with non-zero x and y components and zero z component lies in the x–y plane. The tetrahedron’s three-dimensional shape does not require the third force to leave that plane."
        }
      ],
      "check": "All three force lines can be concurrent at O, which also satisfies moment equilibrium.",
      "trap": "The direction of the third force is determined by force components, not the fact that vertex C lies on the z-axis."
    },
    "id": "me-g24-27",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q27",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "along 𝑧-axis",
        "in 𝑥−𝑦 plane but not along 𝑥 or 𝑦 axis",
        "in 𝑦−𝑧 plane but not along 𝑦 or 𝑧 axis",
        "in 𝑧−𝑥 plane but not along 𝑧 or 𝑥 axis"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A lies on the x-axis and B on the y-axis. The first two force lines therefore both pass through O, and both have zero moment about O.",
      "The force applied at O must be the negative of the vector sum of the x-directed and y-directed loads. \\mathbf F_O=-F_x\\mathbf i-F_y\\mathbf j",
      "The third force has no z component. With both first loads present, it must have both nonzero x and nonzero y components, so it cannot lie along one axis alone. F_{O,z}=0",
      "A force with non-zero x and y components and zero z component lies in the x–y plane. The tetrahedron’s three-dimensional shape does not require the third force to leave that plane."
    ]
  },
  {
    "number": 28,
    "page": 17,
    "prompt": "The phases present in pearlite are",
    "choices": [
      "austenite and ferrite",
      "cementite and austenite",
      "ferrite and cementite",
      "martensite and ferrite"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "C",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-materials",
    "answer": "C — ferrite and cementite",
    "solution": {
      "given": [
        "The microconstituent is pearlite in an iron–carbon alloy."
      ],
      "find": "Its constituent phases.",
      "principle": "Pearlite is the lamellar eutectoid mixture formed when austenite decomposes.",
      "steps": [
        {
          "title": "Identify pearlite’s origin",
          "text": "Under near-equilibrium cooling, austenite undergoes eutectoid decomposition into ferrite and cementite below the eutectoid temperature.",
          "equation": "\\gamma\\ \\longrightarrow\\ \\alpha+\\mathrm{Fe_3C}"
        },
        {
          "title": "Name the soft phase",
          "text": "Ferrite, α, is a body-centred-cubic iron-rich phase with very low carbon solubility. It forms one set of lamellae."
        },
        {
          "title": "Name the hard phase",
          "text": "Cementite, Fe₃C, is iron carbide and forms the other lamellae. Together the two phases form pearlite; pearlite itself is a microconstituent rather than a single phase."
        },
        {
          "title": "Eliminate the alternatives",
          "text": "Austenite is the parent phase, not one of the two products in equilibrium pearlite. Martensite is a different structure produced by quenching. Option C is correct."
        }
      ],
      "check": "Alternating soft ferrite and hard cementite lamellae explain pearlite’s intermediate mechanical properties.",
      "trap": "Do not list “pearlite” and “cementite” as peer phases; pearlite is already a two-phase microconstituent."
    },
    "id": "me-g24-28",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q28",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "austenite and ferrite",
        "cementite and austenite",
        "ferrite and cementite",
        "martensite and ferrite"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Under near-equilibrium cooling, austenite undergoes eutectoid decomposition into ferrite and cementite below the eutectoid temperature. \\gamma\\ \\longrightarrow\\ \\alpha+\\mathrm{Fe_3C}",
      "Ferrite, α, is a body-centred-cubic iron-rich phase with very low carbon solubility. It forms one set of lamellae.",
      "Cementite, Fe₃C, is iron carbide and forms the other lamellae. Together the two phases form pearlite; pearlite itself is a microconstituent rather than a single phase.",
      "Austenite is the parent phase, not one of the two products in equilibrium pearlite. Martensite is a different structure produced by quenching. Option C is correct."
    ]
  },
  {
    "number": 29,
    "page": 18,
    "prompt": "The “Earing” phenomenon in metal forming is associated with",
    "choices": [
      "deep drawing",
      "rolling",
      "extrusion",
      "forging"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-manufacturing",
    "answer": "A — deep drawing",
    "solution": {
      "given": [
        "Phenomenon: earing in metal forming."
      ],
      "find": "The process with which it is associated.",
      "principle": "Planar anisotropy causes directional differences in plastic flow and varying rim height around a deep-drawn cup.",
      "steps": [
        {
          "title": "Describe the visible defect",
          "text": "Ears are local high regions on the edge of a drawn cup, rather than surface cracks or wrinkles in the middle of a sheet."
        },
        {
          "title": "Identify its material origin",
          "text": "Rolled sheet can have in-plane directional variations in plastic properties. The material therefore draws differently at different angles to the rolling direction."
        },
        {
          "title": "Connect it to the forming operation",
          "text": "During deep drawing, material moves from a flat flange into the cup wall. Directional flow differences produce unequal wall heights around the rim."
        },
        {
          "title": "Choose and distinguish",
          "text": "Earing is observed in deep drawing, option A. Rolling may create the directional texture responsible for it, but the characteristic uneven cup rim appears during drawing."
        }
      ],
      "check": "Ears are commonly trimmed from the cup. Reducing planar anisotropy reduces this material waste.",
      "trap": "Do not select rolling merely because it may create the sheet texture that later causes earing."
    },
    "id": "me-g24-29",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q29",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "deep drawing",
        "rolling",
        "extrusion",
        "forging"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Ears are local high regions on the edge of a drawn cup, rather than surface cracks or wrinkles in the middle of a sheet.",
      "Rolled sheet can have in-plane directional variations in plastic properties. The material therefore draws differently at different angles to the rolling direction.",
      "During deep drawing, material moves from a flat flange into the cup wall. Directional flow differences produce unequal wall heights around the rim.",
      "Earing is observed in deep drawing, option A. Rolling may create the directional texture responsible for it, but the characteristic uneven cup rim appears during drawing."
    ]
  },
  {
    "number": 30,
    "page": 18,
    "prompt": "The grinding wheel used to provide the best surface finish is",
    "choices": [
      "A36L5V",
      "A54L5V",
      "A60L5V",
      "A80L5V"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "D",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-manufacturing",
    "answer": "D — A 80 L 5 V",
    "solution": {
      "given": [
        "All wheel codes share A, L, 5, V.",
        "Only the grit-size number differs: 36, 54, 60, 80."
      ],
      "find": "The wheel expected to give the finest surface finish.",
      "principle": "For otherwise identical grinding wheels, a higher grit-number denotes a finer abrasive grain size.",
      "steps": [
        {
          "title": "Decode the changing field",
          "text": "The initial A is abrasive type and L, 5, V specify other wheel characteristics. The numeral after A is the grit size designation."
        },
        {
          "title": "Order the grain sizes",
          "text": "The sequence 36→54→60→80 corresponds to increasing grit number and decreasing grain size."
        },
        {
          "title": "Relate grain size to finish",
          "text": "Finer grains take smaller individual cuts and generally leave finer scratches when other grinding conditions are equivalent. Therefore 80 is the finest listed choice."
        },
        {
          "title": "State the selection",
          "text": "A 80 L 5 V(option D)provides the best expected finish among these four otherwise identical specifications. Actual finish still depends on dressing, feeds and work material."
        }
      ],
      "check": "Only one code term changes, so it is valid to compare by grit size alone here.",
      "trap": "A larger grit number means a finer, not coarser, abrasive grain."
    },
    "id": "me-g24-30",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q30",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "A36L5V",
        "A54L5V",
        "A60L5V",
        "A80L5V"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The initial A is abrasive type and L, 5, V specify other wheel characteristics. The numeral after A is the grit size designation.",
      "The sequence 36→54→60→80 corresponds to increasing grit number and decreasing grain size.",
      "Finer grains take smaller individual cuts and generally leave finer scratches when other grinding conditions are equivalent. Therefore 80 is the finest listed choice.",
      "A 80 L 5 V(option D)provides the best expected finish among these four otherwise identical specifications. Actual finish still depends on dressing, feeds and work material."
    ]
  },
  {
    "number": 31,
    "page": 19,
    "prompt": "The allowance provided to a pattern for easy withdrawal from a sand mold is",
    "choices": [
      "finishing allowance",
      "shrinkage allowance",
      "distortion allowance",
      "shake allowance"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "D",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-manufacturing",
    "answer": "D — shake allowance (the offered, officially keyed choice)",
    "solution": {
      "given": [
        "Sand-mold pattern withdrawal.",
        "Choices do not include draft allowance."
      ],
      "find": "The offered allowance intended in the question.",
      "principle": "Rapping or shaking loosens a pattern before withdrawal but enlarges the mold cavity; shake allowance compensates for this effect.",
      "steps": [
        {
          "title": "Describe the withdrawal operation",
          "text": "A sand-mold pattern is often lightly rapped or shaken to break adhesion and loosen it before lifting. This assists withdrawal from the cavity."
        },
        {
          "title": "Relate it to the named allowance",
          "text": "Shaking tends to enlarge the cavity, so the pattern may receive a negative shake or rapping allowance to compensate. The officially keyed offered term is D."
        },
        {
          "title": "Distinguish the other offered allowances",
          "text": "Finishing allowance provides machining stock; shrinkage allowance compensates contraction; distortion allowance counteracts warping. None is the rapping-related withdrawal effect."
        },
        {
          "title": "Explain the terminology caveat",
          "text": "Draft is the standard taper used to simplify geometric withdrawal, but“draft allowance”is not among these options. Do not teach shake allowance as a type of draft angle; they are different design provisions."
        }
      ],
      "check": "The final official key is D, and the explanation retains the distinction between draft and rapping rather than conflating them.",
      "trap": "The loose wording can recall the draft angle; noticing which concept is actually offered prevents a terminology error."
    },
    "id": "me-g24-31",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q31",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "finishing allowance",
        "shrinkage allowance",
        "distortion allowance",
        "shake allowance"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A sand-mold pattern is often lightly rapped or shaken to break adhesion and loosen it before lifting. This assists withdrawal from the cavity.",
      "Shaking tends to enlarge the cavity, so the pattern may receive a negative shake or rapping allowance to compensate. The officially keyed offered term is D.",
      "Finishing allowance provides machining stock; shrinkage allowance compensates contraction; distortion allowance counteracts warping. None is the rapping-related withdrawal effect.",
      "Draft is the standard taper used to simplify geometric withdrawal, but“draft allowance”is not among these options. Do not teach shake allowance as a type of draft angle; they are different design provisions."
    ]
  },
  {
    "number": 32,
    "page": 19,
    "prompt": "The most suitable electrode material used for joining low alloy steels using Gas Metal Arc Welding (GMAW) process is",
    "choices": [
      "copper",
      "cadmium",
      "low alloy steel",
      "tungsten"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "C",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-manufacturing",
    "answer": "C — low alloy steel",
    "solution": {
      "given": [
        "Work material: low-alloy steel.",
        "Process: Gas Metal Arc Welding(GMAW)."
      ],
      "find": "The suitable electrode material.",
      "principle": "GMAW uses a continuously fed consumable wire electrode whose composition must be suitable for the weld deposit.",
      "steps": [
        {
          "title": "Identify the electrode role",
          "text": "In GMAW, the wire both conducts current and melts into supply filler metal. Its material therefore becomes part of the weld."
        },
        {
          "title": "Match the work and filler metallurgy",
          "text": "Low-alloy steel wire of a suitable grade provides compatible weld metal and the intended mechanical properties for joining low-alloy steel."
        },
        {
          "title": "Reject non-consumable tungsten",
          "text": "Tungsten is characteristic of GTAW/TIG, where the electrode is intended not to be the ordinary consumable filler. GMAW is a different process."
        },
        {
          "title": "Reject the remaining metals",
          "text": "Copper and cadmium are not the appropriate general filler electrodes for these low-alloy steel joints; choose C."
        }
      ],
      "check": "The process classification and the filler metallurgy both point to the low-alloy steel wire.",
      "trap": "Do not choose an electrode material from another arc process merely because it is refractory or conductive."
    },
    "id": "me-g24-32",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q32",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "copper",
        "cadmium",
        "low alloy steel",
        "tungsten"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "In GMAW, the wire both conducts current and melts into supply filler metal. Its material therefore becomes part of the weld.",
      "Low-alloy steel wire of a suitable grade provides compatible weld metal and the intended mechanical properties for joining low-alloy steel.",
      "Tungsten is characteristic of GTAW/TIG, where the electrode is intended not to be the ordinary consumable filler. GMAW is a different process.",
      "Copper and cadmium are not the appropriate general filler electrodes for these low-alloy steel joints; choose C."
    ]
  },
  {
    "number": 33,
    "page": 20,
    "prompt": "The preparatory functions in Computer Numerical Controlled (CNC) machine programing are denoted by the alphabet",
    "choices": [
      "G",
      "M",
      "P",
      "O"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-manufacturing",
    "answer": "A — G",
    "solution": {
      "given": [
        "CNC preparatory functions."
      ],
      "find": "The letter identifying them.",
      "principle": "G-codes prepare or tell the controller which type of motion or coordinate operation to execute.",
      "steps": [
        {
          "title": "Identify the function class",
          "text": "Preparatory functions establish motion modes, interpolation, coordinates and related machine-tool operation modes."
        },
        {
          "title": "Recall a concrete example",
          "text": "G00 denotes rapid positioning and G01 denotes linear interpolation under standard common G-code conventions. These are preparatory commands."
        },
        {
          "title": "Distinguish M-codes",
          "text": "M-codes are usually miscellaneous or auxiliary functions, such as spindle or coolant commands, not the class asked for."
        },
        {
          "title": "Distinguish the remaining letters",
          "text": "P and O serve other addressing or program roles, depending on the controller. The generic letter for preparatory functions is G, option A."
        }
      ],
      "check": "G00 and G01 are examples whose letter directly confirms the answer.",
      "trap": "Specific controller dialects vary, but here the question asks the established function class rather than a special controller variant."
    },
    "id": "me-g24-33",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q33",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "G",
        "M",
        "P",
        "O"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Preparatory functions establish motion modes, interpolation, coordinates and related machine-tool operation modes.",
      "G00 denotes rapid positioning and G01 denotes linear interpolation under standard common G-code conventions. These are preparatory commands.",
      "M-codes are usually miscellaneous or auxiliary functions, such as spindle or coolant commands, not the class asked for.",
      "P and O serve other addressing or program roles, depending on the controller. The generic letter for preparatory functions is G, option A."
    ]
  },
  {
    "number": 34,
    "page": 20,
    "prompt": "Six jobs U,V,W,X,Y,Z arrive at time zero and must pass through workstation 1 followed by workstation 2. Processing times in minutes are: U=(5,4), V=(7,6), W=(3,6), X=(4,8), Y=(6,5), Z=(8,7). Which sequence minimizes the total makespan?",
    "choices": [
      "W-X-Z-V-Y-U",
      "W-X-V-Z-Y-U",
      "W-U-Z-V-Y-X",
      "U-Y-V-Z-X-W"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "MTA",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "officialStatus": "Marks to all candidates in the official final key.",
    "topic": "me-or",
    "answer": "Marks to all — both A and B attain the same minimum makespan",
    "solution": {
      "given": [
        "Workstation 1 times: U 5, V 7, W 3, X 4, Y 6, Z 8 min.",
        "Workstation 2 times: U 4, V 6, W 6, X 8, Y 5, Z 7 min."
      ],
      "find": "A sequence minimizing the two-machine flow-shop makespan.",
      "principle": "Johnson’s rule identifies optimal orders, but ties and additional optimal permutations can prevent a unique MCQ answer.",
      "steps": [
        {
          "title": "Apply the two-machine scheduling rule",
          "text": "Johnson’s rule places jobs with small first-machine times early and jobs with small second-machine times late. W and X go early; U and Y go late. A useful lower bound is the earliest second-machine start3min plus all its processing times36 min, namely39 min."
        },
        {
          "title": "Evaluate sequence A",
          "text": "Start the first machine immediately and start the second only when both the job and machine are available. For W-X-Z-V-Y-U, the first-machine completion times are 3, 7, 15, 22, 28, 33; the second-machine completion times are 9, 17, 24, 30, 35, 39.",
          "equation": "C_{\\max,A}=39\\ \\mathrm{min}"
        },
        {
          "title": "Evaluate sequence B",
          "text": "For W-X-V-Z-Y-U, the first-machine completion times are 3, 7, 14, 22, 28, 33; the second-machine completion times are 9, 17, 23, 30, 35, 39. It also completes in 39 min.",
          "equation": "C_{\\max,B}=39\\ \\mathrm{min}"
        },
        {
          "title": "State the official resolution",
          "text": "Both A and B minimize makespan among the offered options, so a single-answer MCQ cannot uniquely choose one. The final official key awards marks to all(Q 34 MTA)."
        }
      ],
      "check": "The identical 39 min finish is verified by explicit machine availability timelines, not just by symbolic job ordering.",
      "trap": "An optimal rule can admit multiple optimal permutations; do not force one option when theMCQ contains more than one optimal order."
    },
    "id": "me-g24-34",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q34",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "W-X-Z-V-Y-U",
        "W-X-V-Z-Y-U",
        "W-U-Z-V-Y-X",
        "U-Y-V-Z-X-W"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Johnson’s rule places jobs with small first-machine times early and jobs with small second-machine times late. W and X go early; U and Y go late. A useful lower bound is the earliest second-machine start3min plus all its processing times36 min, namely39 min.",
      "Start the first machine immediately and start the second only when both the job and machine are available. For W-X-Z-V-Y-U, the first-machine completion times are 3, 7, 15, 22, 28, 33; the second-machine completion times are 9, 17, 24, 30, 35, 39. C_{\\max,A}=39\\ \\mathrm{min}",
      "For W-X-V-Z-Y-U, the first-machine completion times are 3, 7, 14, 22, 28, 33; the second-machine completion times are 9, 17, 23, 30, 35, 39. It also completes in 39 min. C_{\\max,B}=39\\ \\mathrm{min}",
      "Both A and B minimize makespan among the offered options, so a single-answer MCQ cannot uniquely choose one. The final official key awards marks to all(Q 34 MTA)."
    ]
  },
  {
    "number": 35,
    "page": 21,
    "prompt": "A queueing system has one single server workstation that admits an infinitely long queue. The rate of arrival of jobs to the queueing system follows the Poisson distribution with a mean of 5 jobs/hour. The service time of the server is exponentially distributed with a mean of 6 minutes. In steady state operation of the queueing system, the probability that the server is not busy at any point in time is",
    "choices": [
      "0.20",
      "0.17",
      "0.50",
      "0.83"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "C",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-or",
    "answer": "C — 0.50",
    "solution": {
      "given": [
        "Poisson arrival rateλ=5 jobs/hour.",
        "Exponential mean service time 6 min/job."
      ],
      "find": "Steady-state probability the server is idle.",
      "principle": "For a stable M/M/1 queue, utilization is arrival rate divided by service rate. The idle probability equals one minus utilization.",
      "steps": [
        {
          "title": "Convert service time to service rate",
          "text": "Six minutes per job is 0.1 hour per job, so a server serving continuously completes 10 jobs per hour.",
          "equation": "\\mu=\\frac{60}{6}=10\\ \\mathrm{jobs/hour}"
        },
        {
          "title": "Check stability",
          "text": "Arrival rate 5 is lower than service rate 10, so the steady-state distribution exists.",
          "equation": "\\rho=\\lambda/\\mu=5/10=0.5<1"
        },
        {
          "title": "Find the idle probability",
          "text": "With a single work-conserving server, the server is idle exactly when the system is empty.",
          "equation": "P_0=1-\\rho=1-0.5=0.5"
        },
        {
          "title": "Choose the option",
          "text": "The probability is 0.50, option C. This is a probability, not a waiting time or average number of jobs."
        }
      ],
      "check": "Busy and idle probabilities 0.5 and 0.5 sum to one.",
      "trap": "The mean service time 6 minutes is not a service rate of 6 jobs/hour."
    },
    "id": "me-g24-35",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q35",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "0.20",
        "0.17",
        "0.50",
        "0.83"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Six minutes per job is 0.1 hour per job, so a server serving continuously completes 10 jobs per hour. \\mu=\\frac{60}{6}=10\\ \\mathrm{jobs/hour}",
      "Arrival rate 5 is lower than service rate 10, so the steady-state distribution exists. \\rho=\\lambda/\\mu=5/10=0.5<1",
      "With a single work-conserving server, the server is idle exactly when the system is empty. P_0=1-\\rho=1-0.5=0.5",
      "The probability is 0.50, option C. This is a probability, not a waiting time or average number of jobs."
    ]
  },
  {
    "number": 36,
    "page": 22,
    "prompt": "The matrix \\(\\begin{bmatrix}1&a\\\\8&3\\end{bmatrix}\\), with \\(a>0\\), has a negative eigenvalue if \\(a\\) is greater than",
    "choices": [
      "\\(3/8\\)",
      "\\(1/8\\)",
      "\\(1/4\\)",
      "\\(1/5\\)"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-math",
    "answer": "A — \\(a>3/8\\)",
    "solution": {
      "given": [
        "\\(A=\\begin{bmatrix}1&a\\\\8&3\\end{bmatrix}\\), with \\(a>0\\)."
      ],
      "find": "The threshold for one negative eigenvalue.",
      "principle": "The trace is the sum of eigenvalues and the determinant is their product; here the eigenvalues are real.",
      "steps": [
        {
          "title": "Find trace and determinant",
          "text": "The trace is fixed and positive, while the determinant depends linearly on a.",
          "equation": "\\operatorname{tr}A=4,\\qquad\\det A=3-8a"
        },
        {
          "title": "Verify that real eigenvalues apply",
          "text": "The characteristic discriminant is positive for a>0, so sign arguments for two real eigenvalues are valid.",
          "equation": "\\lambda^2-4\\lambda+(3-8a)=0,\\quad\\Delta=4+32a>0"
        },
        {
          "title": "Require a negative product",
          "text": "Two real eigenvalues with positive sum can include a negative one only if their product is negative. If both were negative their sum would be negative.",
          "equation": "3-8a<0"
        },
        {
          "title": "Solve the inequality",
          "text": "Rearranging gives a>3/8, option A. At equality, one eigenvalue is zero rather than negative.",
          "equation": "a>\\frac38"
        }
      ],
      "check": "At a=3/8 the eigenvalues are 0 and 4; increasing a pushes the smaller root below zero.",
      "trap": "A zero determinant gives a zero eigenvalue, so the requested negative-eigenvalue condition is a strict inequality."
    },
    "id": "me-g24-36",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q36",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(3/8\\)",
        "\\(1/8\\)",
        "\\(1/4\\)",
        "\\(1/5\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The trace is fixed and positive, while the determinant depends linearly on a. \\operatorname{tr}A=4,\\qquad\\det A=3-8a",
      "The characteristic discriminant is positive for a>0, so sign arguments for two real eigenvalues are valid. \\lambda^2-4\\lambda+(3-8a)=0,\\quad\\Delta=4+32a>0",
      "Two real eigenvalues with positive sum can include a negative one only if their product is negative. If both were negative their sum would be negative. 3-8a<0",
      "Rearranging gives a>3/8, option A. At equality, one eigenvalue is zero rather than negative. a>\\frac38"
    ]
  },
  {
    "number": 37,
    "page": 23,
    "prompt": "In the shown pipe network, all pipes have the same cross-section and friction factor. WJ, JN and JS each have length \\(L\\), while JE has length \\(10L\\). Pressures at N,E,S are equal; flow through WJ is \\(Q\\). Flow is steady and incompressible; entrance and junction losses are negligible. Consider: I. Flow through JE is \\(Q/21\\). II. The pressure difference J–N equals J–E. Which is correct?",
    "choices": [
      "I true, II false",
      "I false, II true",
      "Both true",
      "Both false"
    ],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-37-diagram-1.svg",
        "alt": "Pipe network with equal-length WJ, JN, JS branches and a 10L JE branch"
      }
    ],
    "type": "MCQ",
    "key": "B",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-fluids",
    "answer": "B — I is false, II is true",
    "solution": {
      "given": [
        "JN and JS have length L; JE has length 10 L.",
        "All areas and friction factors are equal; pN=pE=pS.",
        "Inflow at J is Q."
      ],
      "find": "The branch flow and pressure-drop statements.",
      "principle": "Darcy–Weisbach pressure loss scales as length times flow-rate squared when friction factor and cross-section are fixed.",
      "steps": [
        {
          "title": "Use equal outlet pressures",
          "text": "All three outlet branches begin at the same junction pressure pJ and end at the same prescribed pressure. Their pressure drops are therefore identical, proving statement II.",
          "equation": "\\Delta p_{JN}=\\Delta p_{JE}=\\Delta p_{JS}"
        },
        {
          "title": "Relate branch flows to lengths",
          "text": "Call each short-branch flow q and the long-branch flow qE. Equality of losses gives Lq²=10 LqE².",
          "equation": "q=\\sqrt{10}\\,q_E"
        },
        {
          "title": "Apply junction continuity",
          "text": "The incoming Q divides into the two short branches and the long branch.",
          "equation": "Q=2q+q_E=(2\\sqrt{10}+1)q_E"
        },
        {
          "title": "Test statement I",
          "text": "The resulting long-branch flow is Q/(1+2√10), not Q/21. Thus I is false and II true: B.",
          "equation": "q_E=\\frac{Q}{1+2\\sqrt{10}}\\approx0.1365Q"
        }
      ],
      "check": "The longer branch carries less flow but its pressure drop equals that in the shorter outlet branches.",
      "trap": "Q/21 would result from a linear length-flow model; the stated common friction-factor model uses the squared velocity or flow rate."
    },
    "id": "me-g24-37",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q37",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "I true, II false",
        "I false, II true",
        "Both true",
        "Both false"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "All three outlet branches begin at the same junction pressure pJ and end at the same prescribed pressure. Their pressure drops are therefore identical, proving statement II. \\Delta p_{JN}=\\Delta p_{JE}=\\Delta p_{JS}",
      "Call each short-branch flow q and the long-branch flow qE. Equality of losses gives Lq²=10 LqE². q=\\sqrt{10}\\,q_E",
      "The incoming Q divides into the two short branches and the long branch. Q=2q+q_E=(2\\sqrt{10}+1)q_E",
      "The resulting long-branch flow is Q/(1+2√10), not Q/21. Thus I is false and II true: B. q_E=\\frac{Q}{1+2\\sqrt{10}}\\approx0.1365Q"
    ]
  },
  {
    "number": 38,
    "page": 24,
    "prompt": "A company orders gears in conditions identical to those considered in the economic order quantity (EOQ) model in inventory control. The annual demand is 8000 gears, the cost per order is 300 rupees, and the holding cost is 12 rupees per month per gear. The company uses an order size that is 25% more than the optimal order quantity determined by the EOQ model. The percentage change in the total cost of ordering and holding inventory from that associated with the optimal order quantity is",
    "choices": [
      "2.5",
      "5",
      "0",
      "12.5"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-industrial",
    "answer": "A — 2.5% increase",
    "solution": {
      "given": [
        "Annual demand D=8000; order cost S=300 rupees/order.",
        "Holding cost 12 rupees/(gear·month).",
        "Actual order size Q=1.25 Q*."
      ],
      "find": "Percentage change in combined ordering and holding cost.",
      "principle": "At EOQ the annual ordering and holding costs are equal; their normalized sum has a simple ratio form.",
      "steps": [
        {
          "title": "Write annual relevant cost",
          "text": "Convert holding cost to H=12×12=144 rupees/(gear·year). The relevant cost excludes a fixed purchase-cost term.",
          "equation": "C(Q)=\\frac{DS}{Q}+\\frac{HQ}{2}"
        },
        {
          "title": "Use the EOQ equality",
          "text": "At Q*, DS/Q*=HQ*/2. Call either optimal component K, so the optimal total is 2 K.",
          "equation": "Q^*=\\sqrt{\\frac{2DS}{H}},\\qquad C(Q^*)=2K"
        },
        {
          "title": "Evaluate the enlarged order size",
          "text": "At Q=1.25 Q*, ordering cost becomes K/1.25 and holding cost 1.25 K.",
          "equation": "\\frac{C(1.25Q^*)}{C(Q^*)}=\\frac{1/1.25+1.25}{2}=1.025"
        },
        {
          "title": "Convert the ratio to percentage change",
          "text": "The total relevant cost rises by 0.025 of the optimum, or 2.5%, giving A.",
          "equation": "\\%\\Delta C=(1.025-1)100=2.5\\%"
        }
      ],
      "check": "Near its minimum the EOQ cost curve is relatively flat; a 25% lot-size error causes only a 2.5% relevant-cost increase.",
      "trap": "The question asks ordering plus holding cost, not total expenditure including an unchanging annual purchase cost."
    },
    "id": "me-g24-38",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q38",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "2.5",
        "5",
        "0",
        "12.5"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Convert holding cost to H=12×12=144 rupees/(gear·year). The relevant cost excludes a fixed purchase-cost term. C(Q)=\\frac{DS}{Q}+\\frac{HQ}{2}",
      "At Q*, DS/Q*=HQ*/2. Call either optimal component K, so the optimal total is 2 K. Q^*=\\sqrt{\\frac{2DS}{H}},\\qquad C(Q^*)=2K",
      "At Q=1.25 Q*, ordering cost becomes K/1.25 and holding cost 1.25 K. \\frac{C(1.25Q^*)}{C(Q^*)}=\\frac{1/1.25+1.25}{2}=1.025",
      "The total relevant cost rises by 0.025 of the optimum, or 2.5%, giving A. \\%\\Delta C=(1.025-1)100=2.5\\%"
    ]
  },
  {
    "number": 39,
    "page": 24,
    "prompt": "At a current basic feasible solution, a linear program has the dictionary \\[\\min z=-x_1-2x_2,\\quad x_3=2+2x_1-x_2,\\quad x_4=7+x_1-2x_2,\\quad x_5=3-x_1,\\quad x_i\\ge0.\\] The objective is expressed in the non-basic variables. If simplex moves to the adjacent basic feasible solution that best improves the objective, which is the new objective dictionary?",
    "choices": [
      "\\(z=-4-5x_1+2x_3\\)",
      "\\(z=-3+x_5-2x_2\\)",
      "\\(z=-4-5x_1+2x_4\\)",
      "\\(z=-6-5x_1+2x_3\\)"
    ],
    "diagrams": [],
    "type": "MCQ",
    "key": "A",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-or",
    "answer": "A — \\(z=-4-5x_1+2x_3\\)",
    "solution": {
      "given": [
        "Current non-basic variables: \\(x_1=x_2=0\\).",
        "\\(x_3=2+2 x_1-x_2,\\ x_4=7+x_1-2 x_2,\\ x_5=3-x_1\\).",
        "\\(z=-x_1-2 x_2\\)."
      ],
      "find": "The objective dictionary at the best adjacent basic feasible solution.",
      "principle": "Compare the objective improvements from increasing each eligible non-basic variable until a basic variable reaches zero.",
      "steps": [
        {
          "title": "Test the x₁ edge",
          "text": "Hold x₂=0. Then x₅=3−x₁ limits x₁ to 3, while x₃ and x₄ increase. This edge ends with z=−3.",
          "equation": "x_1\\le3\\quad\\Rightarrow\\quad z_{\\rm edge1}=-3"
        },
        {
          "title": "Test the x₂ edge",
          "text": "Hold x₁=0. Non-negativity gives x₂≤2 from x₃ and x₂≤3.5 from x₄. Thus x₃ leaves the basis at x₂=2 and z=−4, a greater improvement.",
          "equation": "x_2\\le\\min(2,7/2)=2"
        },
        {
          "title": "Pivot the leaving equation",
          "text": "Solve the x₃ equation for the entering variable x₂, retaining x₁ and x₃ as the new non-basic variables.",
          "equation": "x_2=2+2x_1-x_3"
        },
        {
          "title": "Substitute into the objective",
          "text": "Replace x₂ in z=−x₁−2 x₂ and collect terms.",
          "equation": "z=-x_1-2(2+2x_1-x_3)=-4-5x_1+2x_3"
        }
      ],
      "check": "At the new basis x₁=x₃=0, the objective is −4, exactly the selected edge endpoint.",
      "trap": "A larger-magnitude reduced cost suggests an entering variable, but feasibility and edge length must also be checked to identify the best adjacent improvement."
    },
    "id": "me-g24-39",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q39",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(z=-4-5x_1+2x_3\\)",
        "\\(z=-3+x_5-2x_2\\)",
        "\\(z=-4-5x_1+2x_4\\)",
        "\\(z=-6-5x_1+2x_3\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Hold x₂=0. Then x₅=3−x₁ limits x₁ to 3, while x₃ and x₄ increase. This edge ends with z=−3. x_1\\le3\\quad\\Rightarrow\\quad z_{\\rm edge1}=-3",
      "Hold x₁=0. Non-negativity gives x₂≤2 from x₃ and x₂≤3.5 from x₄. Thus x₃ leaves the basis at x₂=2 and z=−4, a greater improvement. x_2\\le\\min(2,7/2)=2",
      "Solve the x₃ equation for the entering variable x₂, retaining x₁ and x₃ as the new non-basic variables. x_2=2+2x_1-x_3",
      "Replace x₂ in z=−x₁−2 x₂ and collect terms. z=-x_1-2(2+2x_1-x_3)=-4-5x_1+2x_3"
    ]
  },
  {
    "number": 40,
    "page": 25,
    "prompt": "Steady, compressible flow of air takes place through an adiabatic converging- diverging nozzle, as shown in the figure. For a particular value of pressure difference across the nozzle, a stationary normal shock wave forms in the diverging section of the nozzle. If 𝐸 and 𝐹 denote the flow conditions just upstream and downstream of the normal shock, respectively, which of the following statement(s) is/are TRUE?",
    "choices": [
      "Static pressure at 𝐸 is lower than the static pressure at 𝐹",
      "Density at 𝐸 is lower than the density at 𝐹",
      "Mach number at 𝐸 is lower than the Mach number at 𝐹",
      "Specific entropy at 𝐸 is lower than the specific entropy at 𝐹"
    ],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-40-diagram-1.svg",
        "alt": "Normal shock in the diverging part of an adiabatic converging-diverging nozzle, E before and F after the shock"
      }
    ],
    "type": "MSQ",
    "key": "ABD",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-fluids",
    "answer": "A, B and D",
    "solution": {
      "given": [
        "Steady air flow through an adiabatic nozzle.",
        "A stationary normal shock lies between upstream E and downstream F."
      ],
      "find": "The true changes across the normal shock.",
      "principle": "A normal shock irreversibly changes supersonic flow into subsonic flow while conserving stagnation enthalpy.",
      "steps": [
        {
          "title": "Identify the Mach-number transition",
          "text": "Immediately before a normal shock the flow is supersonic, and immediately after it is subsonic. Thus Mach number decreases, making statement C false.",
          "equation": "M_E>1,\\qquad M_F<1"
        },
        {
          "title": "Use the pressure and density jumps",
          "text": "Compression through the shock raises both static pressure and density. Therefore pE<pF andρE<ρF, proving A and B.",
          "equation": "\\frac{p_F}{p_E}>1,\\qquad\\frac{\\rho_F}{\\rho_E}>1"
        },
        {
          "title": "Apply the second law",
          "text": "Although the shock is adiabatic, it is irreversible, so specific entropy rises. Hence sE<sF and D is true.",
          "equation": "s_F-s_E>0"
        },
        {
          "title": "Select all true options",
          "text": "A, B, D are true; C reverses the Mach-number trend. An MSQ requires all three true letters without the false one."
        }
      ],
      "check": "For the usual ideal-gas model, stagnation temperature stays constant but stagnation pressure decreases; static pressure is a different quantity.",
      "trap": "Adiabatic does not mean isentropic: the shock generates entropy even without heat transfer."
    },
    "id": "me-g24-40",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q40",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MSQ",
      "choices": [
        "Static pressure at 𝐸 is lower than the static pressure at 𝐹",
        "Density at 𝐸 is lower than the density at 𝐹",
        "Mach number at 𝐸 is lower than the Mach number at 𝐹",
        "Specific entropy at 𝐸 is lower than the specific entropy at 𝐹"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Immediately before a normal shock the flow is supersonic, and immediately after it is subsonic. Thus Mach number decreases, making statement C false. M_E>1,\\qquad M_F<1",
      "Compression through the shock raises both static pressure and density. Therefore pE<pF andρE<ρF, proving A and B. \\frac{p_F}{p_E}>1,\\qquad\\frac{\\rho_F}{\\rho_E}>1",
      "Although the shock is adiabatic, it is irreversible, so specific entropy rises. Hence sE<sF and D is true. s_F-s_E>0",
      "A, B, D are true; C reverses the Mach-number trend. An MSQ requires all three true letters without the false one."
    ]
  },
  {
    "number": 41,
    "page": 26,
    "prompt": "Which of the following beams are statically indeterminate?",
    "choices": [
      "Pin and roller with right overhang",
      "Pin and roller with right overhang and end couple",
      "Pin and two rollers",
      "Fixed left end and roller at right"
    ],
    "diagrams": [],
    "type": "MSQ",
    "key": "CD",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-strength",
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g24-41-choice-1.svg",
        "alt": "Pin and one roller with overhang"
      },
      {
        "src": "./native-figures/me-g24-41-choice-2.svg",
        "alt": "Pin and one roller with an applied couple"
      },
      {
        "src": "./native-figures/me-g24-41-choice-3.svg",
        "alt": "Pin and two roller supports"
      },
      {
        "src": "./native-figures/me-g24-41-choice-4.svg",
        "alt": "Propped cantilever with an applied couple"
      }
    ],
    "answer": "C and D",
    "solution": {
      "given": [
        "All shown beams are planar.",
        "Supports shown are pins, rollers or a fixed end."
      ],
      "find": "Which configurations require compatibility in addition to equilibrium.",
      "principle": "A single planar beam has three independent rigid-body equilibrium equations; excess external reaction components create static indeterminacy.",
      "steps": [
        {
          "title": "Count reactions for A",
          "text": "Its pin contributes two reaction components and its roller one. Three unknown reactions match the three equilibrium equations, so the overhang does not itself create indeterminacy.",
          "equation": "r_A=2+1=3"
        },
        {
          "title": "Count reactions for B",
          "text": "This also has one pin and one roller. The applied end couple is a known load, not an additional support reaction. B remains statically determinate.",
          "equation": "r_B=2+1=3"
        },
        {
          "title": "Count reactions for C",
          "text": "The pin contributes two components and each of the two rollers one, giving four unknowns. One redundant reaction needs a deformation-compatibility equation.",
          "equation": "r_C=2+1+1=4"
        },
        {
          "title": "Count reactions for D",
          "text": "A fixed end provides horizontal, vertical and moment reactions; the right roller adds another. This propped cantilever is also indeterminate to degree one. Select C and D.",
          "equation": "r_D=3+1=4"
        }
      ],
      "check": "Both selected beams have one more reaction unknown than independent global equilibrium equations.",
      "trap": "An applied moment or force is not a reaction unknown; only support constraints are counted here."
    },
    "id": "me-g24-41",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q41",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "MSQ",
      "choices": [
        "Pin and roller with right overhang",
        "Pin and roller with right overhang and end couple",
        "Pin and two rollers",
        "Fixed left end and roller at right"
      ]
    },
    "steps": [
      "Its pin contributes two reaction components and its roller one. Three unknown reactions match the three equilibrium equations, so the overhang does not itself create indeterminacy. r_A=2+1=3",
      "This also has one pin and one roller. The applied end couple is a known load, not an additional support reaction. B remains statically determinate. r_B=2+1=3",
      "The pin contributes two components and each of the two rollers one, giving four unknowns. One redundant reaction needs a deformation-compatibility equation. r_C=2+1+1=4",
      "A fixed end provides horizontal, vertical and moment reactions; the right roller adds another. This propped cantilever is also indeterminate to degree one. Select C and D. r_D=3+1=4"
    ]
  },
  {
    "number": 42,
    "page": 26,
    "prompt": "If \\[\\int_{3}^{4}\\int_{1}^{2}\\frac{dy\\,dx}{(x+y)^2}=\\ln(a/24),\\] find the integer \\(a\\).",
    "choices": [],
    "diagrams": [],
    "type": "NAT",
    "key": "25:25",
    "unit": "",
    "places": 0,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-math",
    "answer": "25",
    "solution": {
      "given": [
        "\\(I=\\int_3^4\\int_1^2(x+y)^{-2}\\,dy\\,dx\\)",
        "\\(I=\\ln(a/24)\\)"
      ],
      "find": "The integer a.",
      "principle": "Integrate with respect to the inner variable first, preserving each definite limit.",
      "steps": [
        {
          "title": "Integrate over y",
          "text": "For fixed x, the antiderivative of(x+y)^(−2) with respect to y is −1/(x+y). Evaluate at 2 and 1.",
          "equation": "\\int_1^2\\frac{dy}{(x+y)^2}=\\frac1{x+1}-\\frac1{x+2}"
        },
        {
          "title": "Integrate over x",
          "text": "The outer antiderivative is a difference of logarithms.",
          "equation": "I=[\\ln(x+1)-\\ln(x+2)]_3^4"
        },
        {
          "title": "Combine the endpoint ratios",
          "text": "At x=4 the ratio is 5/6, and at x=3 it is 4/5. Subtracting logarithms divides the ratios.",
          "equation": "I=\\ln\\frac56-\\ln\\frac45=\\ln\\frac{25}{24}"
        },
        {
          "title": "Match the prescribed form",
          "text": "Since ln(a/24)=ln(25/24) and the logarithm is one-to-one on positive arguments, a=25.",
          "equation": "a=25"
        }
      ],
      "check": "The integral is positive because the integrand is positive; ln(25/24)>0 agrees.",
      "trap": "Swapping the endpoint ratios would produce a negative result and violate positivity."
    },
    "id": "me-g24-42",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q42",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "For fixed x, the antiderivative of(x+y)^(−2) with respect to y is −1/(x+y). Evaluate at 2 and 1. \\int_1^2\\frac{dy}{(x+y)^2}=\\frac1{x+1}-\\frac1{x+2}",
      "The outer antiderivative is a difference of logarithms. I=[\\ln(x+1)-\\ln(x+2)]_3^4",
      "At x=4 the ratio is 5/6, and at x=3 it is 4/5. Subtracting logarithms divides the ratios. I=\\ln\\frac56-\\ln\\frac45=\\ln\\frac{25}{24}",
      "Since ln(a/24)=ln(25/24) and the logarithm is one-to-one on positive arguments, a=25. a=25"
    ]
  },
  {
    "number": 43,
    "page": 26,
    "prompt": "If \\(x(t)\\) satisfies \\[t\\frac{dx}{dt}+(t-x)=0,\\qquad x(1)=0,\\] find \\(x(2)\\), rounded to 2 decimal places.",
    "choices": [],
    "diagrams": [],
    "type": "NAT",
    "key": "-1.40:-1.38",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-math",
    "answer": "\\(-1.39\\)",
    "solution": {
      "given": [
        "\\(t x\\prime+t-x=0\\)",
        "\\(x(1)=0\\)"
      ],
      "find": "The value of x at t=2.",
      "principle": "This is a first-order linear differential equation with integrating factor 1/t for positive t.",
      "steps": [
        {
          "title": "Put the equation in linear form",
          "text": "Divide by positive t. Keep the constant term on the right.",
          "equation": "\\frac{dx}{dt}-\\frac{x}{t}=-1"
        },
        {
          "title": "Find and apply the integrating factor",
          "text": "The factor is exp(∫−1/t dt)=1/t. Multiplying turns the left side into the derivative of x/t.",
          "equation": "\\frac{d}{dt}\\left(\\frac{x}{t}\\right)=-\\frac1t"
        },
        {
          "title": "Integrate and impose the initial condition",
          "text": "Integration gives x/t=−ln t+C. At t=1, x=0, so C=0.",
          "equation": "x(t)=-t\\ln t"
        },
        {
          "title": "Evaluate and round",
          "text": "Set t=2, use the natural logarithm, and round to two decimal places.",
          "equation": "x(2)=-2\\ln2\\approx-1.386294\\ \\Rightarrow\\ -1.39"
        }
      ],
      "check": "Differentiation gives x′=−ln t−1, and substitution makes t x′+t−x identically zero.",
      "trap": "The equation contains x/t, so treating it as x′+x=−t would solve a different ODE."
    },
    "id": "me-g24-43",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q43",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Divide by positive t. Keep the constant term on the right. \\frac{dx}{dt}-\\frac{x}{t}=-1",
      "The factor is exp(∫−1/t dt)=1/t. Multiplying turns the left side into the derivative of x/t. \\frac{d}{dt}\\left(\\frac{x}{t}\\right)=-\\frac1t",
      "Integration gives x/t=−ln t+C. At t=1, x=0, so C=0. x(t)=-t\\ln t",
      "Set t=2, use the natural logarithm, and round to two decimal places. x(2)=-2\\ln2\\approx-1.386294\\ \\Rightarrow\\ -1.39"
    ]
  },
  {
    "number": 44,
    "page": 27,
    "prompt": "Let \\(X\\) be uniform on \\([0,1]\\), so its density is \\(f(x)=1\\) on that interval and zero otherwise. Let \\(Y=\\ln(X+1)\\). Find \\(E[Y]\\), rounded to 2 decimal places.",
    "choices": [],
    "diagrams": [],
    "type": "NAT",
    "key": "0.38:0.39",
    "unit": "",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-math",
    "answer": "0.39",
    "solution": {
      "given": [
        "\\(X\\sim U(0,1)\\)",
        "\\(Y=\\ln(1+X)\\)"
      ],
      "find": "The expected transformed variable.",
      "principle": "The law of the unconscious statistician integrates the transformation against the original density.",
      "steps": [
        {
          "title": "Write the expectation integral",
          "text": "Because fX=1 on[0, 1], no density transformation is needed to compute the mean of ln(1+X).",
          "equation": "E[Y]=\\int_0^1\\ln(1+x)\\,dx"
        },
        {
          "title": "Find an antiderivative",
          "text": "Let u=1+x and integrate ln u by parts.",
          "equation": "\\int\\ln(1+x)\\,dx=(1+x)\\ln(1+x)-(1+x)"
        },
        {
          "title": "Evaluate the limits",
          "text": "At x=1 the expression is 2 ln 2−2; at x=0 it is −1. Their difference is 2 ln 2−1.",
          "equation": "E[Y]=2\\ln2-1\\approx0.386294"
        },
        {
          "title": "Round the result",
          "text": "To two decimal places the expectation is 0.39, within the official accepted interval 0.38–0.39."
        }
      ],
      "check": "Since 0≤Y≤ln 2≈0.693, its mean 0.386 lies inside the possible range.",
      "trap": "E[ln(1+X)] is not ln(1+E[X]); nonlinear transformations generally cannot be moved outside an expectation."
    },
    "id": "me-g24-44",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q44",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Because fX=1 on[0, 1], no density transformation is needed to compute the mean of ln(1+X). E[Y]=\\int_0^1\\ln(1+x)\\,dx",
      "Let u=1+x and integrate ln u by parts. \\int\\ln(1+x)\\,dx=(1+x)\\ln(1+x)-(1+x)",
      "At x=1 the expression is 2 ln 2−2; at x=0 it is −1. Their difference is 2 ln 2−1. E[Y]=2\\ln2-1\\approx0.386294",
      "To two decimal places the expectation is 0.39, within the official accepted interval 0.38–0.39."
    ]
  },
  {
    "number": 45,
    "page": 27,
    "prompt": "An air-standard regenerative Brayton cycle has adiabatic compressor and turbine. Air enters the compressor at 100 kPa, 300 K and leaves at 600 kPa, 550 K. It leaves the combustion chamber at 1250 K and the turbine at 100 kPa, 800 K. Turbine exhaust preheats compressed air in a lossless regenerator and leaves it at state 6 at 600 K. There is no pressure drop in the regenerator or combustion chamber, and \\(c_p/c_v=1.4\\). Find thermal efficiency in percent, as an integer.",
    "choices": [],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-45-diagram-1.svg",
        "alt": "Regenerative Brayton cycle showing compressor, regenerator, combustion chamber, turbine and states 1–6"
      }
    ],
    "type": "NAT",
    "key": "40:40",
    "unit": "%",
    "places": 0,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-power",
    "answer": "40%",
    "solution": {
      "given": [
        "Compressor temperatures 300→550 K.",
        "Turbine temperatures 1250→800 K.",
        "Regenerator hot side 800→600 K; no heat loss."
      ],
      "find": "The regenerative-cycle thermal efficiency.",
      "principle": "Use compressor and turbine enthalpy changes for net work, and a regenerator energy balance to find combustor inlet temperature.",
      "steps": [
        {
          "title": "Apply regenerator energy balance",
          "text": "The same air mass rate and constant cp pass on both sides. The hot side loses a 200 K temperature equivalent, so the compressed stream gains 200 K.",
          "equation": "T_3-T_2=T_5-T_6=800-600=200\\ \\mathrm K\\ \\Rightarrow\\ T_3=750\\ \\mathrm K"
        },
        {
          "title": "Compute the net-work temperature equivalent",
          "text": "Turbine work is cp(1250−800); compressor work is cp(550−300). Subtract the latter.",
          "equation": "w_{net}=c_p[(1250-800)-(550-300)]=200c_p"
        },
        {
          "title": "Compute external heat input",
          "text": "Regenerator heat is internally recovered, so external combustor heat begins at 750 K, not 550 K.",
          "equation": "q_{in}=c_p(1250-750)=500c_p"
        },
        {
          "title": "Form efficiency",
          "text": "The common cp cancels.",
          "equation": "\\eta=\\frac{200c_p}{500c_p}=0.40=40\\%"
        }
      ],
      "check": "The recovered heat reduces fuel heat input but does not change the specified compressor/turbine work values.",
      "trap": "Including the regenerator heat as external boiler/combustor input would understate the regenerative efficiency."
    },
    "id": "me-g24-45",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q45",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "%",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "The same air mass rate and constant cp pass on both sides. The hot side loses a 200 K temperature equivalent, so the compressed stream gains 200 K. T_3-T_2=T_5-T_6=800-600=200\\ \\mathrm K\\ \\Rightarrow\\ T_3=750\\ \\mathrm K",
      "Turbine work is cp(1250−800); compressor work is cp(550−300). Subtract the latter. w_{net}=c_p[(1250-800)-(550-300)]=200c_p",
      "Regenerator heat is internally recovered, so external combustor heat begins at 750 K, not 550 K. q_{in}=c_p(1250-750)=500c_p",
      "The common cp cancels. \\eta=\\frac{200c_p}{500c_p}=0.40=40\\%"
    ]
  },
  {
    "number": 46,
    "page": 27,
    "prompt": "A piston-cylinder has stops 2 m above its base. Initially, air is at 140 kPa and 350°C, and the equilibrium piston is 1 m above the stops. The system is cooled to ambient temperature 25°C. Air is ideal with \\(R=0.287\\ \\mathrm{kJ/(kg\\,K)}\\). Find the absolute specific work in kJ/kg, rounded to 1 decimal place.",
    "choices": [],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-46-diagram-1.svg",
        "alt": "Piston initially 1 m above stops that are 2 m above the cylinder base"
      }
    ],
    "type": "NAT",
    "key": "58.0:61.0",
    "unit": "kJ/kg",
    "places": 1,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-thermo",
    "answer": "59.6 kJ/kg (work magnitude)",
    "solution": {
      "given": [
        "Initial temperature 350°C=623.15 K;initial pressure 140 kPa.",
        "Air-column height initially 3 m;stops at 2 m.",
        "Final temperature 25°C;R=0.287 kJ/(kg·K)."
      ],
      "find": "Magnitude of the boundary work per unit mass.",
      "principle": "A freely loaded piston cools at constant pressure until it hits the stops; subsequent rigid-volume cooling does no boundary work.",
      "steps": [
        {
          "title": "Locate the state where stops are reached",
          "text": "Cross-sectional area is constant, so Vs/V 1=2/3. Before contact pressure stays 140 kPa and ideal-gas volume is proportional to absolute temperature.",
          "equation": "T_s=T_1\\frac{V_s}{V_1}=623.15\\left(\\frac23\\right)=415.43\\ \\mathrm K"
        },
        {
          "title": "Verify the two stages",
          "text": "The final 298.15 K is below 415.43 K, so the piston does hit the stops before cooling finishes. Only the first stage has a volume change."
        },
        {
          "title": "Compute constant-pressure work",
          "text": "For ideal gas at constant pressure, specific boundary work is R(Ts−T₁). It is negative during compression.",
          "equation": "w_{1s}=0.287(415.43-623.15)\\approx-59.61\\ \\mathrm{kJ/kg}"
        },
        {
          "title": "Add the rigid-volume stage",
          "text": "After contact, dV=0, so ws 2=0. The requested absolute value is 59.6 kJ/kg, rounded to one decimal.",
          "equation": "|w|=59.6\\ \\mathrm{kJ/kg}"
        }
      ],
      "check": "The temperature at contact is about 142.3°C, above ambient, confirming a finite constant-volume second stage.",
      "trap": "Using R(T final−T initial) for the entire process wrongly assumes that the piston remains free to move below the stops."
    },
    "id": "me-g24-46",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q46",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kJ/kg",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "Cross-sectional area is constant, so Vs/V 1=2/3. Before contact pressure stays 140 kPa and ideal-gas volume is proportional to absolute temperature. T_s=T_1\\frac{V_s}{V_1}=623.15\\left(\\frac23\\right)=415.43\\ \\mathrm K",
      "The final 298.15 K is below 415.43 K, so the piston does hit the stops before cooling finishes. Only the first stage has a volume change.",
      "For ideal gas at constant pressure, specific boundary work is R(Ts−T₁). It is negative during compression. w_{1s}=0.287(415.43-623.15)\\approx-59.61\\ \\mathrm{kJ/kg}",
      "After contact, dV=0, so ws 2=0. The requested absolute value is 59.6 kJ/kg, rounded to one decimal. |w|=59.6\\ \\mathrm{kJ/kg}"
    ]
  },
  {
    "number": 47,
    "page": 28,
    "prompt": "An ideal heat engine extracts 150 kJ from a source at 1000 K and rejects heat to a room at 300 K. Its entire work output drives an ideal heat pump, which extracts heat from ambient at 280 K and delivers it to the same 300 K room. Find the total heat delivered to the room by engine and heat pump together, in kJ (integer).",
    "choices": [],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-47-diagram-1.svg",
        "alt": "Heat engine driving a heat pump; both reject heat into the 300 K room"
      }
    ],
    "type": "NAT",
    "key": "1620:1620",
    "unit": "kJ",
    "places": 0,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-thermo",
    "answer": "1620 kJ",
    "solution": {
      "given": [
        "Heat-engine input 150 kJ at 1000 K; engine sink room 300 K.",
        "Heat pump takes work from the engine and heats 300 K room from 280 K ambient."
      ],
      "find": "Combined heat delivered to the room.",
      "principle": "Both devices are ideal and reversible; use Carnot engine efficiency and Carnot heat-pump COP, then sum their separate room heat deliveries.",
      "steps": [
        {
          "title": "Find heat-engine work",
          "text": "The ideal engine operates between 1000 K and 300 K, so its work fraction is 0.7.",
          "equation": "W=150\\left(1-\\frac{300}{1000}\\right)=105\\ \\mathrm{kJ}"
        },
        {
          "title": "Find the engine’s room heat",
          "text": "The remaining input heat is rejected directly to the room.",
          "equation": "Q_{HE,room}=150-105=45\\ \\mathrm{kJ}"
        },
        {
          "title": "Find heat-pump room heat",
          "text": "The reversible heat-pump COP is Th/(Th−Tc)=300/20=15. Its entire 105 kJ work supply comes from the engine.",
          "equation": "Q_{HP,room}=15(105)=1575\\ \\mathrm{kJ}"
        },
        {
          "title": "Add both contributions",
          "text": "The room receives heat from both the engine’s condenser/sink and the heat pump.",
          "equation": "Q_{room}=45+1575=1620\\ \\mathrm{kJ}"
        }
      ],
      "check": "The heat pump also extracts 1470 kJ from ambient; total external heat input 150+1470 equals 1620 kJ delivered to the room.",
      "trap": "Do not report the heat pump’s 1575 kJ alone; the question explicitly includes the engine’s room heat too."
    },
    "id": "me-g24-47",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q47",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kJ",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "The ideal engine operates between 1000 K and 300 K, so its work fraction is 0.7. W=150\\left(1-\\frac{300}{1000}\\right)=105\\ \\mathrm{kJ}",
      "The remaining input heat is rejected directly to the room. Q_{HE,room}=150-105=45\\ \\mathrm{kJ}",
      "The reversible heat-pump COP is Th/(Th−Tc)=300/20=15. Its entire 105 kJ work supply comes from the engine. Q_{HP,room}=15(105)=1575\\ \\mathrm{kJ}",
      "The room receives heat from both the engine’s condenser/sink and the heat pump. Q_{room}=45+1575=1620\\ \\mathrm{kJ}"
    ]
  },
  {
    "number": 48,
    "page": 28,
    "prompt": "A 20 mm thick slab generates heat uniformly at \\(\\dot q=100\\ \\mathrm{MW/m^3}\\). The left and right faces are held at 150°C and 110°C respectively, and conductivity is \\(200\\ \\mathrm{W/(m\\,K)}\\). For one-dimensional steady conduction, find the distance of maximum temperature from the left face in mm (integer).",
    "choices": [],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-48-diagram-1.svg",
        "alt": "Generating slab with left face 150°C, right face 110°C and 20 mm thickness"
      }
    ],
    "type": "NAT",
    "key": "6:6",
    "unit": "mm",
    "places": 0,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-heat",
    "answer": "6 mm",
    "solution": {
      "given": [
        "Slab thickness L=0.020 m;conductivity k=200 W/(m·K).",
        "Volumetric generation 100×10⁶W/m³.",
        "Left-face temperature 150°C;right-face temperature 110°C."
      ],
      "find": "The position of maximum temperature measured from the left.",
      "principle": "Steady one-dimensional conduction with uniform generation gives a quadratic temperature profile; its maximum occurs where dT/dx=0.",
      "steps": [
        {
          "title": "Integrate the heat equation",
          "text": "Constant conductivity gives T″=−qdot/k. Integrating twice gives the general quadratic, with T(0)=150 fixing the second constant.",
          "equation": "T(x)=150+C_1x-\\frac{\\dot q}{2k}x^2"
        },
        {
          "title": "Use the right-wall temperature",
          "text": "Set x=0.020 m and T=110°C. Solve the resulting equation for the initial slope C₁.",
          "equation": "C_1=\\frac{110-150}{0.020}+\\frac{10^8(0.020)}{2(200)}=-2000+5000=3000\\ \\mathrm{K/m}"
        },
        {
          "title": "Set the derivative to zero",
          "text": "The derivative is C₁−qdot x/k. Solve for the stationary point.",
          "equation": "x_{max}=\\frac{kC_1}{\\dot q}=\\frac{200(3000)}{10^8}=0.006\\ \\mathrm m"
        },
        {
          "title": "Check and convert units",
          "text": "The negative second derivative establishes a maximum, and 0.006 m lies inside the 20 mm slab. Thus the requested distance is 6 mm.",
          "equation": "x_{max}=6\\ \\mathrm{mm}"
        }
      ],
      "check": "The maximum shifts toward the hotter left wall because the two boundary temperatures are unequal.",
      "trap": "The maximum is not automatically at the slab midpoint; that symmetry holds only for equal wall temperatures."
    },
    "id": "me-g24-48",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q48",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "mm",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Constant conductivity gives T″=−qdot/k. Integrating twice gives the general quadratic, with T(0)=150 fixing the second constant. T(x)=150+C_1x-\\frac{\\dot q}{2k}x^2",
      "Set x=0.020 m and T=110°C. Solve the resulting equation for the initial slope C₁. C_1=\\frac{110-150}{0.020}+\\frac{10^8(0.020)}{2(200)}=-2000+5000=3000\\ \\mathrm{K/m}",
      "The derivative is C₁−qdot x/k. Solve for the stationary point. x_{max}=\\frac{kC_1}{\\dot q}=\\frac{200(3000)}{10^8}=0.006\\ \\mathrm m",
      "The negative second derivative establishes a maximum, and 0.006 m lies inside the 20 mm slab. Thus the requested distance is 6 mm. x_{max}=6\\ \\mathrm{mm}"
    ]
  },
  {
    "number": 49,
    "page": 29,
    "prompt": "A steam-plant condenser has one shell and 20,000 tubes. Cooling water flows through each tube at 1 kg/s and enters at 30°C. Steam condenses in the shell at 430 kg/s and 50°C. Heat of vaporization is \\(2.326\\ \\mathrm{MJ/kg}\\) and water specific heat is \\(4\\ \\mathrm{kJ/(kg\\,K)}\\). Find heat-exchanger effectiveness to 3 decimal places.",
    "choices": [],
    "diagrams": [],
    "type": "NAT",
    "key": "0.590:0.633",
    "unit": "",
    "places": 3,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-heat",
    "answer": "0.625",
    "solution": {
      "given": [
        "Steam condensation rate 430 kg/s;latent heat 2326 kJ/kg.",
        "20,000 tubes, each carrying 1 kg/s of water.",
        "Water enters at 30°C;steam condenses at 50°C;water cp=4 kJ/(kg·K)."
      ],
      "find": "Heat-exchanger effectiveness.",
      "principle": "Effectiveness is actual heat transfer divided by the maximum possible transfer Cmin(Th, in−Tc, in). A condensing stream at fixed temperature has effectively infinite heat-capacity rate.",
      "steps": [
        {
          "title": "Find actual heat transfer",
          "text": "The shell-side steam releases its latent heat as it condenses.",
          "equation": "\\dot Q=430(2326)=1000180\\ \\mathrm{kW}"
        },
        {
          "title": "Find the finite heat-capacity rate",
          "text": "The total water rate is 20,000 kg/s, not 1 kg/s. Its heat-capacity rate is the minimum because the condensing stream stays at constant temperature.",
          "equation": "C_{min}=\\dot m_wc_p=20000(4)=80000\\ \\mathrm{kW/K}"
        },
        {
          "title": "Find the ideal maximum transfer",
          "text": "The largest possible water-temperature rise would approach the 20 K steam-to-water inlet difference.",
          "equation": "\\dot Q_{max}=80000(50-30)=1600000\\ \\mathrm{kW}"
        },
        {
          "title": "Compute and round effectiveness",
          "text": "Divide actual by maximum and round to three decimal places.",
          "equation": "\\varepsilon=\\frac{1000180}{1600000}=0.6251125\\approx0.625"
        }
      ],
      "check": "The corresponding water rise is 1000180/80000≈12.502 K, so the outlet≈42.502°C remains below 50°C.",
      "trap": "For a phase-changing stream, do not set its heat-capacity rate to zero merely because its temperature change is zero."
    },
    "id": "me-g24-49",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q49",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 3
    },
    "choiceDiagrams": [],
    "steps": [
      "The shell-side steam releases its latent heat as it condenses. \\dot Q=430(2326)=1000180\\ \\mathrm{kW}",
      "The total water rate is 20,000 kg/s, not 1 kg/s. Its heat-capacity rate is the minimum because the condensing stream stays at constant temperature. C_{min}=\\dot m_wc_p=20000(4)=80000\\ \\mathrm{kW/K}",
      "The largest possible water-temperature rise would approach the 20 K steam-to-water inlet difference. \\dot Q_{max}=80000(50-30)=1600000\\ \\mathrm{kW}",
      "Divide actual by maximum and round to three decimal places. \\varepsilon=\\frac{1000180}{1600000}=0.6251125\\approx0.625"
    ]
  },
  {
    "number": 50,
    "page": 29,
    "prompt": "A hemispherical furnace of diameter 6 m has a flat base. Dome emissivity is 0.7 and the base is black. Dome and base temperatures are 1200 K and 300 K, respectively. Find steady radiative heat transfer from dome to base in kW, rounded to the nearest integer. Use \\(\\sigma=5.67\\times10^{-8}\\ \\mathrm{W/(m^2 K^4)}\\).",
    "choices": [],
    "diagrams": [],
    "type": "NAT",
    "key": "2720:2740",
    "unit": "kW",
    "places": 0,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-heat",
    "answer": "2727 kW",
    "solution": {
      "given": [
        "Diameter 6 m;radius 3 m.",
        "Dome emissivity 0.7 and temperature 1200 K;black base temperature 300 K.",
        "Stefan–Boltzmann constant 5.67×10⁻⁸W/(m²·K⁴)."
      ],
      "find": "Net dome-to-base radiation rate.",
      "principle": "Use the diffuse-gray radiation-resistance network with the dome’s surface resistance and the dome-base space resistance.",
      "steps": [
        {
          "title": "Find areas and view factors",
          "text": "The base area isπr²=9π and the dome area 2πr²=18π. A flat base does not see itself, so Fb→d=1. Reciprocity gives Fd→b=Ab/Ad=1/2.",
          "equation": "A_b=9\\pi,\\quad A_d=18\\pi,\\quad A_dF_{db}=A_b"
        },
        {
          "title": "Write the network resistance",
          "text": "The black base has zero surface resistance. The dome resistance is(1−εd)/(εd Ad), and space resistance 1/(A d Fd b)=1/Ab.",
          "equation": "R=\\frac{1-0.7}{0.7(18\\pi)}+\\frac1{9\\pi}"
        },
        {
          "title": "Evaluate the exchange",
          "text": "Use absolute fourth-power temperatures and the full resistance, which accounts for the dome’s self-view and gray surface.",
          "equation": "\\dot Q=\\frac{\\sigma(1200^4-300^4)}{R}\\approx2.726966\\times10^6\\ \\mathrm W"
        },
        {
          "title": "Convert and round",
          "text": "Divide watts by 1000 and round to the nearest integer.",
          "equation": "\\dot Q\\approx2727\\ \\mathrm{kW}"
        }
      ],
      "check": "The rate is smaller than the black-dome value σAb(Td⁴−Tb⁴), as expected for emissivity below one.",
      "trap": "Multiplying εdσAdΔT⁴ directly would ignore both the enclosure geometry and surface reflection."
    },
    "id": "me-g24-50",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q50",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kW",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "The base area isπr²=9π and the dome area 2πr²=18π. A flat base does not see itself, so Fb→d=1. Reciprocity gives Fd→b=Ab/Ad=1/2. A_b=9\\pi,\\quad A_d=18\\pi,\\quad A_dF_{db}=A_b",
      "The black base has zero surface resistance. The dome resistance is(1−εd)/(εd Ad), and space resistance 1/(A d Fd b)=1/Ab. R=\\frac{1-0.7}{0.7(18\\pi)}+\\frac1{9\\pi}",
      "Use absolute fourth-power temperatures and the full resistance, which accounts for the dome’s self-view and gray surface. \\dot Q=\\frac{\\sigma(1200^4-300^4)}{R}\\approx2.726966\\times10^6\\ \\mathrm W",
      "Divide watts by 1000 and round to the nearest integer. \\dot Q\\approx2727\\ \\mathrm{kW}"
    ]
  },
  {
    "number": 51,
    "page": 29,
    "prompt": "A liquid enters a horizontal capillary dipped at one end into a large liquid pool. The meniscus travel obeys \\[L=k\\gamma^a R^b\\mu^c\\sqrt t,\\] where \\(\\gamma\\) is surface tension, \\(R\\) tube inner radius, \\(\\mu\\) dynamic viscosity, and \\(k\\) is dimensionless. Find exponent \\(a\\), rounded to 1 decimal place.",
    "choices": [],
    "diagrams": [],
    "type": "NAT",
    "key": "0.5:0.5",
    "unit": "",
    "places": 1,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-fluids",
    "answer": "0.5",
    "solution": {
      "given": [
        "\\(L=k\\gamma^aR^b\\mu^c t^{1/2}\\)",
        "k is dimensionless."
      ],
      "find": "Exponent a.",
      "principle": "Match mass, length and time powers on both sides of the dimensional relation.",
      "steps": [
        {
          "title": "Write fundamental dimensions",
          "text": "Surface tension is force per length, while dynamic viscosity is mass per length-time.",
          "equation": "[\\gamma]=MT^{-2},\\quad[R]=L,\\quad[\\mu]=ML^{-1}T^{-1}"
        },
        {
          "title": "Expand the right-side dimensions",
          "text": "Combine the exponents contributed by every factor, including√t.",
          "equation": "L=M^{a+c}L^{b-c}T^{-2a-c+1/2}"
        },
        {
          "title": "Use mass and time balance",
          "text": "The left side has no mass or time factor. Hence a+c=0 and−2 a−c+1/2=0. Substitute c=−a into the second equation.",
          "equation": "-a+\\frac12=0"
        },
        {
          "title": "Solve and check the length exponent",
          "text": "Thus a=0.5; then c=−0.5 and b−c=1 gives b=0.5. The complete dimensional form is proportional to√(γRt/μ).",
          "equation": "a=b=\\frac12,\\qquad c=-\\frac12"
        }
      ],
      "check": "√(γRt/μ) has dimension length, as required for meniscus penetration.",
      "trap": "The square root of time contributes a time exponent+1/2; omitting it changes every inferred exponent."
    },
    "id": "me-g24-51",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q51",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "Surface tension is force per length, while dynamic viscosity is mass per length-time. [\\gamma]=MT^{-2},\\quad[R]=L,\\quad[\\mu]=ML^{-1}T^{-1}",
      "Combine the exponents contributed by every factor, including√t. L=M^{a+c}L^{b-c}T^{-2a-c+1/2}",
      "The left side has no mass or time factor. Hence a+c=0 and−2 a−c+1/2=0. Substitute c=−a into the second equation. -a+\\frac12=0",
      "Thus a=0.5; then c=−0.5 and b−c=1 gives b=0.5. The complete dimensional form is proportional to√(γRt/μ). a=b=\\frac12,\\qquad c=-\\frac12"
    ]
  },
  {
    "number": 52,
    "page": 30,
    "prompt": "The illustrated Levai type-A gear train has module \\(8\\ \\mathrm{mm/tooth}\\). Gears 2 and 3 have 19 and 24 teeth. Gear 2 is fixed, while internal gear 4 rotates counter-clockwise at 20 rev/min. Find the magnitude of arm angular velocity in rev/min, rounded to 2 decimal places.",
    "choices": [],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-52-diagram-1.svg",
        "alt": "Levai type-A epicyclic train, showing arm 1, sun 2, planet 3 and internal gear 4"
      }
    ],
    "type": "NAT",
    "key": "15.00:16.00",
    "unit": "rev/min",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-machines",
    "answer": "15.58 rev/min",
    "solution": {
      "given": [
        "All gears have the same module.",
        "Sun gear 2 has 19 teeth;planet gear 3 has 24 teeth.",
        "Sun is fixed;internal ring gear 4 rotates counter-clockwise at 20 rev/min."
      ],
      "find": "Arm speed magnitude.",
      "principle": "Use pitch-radius compatibility to obtain ring tooth count, then apply the epicyclic relative-speed relation.",
      "steps": [
        {
          "title": "Find the ring tooth count",
          "text": "The internal ring pitch radius equals sun radius plus twice planet radius. Common module makes tooth counts proportional to pitch diameters.",
          "equation": "Z_4=Z_2+2Z_3=19+2(24)=67"
        },
        {
          "title": "Work in the arm frame",
          "text": "Relative to the rotating arm, the sun and ring rotate oppositely in the simple planetary train.",
          "equation": "\\frac{\\omega_2-\\omega_a}{\\omega_4-\\omega_a}=-\\frac{Z_4}{Z_2}"
        },
        {
          "title": "Insert the fixed-sun condition",
          "text": "Take counter-clockwise as positive. Withω2=0 andω4=20, solve the resulting linear equation.",
          "equation": "\\frac{-\\omega_a}{20-\\omega_a}=-\\frac{67}{19}\\ \\Rightarrow\\ 86\\omega_a=1340"
        },
        {
          "title": "Calculate the arm speed",
          "text": "The positive result indicates CCW motion; the question asks only its magnitude.",
          "equation": "|\\omega_a|=\\frac{1340}{86}=15.5814\\approx15.58\\ \\mathrm{rev/min}"
        }
      ],
      "check": "The arm rotates in the ring’s direction but more slowly than the 20 rev/min ring, consistent with a fixed sun.",
      "trap": "The 8 mm module cancels in the speed ratio; it is needed only if actual pitch diameters are calculated."
    },
    "id": "me-g24-52",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q52",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "rev/min",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "The internal ring pitch radius equals sun radius plus twice planet radius. Common module makes tooth counts proportional to pitch diameters. Z_4=Z_2+2Z_3=19+2(24)=67",
      "Relative to the rotating arm, the sun and ring rotate oppositely in the simple planetary train. \\frac{\\omega_2-\\omega_a}{\\omega_4-\\omega_a}=-\\frac{Z_4}{Z_2}",
      "Take counter-clockwise as positive. Withω2=0 andω4=20, solve the resulting linear equation. \\frac{-\\omega_a}{20-\\omega_a}=-\\frac{67}{19}\\ \\Rightarrow\\ 86\\omega_a=1340",
      "The positive result indicates CCW motion; the question asks only its magnitude. |\\omega_a|=\\frac{1340}{86}=15.5814\\approx15.58\\ \\mathrm{rev/min}"
    ]
  },
  {
    "number": 53,
    "page": 30,
    "prompt": "A 1200 mm beam is pinned at the left end and rests on a roller at the right. It carries a triangular distributed load increasing linearly from zero at the left to 100 N/m at the right. Find the maximum bending-moment magnitude in N·m to 1 decimal place.",
    "choices": [],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-53-diagram-1.svg",
        "alt": "Simply supported 1.2 m beam under a triangular load, maximum 100 N/m at the right"
      }
    ],
    "type": "NAT",
    "key": "9.0:9.5",
    "unit": "N m",
    "places": 1,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-strength",
    "answer": "9.2 N·m",
    "solution": {
      "given": [
        "Beam span L=1.2 m.",
        "Triangular load 0→100 N/m from left to right."
      ],
      "find": "Maximum bending-moment magnitude.",
      "principle": "Replace the triangular load by its resultant for reactions, then locate the interior maximum where shear is zero.",
      "steps": [
        {
          "title": "Find the load and support reactions",
          "text": "The load resultant is½w 0 L=60 N at 2 L/3=0.8 m from the left. Moment balance gives RB=40 N, hence RA=20 N.",
          "equation": "R_B(1.2)=60(0.8),\\quad R_A=60-40=20\\ \\mathrm N"
        },
        {
          "title": "Write shear at a section x",
          "text": "The intensity is w(x)=100 x/1.2. Subtract the integrated load from the left reaction.",
          "equation": "V(x)=20-\\frac{100x^2}{2(1.2)}"
        },
        {
          "title": "Locate the moment maximum",
          "text": "Inside the span, dM/dx=V. Set V=0 to find x=√0.48≈0.69282 m.",
          "equation": "x_*^2=\\frac{2(1.2)(20)}{100}=0.48"
        },
        {
          "title": "Evaluate the bending moment",
          "text": "Integrate shear with M(0)=0, then insert x*.",
          "equation": "M(x)=20x-\\frac{100x^3}{6(1.2)}\\ \\Rightarrow\\ M_{max}\\approx9.2376\\approx9.2\\ \\mathrm{N\\,m}"
        }
      ],
      "check": "M(1.2)=24−24=0 satisfies the right simple-support boundary condition.",
      "trap": "The maximum does not occur at mid span for a triangular, asymmetric load."
    },
    "id": "me-g24-53",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q53",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "N m",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "The load resultant is½w 0 L=60 N at 2 L/3=0.8 m from the left. Moment balance gives RB=40 N, hence RA=20 N. R_B(1.2)=60(0.8),\\quad R_A=60-40=20\\ \\mathrm N",
      "The intensity is w(x)=100 x/1.2. Subtract the integrated load from the left reaction. V(x)=20-\\frac{100x^2}{2(1.2)}",
      "Inside the span, dM/dx=V. Set V=0 to find x=√0.48≈0.69282 m. x_*^2=\\frac{2(1.2)(20)}{100}=0.48",
      "Integrate shear with M(0)=0, then insert x*. M(x)=20x-\\frac{100x^3}{6(1.2)}\\ \\Rightarrow\\ M_{max}\\approx9.2376\\approx9.2\\ \\mathrm{N\\,m}"
    ]
  },
  {
    "number": 54,
    "page": 31,
    "prompt": "When OP is vertical and AP horizontal, link OD rotates counter-clockwise at constant \\(\\omega=7\\ \\mathrm{rad/s}\\). Pin P slides in slot BC of link ABC, hinged at A. The slot makes 60° with the horizontal; OP=AP=150 mm. Find the magnitude of the clockwise angular velocity of ABC in rad/s to 2 decimal places.",
    "choices": [],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-54-diagram-1.svg",
        "alt": "Slotted link mechanism with 150 mm OP, 150 mm AP and slot at 60°"
      }
    ],
    "type": "NAT",
    "key": "11.30:12.70",
    "unit": "rad/s",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-machines",
    "answer": "12.12 rad/s",
    "solution": {
      "given": [
        "OP=AP=0.150 m;OP is vertical and AP horizontal.",
        "OD rotates counter-clockwise at 7 rad/s.",
        "The slot is 60°above horizontal."
      ],
      "find": "Clockwise angular speed of ABC.",
      "principle": "The pin velocity equals the velocity of the slot point plus relative sliding velocity along the slot.",
      "steps": [
        {
          "title": "Find the pin’s absolute velocity",
          "text": "Because OP is vertical and OD rotates CCW, Pin instantaneously moves left atωOP=1.05 m/s.",
          "equation": "\\mathbf v_P=(-1.05,0)\\ \\mathrm{m/s}"
        },
        {
          "title": "Identify the slot-body point velocity",
          "text": "Link ABC rotates about fixed A. Since AP is horizontal, the instantaneous velocity of the slot point at P is vertical. Let its upward magnitude be v.",
          "equation": "\\mathbf v_{P,ABC}=(0,v)"
        },
        {
          "title": "Resolve the relative-velocity equation",
          "text": "Sliding is parallel to the 60° slot. If its signed speed is u, the horizontal equation gives u cos 60°=−1.05; the vertical equation gives v+u sin 60°=0.",
          "equation": "u=-2.10,\\qquad v=2.10\\sin60^\\circ=1.81865\\ \\mathrm{m/s}"
        },
        {
          "title": "Convert point speed to angular speed",
          "text": "Divide the slot-point velocity by AP=0.15 m. Upward velocity of a point left of A corresponds to clockwise rotation.",
          "equation": "|\\omega_{ABC}|=\\frac{1.81865}{0.15}=12.1244\\approx12.12\\ \\mathrm{rad/s}"
        }
      ],
      "check": "The relative-slide vector plus the upward slot-point vector reproduces a purely leftward pin velocity.",
      "trap": "Using vP/AP directly would wrongly assume that the pin is fixed to the slotted member; it actually slides."
    },
    "id": "me-g24-54",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q54",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "rad/s",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Because OP is vertical and OD rotates CCW, Pin instantaneously moves left atωOP=1.05 m/s. \\mathbf v_P=(-1.05,0)\\ \\mathrm{m/s}",
      "Link ABC rotates about fixed A. Since AP is horizontal, the instantaneous velocity of the slot point at P is vertical. Let its upward magnitude be v. \\mathbf v_{P,ABC}=(0,v)",
      "Sliding is parallel to the 60° slot. If its signed speed is u, the horizontal equation gives u cos 60°=−1.05; the vertical equation gives v+u sin 60°=0. u=-2.10,\\qquad v=2.10\\sin60^\\circ=1.81865\\ \\mathrm{m/s}",
      "Divide the slot-point velocity by AP=0.15 m. Upward velocity of a point left of A corresponds to clockwise rotation. |\\omega_{ABC}|=\\frac{1.81865}{0.15}=12.1244\\approx12.12\\ \\mathrm{rad/s}"
    ]
  },
  {
    "number": 55,
    "page": 32,
    "prompt": "A mass \\(m=10\\ \\mathrm{kg}\\) is attached to a vertical spring of stiffness \\(2k\\). A horizontal spring of stiffness \\(k=1.5\\ \\mathrm{kN/m}\\) connects its driven end A, moving as \\(x_A=a\\sin\\omega t\\), to an inextensible rope passing around the shown fixed and movable massless pulleys. The movable pulley carries the mass. Neglect friction. Find the critical driving frequency at which mass oscillations become excessively large, in rad/s (integer).",
    "choices": [],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-55-diagram-1.svg",
        "alt": "Horizontal driven spring and fixed/movable pulleys connected to a mass and vertical 2k spring"
      }
    ],
    "type": "NAT",
    "key": "29:31",
    "unit": "rad/s",
    "places": 0,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-vibrations",
    "answer": "30 rad/s",
    "solution": {
      "given": [
        "Mass 10 kg;spring constant k=1500 N/m.",
        "Direct vertical spring stiffness 2 k;horizontal spring stiffness k.",
        "The movable pulley travels with the mass."
      ],
      "find": "The undamped resonant driving frequency.",
      "principle": "The two rope segments at the movable pulley make horizontal spring extension change by twice the mass displacement, yielding a transformed stiffness 4 k.",
      "steps": [
        {
          "title": "Choose displacement from static equilibrium",
          "text": "Let y be a small vertical displacement of the mass. Measuring from static equilibrium removes gravity from the incremental vibration equation."
        },
        {
          "title": "Use the rope constraint",
          "text": "A movement y of the movable pulley changes the lengths of two supporting rope segments. Thus the horizontal spring extension changes by 2 y, apart from the imposed end motion x A.",
          "equation": "\\Delta e=2y-x_A"
        },
        {
          "title": "Find the equivalent mass-coordinate stiffness",
          "text": "The horizontal spring energy is½k(2 y−xA)², whose restoring coefficient in y is 4 k. The direct vertical spring adds 2 k, so total stiffness is 6 k.",
          "equation": "k_{eq}=4k+2k=6k"
        },
        {
          "title": "Use the natural frequency",
          "text": "With no damping, driving near this natural frequency produces unbounded ideal resonance.",
          "equation": "\\omega_{cr}=\\sqrt{\\frac{6k}{m}}=\\sqrt{\\frac{6(1500)}{10}}=30\\ \\mathrm{rad/s}"
        }
      ],
      "check": "The transformed spring contribution is 4 k because energy depends on extension squared, not merely on the number of springs.",
      "trap": "Simply adding k+2 k ignores the 2:1 displacement ratio imposed by the movable pulley."
    },
    "id": "me-g24-55",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q55",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "rad/s",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Let y be a small vertical displacement of the mass. Measuring from static equilibrium removes gravity from the incremental vibration equation.",
      "A movement y of the movable pulley changes the lengths of two supporting rope segments. Thus the horizontal spring extension changes by 2 y, apart from the imposed end motion x A. \\Delta e=2y-x_A",
      "The horizontal spring energy is½k(2 y−xA)², whose restoring coefficient in y is 4 k. The direct vertical spring adds 2 k, so total stiffness is 6 k. k_{eq}=4k+2k=6k",
      "With no damping, driving near this natural frequency produces unbounded ideal resonance. \\omega_{cr}=\\sqrt{\\frac{6k}{m}}=\\sqrt{\\frac{6(1500)}{10}}=30\\ \\mathrm{rad/s}"
    ]
  },
  {
    "number": 56,
    "page": 32,
    "prompt": "A solid massless cylindrical member of diameter 50 mm is fixed at one end. The other end carries axial force \\(P=100\\ \\mathrm{kN}\\) and torque \\(T=600\\ \\mathrm{N\\,m}\\). Using distortion-energy theory with yield stress 300 MPa, find the factor of safety to 1 decimal place.",
    "choices": [],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-56-diagram-1.svg",
        "alt": "Fixed cylindrical shaft under axial force P and torque T"
      }
    ],
    "type": "NAT",
    "key": "4.3:4.7",
    "unit": "",
    "places": 1,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-design",
    "answer": "4.5",
    "solution": {
      "given": [
        "Shaft diameter 0.050 m.",
        "Axial load 100000 N;torque 600 N·m.",
        "Yield stress 300 MPa."
      ],
      "find": "Factor of safety using von Mises/distortion energy.",
      "principle": "Combine the axial normal stress and torsional shear at the outer shaft surface using σVM=√(σ²+3τ²).",
      "steps": [
        {
          "title": "Calculate axial normal stress",
          "text": "The axial stress is uniform over the circular area.",
          "equation": "\\sigma=\\frac{4P}{\\pi d^2}=\\frac{4(100000)}{\\pi(0.05)^2}\\approx50.93\\ \\mathrm{MPa}"
        },
        {
          "title": "Calculate maximum torsional shear",
          "text": "Shear is maximum at the outer surface, which therefore controls the combined equivalent stress.",
          "equation": "\\tau=\\frac{16T}{\\pi d^3}=\\frac{16(600)}{\\pi(0.05)^3}\\approx24.45\\ \\mathrm{MPa}"
        },
        {
          "title": "Form the von Mises stress",
          "text": "Use matching MPa units in both squared terms.",
          "equation": "\\sigma_{VM}=\\sqrt{50.93^2+3(24.45)^2}\\approx66.24\\ \\mathrm{MPa}"
        },
        {
          "title": "Divide yield strength by demand",
          "text": "The factor of safety is yield strength divided by equivalent stress, rounded to one decimal.",
          "equation": "n=\\frac{300}{66.24}\\approx4.529\\approx4.5"
        }
      ],
      "check": "The equivalent stress exceeds the 50.93 MPa axial stress alone because torsion adds distortional energy.",
      "trap": "Do not add normal stress and shear stress arithmetically; they combine through the stated failure theory."
    },
    "id": "me-g24-56",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q56",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "The axial stress is uniform over the circular area. \\sigma=\\frac{4P}{\\pi d^2}=\\frac{4(100000)}{\\pi(0.05)^2}\\approx50.93\\ \\mathrm{MPa}",
      "Shear is maximum at the outer surface, which therefore controls the combined equivalent stress. \\tau=\\frac{16T}{\\pi d^3}=\\frac{16(600)}{\\pi(0.05)^3}\\approx24.45\\ \\mathrm{MPa}",
      "Use matching MPa units in both squared terms. \\sigma_{VM}=\\sqrt{50.93^2+3(24.45)^2}\\approx66.24\\ \\mathrm{MPa}",
      "The factor of safety is yield strength divided by equivalent stress, rounded to one decimal. n=\\frac{300}{66.24}\\approx4.529\\approx4.5"
    ]
  },
  {
    "number": 57,
    "page": 33,
    "prompt": "A thin closed cylindrical pressure vessel is made from plates welded along a line at 60° to the horizontal cylinder axis. Wall thickness is 10 mm, diameter 2 m and internal pressure 200 kPa. Find the normal-stress magnitude on the weld in MPa to 1 decimal place.",
    "choices": [],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-57-diagram-1.svg",
        "alt": "Thin cylindrical vessel with weld at 60° to its longitudinal axis"
      }
    ],
    "type": "NAT",
    "key": "12.3:12.7",
    "unit": "MPa",
    "places": 1,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-strength",
    "answer": "12.5 MPa",
    "solution": {
      "given": [
        "Closed thin cylinder:pressure 0.200 MPa,diameter 2000 mm,thickness 10 mm.",
        "Weld line is 60°to the cylinder axis."
      ],
      "find": "Normal stress on the weld plane.",
      "principle": "Obtain longitudinal and hoop membrane stresses, then transform traction onto the normal to the weld line.",
      "steps": [
        {
          "title": "Find the membrane stresses",
          "text": "The closed ends create longitudinal tension, while the cylindrical wall carries twice that value circumferentially.",
          "equation": "\\sigma_L=\\frac{pD}{4t}=10\\ \\mathrm{MPa},\\qquad\\sigma_H=\\frac{pD}{2t}=20\\ \\mathrm{MPa}"
        },
        {
          "title": "Define the plane normal",
          "text": "The weld line is at 60° to the longitudinal axis. Its in-surface normal therefore has squared longitudinal and hoop components sin²60° and cos²60°.",
          "equation": "n_L^2=\\sin^260^\\circ=\\frac34,\\quad n_H^2=\\cos^260^\\circ=\\frac14"
        },
        {
          "title": "Transform normal traction",
          "text": "There is no in-plane shear in the longitudinal/hoop principal directions, so normal stress is the weighted sum of the principal normal stresses.",
          "equation": "\\sigma_n=\\sigma_L\\sin^2\\alpha+\\sigma_H\\cos^2\\alpha"
        },
        {
          "title": "Substitute and round",
          "text": "The requested stress is tensile; its magnitude is 12.5 MPa.",
          "equation": "\\sigma_n=10\\left(\\frac34\\right)+20\\left(\\frac14\\right)=12.5\\ \\mathrm{MPa}"
        }
      ],
      "check": "The result lies between the two principal stresses 10 and 20 MPa.",
      "trap": "Use the angle of the plane normal in the stress-transformation formula; the weld-line angle is rotated 90° from that normal."
    },
    "id": "me-g24-57",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q57",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "MPa",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "The closed ends create longitudinal tension, while the cylindrical wall carries twice that value circumferentially. \\sigma_L=\\frac{pD}{4t}=10\\ \\mathrm{MPa},\\qquad\\sigma_H=\\frac{pD}{2t}=20\\ \\mathrm{MPa}",
      "The weld line is at 60° to the longitudinal axis. Its in-surface normal therefore has squared longitudinal and hoop components sin²60° and cos²60°. n_L^2=\\sin^260^\\circ=\\frac34,\\quad n_H^2=\\cos^260^\\circ=\\frac14",
      "There is no in-plane shear in the longitudinal/hoop principal directions, so normal stress is the weighted sum of the principal normal stresses. \\sigma_n=\\sigma_L\\sin^2\\alpha+\\sigma_H\\cos^2\\alpha",
      "The requested stress is tensile; its magnitude is 12.5 MPa. \\sigma_n=10\\left(\\frac34\\right)+20\\left(\\frac14\\right)=12.5\\ \\mathrm{MPa}"
    ]
  },
  {
    "number": 58,
    "page": 33,
    "prompt": "A three-hinge semicircular arch ABC has span 12 m and rise 6 m; B is the crown hinge. Downward point loads P=100 kN and Q=50 kN act 3 m to the left and 3 m to the right of B. Neglect hinge friction. Find the horizontal reaction magnitude at B in kN to 1 decimal place.",
    "choices": [],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-58-diagram-1.svg",
        "alt": "Three-hinged semicircular arch, 12 m span and 6 m rise, with P and Q at quarter-span positions"
      }
    ],
    "type": "NAT",
    "key": "37.0:38.0",
    "unit": "kN",
    "places": 1,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-mechanics",
    "answer": "37.5 kN",
    "solution": {
      "given": [
        "Span 12 m and crown height 6 m.",
        "100 kN load at x=3 m;50 kN load at x=9 m."
      ],
      "find": "Horizontal reaction magnitude at the crown hinge B.",
      "principle": "Global equilibrium gives vertical support reactions; zero bending moment at the internal crown hinge determines horizontal thrust.",
      "steps": [
        {
          "title": "Find the right vertical support reaction",
          "text": "Take moments about A for the whole arch. Horizontal support forces act on the same baseline and do not enter this equation.",
          "equation": "V_C(12)=100(3)+50(9)\\ \\Rightarrow\\ V_C=62.5\\ \\mathrm{kN}"
        },
        {
          "title": "Find the left vertical reaction",
          "text": "Vertical force balance gives the remaining support force.",
          "equation": "V_A=100+50-62.5=87.5\\ \\mathrm{kN}"
        },
        {
          "title": "Isolate the left half and use the hinge",
          "text": "Take moments about B. The vertical reaction has a 6 m arm; P acts 3 m left of B; the horizontal thrust has a 6 m vertical arm. The hinge transmits no moment.",
          "equation": "6V_A-3P-6H=0"
        },
        {
          "title": "Solve for horizontal thrust",
          "text": "Substitute the known vertical reaction and load. The horizontal reaction transmitted across B has this same magnitude.",
          "equation": "H=\\frac{6(87.5)-3(100)}6=37.5\\ \\mathrm{kN}"
        }
      ],
      "check": "Using the right half gives 6(62.5)−3(50)=6 H, again 37.5 kN.",
      "trap": "The crown hinge supplies an extra zero-moment condition; treating the arch as a straight simply supported beam misses horizontal thrust."
    },
    "id": "me-g24-58",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q58",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kN",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "Take moments about A for the whole arch. Horizontal support forces act on the same baseline and do not enter this equation. V_C(12)=100(3)+50(9)\\ \\Rightarrow\\ V_C=62.5\\ \\mathrm{kN}",
      "Vertical force balance gives the remaining support force. V_A=100+50-62.5=87.5\\ \\mathrm{kN}",
      "Take moments about B. The vertical reaction has a 6 m arm; P acts 3 m left of B; the horizontal thrust has a 6 m vertical arm. The hinge transmits no moment. 6V_A-3P-6H=0",
      "Substitute the known vertical reaction and load. The horizontal reaction transmitted across B has this same magnitude. H=\\frac{6(87.5)-3(100)}6=37.5\\ \\mathrm{kN}"
    ]
  },
  {
    "number": 59,
    "page": 34,
    "prompt": "The shown band brake has friction coefficient 0.3 and its band can carry at most 1.5 kN. The wrap angle is 180°. The left band end attaches at the lever pivot, the right band end 200 mm from the pivot, and the applied force F acts a further 800 mm to the right. For the indicated drum rotation, find the maximum safely applied force F in N, rounded to the nearest integer.",
    "choices": [],
    "diagrams": [
      {
        "src": "./native-figures/me-g24-59-diagram-1.svg",
        "alt": "Band brake with clockwise drum rotation, 200 mm band attachment lever arm and 1000 mm force arm"
      }
    ],
    "type": "NAT",
    "key": "115:119",
    "unit": "N",
    "places": 0,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-design",
    "answer": "117 N",
    "solution": {
      "given": [
        "Friction coefficient 0.3;contact angleπ radians.",
        "Maximum allowable tight-side tension 1500 N.",
        "Band attachment 0.2 m from pivot;applied force 1.0 m from pivot."
      ],
      "find": "Maximum safe lever force.",
      "principle": "Use the capstan relation for band-tension ratio and lever moment balance about the left pivot.",
      "steps": [
        {
          "title": "Identify the controlling band tension",
          "text": "For the indicated rotation, the left anchored band segment is tight and the segment attached 200 mm to the right is loose. At the safe limit the tight tension is 1500 N.",
          "equation": "T_t=1500\\ \\mathrm N"
        },
        {
          "title": "Apply the band-friction relation",
          "text": "The contact angle is a semicircle, π radians; friction coefficient multiplies that radian angle.",
          "equation": "\\frac{T_t}{T_s}=e^{\\mu\\theta}=e^{0.3\\pi}"
        },
        {
          "title": "Calculate the loose-side tension",
          "text": "Divide the allowable tight tension by the exponential ratio.",
          "equation": "T_s=1500e^{-0.3\\pi}\\approx584.49\\ \\mathrm N"
        },
        {
          "title": "Balance lever moments",
          "text": "The tight-side attachment is at the pivot and contributes no moment. The loose-side force acts at 0.2 m while F acts at 1 m.",
          "equation": "F(1.0)=T_s(0.2)\\ \\Rightarrow\\ F\\approx116.90\\approx117\\ \\mathrm N"
        }
      ],
      "check": "The lever force is only one-fifth of the loose-side tension because its moment arm is five times longer.",
      "trap": "Reversing tight and loose sides without considering drum rotation gives a very different lever-force limit."
    },
    "id": "me-g24-59",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q59",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "N",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "For the indicated rotation, the left anchored band segment is tight and the segment attached 200 mm to the right is loose. At the safe limit the tight tension is 1500 N. T_t=1500\\ \\mathrm N",
      "The contact angle is a semicircle, π radians; friction coefficient multiplies that radian angle. \\frac{T_t}{T_s}=e^{\\mu\\theta}=e^{0.3\\pi}",
      "Divide the allowable tight tension by the exponential ratio. T_s=1500e^{-0.3\\pi}\\approx584.49\\ \\mathrm N",
      "The tight-side attachment is at the pivot and contributes no moment. The loose-side force acts at 0.2 m while F acts at 1 m. F(1.0)=T_s(0.2)\\ \\Rightarrow\\ F\\approx116.90\\approx117\\ \\mathrm N"
    ]
  },
  {
    "number": 60,
    "page": 34,
    "prompt": "A cutting tool lasts 60 min at cutting speed 60 m/min, and 10 min at 100 m/min, for the same work material. Using Taylor’s tool-life model, find tool life at 80 m/min to 2 decimal places.",
    "choices": [],
    "diagrams": [],
    "type": "NAT",
    "key": "21.00:22.50",
    "unit": "min",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-manufacturing",
    "answer": "21.87 min",
    "solution": {
      "given": [
        "Tool life 60 min at 60 m/min.",
        "Tool life 10 min at 100 m/min.",
        "Requested tool life at 80 m/min."
      ],
      "find": "Tool life at the new speed.",
      "principle": "For the same tool/work combination, Taylor’s relation VT^n=C uses the same exponent and constant in all three cases.",
      "steps": [
        {
          "title": "Eliminate the common constant",
          "text": "Equate the first two operating conditions.",
          "equation": "60(60)^n=100(10)^n\\ \\Rightarrow\\ 6^n=\\frac53"
        },
        {
          "title": "Find the exponent",
          "text": "Taking logarithms gives n≈0.28510. The log base is arbitrary if used consistently.",
          "equation": "n=\\frac{\\ln(100/60)}{\\ln(60/10)}\\approx0.285097"
        },
        {
          "title": "Relate the new case to the first case",
          "text": "Use 80 T₃^n=60·60^n and solve for T₃.",
          "equation": "T_3=60\\left(\\frac{60}{80}\\right)^{1/n}"
        },
        {
          "title": "Evaluate and round",
          "text": "The resulting tool life is 21.8735 min, which lies between the two given lives.",
          "equation": "T_3\\approx21.87\\ \\mathrm{min}"
        }
      ],
      "check": "An 80 m/min speed lies between 60 and 100, and its life 21.87 min lies between 60 and 10 with the expected decreasing trend.",
      "trap": "Tool life is not linearly interpolated against speed; Taylor’s law is a power relationship."
    },
    "id": "me-g24-60",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q60",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "min",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Equate the first two operating conditions. 60(60)^n=100(10)^n\\ \\Rightarrow\\ 6^n=\\frac53",
      "Taking logarithms gives n≈0.28510. The log base is arbitrary if used consistently. n=\\frac{\\ln(100/60)}{\\ln(60/10)}\\approx0.285097",
      "Use 80 T₃^n=60·60^n and solve for T₃. T_3=60\\left(\\frac{60}{80}\\right)^{1/n}",
      "The resulting tool life is 21.8735 min, which lies between the two given lives. T_3\\approx21.87\\ \\mathrm{min}"
    ]
  },
  {
    "number": 61,
    "page": 34,
    "prompt": "Aluminium is cast in a cube-shaped mold of side 20 mm, and in a sphere-shaped mold of diameter 20 mm. Mold material and pouring temperature are identical. Find the ratio of cube solidification time to sphere solidification time, as an integer.",
    "choices": [],
    "diagrams": [],
    "type": "NAT",
    "key": "1:1",
    "unit": "",
    "places": 0,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-manufacturing",
    "answer": "1",
    "solution": {
      "given": [
        "Cube side a=20 mm.",
        "Sphere diameter D=20 mm.",
        "Same casting metal, mold material and pouring conditions."
      ],
      "find": "Ratio of total solidification times.",
      "principle": "Chvorinov’s rule uses the casting modulus V/A; under identical conditions the mold constant cancels in a time ratio.",
      "steps": [
        {
          "title": "Write the time relation",
          "text": "For the usual identical-process comparison, ts=B(V/A)^n, with the same B and n for both shapes. The conclusion here does not depend on the exact common exponent.",
          "equation": "\\frac{t_c}{t_s}=\\left(\\frac{(V/A)_c}{(V/A)_s}\\right)^n"
        },
        {
          "title": "Find the cube modulus",
          "text": "Cube volume is a³and its cooling surface area 6 a².",
          "equation": "(V/A)_c=\\frac{a^3}{6a^2}=\\frac{20}{6}\\ \\mathrm{mm}"
        },
        {
          "title": "Find the sphere modulus",
          "text": "A sphere has volumeπD³/6 and areaπD², giving D/6.",
          "equation": "(V/A)_s=\\frac{\\pi D^3/6}{\\pi D^2}=\\frac{20}{6}\\ \\mathrm{mm}"
        },
        {
          "title": "Take the ratio",
          "text": "The casting moduli are exactly equal, so the solidification-time ratio is one.",
          "equation": "t_c/t_s=1^n=1"
        }
      ],
      "check": "Comparing volume alone would be misleading because the available heat-transfer area changes with shape too.",
      "trap": "Use the surface area of the complete three-dimensional casting, not just its projected area."
    },
    "id": "me-g24-61",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q61",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "For the usual identical-process comparison, ts=B(V/A)^n, with the same B and n for both shapes. The conclusion here does not depend on the exact common exponent. \\frac{t_c}{t_s}=\\left(\\frac{(V/A)_c}{(V/A)_s}\\right)^n",
      "Cube volume is a³and its cooling surface area 6 a². (V/A)_c=\\frac{a^3}{6a^2}=\\frac{20}{6}\\ \\mathrm{mm}",
      "A sphere has volumeπD³/6 and areaπD², giving D/6. (V/A)_s=\\frac{\\pi D^3/6}{\\pi D^2}=\\frac{20}{6}\\ \\mathrm{mm}",
      "The casting moduli are exactly equal, so the solidification-time ratio is one. t_c/t_s=1^n=1"
    ]
  },
  {
    "number": 62,
    "page": 34,
    "prompt": "A blanking operation on a 2 mm thick C20 steel sheet produces a circular disc of diameter 20 mm. An allowance of 0.04 is provided. Find the punch size in mm to 2 decimal places.",
    "choices": [],
    "diagrams": [],
    "type": "NAT",
    "key": "19.84:19.92",
    "unit": "mm",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-manufacturing",
    "answer": "19.84 mm under the dimensionless clearance-factor interpretation",
    "solution": {
      "given": [
        "Blank diameter 20 mm; sheet thickness 2 mm.",
        "Allowance factor 0.04; the paper does not give an explicit unit for this allowance."
      ],
      "find": "The punch diameter for blanking.",
      "principle": "In blanking the die fixes the blank’s outside dimension; the punch is smaller by twice the radial clearance.",
      "steps": [
        {
          "title": "Set the die size",
          "text": "The required disc is the blank, so the die opening is the desired 20 mm diameter. This is the opposite sizing reference from a piercing operation.",
          "equation": "D_{die}=20\\ \\mathrm{mm}"
        },
        {
          "title": "Interpret the stated factor",
          "text": "Taking 0.04 as the common dimensionless clearance factor gives radial clearance c=0.04 t=0.08 mm.",
          "equation": "c=0.04(2)=0.08\\ \\mathrm{mm}"
        },
        {
          "title": "Subtract both radial clearances",
          "text": "There is a radial clearance on each side of the circular punch, so the diameter difference is 2 c.",
          "equation": "D_{punch}=20-2(0.08)=19.84\\ \\mathrm{mm}"
        },
        {
          "title": "Record the source ambiguity",
          "text": "If 0.04 were intended as an already dimensional radial clearance in mm, the punch would be 19.92 mm. The final official interval 19.84–19.92 covers both. The primary dimensionless-factor result is 19.84 mm."
        }
      ],
      "check": "The punch must be smaller than the 20 mm die, consistent with clearance rather than interference.",
      "trap": "Do not add clearance to the punch in blanking, and do not silently assign units to the ambiguous allowance datum."
    },
    "id": "me-g24-62",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q62",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "mm",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "The required disc is the blank, so the die opening is the desired 20 mm diameter. This is the opposite sizing reference from a piercing operation. D_{die}=20\\ \\mathrm{mm}",
      "Taking 0.04 as the common dimensionless clearance factor gives radial clearance c=0.04 t=0.08 mm. c=0.04(2)=0.08\\ \\mathrm{mm}",
      "There is a radial clearance on each side of the circular punch, so the diameter difference is 2 c. D_{punch}=20-2(0.08)=19.84\\ \\mathrm{mm}",
      "If 0.04 were intended as an already dimensional radial clearance in mm, the punch would be 19.92 mm. The final official interval 19.84–19.92 covers both. The primary dimensionless-factor result is 19.84 mm."
    ]
  },
  {
    "number": 63,
    "page": 35,
    "prompt": "In arc welding, voltage and current are 30 V and 200 A. The joint cross-sectional area is 20 mm² and welding speed 5 mm/s. The paper states: “The heat required to melt the material is 20 J/s.” Find the percentage heat lost to the surroundings, to 2 decimal places.",
    "choices": [],
    "diagrams": [],
    "type": "NAT",
    "key": "MTA",
    "unit": "%",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "officialStatus": "Marks to all candidates in the official final key.",
    "topic": "me-manufacturing",
    "answer": "Marks to all — dimensional wording prevents a unique intended numerical answer",
    "solution": {
      "given": [
        "V=30 V; I=200 A.",
        "Joint area 20 mm²; travel speed 5 mm/s.",
        "Printed melting datum 20 J/s."
      ],
      "find": "The percentage of arc input heat lost.",
      "principle": "A heat balance needs compatible power units; distinguish melting power from volumetric melting energy.",
      "steps": [
        {
          "title": "Compute electrical input power",
          "text": "Arc voltage multiplied by current is the energy-supply rate.",
          "equation": "P_{in}=VI=30(200)=6000\\ \\mathrm W"
        },
        {
          "title": "Read the printed datum literally",
          "text": "The stated 20 J/s already means 20 W of melting power. Under that literal reading, the lost fraction would be(6000−20)/6000.",
          "equation": "f_{loss,literal}=\\left(1-\\frac{20}{6000}\\right)100\\approx99.67\\%"
        },
        {
          "title": "Explain the common alternative interpretation",
          "text": "If 20 J/mm³were intended instead, the melted-volume rate would be Av=20×5=100 mm³/s, requiring 2000 W and giving 66.67% loss. But this replaces the printed unit and cannot be assumed without acknowledgement.",
          "equation": "f_{loss,volumetric}=\\left(1-\\frac{20(20)(5)}{6000}\\right)100\\approx66.67\\%"
        },
        {
          "title": "Use the official resolution",
          "text": "Because the printed melting datum is problematic for the intended machining-energy calculation, the final official key awards marks to all. Show that status instead of claiming one of these interpretations as the uniquely intended answer."
        }
      ],
      "check": "Both possible energy balances have been displayed with their different unit assumptions, explaining why an unqualified answer would mislead.",
      "trap": "Do not multiply a datum already inJ/s by a volume flow rate; the resulting dimensions would not be power."
    },
    "id": "me-g24-63",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q63",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "%",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Arc voltage multiplied by current is the energy-supply rate. P_{in}=VI=30(200)=6000\\ \\mathrm W",
      "The stated 20 J/s already means 20 W of melting power. Under that literal reading, the lost fraction would be(6000−20)/6000. f_{loss,literal}=\\left(1-\\frac{20}{6000}\\right)100\\approx99.67\\%",
      "If 20 J/mm³were intended instead, the melted-volume rate would be Av=20×5=100 mm³/s, requiring 2000 W and giving 66.67% loss. But this replaces the printed unit and cannot be assumed without acknowledgement. f_{loss,volumetric}=\\left(1-\\frac{20(20)(5)}{6000}\\right)100\\approx66.67\\%",
      "Because the printed melting datum is problematic for the intended machining-energy calculation, the final official key awards marks to all. Show that status instead of claiming one of these interpretations as the uniquely intended answer."
    ]
  },
  {
    "number": 64,
    "page": 35,
    "prompt": "A flat C60 steel surface, 100 mm long and 200 mm wide, is produced by an HSS slab-mill cutter. The cutter has 8 teeth, diameter 100 mm and width 200 mm. Feed per tooth is 0.1 mm, cutting speed 20 m/min and depth of cut 2 mm. Find the time to machine the entire surface in minutes, to 2 decimal places.",
    "choices": [],
    "diagrams": [],
    "type": "NAT",
    "key": "2.20:2.65",
    "unit": "min",
    "places": 2,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-manufacturing",
    "answer": "2.24 min (with the standard single approach-length allowance)",
    "solution": {
      "given": [
        "Length 100 mm, width 200 mm; cutter matches width 200 mm.",
        "D=100 mm, z=8 teeth, fz=0.1 mm/tooth.",
        "V=20 m/min; depth d=2 mm."
      ],
      "find": "Time for one full-width slab-milling pass.",
      "principle": "Milling time is feed travel divided by table feed; allow for the cutter’s geometric approach at the start.",
      "steps": [
        {
          "title": "Convert cutting speed to spindle speed",
          "text": "Use diameter in mm with cutting speed converted to mm/min.",
          "equation": "N=\\frac{1000V}{\\pi D}=\\frac{20000}{100\\pi}\\approx63.662\\ \\mathrm{rev/min}"
        },
        {
          "title": "Compute table feed",
          "text": "Feed per tooth multiplied by tooth count and revolutions per minute gives linear feed speed.",
          "equation": "v_f=f_z zN=0.1(8)(63.662)\\approx50.930\\ \\mathrm{mm/min}"
        },
        {
          "title": "Include geometric approach",
          "text": "For slab milling, the usual approach distance is√[d(D−d)]=√(2×98)=14 mm. The standard travel isL+A=114 mm; the cutter width covers the surface in one pass.",
          "equation": "A=\\sqrt{d(D-d)}=14\\ \\mathrm{mm}"
        },
        {
          "title": "Calculate and qualify the result",
          "text": "Time=114/50.930=2.2384 min, or 2.24 min. The official interval 2.20–2.65 allows the alternative inclusion of an additional exit/overtravel allowance; none is explicitly specified in the stem.",
          "equation": "t=\\frac{100+14}{50.930}\\approx2.24\\ \\mathrm{min}"
        }
      ],
      "check": "A second 14 mm allowance would give 128/50.930≈2.51 min, also inside the official range; the geometric convention has been stated transparently.",
      "trap": "The feed per tooth is not the table feed; multiply it by both number of teeth and RPM."
    },
    "id": "me-g24-64",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q64",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "min",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Use diameter in mm with cutting speed converted to mm/min. N=\\frac{1000V}{\\pi D}=\\frac{20000}{100\\pi}\\approx63.662\\ \\mathrm{rev/min}",
      "Feed per tooth multiplied by tooth count and revolutions per minute gives linear feed speed. v_f=f_z zN=0.1(8)(63.662)\\approx50.930\\ \\mathrm{mm/min}",
      "For slab milling, the usual approach distance is√[d(D−d)]=√(2×98)=14 mm. The standard travel isL+A=114 mm; the cutter width covers the surface in one pass. A=\\sqrt{d(D-d)}=14\\ \\mathrm{mm}",
      "Time=114/50.930=2.2384 min, or 2.24 min. The official interval 2.20–2.65 allows the alternative inclusion of an additional exit/overtravel allowance; none is explicitly specified in the stem. t=\\frac{100+14}{50.930}\\approx2.24\\ \\mathrm{min}"
    ]
  },
  {
    "number": 65,
    "page": 35,
    "prompt": "Four suppliers A,B,C,D each have capacity 300 units. Four retailers I,II,III,IV each demand 300 units. Per-unit transport costs (rupees), in retailer order I–IV, are A=(11,16,19,13), B=(5,10,7,8), C=(12,14,17,11), D=(8,15,11,9). Find the minimum total transportation cost in rupees, as an integer.",
    "choices": [],
    "diagrams": [],
    "type": "NAT",
    "key": "12300:12300",
    "unit": "rupees",
    "places": 0,
    "sources": [
      "https://gate2024.iisc.ac.in/wp-content/uploads/2024/MEFinalAnswerKey.pdf"
    ],
    "topic": "me-or",
    "answer": "12300 rupees",
    "solution": {
      "given": [
        "Each supplier capacity=300 units; each retailer demand=300 units.",
        "Cost rows: A(11, 16, 19, 13), B(5, 10, 7, 8), C(12, 14, 17, 11), D(8, 15, 11, 9)."
      ],
      "find": "Minimum total transport cost.",
      "principle": "Because all row supplies and column demands are equal, the transportation polytope scales to a doubly stochastic assignment problem; an optimal full assignment exists.",
      "steps": [
        {
          "title": "Find a feasible low-cost assignment",
          "text": "Send A→I, B→III, C→II, D→IV, each with 300 units. This meets every capacity and demand exactly.",
          "equation": "c_{AI}+c_{BIII}+c_{CII}+c_{DIV}=11+7+14+9=41"
        },
        {
          "title": "Compute its total cost",
          "text": "The unit-cost assignment sum 41 must be multiplied by 300 units.",
          "equation": "C=300(41)=12300\\ \\text{rupees}"
        },
        {
          "title": "Certify optimality with dual potentials",
          "text": "Choose row potentials u=(0,−6,−1,−3) and column potentials v=(11,15,13,12). For every route they satisfy uᵢ+vⱼ≤cᵢⱼ, and the four used routes have equality. Their combined sum is41, certifying a unit-cost lower bound of41.",
          "equation": "\\sum_i u_i+\\sum_j v_j=(-10)+51=41"
        },
        {
          "title": "Conclude from matching bounds",
          "text": "The dual lower bound is 300×41=12300 rupees, and the feasible assignment attains that bound. Therefore no split or alternate assignment can cost less.",
          "equation": "C_{min}=12300\\ \\text{rupees}"
        }
      ],
      "check": "Each of the four chosen routes carries 300 units; total supply and total demand are both 1200 units.",
      "trap": "Do not multiply the assignment sum by 1200; each of its four route costs already represents one 300-unit allocation."
    },
    "id": "me-g24-65",
    "paperId": "me-gate-2024",
    "ref": "GATE ME 2024 · Q65",
    "exam": "gate",
    "file": "me/ME2024.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "rupees",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Send A→I, B→III, C→II, D→IV, each with 300 units. This meets every capacity and demand exactly. c_{AI}+c_{BIII}+c_{CII}+c_{DIV}=11+7+14+9=41",
      "The unit-cost assignment sum 41 must be multiplied by 300 units. C=300(41)=12300\\ \\text{rupees}",
      "Choose row potentials u=(0,−6,−1,−3) and column potentials v=(11,15,13,12). For every route they satisfy uᵢ+vⱼ≤cᵢⱼ, and the four used routes have equality. Their combined sum is41, certifying a unit-cost lower bound of41. \\sum_i u_i+\\sum_j v_j=(-10)+51=41",
      "The dual lower bound is 300×41=12300 rupees, and the feasible assignment attains that bound. Therefore no split or alternate assignment can cost less. C_{min}=12300\\ \\text{rupees}"
    ]
  },
  {
    "number": 1,
    "topic": "me-apt",
    "page": 1,
    "prompt": "Fish : Shoal :: Lion : _______\nSelect the correct option to complete the analogy.",
    "choices": [
      "Pride",
      "School",
      "Forest",
      "Series"
    ],
    "answer": "A — Pride",
    "type": "MCQ",
    "key": "A",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Fish : Shoal"
      ],
      "find": "The collective noun for a group of lions.",
      "principle": "An analogy must preserve the relationship between the first pair of terms, not merely a common association.",
      "steps": [
        {
          "title": "Identify the relationship",
          "text": "A shoal is a group of fish. The relation is animal to the collective name of its group."
        },
        {
          "title": "Apply the same relation",
          "text": "A group of lions is called a pride. Therefore Lion : Pride preserves the same animal-to-group relation."
        },
        {
          "title": "Eliminate the distractors",
          "text": "School is another collective noun for fish, forest is a habitat rather than a group of lions, and series is a general ordered collection."
        },
        {
          "title": "Complete the analogy",
          "text": "The completed analogy reads Fish : Shoal :: Lion : Pride. Select option A."
        }
      ],
      "check": "Both pairs name a group of the animal appearing first.",
      "trap": "Do not choose a habitat such as forest; the first pair does not describe a habitat."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-1",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q1",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Pride",
        "School",
        "Forest",
        "Series"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A shoal is a group of fish. The relation is animal to the collective name of its group.",
      "A group of lions is called a pride. Therefore Lion : Pride preserves the same animal-to-group relation.",
      "School is another collective noun for fish, forest is a habitat rather than a group of lions, and series is a general ordered collection.",
      "The completed analogy reads Fish : Shoal :: Lion : Pride. Select option A."
    ]
  },
  {
    "number": 2,
    "topic": "me-apt",
    "page": 2,
    "prompt": "Identify the grammatically correct sentence:",
    "choices": [
      "It is I who am responsible for this fiasco.",
      "It is myself who is responsible for this fiasco.",
      "It is I who is responsible for this fiasco.",
      "It is I who are responsible for this fiasco."
    ],
    "answer": "A — It is I who am responsible for this fiasco.",
    "type": "MCQ",
    "key": "A",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Four alternative cleft sentences"
      ],
      "find": "The sentence with correct pronoun case and subject–verb agreement.",
      "principle": "In the formal construction “It is I who …”, the relative pronoun who refers to I and takes the corresponding first-person verb.",
      "steps": [
        {
          "title": "Locate the antecedent",
          "text": "The clause who … responsible identifies I. The relative-clause verb must agree with that first-person singular antecedent."
        },
        {
          "title": "Choose the verb",
          "text": "The first-person singular present form of be is am, producing I who am responsible."
        },
        {
          "title": "Check the pronoun",
          "text": "In this formal cleft construction I is the expected subject pronoun. Myself is reflexive and is not used as the subject complement here."
        },
        {
          "title": "Compare all options",
          "text": "A uses I and am. B misuses myself, C uses third-person is, and D uses are. Only A is correct."
        }
      ],
      "check": "Read the relative clause as I am responsible to verify agreement.",
      "trap": "Do not make who agree with the introductory it; who refers to I."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-2",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q2",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "It is I who am responsible for this fiasco.",
        "It is myself who is responsible for this fiasco.",
        "It is I who is responsible for this fiasco.",
        "It is I who are responsible for this fiasco."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The clause who … responsible identifies I. The relative-clause verb must agree with that first-person singular antecedent.",
      "The first-person singular present form of be is am, producing I who am responsible.",
      "In this formal cleft construction I is the expected subject pronoun. Myself is reflexive and is not used as the subject complement here.",
      "A uses I and am. B misuses myself, C uses third-person is, and D uses are. Only A is correct."
    ]
  },
  {
    "number": 3,
    "topic": "me-apt",
    "page": 3,
    "prompt": "Two cars, P and Q, start from a point X in India at 10 AM. Car P travels North with a speed of 25 km/h and car Q travels East with a speed of 30 km/h. Car P travels continuously but car Q stops for some time after travelling for one hour. If both the cars are at the same distance from X at 11:30 AM, for how long (in minutes) did car Q stop?",
    "choices": [
      "10",
      "12",
      "15",
      "18"
    ],
    "answer": "C — 15 minutes",
    "type": "MCQ",
    "key": "C",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "P: 25 km/h without stopping",
        "Q: 30 km/h with a stop",
        "Elapsed time: 1.5 h"
      ],
      "find": "Q’s stopped time.",
      "principle": "Each car moves on a straight radial path from X, so its distance from X equals speed multiplied by its actual driving time.",
      "steps": [
        {
          "title": "Find P’s distance",
          "text": "P travels for 1.5 hours at 25 km/h. Its distance from X is 37.5 km.",
          "equation": "d_P=25(1.5)=37.5\\ \\mathrm{km}"
        },
        {
          "title": "Use the equal-distance condition",
          "text": "Q must also be 37.5 km from X. At 30 km/h its total driving time is 1.25 h.",
          "equation": "t_{Q,\\mathrm{drive}}=\\frac{37.5}{30}=1.25\\ \\mathrm h"
        },
        {
          "title": "Subtract driving time from elapsed time",
          "text": "The elapsed time is 1.50 h, so Q spends 0.25 h stationary.",
          "equation": "t_{\\mathrm{stop}}=1.50-1.25=0.25\\ \\mathrm h"
        },
        {
          "title": "Convert to minutes",
          "text": "Multiply hours by 60 to obtain 15 minutes. Select C.",
          "equation": "0.25\\times60=15\\ \\mathrm{min}"
        }
      ],
      "check": "Q drives 30 km in the first hour and the remaining 7.5 km in 15 min, leaving 15 min for its stop.",
      "trap": "Do not calculate the distance between the cars; the condition concerns each car’s distance from X."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-3",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q3",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "10",
        "12",
        "15",
        "18"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "P travels for 1.5 hours at 25 km/h. Its distance from X is 37.5 km. d_P=25(1.5)=37.5\\ \\mathrm{km}",
      "Q must also be 37.5 km from X. At 30 km/h its total driving time is 1.25 h. t_{Q,\\mathrm{drive}}=\\frac{37.5}{30}=1.25\\ \\mathrm h",
      "The elapsed time is 1.50 h, so Q spends 0.25 h stationary. t_{\\mathrm{stop}}=1.50-1.25=0.25\\ \\mathrm h",
      "Multiply hours by 60 to obtain 15 minutes. Select C. 0.25\\times60=15\\ \\mathrm{min}"
    ]
  },
  {
    "number": 4,
    "topic": "me-apt",
    "page": 4,
    "prompt": "The ceiling function of a real number \\(x\\), denoted by \\(ce(x)\\), is defined as the smallest integer that is greater than or equal to \\(x\\). Similarly, the floor function, denoted by \\(fl(x)\\), is defined as the largest integer that is smaller than or equal to \\(x\\). Which one of the following statements is NOT correct for all possible values of \\(x\\)?",
    "choices": [
      "\\(ce(x)\\ge x\\)",
      "\\(fl(x)\\le x\\)",
      "\\(ce(x)\\ge fl(x)\\)",
      "\\(fl(x)<ce(x)\\)"
    ],
    "answer": "D — The strict inequality fails for integer x",
    "type": "MCQ",
    "key": "D",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Definitions of ceiling and floor"
      ],
      "find": "The statement that is not universally true.",
      "principle": "A universal inequality can be disproved with one valid counterexample.",
      "steps": [
        {
          "title": "Apply the definitions",
          "text": "By definition the ceiling is at least x and the floor is at most x. Thus A and B hold for every real x."
        },
        {
          "title": "Compare floor and ceiling",
          "text": "Combining the defining inequalities gives floor(x) ≤ x ≤ ceiling(x). This establishes C."
        },
        {
          "title": "Test the boundary case of an integer",
          "text": "For x=2 both floor and ceiling equal 2. A strict inequality would require 2<2, which is false.",
          "equation": "fl(2)=ce(2)=2"
        },
        {
          "title": "Identify the failed statement",
          "text": "For a non-integer, ceiling exceeds floor by one; for an integer they are equal. D therefore fails for some allowed x and is the required answer."
        }
      ],
      "check": "The weak inequality floor(x)≤ceiling(x) is universal; strict inequality is not.",
      "trap": "Testing only non-integers misses the equality case."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-4",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q4",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(ce(x)\\ge x\\)",
        "\\(fl(x)\\le x\\)",
        "\\(ce(x)\\ge fl(x)\\)",
        "\\(fl(x)<ce(x)\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "By definition the ceiling is at least x and the floor is at most x. Thus A and B hold for every real x.",
      "Combining the defining inequalities gives floor(x) ≤ x ≤ ceiling(x). This establishes C.",
      "For x=2 both floor and ceiling equal 2. A strict inequality would require 2<2, which is false. fl(2)=ce(2)=2",
      "For a non-integer, ceiling exceeds floor by one; for an integer they are equal. D therefore fails for some allowed x and is the required answer."
    ]
  },
  {
    "number": 5,
    "topic": "me-apt",
    "page": 5,
    "prompt": "P and Q play chess frequently against each other. Of these matches, P has won 80% of the matches, drawn 15% of the matches and lost 5% of the matches. If they play 3 more matches, what is the probability of P winning exactly 2 of these 3 matches?",
    "choices": [
      "\\(48/125\\)",
      "\\(16/125\\)",
      "\\(16/25\\)",
      "\\(25/48\\)"
    ],
    "answer": "A — 48/125",
    "type": "MCQ",
    "key": "A",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Win probability p=0.8",
        "Three matches; exactly two wins"
      ],
      "find": "Probability of exactly two wins, using independent matches with the stated constant probabilities.",
      "principle": "Count arrangements of the two wins and treat either a draw or a loss as the one non-win.",
      "steps": [
        {
          "title": "Combine the non-winning outcomes",
          "text": "A non-win may be either a draw or a loss. Its probability is 0.15+0.05=0.20."
        },
        {
          "title": "Evaluate one arrangement",
          "text": "For the order win–win–non-win, independence gives probability 0.8²×0.2.",
          "equation": "p^2(1-p)=0.8^2(0.2)=0.128"
        },
        {
          "title": "Count the possible positions of the non-win",
          "text": "The non-win can be first, second or third. These three mutually exclusive arrangements have equal probability.",
          "equation": "\\binom32=3"
        },
        {
          "title": "Add the three arrangements",
          "text": "The probability is 3×0.128=0.384=48/125. Select A.",
          "equation": "P(X=2)=\\binom32(0.8)^2(0.2)=\\frac{48}{125}"
        }
      ],
      "check": "The result is below one and includes both draws and losses in the third game.",
      "trap": "Using only the 5% loss probability wrongly excludes two-win, one-draw sequences."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-5",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q5",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(48/125\\)",
        "\\(16/125\\)",
        "\\(16/25\\)",
        "\\(25/48\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A non-win may be either a draw or a loss. Its probability is 0.15+0.05=0.20.",
      "For the order win–win–non-win, independence gives probability 0.8²×0.2. p^2(1-p)=0.8^2(0.2)=0.128",
      "The non-win can be first, second or third. These three mutually exclusive arrangements have equal probability. \\binom32=3",
      "The probability is 3×0.128=0.384=48/125. Select A. P(X=2)=\\binom32(0.8)^2(0.2)=\\frac{48}{125}"
    ]
  },
  {
    "number": 6,
    "topic": "me-apt",
    "page": 6,
    "prompt": "Identify the option that has the most appropriate sequence such that a coherent paragraph is formed:\nP. At once, without thinking much, people rushed towards the city in hordes with the sole aim of grabbing as much gold as they could.\nQ. However, little did they realize about the impending hardships they would have to face on their way to the city: miles of mud, unfriendly forests, hungry beasts and inimical local lords – all of which would reduce their chances of getting gold to almost zero.\nR. All of them thought that easily they could lay their hands on gold and become wealthy overnight.\nS. About a hundred years ago, the news that gold had been discovered in Kolar spread like wildfire and the whole State was in raptures.",
    "choices": [
      "P → Q → R → S",
      "Q → S → R → P",
      "S → Q → P → R",
      "S → P → R → Q"
    ],
    "answer": "D — S → P → R → Q",
    "type": "MCQ",
    "key": "D",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Sentences P, Q, R and S"
      ],
      "find": "The coherent narrative order.",
      "principle": "Introduce the setting before references to its people, then place a contrasting however after the expectation it contradicts.",
      "steps": [
        {
          "title": "Choose the opening sentence",
          "text": "S introduces the time, discovery of gold, place Kolar and public excitement. The other sentences presume this background."
        },
        {
          "title": "Place the immediate reaction",
          "text": "P starts At once and describes people rushing toward the city in reaction to the news. It naturally follows S."
        },
        {
          "title": "Explain the people’s expectation",
          "text": "R refers back to those people as All of them and explains why they rushed: they expected easy wealth."
        },
        {
          "title": "Place the contrast last",
          "text": "Q begins However and contrasts their confidence with the unrecognized hardships. The full order is S–P–R–Q, option D."
        }
      ],
      "check": "The reference All of them has an antecedent in P, and However has an optimistic expectation in R to oppose.",
      "trap": "Putting Q directly after S weakens its contrast and interrupts the reaction–expectation sequence."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-6",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q6",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "P → Q → R → S",
        "Q → S → R → P",
        "S → Q → P → R",
        "S → P → R → Q"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "S introduces the time, discovery of gold, place Kolar and public excitement. The other sentences presume this background.",
      "P starts At once and describes people rushing toward the city in reaction to the news. It naturally follows S.",
      "R refers back to those people as All of them and explains why they rushed: they expected easy wealth.",
      "Q begins However and contrasts their confidence with the unrecognized hardships. The full order is S–P–R–Q, option D."
    ]
  },
  {
    "number": 7,
    "topic": "me-apt",
    "page": 7,
    "prompt": "If HIDE and CAGE are coded as 19-23-7-11 and 5-2-17-11 respectively, then what is the code for HIGH?",
    "choices": [
      "5-17-1-2",
      "17-19-13-17",
      "13-3-1-2",
      "19-23-17-19"
    ],
    "answer": "D — 19-23-17-19",
    "type": "MCQ",
    "key": "D",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "HIDE → 19-23-7-11",
        "CAGE → 5-2-17-11"
      ],
      "find": "The code obtained by matching the already specified letters.",
      "principle": "Use the positional letter-to-code correspondence from the supplied examples; no new encoding rule is needed for letters already present.",
      "steps": [
        {
          "title": "Read the first example",
          "text": "Matching the four positions of HIDE gives H→19, I→23, D→7 and E→11."
        },
        {
          "title": "Read the needed new mapping",
          "text": "The third letter in CAGE is G and its third code is 17, so G→17. E→11 is consistent in both examples."
        },
        {
          "title": "Encode the target in order",
          "text": "HIGH contains H, I, G and H. Substitute the four known codes in exactly that order."
        },
        {
          "title": "Select the matching option",
          "text": "The resulting sequence is 19-23-17-19. The repeated H must produce the repeated 19 at the two ends, so choose D."
        }
      ],
      "check": "The output’s first and last entries are equal because the target begins and ends with H.",
      "trap": "Do not encode letters by alphabetical positions when the supplied correspondence already determines the answer."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-7",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q7",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "5-17-1-2",
        "17-19-13-17",
        "13-3-1-2",
        "19-23-17-19"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Matching the four positions of HIDE gives H→19, I→23, D→7 and E→11.",
      "The third letter in CAGE is G and its third code is 17, so G→17. E→11 is consistent in both examples.",
      "HIGH contains H, I, G and H. Substitute the four known codes in exactly that order.",
      "The resulting sequence is 19-23-17-19. The repeated H must produce the repeated 19 at the two ends, so choose D."
    ]
  },
  {
    "number": 8,
    "topic": "me-apt",
    "page": 8,
    "prompt": "The given figure is reflected about the horizontal dashed line and then rotated clockwise by 90° about an axis perpendicular to the plane of the figure. Which one of the following options correctly shows the resultant figure?\nNote: The figures shown are representative.",
    "choices": [
      "Figure A",
      "Figure B",
      "Figure C",
      "Figure D"
    ],
    "answer": "B — Figure B",
    "type": "MCQ",
    "key": "B",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "The source square contains a lightning shape, a corner shape, a bent double arrow and a crescent."
      ],
      "find": "The figure after the stated reflection and clockwise rotation.",
      "principle": "Apply the transformations in the given order to both the positions and orientations of the objects.",
      "steps": [
        {
          "title": "Reflect about the horizontal line",
          "text": "Reflection reverses vertical position relative to that line but preserves horizontal position. The two objects in the original top row become the bottom row of the reflected square."
        },
        {
          "title": "Apply the clockwise quarter-turn",
          "text": "A clockwise 90° rotation maps a relative vector (x,y) to (y,−x). Combining it with the reflection (x,y)→(x,−y) maps the original vector to (−y,−x).",
          "equation": "(x,y)\\xrightarrow{\\mathrm{reflect}}(x,-y)\\xrightarrow{90^\\circ\\ CW}(-y,-x)"
        },
        {
          "title": "Track the object locations",
          "text": "The original lightning at top-left remains at top-left; the bent arrow originally bottom-left goes to top-right; the corner shape originally top-right goes to bottom-left; the crescent originally bottom-right remains at bottom-right."
        },
        {
          "title": "Check the object orientations",
          "text": "Transform each object’s arms and opening as well as its location. Only option B has the lightning, arrow, corner and upward-opening crescent in the transformed orientations."
        }
      ],
      "check": "Tracking all four objects rules out a candidate that gets only the object positions right.",
      "trap": "Reflection and rotation do not generally commute; reversing their order produces a different result."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-8-diagram-1.svg",
        "alt": "Original four-object square and horizontal reflection axis"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g25-8-choice-1.svg",
        "alt": "Option A"
      },
      {
        "src": "./native-figures/me-g25-8-choice-2.svg",
        "alt": "Option B"
      },
      {
        "src": "./native-figures/me-g25-8-choice-3.svg",
        "alt": "Option C"
      },
      {
        "src": "./native-figures/me-g25-8-choice-4.svg",
        "alt": "Option D"
      }
    ],
    "id": "me-g25-8",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q8",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Figure A",
        "Figure B",
        "Figure C",
        "Figure D"
      ]
    },
    "steps": [
      "Reflection reverses vertical position relative to that line but preserves horizontal position. The two objects in the original top row become the bottom row of the reflected square.",
      "A clockwise 90° rotation maps a relative vector (x,y) to (y,−x). Combining it with the reflection (x,y)→(x,−y) maps the original vector to (−y,−x). (x,y)\\xrightarrow{\\mathrm{reflect}}(x,-y)\\xrightarrow{90^\\circ\\ CW}(-y,-x)",
      "The original lightning at top-left remains at top-left; the bent arrow originally bottom-left goes to top-right; the corner shape originally top-right goes to bottom-left; the crescent originally bottom-right remains at bottom-right.",
      "Transform each object’s arms and opening as well as its location. Only option B has the lightning, arrow, corner and upward-opening crescent in the transformed orientations."
    ]
  },
  {
    "number": 9,
    "topic": "me-apt",
    "page": 9,
    "prompt": "Which one of the following options has the correct sequence of objects arranged in the increasing number of mirror lines (lines of symmetry)?",
    "choices": [
      "Circle; Square; Equilateral triangle; Isosceles triangle",
      "Isosceles triangle; Equilateral triangle; Square; Circle",
      "Equilateral triangle; Isosceles triangle; Square; Circle",
      "Isosceles triangle; Square; Equilateral triangle; Circle"
    ],
    "answer": "B — Isosceles triangle; Equilateral triangle; Square; Circle",
    "type": "MCQ",
    "key": "B",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "The four standard shapes named in the choices"
      ],
      "find": "Their increasing order by number of mirror-symmetry axes.",
      "principle": "Count reflection axes, not rotational-symmetry orders or the number of sides.",
      "steps": [
        {
          "title": "Count the triangle axes",
          "text": "A non-equilateral isosceles triangle has one mirror line, through its apex and base midpoint. An equilateral triangle has three, one through each vertex and opposite-side midpoint."
        },
        {
          "title": "Count the square axes",
          "text": "A square has four mirror lines: its two diagonals and the two lines joining midpoints of opposite sides."
        },
        {
          "title": "Count the circle axes",
          "text": "Every diameter is a mirror line of a circle, so a circle has infinitely many."
        },
        {
          "title": "Arrange the counts",
          "text": "The increasing sequence of counts is 1, 3, 4, infinity. It corresponds to isosceles triangle, equilateral triangle, square, circle: B."
        }
      ],
      "check": "Each shape’s stated mirror reflects the entire boundary onto itself.",
      "trap": "The circle does not have merely one symmetry line; every diameter works."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-9",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q9",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Circle; Square; Equilateral triangle; Isosceles triangle",
        "Isosceles triangle; Equilateral triangle; Square; Circle",
        "Equilateral triangle; Isosceles triangle; Square; Circle",
        "Isosceles triangle; Square; Equilateral triangle; Circle"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A non-equilateral isosceles triangle has one mirror line, through its apex and base midpoint. An equilateral triangle has three, one through each vertex and opposite-side midpoint.",
      "A square has four mirror lines: its two diagonals and the two lines joining midpoints of opposite sides.",
      "Every diameter is a mirror line of a circle, so a circle has infinitely many.",
      "The increasing sequence of counts is 1, 3, 4, infinity. It corresponds to isosceles triangle, equilateral triangle, square, circle: B."
    ]
  },
  {
    "number": 10,
    "topic": "me-apt",
    "page": 9,
    "prompt": "A final year student appears for placement interview in two companies, S and T. Based on her interview performance, she estimates the probability of receiving job offers from companies S and T to be 0.8 and 0.6, respectively. Let \\(p\\) be the probability that she receives job offers from both the companies. Select the most appropriate option.",
    "choices": [
      "\\(0\\le p\\le0.2\\)",
      "\\(0.4\\le p\\le0.6\\)",
      "\\(0.2\\le p\\le0.4\\)",
      "\\(0.6\\le p\\le1.0\\)"
    ],
    "answer": "B — 0.4 ≤ p ≤ 0.6",
    "type": "MCQ",
    "key": "B",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "P(S)=0.8",
        "P(T)=0.6",
        "No independence assumption is provided."
      ],
      "find": "The possible range of P(S∩T).",
      "principle": "The intersection is bounded above by either event and below by inclusion–exclusion with union probability at most one.",
      "steps": [
        {
          "title": "Obtain the upper bound",
          "text": "Receiving both offers implies receiving the T offer, so P(S∩T) cannot exceed P(T)=0.6. It also cannot exceed 0.8.",
          "equation": "p\\le\\min(0.8,0.6)=0.6"
        },
        {
          "title": "Write inclusion–exclusion",
          "text": "The probability of at least one offer equals the sum of the two individual probabilities minus their overlap.",
          "equation": "P(S\\cup T)=0.8+0.6-p=1.4-p"
        },
        {
          "title": "Use the probability ceiling",
          "text": "The union cannot exceed 1. Hence 1.4−p≤1, which requires p≥0.4."
        },
        {
          "title": "Combine the bounds",
          "text": "The complete feasible range is 0.4≤p≤0.6, exactly option B. Multiplying 0.8 by 0.6 would assume unprovided independence."
        }
      ],
      "check": "At p=0.4 the union is 1; at p=0.6 every T offer occurs together with an S offer. Both endpoints are possible.",
      "trap": "Do not silently assume independent company decisions."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-10",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q10",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(0\\le p\\le0.2\\)",
        "\\(0.4\\le p\\le0.6\\)",
        "\\(0.2\\le p\\le0.4\\)",
        "\\(0.6\\le p\\le1.0\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Receiving both offers implies receiving the T offer, so P(S∩T) cannot exceed P(T)=0.6. It also cannot exceed 0.8. p\\le\\min(0.8,0.6)=0.6",
      "The probability of at least one offer equals the sum of the two individual probabilities minus their overlap. P(S\\cup T)=0.8+0.6-p=1.4-p",
      "The union cannot exceed 1. Hence 1.4−p≤1, which requires p≥0.4.",
      "The complete feasible range is 0.4≤p≤0.6, exactly option B. Multiplying 0.8 by 0.6 would assume unprovided independence."
    ]
  },
  {
    "number": 11,
    "topic": "me-math",
    "page": 10,
    "prompt": "Let A and B be real symmetric matrices of same size. Which one of the following options is correct?",
    "choices": [
      "\\(A^T=A^{-1}\\)",
      "\\(AB=BA\\)",
      "\\((AB)^T=B^TA^T\\)",
      "\\(A=A^{-1}\\)"
    ],
    "answer": "C — (AB)ᵀ=BᵀAᵀ",
    "type": "MCQ",
    "key": "C",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "A and B are real symmetric square matrices of the same size."
      ],
      "find": "The identity that always holds.",
      "principle": "Transposing a product reverses the order of its factors, independently of symmetry.",
      "steps": [
        {
          "title": "Use the product transpose identity",
          "text": "For any conformable matrices, the (i,j) entry of (AB)ᵀ equals the (j,i) entry of AB. Expanding that entry gives the product BᵀAᵀ.",
          "equation": "(AB)^T=B^TA^T"
        },
        {
          "title": "Apply what symmetry actually means",
          "text": "Symmetry means Aᵀ=A and Bᵀ=B. It does not imply that either matrix is its own inverse."
        },
        {
          "title": "Reject the inverse claims",
          "text": "For example A=2I is symmetric, but Aᵀ=2I while A⁻¹=I/2. Thus A and D are not general consequences of symmetry."
        },
        {
          "title": "Reject automatic commutativity",
          "text": "Two symmetric matrices need not commute. For example A=diag(1,2), B=[[0,1],[1,0]] give AB≠BA. Only C is universal."
        }
      ],
      "check": "The identity in C remains valid even when AB is not symmetric.",
      "trap": "Symmetric is different from orthogonal and does not mean self-inverse."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-11",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q11",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(A^T=A^{-1}\\)",
        "\\(AB=BA\\)",
        "\\((AB)^T=B^TA^T\\)",
        "\\(A=A^{-1}\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For any conformable matrices, the (i,j) entry of (AB)ᵀ equals the (j,i) entry of AB. Expanding that entry gives the product BᵀAᵀ. (AB)^T=B^TA^T",
      "Symmetry means Aᵀ=A and Bᵀ=B. It does not imply that either matrix is its own inverse.",
      "For example A=2I is symmetric, but Aᵀ=2I while A⁻¹=I/2. Thus A and D are not general consequences of symmetry.",
      "Two symmetric matrices need not commute. For example A=diag(1,2), B=[[0,1],[1,0]] give AB≠BA. Only C is universal."
    ]
  },
  {
    "number": 12,
    "topic": "me-math",
    "page": 10,
    "prompt": "For the differential equation \\[\\frac{\\partial^2u}{\\partial x^2}+\\frac{\\partial^2u}{\\partial y^2}=0,\\qquad0\\le x\\le1,\\ 0\\le y\\le1,\\] which one of the following options is correct?",
    "choices": [
      "\\(u=e^{x+y}\\) is a solution for all x and y",
      "\\(u=e^x\\sin y\\) is a solution for all x and y",
      "\\(u=\\sin x\\sin y\\) is a solution for all x and y",
      "\\(u=\\cos x\\cos y\\) is a solution for all x and y"
    ],
    "answer": "B — u=eˣ sin y",
    "type": "MCQ",
    "key": "B",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "The two-dimensional Laplace equation."
      ],
      "find": "Which candidate has identically zero Laplacian on the domain.",
      "principle": "Differentiate each candidate twice in x and y; a solution must make their sum zero at every point.",
      "steps": [
        {
          "title": "Test the exponential–sine candidate",
          "text": "For u=eˣ sin y, differentiating twice with respect to x reproduces u, while differentiating twice with respect to y produces −u.",
          "equation": "u_{xx}=e^x\\sin y,\\qquad u_{yy}=-e^x\\sin y"
        },
        {
          "title": "Add the derivatives",
          "text": "The two terms cancel identically, giving uxx+uyy=0 throughout the stated rectangle."
        },
        {
          "title": "Eliminate the other exponential",
          "text": "For e^(x+y), both second derivatives equal the original function. Their sum is 2e^(x+y), which is nonzero."
        },
        {
          "title": "Eliminate the trigonometric products",
          "text": "For sin x sin y and cos x cos y, each second derivative is −u, so the Laplacian is −2u rather than identically zero. Thus only B satisfies the PDE."
        }
      ],
      "check": "The claim concerns the PDE only; no boundary values were supplied that would select a unique solution.",
      "trap": "A function that makes the PDE zero at isolated points is not a solution for all x and y."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-12",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q12",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(u=e^{x+y}\\) is a solution for all x and y",
        "\\(u=e^x\\sin y\\) is a solution for all x and y",
        "\\(u=\\sin x\\sin y\\) is a solution for all x and y",
        "\\(u=\\cos x\\cos y\\) is a solution for all x and y"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For u=eˣ sin y, differentiating twice with respect to x reproduces u, while differentiating twice with respect to y produces −u. u_{xx}=e^x\\sin y,\\qquad u_{yy}=-e^x\\sin y",
      "The two terms cancel identically, giving uxx+uyy=0 throughout the stated rectangle.",
      "For e^(x+y), both second derivatives equal the original function. Their sum is 2e^(x+y), which is nonzero.",
      "For sin x sin y and cos x cos y, each second derivative is −u, so the Laplacian is −2u rather than identically zero. Thus only B satisfies the PDE."
    ]
  },
  {
    "number": 13,
    "topic": "me-math",
    "page": 11,
    "prompt": "The divergence of the curl of a vector field is",
    "choices": [
      "the magnitude of this vector field",
      "the argument of this vector field",
      "the magnitude of the curl of this vector field",
      "zero"
    ],
    "answer": "D — Zero",
    "type": "MCQ",
    "key": "D",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "A sufficiently smooth vector field."
      ],
      "find": "The divergence of its curl.",
      "principle": "Mixed second partial derivatives cancel in the divergence-of-curl identity.",
      "steps": [
        {
          "title": "Write the curl components",
          "text": "For F=(Fx,Fy,Fz), curl F has components ∂Fz/∂y−∂Fy/∂z, ∂Fx/∂z−∂Fz/∂x and ∂Fy/∂x−∂Fx/∂y."
        },
        {
          "title": "Take their divergence",
          "text": "Differentiate those three components with respect to x, y and z respectively, and add the six resulting terms."
        },
        {
          "title": "Pair mixed partial derivatives",
          "text": "For continuous second derivatives, each mixed derivative equals the corresponding term with differentiation order reversed. Every positive term cancels one negative term.",
          "equation": "\\nabla\\cdot(\\nabla\\times\\mathbf F)=0"
        },
        {
          "title": "Interpret the identity",
          "text": "A curl field is solenoidal: it has zero local source strength. Its magnitude need not be zero, but its divergence is. Select D."
        }
      ],
      "check": "The result is a scalar zero, consistent with divergence mapping a vector field to a scalar.",
      "trap": "Do not confuse zero divergence of curl with the claim that the curl itself vanishes."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-13",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q13",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "the magnitude of this vector field",
        "the argument of this vector field",
        "the magnitude of the curl of this vector field",
        "zero"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For F=(Fx,Fy,Fz), curl F has components ∂Fz/∂y−∂Fy/∂z, ∂Fx/∂z−∂Fz/∂x and ∂Fy/∂x−∂Fx/∂y.",
      "Differentiate those three components with respect to x, y and z respectively, and add the six resulting terms.",
      "For continuous second derivatives, each mixed derivative equals the corresponding term with differentiation order reversed. Every positive term cancels one negative term. \\nabla\\cdot(\\nabla\\times\\mathbf F)=0",
      "A curl field is solenoidal: it has zero local source strength. Its magnitude need not be zero, but its divergence is. Select D."
    ]
  },
  {
    "number": 14,
    "topic": "me-math",
    "page": 11,
    "prompt": "If two unbiased coins are tossed, then what is the probability of having at least one head?",
    "choices": [
      "0.25",
      "0.5",
      "0.675",
      "0.75"
    ],
    "answer": "D — 0.75",
    "type": "MCQ",
    "key": "D",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Two independent unbiased coins."
      ],
      "find": "Probability of one or more heads.",
      "principle": "Use the complement of the only excluded outcome: no heads.",
      "steps": [
        {
          "title": "List the equally likely outcomes",
          "text": "The ordered outcomes are HH, HT, TH and TT, each with probability 1/4."
        },
        {
          "title": "Identify the complement",
          "text": "At least one head fails only when both coins are tails: TT."
        },
        {
          "title": "Subtract from unity",
          "text": "P(at least one H)=1−P(TT)=1−(1/2)(1/2)=3/4.",
          "equation": "P(H\\ge1)=1-\\frac14=\\frac34"
        },
        {
          "title": "Select the numerical value",
          "text": "Three of the four outcomes contain a head, so the probability is 0.75, option D."
        }
      ],
      "check": "Direct counting HH, HT and TH gives the same 3/4 result.",
      "trap": "At least one includes HH; it is not the same as exactly one head."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-14",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q14",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "0.25",
        "0.5",
        "0.675",
        "0.75"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The ordered outcomes are HH, HT, TH and TT, each with probability 1/4.",
      "At least one head fails only when both coins are tails: TT.",
      "P(at least one H)=1−P(TT)=1−(1/2)(1/2)=3/4. P(H\\ge1)=1-\\frac14=\\frac34",
      "Three of the four outcomes contain a head, so the probability is 0.75, option D."
    ]
  },
  {
    "number": 15,
    "topic": "me-heat",
    "page": 12,
    "prompt": "Let a spherical block of ice at −7 °C be exposed to atmospheric air at 30 °C with the gravitational direction as shown in the figure below. What will be the overall direction of air flow in this situation?",
    "choices": [
      "Upward",
      "Downward",
      "NO motion",
      "Sideward"
    ],
    "answer": "B — Downward",
    "type": "MCQ",
    "key": "B",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Ice surface temperature −7 °C",
        "Ambient air 30 °C",
        "Gravity acts downward."
      ],
      "find": "Direction of natural-convection air flow around the cold sphere.",
      "principle": "Air cooled at approximately constant atmospheric pressure becomes denser and moves down under gravity.",
      "steps": [
        {
          "title": "Identify the heat-flow direction",
          "text": "The air is hotter than the ice, so heat flows from nearby air to the sphere. The air next to the ice is cooled."
        },
        {
          "title": "Relate temperature to density",
          "text": "For air approximated as an ideal gas at nearly constant pressure, density is inversely proportional to absolute temperature.",
          "equation": "\\rho=\\frac{p}{RT}"
        },
        {
          "title": "Determine the buoyancy direction",
          "text": "The cooled boundary-layer air is denser than the warm surrounding air. Its weight exceeds the upward buoyancy force associated with the displaced ambient air, so it descends."
        },
        {
          "title": "Choose the flow direction",
          "text": "The overall natural-convection motion along the cold body is downward, B. Warmer replacement air is drawn toward the sphere as the cold air descends."
        }
      ],
      "check": "A hot sphere would produce the opposite near-surface trend: warmed, lighter air rising.",
      "trap": "Do not use the familiar hot-body upward plume for a body colder than its surroundings."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-15-diagram-1.svg",
        "alt": "Cold ice sphere in warm air with downward gravity and candidate directions"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-15",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q15",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Upward",
        "Downward",
        "NO motion",
        "Sideward"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The air is hotter than the ice, so heat flows from nearby air to the sphere. The air next to the ice is cooled.",
      "For air approximated as an ideal gas at nearly constant pressure, density is inversely proportional to absolute temperature. \\rho=\\frac{p}{RT}",
      "The cooled boundary-layer air is denser than the warm surrounding air. Its weight exceeds the upward buoyancy force associated with the displaced ambient air, so it descends.",
      "The overall natural-convection motion along the cold body is downward, B. Warmer replacement air is drawn toward the sphere as the cold air descends."
    ]
  },
  {
    "number": 16,
    "topic": "me-fluids",
    "page": 13,
    "prompt": "Consider two identical tanks with a bottom hole of diameter \\(d\\). One tank is filled with water and the other tank is filled with engine oil. The height of the fluid column \\(h\\) is same in both the cases. The fluid exit velocity in the two tanks are \\(V_1\\) and \\(V_2\\). Neglecting all losses, which one of the following options is correct?",
    "choices": [
      "\\(V_2>V_1\\)",
      "\\(V_2=V_1\\)",
      "\\(V_2<V_1\\)",
      "Insufficient data to definitively conclude the relationship between V₁ and V₂"
    ],
    "answer": "B — V₂=V₁",
    "type": "MCQ",
    "key": "B",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Identical tank/outlet geometry",
        "Equal head h",
        "Losses neglected."
      ],
      "find": "The relation between the ideal exit velocities.",
      "principle": "The inviscid Bernoulli equation gives Torricelli’s law; fluid density cancels from the gravitational-head conversion.",
      "steps": [
        {
          "title": "Choose points for Bernoulli’s equation",
          "text": "Take one point at the free surface and one in the emerging jet. Both are exposed to the same atmospheric pressure."
        },
        {
          "title": "Use the same geometry",
          "text": "Any finite free-surface velocity correction is identical for the two tanks because both the tank and hole geometries are identical."
        },
        {
          "title": "Obtain the ideal speed",
          "text": "For a large tank the surface speed is negligible, and Bernoulli reduces to V²/(2g)=h. The density does not appear in the result.",
          "equation": "V=\\sqrt{2gh}"
        },
        {
          "title": "Compare the two tanks",
          "text": "The head h and gravitational acceleration g are the same, so V₁=V₂. Engine oil would behave differently only if viscosity-related losses were included, which the question excludes."
        }
      ],
      "check": "The usual discharge coefficient effect is intentionally removed by the no-loss assumption.",
      "trap": "Do not bring oil’s larger viscosity into an ideal-flow question that explicitly neglects losses."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-16",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q16",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(V_2>V_1\\)",
        "\\(V_2=V_1\\)",
        "\\(V_2<V_1\\)",
        "Insufficient data to definitively conclude the relationship between V₁ and V₂"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Take one point at the free surface and one in the emerging jet. Both are exposed to the same atmospheric pressure.",
      "Any finite free-surface velocity correction is identical for the two tanks because both the tank and hole geometries are identical.",
      "For a large tank the surface speed is negligible, and Bernoulli reduces to V²/(2g)=h. The density does not appear in the result. V=\\sqrt{2gh}",
      "The head h and gravitational acceleration g are the same, so V₁=V₂. Engine oil would behave differently only if viscosity-related losses were included, which the question excludes."
    ]
  },
  {
    "number": 17,
    "topic": "me-fluids",
    "page": 14,
    "prompt": "In a laboratory experiment using a scaled down model to measure scour at a bridge pier, the Froude number is important. The ratio of the prototype length to the model length is 100. If the velocity of the model is \\(1\\ \\mathrm{m\\,s^{-1}}\\), the velocity (in \\(\\mathrm{m\\,s^{-1}}\\)) of the prototype is",
    "choices": [
      "0.1",
      "1",
      "10",
      "100"
    ],
    "answer": "C — 10 m/s",
    "type": "MCQ",
    "key": "C",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Lp/Lm=100",
        "Vm=1 m/s",
        "The same gravitational acceleration applies to model and prototype."
      ],
      "find": "Prototype speed for Froude similarity.",
      "principle": "Match the ratio of inertia to gravity effects by equating V/√(gL) for model and prototype.",
      "steps": [
        {
          "title": "Write Froude similarity",
          "text": "Equal Froude numbers require Vp/√(gLp)=Vm/√(gLm).",
          "equation": "\\frac{V_p}{\\sqrt{gL_p}}=\\frac{V_m}{\\sqrt{gL_m}}"
        },
        {
          "title": "Form the velocity scale",
          "text": "Cancel the common g and rearrange to Vp/Vm=√(Lp/Lm)."
        },
        {
          "title": "Insert the length scale",
          "text": "The square root of 100 is 10, so prototype speed is ten times model speed.",
          "equation": "\\frac{V_p}{V_m}=\\sqrt{100}=10"
        },
        {
          "title": "Compute the requested speed",
          "text": "With Vm=1 m/s, Vp=10×1=10 m/s. Select C."
        }
      ],
      "check": "The larger prototype needs a larger speed under gravity-dominated similarity; the scale is a square root, not 100 itself.",
      "trap": "Do not impose equal velocities or Reynolds similarity when the specified similarity parameter is Froude number."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-17",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q17",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "0.1",
        "1",
        "10",
        "100"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Equal Froude numbers require Vp/√(gLp)=Vm/√(gLm). \\frac{V_p}{\\sqrt{gL_p}}=\\frac{V_m}{\\sqrt{gL_m}}",
      "Cancel the common g and rearrange to Vp/Vm=√(Lp/Lm).",
      "The square root of 100 is 10, so prototype speed is ten times model speed. \\frac{V_p}{V_m}=\\sqrt{100}=10",
      "With Vm=1 m/s, Vp=10×1=10 m/s. Select C."
    ]
  },
  {
    "number": 18,
    "topic": "me-thermo",
    "page": 15,
    "prompt": "Air inside a rigid, thermally-insulated tank undergoes stirring as shown in the figure below. Which one of the following options is correct?",
    "choices": [
      "The enthalpy of the air increases while the entropy of the air remains constant",
      "Both the enthalpy and the entropy of the air remain constant",
      "Both the enthalpy and the entropy of the air increase",
      "The enthalpy of the air decreases while the entropy of the air increases"
    ],
    "answer": "C — Both enthalpy and entropy increase",
    "type": "MCQ",
    "key": "C",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Rigid tank: fixed volume",
        "Thermal insulation: Q=0",
        "Stirrer supplies shaft work to the air."
      ],
      "find": "The changes in air enthalpy and entropy.",
      "principle": "Adiabatic does not imply isentropic when irreversible shaft-work dissipation occurs.",
      "steps": [
        {
          "title": "Apply the closed-system first law",
          "text": "There is no heat transfer and no moving-boundary work. Shaft work enters through the stirrer, so the internal energy of the air increases.",
          "equation": "\\Delta U=W_{\\mathrm{shaft,in}}>0"
        },
        {
          "title": "Infer the temperature and enthalpy changes",
          "text": "For ideal-gas air, U=mcvT and H=mcpT with positive heat capacities. Increasing internal energy raises temperature, and therefore enthalpy also rises."
        },
        {
          "title": "Apply the entropy balance",
          "text": "The tank is adiabatic, so no entropy enters with heat. Viscous dissipation during stirring generates entropy; the air’s entropy must increase.",
          "equation": "\\Delta S=S_{\\mathrm{gen}}>0"
        },
        {
          "title": "Check at constant volume",
          "text": "For ideal-gas air at fixed volume, Δs=cv ln(T₂/T₁). Since T₂>T₁ this is positive, confirming both increases and option C."
        }
      ],
      "check": "The simultaneous increases follow from work input and irreversibility, without requiring heat input.",
      "trap": "An insulated tank can still gain energy through work. Adiabatic and isentropic are different conditions."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-18-diagram-1.svg",
        "alt": "Insulated rigid air tank with a shaft-driven stirrer"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-18",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q18",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "The enthalpy of the air increases while the entropy of the air remains constant",
        "Both the enthalpy and the entropy of the air remain constant",
        "Both the enthalpy and the entropy of the air increase",
        "The enthalpy of the air decreases while the entropy of the air increases"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "There is no heat transfer and no moving-boundary work. Shaft work enters through the stirrer, so the internal energy of the air increases. \\Delta U=W_{\\mathrm{shaft,in}}>0",
      "For ideal-gas air, U=mcvT and H=mcpT with positive heat capacities. Increasing internal energy raises temperature, and therefore enthalpy also rises.",
      "The tank is adiabatic, so no entropy enters with heat. Viscous dissipation during stirring generates entropy; the air’s entropy must increase. \\Delta S=S_{\\mathrm{gen}}>0",
      "For ideal-gas air at fixed volume, Δs=cv ln(T₂/T₁). Since T₂>T₁ this is positive, confirming both increases and option C."
    ]
  },
  {
    "number": 19,
    "topic": "me-rac",
    "page": 15,
    "prompt": "In a psychrometric chart, one axis represents dry-bulb temperature. The axis, that is perpendicular to the dry-bulb temperature axis, represents",
    "choices": [
      "wet-bulb temperature",
      "specific humidity",
      "relative humidity",
      "enthalpy"
    ],
    "answer": "B — Specific humidity",
    "type": "MCQ",
    "key": "B",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "A standard psychrometric chart at specified total pressure."
      ],
      "find": "The variable on the axis perpendicular to the dry-bulb temperature axis.",
      "principle": "The standard dry-bulb/humidity-ratio chart places dry-bulb temperature horizontally and humidity ratio vertically.",
      "steps": [
        {
          "title": "Identify the horizontal coordinate",
          "text": "The dry-bulb temperature is the usual horizontal coordinate of the standard psychrometric chart."
        },
        {
          "title": "Identify the perpendicular coordinate",
          "text": "The vertical coordinate measures water-vapour mass per unit dry-air mass, called humidity ratio or specific humidity in the paper’s terminology.",
          "equation": "\\omega=\\frac{m_v}{m_{da}}"
        },
        {
          "title": "Distinguish the other properties",
          "text": "Relative-humidity lines are curved; wet-bulb-temperature and enthalpy lines are approximately oblique. They are not the perpendicular chart axis."
        },
        {
          "title": "Select the axis variable",
          "text": "Specific humidity is therefore the required option B. At a fixed dry-bulb temperature, moving upward adds moisture to each kilogram of dry air."
        }
      ],
      "check": "The vertical coordinate commonly uses kg water/kg dry air or g water/kg dry air.",
      "trap": "Relative humidity is not the same as humidity ratio; it depends on temperature as well as water-vapour content."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-19",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q19",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "wet-bulb temperature",
        "specific humidity",
        "relative humidity",
        "enthalpy"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The dry-bulb temperature is the usual horizontal coordinate of the standard psychrometric chart.",
      "The vertical coordinate measures water-vapour mass per unit dry-air mass, called humidity ratio or specific humidity in the paper’s terminology. \\omega=\\frac{m_v}{m_{da}}",
      "Relative-humidity lines are curved; wet-bulb-temperature and enthalpy lines are approximately oblique. They are not the perpendicular chart axis.",
      "Specific humidity is therefore the required option B. At a fixed dry-bulb temperature, moving upward adds moisture to each kilogram of dry air."
    ]
  },
  {
    "number": 20,
    "topic": "me-materials",
    "page": 16,
    "prompt": "Among the following surface hardening processes, steel is heated to the lowest temperature in",
    "choices": [
      "carburizing",
      "cyaniding",
      "nitriding",
      "carbonitriding"
    ],
    "answer": "C — Nitriding",
    "type": "MCQ",
    "key": "C",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Four steel surface-hardening processes."
      ],
      "find": "The process normally performed at the lowest temperature.",
      "principle": "Conventional nitriding is usually carried out below the steel’s lower critical transformation temperature, unlike the austenitic carbon-enrichment processes listed.",
      "steps": [
        {
          "title": "Identify nitriding’s mechanism",
          "text": "Nitriding introduces nitrogen into a steel surface and forms hard nitrides. It does not require an austenitize-and-quench cycle to produce the case hardness."
        },
        {
          "title": "Compare the usual temperature level",
          "text": "Conventional gas nitriding commonly operates around 500–550 °C, below the austenitic temperature ranges typically used for carburizing, cyaniding and carbonitriding."
        },
        {
          "title": "Relate the other processes to austenitization",
          "text": "The carbon-containing treatments in the other choices generally heat the steel to higher temperatures to permit carbon diffusion and subsequent case hardening."
        },
        {
          "title": "Choose the lowest-temperature treatment",
          "text": "Among the listed conventional processes, nitriding is the lowest-temperature option, C. Exact schedules depend on alloy and process variant, but do not change the intended comparison."
        }
      ],
      "check": "The absence of an essential quench after conventional nitriding is consistent with its comparatively low distortion.",
      "trap": "Do not assume all case-hardening processes require heating above the austenitizing temperature."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-20",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q20",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "carburizing",
        "cyaniding",
        "nitriding",
        "carbonitriding"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Nitriding introduces nitrogen into a steel surface and forms hard nitrides. It does not require an austenitize-and-quench cycle to produce the case hardness.",
      "Conventional gas nitriding commonly operates around 500–550 °C, below the austenitic temperature ranges typically used for carburizing, cyaniding and carbonitriding.",
      "The carbon-containing treatments in the other choices generally heat the steel to higher temperatures to permit carbon diffusion and subsequent case hardening.",
      "Among the listed conventional processes, nitriding is the lowest-temperature option, C. Exact schedules depend on alloy and process variant, but do not change the intended comparison."
    ]
  },
  {
    "number": 21,
    "topic": "me-manufacturing",
    "page": 16,
    "prompt": "The welding process commonly used for fabricating tailor-welded blanks of dissimilar thickness for automotive applications is",
    "choices": [
      "gas welding",
      "laser welding",
      "arc welding",
      "friction welding"
    ],
    "answer": "B — Laser welding",
    "type": "MCQ",
    "key": "B",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Automotive tailor-welded sheet blanks",
        "The joined sheets may have dissimilar thicknesses."
      ],
      "find": "The commonly used joining process.",
      "principle": "Tailor-welded blanks need accurate, narrow welds with controlled heat input before subsequent forming.",
      "steps": [
        {
          "title": "Identify what a tailor-welded blank is",
          "text": "Different sheet portions are joined before stamping so that thickness and material can be placed where the component needs them."
        },
        {
          "title": "Identify the process requirement",
          "text": "The joint should be narrow, precise and reproducible, with limited distortion and heat-affected-zone width in thin sheet."
        },
        {
          "title": "Match the process characteristics",
          "text": "A focused laser supplies concentrated heat and can be controlled along a precise seam, making laser welding well suited to automotive tailor-welded blanks."
        },
        {
          "title": "Compare the listed alternatives",
          "text": "Gas and conventional arc welding usually introduce broader heat input in this application. Friction welding is not the common sheet-blank seam process intended here. Choose B."
        }
      ],
      "check": "The answer concerns common industrial practice for these blanks, not a claim that no other process can ever join the sheets.",
      "trap": "Do not choose a process merely because it can join dissimilar thicknesses; the application also demands thin-sheet precision."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-21",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q21",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "gas welding",
        "laser welding",
        "arc welding",
        "friction welding"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Different sheet portions are joined before stamping so that thickness and material can be placed where the component needs them.",
      "The joint should be narrow, precise and reproducible, with limited distortion and heat-affected-zone width in thin sheet.",
      "A focused laser supplies concentrated heat and can be controlled along a precise seam, making laser welding well suited to automotive tailor-welded blanks.",
      "Gas and conventional arc welding usually introduce broader heat input in this application. Friction welding is not the common sheet-blank seam process intended here. Choose B."
    ]
  },
  {
    "number": 22,
    "topic": "me-design",
    "page": 17,
    "prompt": "The yield stress of a metal in uniaxial tension is 200 MPa. According to von Mises yield criterion, the yield stress (in MPa) of the metal in pure shear is closest to",
    "choices": [
      "115.5",
      "100.0",
      "66.7",
      "141.4"
    ],
    "answer": "A — 115.5 MPa",
    "type": "MCQ",
    "key": "A",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Uniaxial tensile yield strength Sy=200 MPa"
      ],
      "find": "Pure-shear yield stress under von Mises.",
      "principle": "Yield occurs when the distortion-energy equivalent stress reaches the uniaxial yield strength.",
      "steps": [
        {
          "title": "Write the pure-shear principal stresses",
          "text": "A pure shear τ has principal stresses τ, −τ and 0. This identifies the stress state to substitute into the criterion."
        },
        {
          "title": "Evaluate the equivalent stress",
          "text": "The von Mises equivalent stress for this state is √3 times the shear-stress magnitude.",
          "equation": "\\sigma_{\\mathrm{VM}}=\\sqrt{\\frac{(\\tau+\\tau)^2+(-\\tau-0)^2+(0-\\tau)^2}{2}}=\\sqrt3\\,|\\tau|"
        },
        {
          "title": "Impose the yield condition",
          "text": "Set σVM=Sy=200 MPa and solve for τ.",
          "equation": "\\tau_y=\\frac{200}{\\sqrt3}=115.47\\ \\mathrm{MPa}"
        },
        {
          "title": "Select the nearest listed value",
          "text": "Rounding to one decimal place gives 115.5 MPa, A."
        }
      ],
      "check": "The result is about 0.577Sy; Tresca would instead predict 0.5Sy=100 MPa.",
      "trap": "Do not use the maximum-shear-stress criterion when the question explicitly specifies von Mises."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-22",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q22",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "115.5",
        "100.0",
        "66.7",
        "141.4"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A pure shear τ has principal stresses τ, −τ and 0. This identifies the stress state to substitute into the criterion.",
      "The von Mises equivalent stress for this state is √3 times the shear-stress magnitude. \\sigma_{\\mathrm{VM}}=\\sqrt{\\frac{(\\tau+\\tau)^2+(-\\tau-0)^2+(0-\\tau)^2}{2}}=\\sqrt3\\,|\\tau|",
      "Set σVM=Sy=200 MPa and solve for τ. \\tau_y=\\frac{200}{\\sqrt3}=115.47\\ \\mathrm{MPa}",
      "Rounding to one decimal place gives 115.5 MPa, A."
    ]
  },
  {
    "number": 23,
    "topic": "me-manufacturing",
    "page": 17,
    "prompt": "In computer aided design (CAD), solid models can be constructed using",
    "choices": [
      "boundary representation (B-rep)",
      "Bezier curves",
      "B-splines",
      "nonuniform rational B-splines (NURBS)"
    ],
    "answer": "A — Boundary representation (B-rep)",
    "type": "MCQ",
    "key": "A",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Four CAD representation terms."
      ],
      "find": "The listed solid-model representation.",
      "principle": "A complete solid representation must specify a closed, consistently connected boundary enclosing a volume, rather than only a curve description.",
      "steps": [
        {
          "title": "Identify the requirement for a solid model",
          "text": "A solid model must distinguish the interior from the exterior and encode a valid enclosed volume."
        },
        {
          "title": "Explain B-rep",
          "text": "Boundary representation describes the solid through connected faces, edges and vertices, together with their topology and orientation."
        },
        {
          "title": "Distinguish geometric building blocks",
          "text": "Bezier curves, B-splines and NURBS specify curve or surface geometry. They may be used within a model’s faces and edges, but the names alone do not supply a complete solid topology."
        },
        {
          "title": "Choose the representation named in the question",
          "text": "B-rep is the solid modelling method among the listed choices. Select A."
        }
      ],
      "check": "B-rep can employ NURBS geometry while still relying on boundary topology to define the solid.",
      "trap": "A sophisticated surface basis is not by itself a complete solid representation."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-23",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q23",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "boundary representation (B-rep)",
        "Bezier curves",
        "B-splines",
        "nonuniform rational B-splines (NURBS)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A solid model must distinguish the interior from the exterior and encode a valid enclosed volume.",
      "Boundary representation describes the solid through connected faces, edges and vertices, together with their topology and orientation.",
      "Bezier curves, B-splines and NURBS specify curve or surface geometry. They may be used within a model’s faces and edges, but the names alone do not supply a complete solid topology.",
      "B-rep is the solid modelling method among the listed choices. Select A."
    ]
  },
  {
    "number": 24,
    "topic": "me-manufacturing",
    "page": 18,
    "prompt": "Ceramics and glass are machined by",
    "choices": [
      "electric discharge machining",
      "ultrasonic machining",
      "electrochemical machining",
      "transferred arc plasma machining"
    ],
    "answer": "B — Ultrasonic machining",
    "type": "MCQ",
    "key": "B",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Hard, brittle ceramics and glass."
      ],
      "find": "The suitable machining process among the choices.",
      "principle": "Ultrasonic machining removes hard brittle materials through abrasive impact and local brittle fracture without requiring electrical conductivity.",
      "steps": [
        {
          "title": "Identify the material constraint",
          "text": "Ordinary glass and many ceramics are electrically insulating and brittle, so processes requiring a conducting workpiece are unsuitable in this comparison."
        },
        {
          "title": "Explain ultrasonic removal",
          "text": "A vibrating tool drives abrasive particles in a slurry against the workpiece. Repeated impacts cause controlled micro-chipping and brittle fracture."
        },
        {
          "title": "Eliminate electrical alternatives",
          "text": "EDM requires a conducting discharge path; ECM requires electrochemical conduction through the workpiece. A transferred plasma arc also relies on an electrical arc to the workpiece."
        },
        {
          "title": "Select the process matched to the materials",
          "text": "Ultrasonic machining works well for the stated hard brittle nonconductors. Therefore B is the intended choice."
        }
      ],
      "check": "The tool need not cut by a conventional sharp-edge shear mechanism, which helps explain applicability to brittle materials.",
      "trap": "Do not assume the hardness of ceramic automatically makes EDM applicable; conductivity also matters."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-24",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q24",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "electric discharge machining",
        "ultrasonic machining",
        "electrochemical machining",
        "transferred arc plasma machining"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Ordinary glass and many ceramics are electrically insulating and brittle, so processes requiring a conducting workpiece are unsuitable in this comparison.",
      "A vibrating tool drives abrasive particles in a slurry against the workpiece. Repeated impacts cause controlled micro-chipping and brittle fracture.",
      "EDM requires a conducting discharge path; ECM requires electrochemical conduction through the workpiece. A transferred plasma arc also relies on an electrical arc to the workpiece.",
      "Ultrasonic machining works well for the stated hard brittle nonconductors. Therefore B is the intended choice."
    ]
  },
  {
    "number": 25,
    "topic": "me-manufacturing",
    "page": 18,
    "prompt": "When assembled, the hole \\(30^{+0.030}_{+0.000}\\ \\mathrm{mm}\\) and shaft \\(30^{+0.020}_{-0.020}\\ \\mathrm{mm}\\) will result in",
    "choices": [
      "loose fit",
      "interference fit",
      "transition fit",
      "clearance fit"
    ],
    "answer": "C — Transition fit",
    "type": "MCQ",
    "key": "C",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Hole: 30.000–30.030 mm",
        "Shaft: 29.980–30.020 mm"
      ],
      "find": "The fit classification.",
      "principle": "Compare the smallest and largest possible hole-minus-shaft clearances; a sign change indicates a transition fit.",
      "steps": [
        {
          "title": "Read the size limits",
          "text": "The hole cannot be smaller than 30.000 mm or larger than 30.030 mm. The shaft can range from 29.980 to 30.020 mm."
        },
        {
          "title": "Find the smallest clearance",
          "text": "Combine the smallest hole with the largest shaft. This gives a negative clearance, meaning interference is possible.",
          "equation": "C_{\\min}=30.000-30.020=-0.020\\ \\mathrm{mm}"
        },
        {
          "title": "Find the largest clearance",
          "text": "Combine the largest hole with the smallest shaft.",
          "equation": "C_{\\max}=30.030-29.980=+0.050\\ \\mathrm{mm}"
        },
        {
          "title": "Classify the possible assembly outcomes",
          "text": "Some allowed combinations have clearance and others have interference. This is a transition fit, C, rather than an always-clearance or always-interference fit."
        }
      ],
      "check": "The tolerance zones overlap, consistent with a transition fit.",
      "trap": "Using nominal 30 mm sizes alone discards the limits that determine the fit."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-25",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q25",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "loose fit",
        "interference fit",
        "transition fit",
        "clearance fit"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The hole cannot be smaller than 30.000 mm or larger than 30.030 mm. The shaft can range from 29.980 to 30.020 mm.",
      "Combine the smallest hole with the largest shaft. This gives a negative clearance, meaning interference is possible. C_{\\min}=30.000-30.020=-0.020\\ \\mathrm{mm}",
      "Combine the largest hole with the smallest shaft. C_{\\max}=30.030-29.980=+0.050\\ \\mathrm{mm}",
      "Some allowed combinations have clearance and others have interference. This is a transition fit, C, rather than an always-clearance or always-interference fit."
    ]
  },
  {
    "number": 26,
    "topic": "me-mechanics",
    "page": 19,
    "prompt": "A rigid circular disc of radius \\(r\\) (in m) is rolling without slipping on a flat surface as shown in the figure below. The angular velocity of the disc is \\(\\omega\\) (in \\(\\mathrm{rad\\,s^{-1}}\\)). The velocities (in \\(\\mathrm{m\\,s^{-1}}\\)) at points \\(O\\) and \\(A\\), respectively, are",
    "choices": [
      "\\(r\\omega\\,\\hat{\\mathbf i}\\) and \\(0\\,\\hat{\\mathbf i}\\)",
      "\\(-r\\omega\\,\\hat{\\mathbf i}\\) and \\(0\\,\\hat{\\mathbf i}\\)",
      "\\(-r\\omega\\,\\hat{\\mathbf i}\\) and \\(-r\\omega\\,\\hat{\\mathbf i}\\)",
      "\\(r\\omega\\,\\hat{\\mathbf i}\\) and \\(r\\omega\\,\\hat{\\mathbf i}\\)"
    ],
    "answer": "A — vO=rω i and vA=0",
    "type": "MCQ",
    "key": "A",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Disc radius r",
        "Clockwise angular velocity shown",
        "A is the instantaneous ground-contact point; O is the centre."
      ],
      "find": "The ground-frame velocities of O and A.",
      "principle": "Pure rolling makes the instantaneous velocity of the contact point zero; rigid-body velocity is centre translation plus relative rotation.",
      "steps": [
        {
          "title": "Read the rotation direction",
          "text": "The shown rotation is clockwise, so with i rightward and j upward the angular-velocity vector is −ωk."
        },
        {
          "title": "Compute A’s velocity relative to O",
          "text": "The position vector from O to A is −rj. Its rotational velocity is (−ωk)×(−rj)=−rωi.",
          "equation": "\\mathbf v_{A/O}=\\boldsymbol\\omega\\times\\mathbf r_{A/O}=-r\\omega\\,\\hat{\\mathbf i}"
        },
        {
          "title": "Use the no-slip condition",
          "text": "The ground is stationary and the disc does not slip, so vA=0. Hence vO must cancel the leftward relative velocity at A.",
          "equation": "0=\\mathbf v_O-r\\omega\\,\\hat{\\mathbf i}\\quad\\Rightarrow\\quad\\mathbf v_O=r\\omega\\,\\hat{\\mathbf i}"
        },
        {
          "title": "Report both absolute velocities",
          "text": "The centre moves right at rω and the point instantaneously touching the ground is at rest. These are the two velocities in A."
        }
      ],
      "check": "The top point would have ground speed 2rω, consistent with centre translation plus clockwise rotation.",
      "trap": "A contact point has zero instantaneous velocity, not zero acceleration; the statement is about velocity only."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-26-diagram-1.svg",
        "alt": "Clockwise rolling disc with centre O, contact point A and coordinate axes"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-26",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q26",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(r\\omega\\,\\hat{\\mathbf i}\\) and \\(0\\,\\hat{\\mathbf i}\\)",
        "\\(-r\\omega\\,\\hat{\\mathbf i}\\) and \\(0\\,\\hat{\\mathbf i}\\)",
        "\\(-r\\omega\\,\\hat{\\mathbf i}\\) and \\(-r\\omega\\,\\hat{\\mathbf i}\\)",
        "\\(r\\omega\\,\\hat{\\mathbf i}\\) and \\(r\\omega\\,\\hat{\\mathbf i}\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The shown rotation is clockwise, so with i rightward and j upward the angular-velocity vector is −ωk.",
      "The position vector from O to A is −rj. Its rotational velocity is (−ωk)×(−rj)=−rωi. \\mathbf v_{A/O}=\\boldsymbol\\omega\\times\\mathbf r_{A/O}=-r\\omega\\,\\hat{\\mathbf i}",
      "The ground is stationary and the disc does not slip, so vA=0. Hence vO must cancel the leftward relative velocity at A. 0=\\mathbf v_O-r\\omega\\,\\hat{\\mathbf i}\\quad\\Rightarrow\\quad\\mathbf v_O=r\\omega\\,\\hat{\\mathbf i}",
      "The centre moves right at rω and the point instantaneously touching the ground is at rest. These are the two velocities in A."
    ]
  },
  {
    "number": 27,
    "topic": "me-mechanics",
    "page": 20,
    "prompt": "A truss structure is loaded as shown in the figure below. Among the options given, which member in the truss is a zero-force member?",
    "choices": [
      "BD",
      "BC",
      "BA",
      "AD"
    ],
    "answer": "A — BD",
    "type": "MCQ",
    "key": "A",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Joint B has three connected members BA, BC and BD.",
        "BA and BC are collinear; B carries no applied load or support reaction."
      ],
      "find": "The zero-force member.",
      "principle": "At an unloaded three-member joint with two collinear members, the non-collinear member has zero axial force.",
      "steps": [
        {
          "title": "Choose the unloaded joint",
          "text": "Inspect B rather than beginning with the support reactions. No external force is applied at B."
        },
        {
          "title": "Resolve perpendicular to the collinear members",
          "text": "BA and BC lie on the same straight line CA. Their axial forces have no component perpendicular to CA."
        },
        {
          "title": "Apply equilibrium in that direction",
          "text": "BD is non-collinear with CA; in fact the drawing marks it perpendicular. It is the only member capable of contributing force in that direction. Equilibrium therefore requires its force to vanish.",
          "equation": "\\sum F_{\\perp CA}=0\\quad\\Rightarrow\\quad F_{BD}=0"
        },
        {
          "title": "Identify the requested member",
          "text": "BD is a zero-force member for the shown loading. The other listed members can transmit the load applied at A, so choose A."
        }
      ],
      "check": "This local joint argument does not require knowing the magnitude 1000 N or the reaction values.",
      "trap": "A visible member is not necessarily load-carrying for every loading arrangement; use joint equilibrium."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-27-diagram-1.svg",
        "alt": "Loaded triangular truss with collinear members BA and BC and transverse member BD"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-27",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q27",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "BD",
        "BC",
        "BA",
        "AD"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Inspect B rather than beginning with the support reactions. No external force is applied at B.",
      "BA and BC lie on the same straight line CA. Their axial forces have no component perpendicular to CA.",
      "BD is non-collinear with CA; in fact the drawing marks it perpendicular. It is the only member capable of contributing force in that direction. Equilibrium therefore requires its force to vanish. \\sum F_{\\perp CA}=0\\quad\\Rightarrow\\quad F_{BD}=0",
      "BD is a zero-force member for the shown loading. The other listed members can transmit the load applied at A, so choose A."
    ]
  },
  {
    "number": 28,
    "topic": "me-strength",
    "page": 21,
    "prompt": "A metallic square plate is subjected to a uniform hydrostatic pressure \\(P\\). Choose the correct Mohr’s circle representing the state of stress at any point in the plate from the options given below. For the Mohr’s circle, normal stress is positive towards right and shear stress is positive in the upward direction.",
    "choices": [
      "A point on the positive normal-stress axis at +P",
      "A point on the negative normal-stress axis at −P",
      "A circle centred at the origin with radius P",
      "A circle with normal-stress intercepts −P and 0"
    ],
    "answer": "B — The point (−P,0)",
    "type": "MCQ",
    "key": "B",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Uniform hydrostatic compressive pressure P",
        "Tensile normal stress is plotted positive."
      ],
      "find": "Mohr’s representation of the stress state.",
      "principle": "Equal normal stresses with zero shear produce a zero-radius Mohr circle.",
      "steps": [
        {
          "title": "Write the stress components",
          "text": "Hydrostatic pressure is compressive and equal in all directions. In the plate’s coordinate plane σx=σy=−P and τxy=0."
        },
        {
          "title": "Find the circle centre",
          "text": "Mohr’s centre is the mean of the two normal stresses.",
          "equation": "C=\\frac{\\sigma_x+\\sigma_y}{2}=-P"
        },
        {
          "title": "Find the circle radius",
          "text": "The radius measures the normal-stress difference and shear; both terms vanish for this state.",
          "equation": "R=\\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2+\\tau_{xy}^2}=0"
        },
        {
          "title": "Locate the resulting point",
          "text": "A zero-radius circle is a single point at σ=−P, τ=0. With the given sign convention it lies left of the origin, as in B."
        }
      ],
      "check": "Hydrostatic stress has no shear on any plane, consistent with a collapsed circle.",
      "trap": "A compressive pressure is −P on a tensile-positive normal-stress axis, not +P."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g25-28-choice-1.svg",
        "alt": "Mohr diagram option A"
      },
      {
        "src": "./native-figures/me-g25-28-choice-2.svg",
        "alt": "Mohr diagram option B"
      },
      {
        "src": "./native-figures/me-g25-28-choice-3.svg",
        "alt": "Mohr diagram option C"
      },
      {
        "src": "./native-figures/me-g25-28-choice-4.svg",
        "alt": "Mohr diagram option D"
      }
    ],
    "id": "me-g25-28",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q28",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "A point on the positive normal-stress axis at +P",
        "A point on the negative normal-stress axis at −P",
        "A circle centred at the origin with radius P",
        "A circle with normal-stress intercepts −P and 0"
      ]
    },
    "steps": [
      "Hydrostatic pressure is compressive and equal in all directions. In the plate’s coordinate plane σx=σy=−P and τxy=0.",
      "Mohr’s centre is the mean of the two normal stresses. C=\\frac{\\sigma_x+\\sigma_y}{2}=-P",
      "The radius measures the normal-stress difference and shear; both terms vanish for this state. R=\\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2+\\tau_{xy}^2}=0",
      "A zero-radius circle is a single point at σ=−P, τ=0. With the given sign convention it lies left of the origin, as in B."
    ]
  },
  {
    "number": 29,
    "topic": "me-machines",
    "page": 22,
    "prompt": "In the context of balancing of rotating and reciprocating masses, which one of the following options is true?",
    "choices": [
      "An unbalanced rigid rotor can be completely balanced using a single balancing mass",
      "An unbalanced rigid rotor can be completely balanced using two balancing masses attached in two distinct planes",
      "A single-cylinder internal combustion engine can be completely balanced using a single balancing mass",
      "A single-cylinder internal combustion engine can be completely balanced using two balancing masses"
    ],
    "answer": "B — Two balancing masses in two distinct planes can balance a general rigid rotor",
    "type": "MCQ",
    "key": "B",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "A general unbalanced rigid rotor or a single-cylinder reciprocating engine."
      ],
      "find": "The universally appropriate balancing statement among the options.",
      "principle": "Complete rigid-rotor balance requires both resultant centrifugal force and resultant centrifugal couple to vanish.",
      "steps": [
        {
          "title": "Identify the two rigid-rotor conditions",
          "text": "Mass eccentricities can create a rotating resultant force and a rotating couple. Dynamic balancing must eliminate both, not just the force."
        },
        {
          "title": "Explain the limitation of one balancing plane",
          "text": "One added mass can be chosen to cancel a resultant force, but its associated couple about a reference plane is then fixed. It cannot independently satisfy a general residual couple condition."
        },
        {
          "title": "Use two distinct correction planes",
          "text": "Two correction mass vectors at different axial locations provide independent adjustments of force and couple. They can therefore balance a general rigid rotor."
        },
        {
          "title": "Reject the reciprocating-engine alternatives",
          "text": "A rotating mass used to counter a single-cylinder reciprocating force also produces a transverse rotating component, and higher harmonics remain. The general complete-balance statement is B."
        }
      ],
      "check": "Distinct correction planes matter: coincident planes would not provide independent couple control.",
      "trap": "Static balance alone is insufficient for a rotor with distributed axial unbalance."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-29",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q29",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "An unbalanced rigid rotor can be completely balanced using a single balancing mass",
        "An unbalanced rigid rotor can be completely balanced using two balancing masses attached in two distinct planes",
        "A single-cylinder internal combustion engine can be completely balanced using a single balancing mass",
        "A single-cylinder internal combustion engine can be completely balanced using two balancing masses"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Mass eccentricities can create a rotating resultant force and a rotating couple. Dynamic balancing must eliminate both, not just the force.",
      "One added mass can be chosen to cancel a resultant force, but its associated couple about a reference plane is then fixed. It cannot independently satisfy a general residual couple condition.",
      "Two correction mass vectors at different axial locations provide independent adjustments of force and couple. They can therefore balance a general rigid rotor.",
      "A rotating mass used to counter a single-cylinder reciprocating force also produces a transverse rotating component, and higher harmonics remain. The general complete-balance statement is B."
    ]
  },
  {
    "number": 30,
    "topic": "me-design",
    "page": 22,
    "prompt": "A shaft carries a helical spur gear. Which one of the following bearings can NOT be used to support it?",
    "choices": [
      "Angular contact bearing",
      "Double-row ball bearing",
      "Straight roller bearing",
      "Tapered roller bearing"
    ],
    "answer": "C — Straight roller bearing",
    "type": "MCQ",
    "key": "C",
    "marks": 1,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "A shaft carrying a helical gear."
      ],
      "find": "Which listed bearing does not accommodate the required combined radial and axial loading.",
      "principle": "Helical gearing generates axial thrust in addition to radial and tangential force components.",
      "steps": [
        {
          "title": "Identify the extra gear load",
          "text": "The inclined helical tooth contact has a component along the shaft axis, so the support must account for thrust as well as radial load."
        },
        {
          "title": "Compare thrust-capable bearings",
          "text": "Angular-contact ball bearings and tapered roller bearings are designed to support combined radial and axial loading. Appropriate double-row ball bearings also accommodate axial load."
        },
        {
          "title": "Identify the radial-only choice",
          "text": "A conventional straight cylindrical roller bearing is treated in this examination comparison as a radial-load bearing, not a thrust-supporting one."
        },
        {
          "title": "Choose the unsuitable support",
          "text": "Without a separate thrust-bearing arrangement, the straight roller bearing cannot provide the necessary axial restraint. Therefore C is the intended answer."
        }
      ],
      "check": "This comparison concerns the standard bearing types in the options; specialized flanged cylindrical-roller designs and separate thrust bearings do not alter the intended choice.",
      "trap": "Do not consider only radial gear force and ignore helical-gear axial thrust."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-30",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q30",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Angular contact bearing",
        "Double-row ball bearing",
        "Straight roller bearing",
        "Tapered roller bearing"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The inclined helical tooth contact has a component along the shaft axis, so the support must account for thrust as well as radial load.",
      "Angular-contact ball bearings and tapered roller bearings are designed to support combined radial and axial loading. Appropriate double-row ball bearings also accommodate axial load.",
      "A conventional straight cylindrical roller bearing is treated in this examination comparison as a radial-load bearing, not a thrust-supporting one.",
      "Without a separate thrust-bearing arrangement, the straight roller bearing cannot provide the necessary axial restraint. Therefore C is the intended answer."
    ]
  },
  {
    "number": 31,
    "topic": "me-math",
    "page": 23,
    "prompt": "The values of a function \\(f\\) obtained for different values of \\(x\\) are shown in the table below. Using Simpson’s one-third rule, \\[\\int_0^1 f(x)\\,dx\\approx\\underline{\\qquad}\\] (rounded off to 2 decimal places).",
    "choices": [],
    "answer": "1.63",
    "type": "NAT",
    "key": "1.61:1.65",
    "marks": 1,
    "unit": "",
    "places": 2,
    "solution": {
      "given": [
        "Five equally spaced samples on 0≤x≤1",
        "Four subintervals, h=0.25"
      ],
      "find": "The Simpson one-third estimate of the integral.",
      "principle": "Composite Simpson’s one-third rule applies to an even number of equal subintervals and weights the odd interior ordinates by four.",
      "steps": [
        {
          "title": "Determine the interval spacing",
          "text": "The sample points are 0, 0.25, 0.50, 0.75 and 1.00. Thus h=0.25 and the number of subintervals is four, which is even."
        },
        {
          "title": "Write the weighted formula",
          "text": "Use endpoint weights 1, odd interior weights 4 and even interior weights 2.",
          "equation": "I\\approx\\frac{h}{3}\\left[f_0+4f_1+2f_2+4f_3+f_4\\right]"
        },
        {
          "title": "Substitute the table values",
          "text": "The bracket equals 0.9+4(2.0)+2(1.5)+4(1.8)+0.4=19.5.",
          "equation": "I\\approx\\frac{0.25}{3}[0.9+8.0+3.0+7.2+0.4]=1.625"
        },
        {
          "title": "Round only the final estimate",
          "text": "The estimate is 1.625, which rounds conventionally to 1.63 at two decimal places. It lies in the official 1.61–1.65 interval."
        }
      ],
      "check": "All sampled values are positive, so a positive integral of order 1.6 over an interval of length one is reasonable.",
      "trap": "Do not use trapezoidal weights or apply Simpson’s rule with the 0.5 interval by skipping measured ordinates."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "tables": [
      {
        "headers": [
          "x",
          "0",
          "0.25",
          "0.50",
          "0.75",
          "1.00"
        ],
        "rows": [
          [
            "f(x)",
            "0.9",
            "2.0",
            "1.5",
            "1.8",
            "0.4"
          ]
        ]
      }
    ],
    "id": "me-g25-31",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q31",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "The sample points are 0, 0.25, 0.50, 0.75 and 1.00. Thus h=0.25 and the number of subintervals is four, which is even.",
      "Use endpoint weights 1, odd interior weights 4 and even interior weights 2. I\\approx\\frac{h}{3}\\left[f_0+4f_1+2f_2+4f_3+f_4\\right]",
      "The bracket equals 0.9+4(2.0)+2(1.5)+4(1.8)+0.4=19.5. I\\approx\\frac{0.25}{3}[0.9+8.0+3.0+7.2+0.4]=1.625",
      "The estimate is 1.625, which rounds conventionally to 1.63 at two decimal places. It lies in the official 1.61–1.65 interval."
    ]
  },
  {
    "number": 32,
    "topic": "me-engines",
    "page": 23,
    "prompt": "The thermal efficiency of an ideal air-standard Otto cycle is 0.5. The value of specific heat ratio of air is 1.4. The compression ratio of the cycle is __________ (rounded off to 1 decimal place).",
    "choices": [],
    "answer": "5.7",
    "type": "NAT",
    "key": "5.5:5.9",
    "marks": 1,
    "unit": "",
    "places": 1,
    "solution": {
      "given": [
        "ηOtto=0.5",
        "γ=1.4"
      ],
      "find": "The compression ratio r=Vmax/Vmin.",
      "principle": "For an ideal constant-specific-heat air-standard Otto cycle, efficiency is 1−r^(1−γ).",
      "steps": [
        {
          "title": "State the ideal-cycle relation",
          "text": "The isentropic compression and expansion steps of an ideal Otto cycle give the familiar efficiency relation.",
          "equation": "\\eta=1-\\frac{1}{r^{\\gamma-1}}"
        },
        {
          "title": "Isolate the power of r",
          "text": "Insert η=0.5 and γ−1=0.4. The reciprocal term must equal 0.5.",
          "equation": "0.5=1-r^{-0.4}\\quad\\Rightarrow\\quad r^{0.4}=2"
        },
        {
          "title": "Solve for r",
          "text": "Raise both sides to the power 1/0.4=2.5.",
          "equation": "r=2^{2.5}=5.65685"
        },
        {
          "title": "Round and interpret",
          "text": "The required compression ratio is 5.7 to one decimal place. It is dimensionless and greater than one, as required."
        }
      ],
      "check": "Substituting 5.65685 back gives 1−1/2=0.5.",
      "trap": "Do not use the Diesel-cycle efficiency relation; an Otto cycle has constant-volume heat addition."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-32",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q32",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "The isentropic compression and expansion steps of an ideal Otto cycle give the familiar efficiency relation. \\eta=1-\\frac{1}{r^{\\gamma-1}}",
      "Insert η=0.5 and γ−1=0.4. The reciprocal term must equal 0.5. 0.5=1-r^{-0.4}\\quad\\Rightarrow\\quad r^{0.4}=2",
      "Raise both sides to the power 1/0.4=2.5. r=2^{2.5}=5.65685",
      "The required compression ratio is 5.7 to one decimal place. It is dimensionless and greater than one, as required."
    ]
  },
  {
    "number": 33,
    "topic": "me-manufacturing",
    "page": 23,
    "prompt": "During a welding operation, thermal power of 2500 W is incident normally on a metallic surface. As shown in the figure below (figure is NOT to scale), the heated area is circular. Out of the incident power, 85% of the power is absorbed within a circle of radius 5 mm while 65% is absorbed within an inner concentric circle of radius 3 mm. The power density in the shaded area is ______ W mm\\(^{-2}\\) (rounded off to 2 decimal places).",
    "choices": [],
    "answer": "9.95 W/mm²",
    "type": "NAT",
    "key": "9.92:9.98",
    "marks": 1,
    "unit": "W/mm²",
    "places": 2,
    "solution": {
      "given": [
        "Incident power 2500 W",
        "Absorbed fraction inside r=5 mm: 0.85",
        "Absorbed fraction inside r=3 mm: 0.65"
      ],
      "find": "Average absorbed power per unit area in the annulus 3≤r≤5 mm.",
      "principle": "Subtract the cumulative absorbed powers to obtain the power in the annular region, then divide by its area.",
      "steps": [
        {
          "title": "Extract the annular power fraction",
          "text": "The shaded annulus excludes the inner 3 mm circle but includes the rest of the 5 mm circle. Its absorbed fraction is 0.85−0.65=0.20."
        },
        {
          "title": "Compute power absorbed in that annulus",
          "text": "Multiply the incident power by the annular fraction.",
          "equation": "P_{\\mathrm{annulus}}=(0.85-0.65)(2500)=500\\ \\mathrm W"
        },
        {
          "title": "Compute the annular area",
          "text": "Use the difference between the outer and inner circular areas, retaining millimetres to obtain W/mm².",
          "equation": "A=\\pi(5^2-3^2)=16\\pi=50.2655\\ \\mathrm{mm^2}"
        },
        {
          "title": "Divide and round",
          "text": "The average power density is 500/(16π)=9.94718 W/mm², rounded to 9.95 W/mm².",
          "equation": "q^{\\prime\\prime}_{\\mathrm{avg}}=\\frac{500}{16\\pi}=9.95\\ \\mathrm{W/mm^2}"
        }
      ],
      "check": "The answer uses only 20% of incident power, because both percentages are cumulative values within concentric disks.",
      "trap": "Do not divide 85% of the power by annular area; that includes power absorbed in the excluded central disk."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-33-diagram-1.svg",
        "alt": "Shaded annulus between concentric circles of radii 3 mm and 5 mm"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-33",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q33",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "W/mm²",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "The shaded annulus excludes the inner 3 mm circle but includes the rest of the 5 mm circle. Its absorbed fraction is 0.85−0.65=0.20.",
      "Multiply the incident power by the annular fraction. P_{\\mathrm{annulus}}=(0.85-0.65)(2500)=500\\ \\mathrm W",
      "Use the difference between the outer and inner circular areas, retaining millimetres to obtain W/mm². A=\\pi(5^2-3^2)=16\\pi=50.2655\\ \\mathrm{mm^2}",
      "The average power density is 500/(16π)=9.94718 W/mm², rounded to 9.95 W/mm². q^{\\prime\\prime}_{\\mathrm{avg}}=\\frac{500}{16\\pi}=9.95\\ \\mathrm{W/mm^2}"
    ]
  },
  {
    "number": 34,
    "topic": "me-manufacturing",
    "page": 24,
    "prompt": "A liquid metal is poured in a mold cavity of size 200 mm × 200 mm × 200 mm. The cooling is uniform in all directions with NO additional compensation for shrinkage. Considering the volumetric shrinkage during solidification and solid contraction as 7% and 8%, respectively, the length of the cube edge after cooling down to the room temperature is ______ mm (rounded off to 1 decimal place).",
    "choices": [],
    "answer": "189.9 mm",
    "type": "NAT",
    "key": "189.8:190.0",
    "marks": 1,
    "unit": "mm",
    "places": 1,
    "solution": {
      "given": [
        "Initial cube edge 200 mm",
        "Successive volume reductions of 7% and 8%",
        "Isotropic shrinkage."
      ],
      "find": "The final cube-edge length.",
      "principle": "Successive percentage volume changes multiply; isotropic linear scale is the cube root of the volume scale.",
      "steps": [
        {
          "title": "Express the initial volume",
          "text": "For initial edge a₀=200 mm, the initial volume is a₀³. No pattern allowance or extra feed compensates for the shrinkage."
        },
        {
          "title": "Apply the two successive volume factors",
          "text": "After solidification the retained volume is 0.93V₀. After the subsequent solid contraction it is 0.92 of that volume.",
          "equation": "V_f=(1-0.07)(1-0.08)V_0=0.8556V_0"
        },
        {
          "title": "Convert volume ratio to edge ratio",
          "text": "Uniform shrinkage in every direction preserves a cube, so af³/a₀³=0.8556.",
          "equation": "a_f=200(0.8556)^{1/3}=189.8686\\ \\mathrm{mm}"
        },
        {
          "title": "Report the requested precision",
          "text": "The final edge is 189.9 mm. The approximately 5.1% linear shrinkage is smaller than the approximately 14.4% volume loss."
        }
      ],
      "check": "Cubing 189.8686/200 reproduces 0.8556.",
      "trap": "Do not directly subtract 7%+8% from a length; the stated percentages are successive volumetric changes."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-34",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q34",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "mm",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "For initial edge a₀=200 mm, the initial volume is a₀³. No pattern allowance or extra feed compensates for the shrinkage.",
      "After solidification the retained volume is 0.93V₀. After the subsequent solid contraction it is 0.92 of that volume. V_f=(1-0.07)(1-0.08)V_0=0.8556V_0",
      "Uniform shrinkage in every direction preserves a cube, so af³/a₀³=0.8556. a_f=200(0.8556)^{1/3}=189.8686\\ \\mathrm{mm}",
      "The final edge is 189.9 mm. The approximately 5.1% linear shrinkage is smaller than the approximately 14.4% volume loss."
    ]
  },
  {
    "number": 35,
    "topic": "me-vibrations",
    "page": 24,
    "prompt": "A block of mass 1 kg connected to a spring of stiffness 10 N m⁻¹ is operating in a viscous medium such that the damping ratio (or damping factor) is equal to the ratio of the damped frequency to the natural frequency. The magnitude of the damping ratio for this system is ______ (rounded off to 2 decimal places).",
    "choices": [],
    "answer": "0.71",
    "type": "NAT",
    "key": "0.70:0.72",
    "marks": 1,
    "unit": "",
    "places": 2,
    "solution": {
      "given": [
        "Mass m=1 kg",
        "Spring stiffness k=10 N/m",
        "ζ=ωd/ωn"
      ],
      "find": "The positive damping ratio ζ.",
      "principle": "An underdamped viscously damped single-degree-of-freedom oscillator has ωd=ωn√(1−ζ²).",
      "steps": [
        {
          "title": "Write the damped-frequency relation",
          "text": "The oscillatory response requires 0≤ζ<1 and its frequency ratio is √(1−ζ²).",
          "equation": "\\frac{\\omega_d}{\\omega_n}=\\sqrt{1-\\zeta^2}"
        },
        {
          "title": "Impose the given equality",
          "text": "The problem equates ζ to that same ratio.",
          "equation": "\\zeta=\\sqrt{1-\\zeta^2}"
        },
        {
          "title": "Solve for the non-negative ratio",
          "text": "Squaring gives ζ²=1−ζ², so 2ζ²=1. Since damping ratio is non-negative, take the positive root.",
          "equation": "\\zeta=\\frac{1}{\\sqrt2}=0.7071068"
        },
        {
          "title": "Round and check the regime",
          "text": "The requested value is 0.71. It is below one, consistent with the underdamped formula. The given mass and stiffness set ωn but cancel from this ratio equation."
        }
      ],
      "check": "Both ζ and √(1−ζ²) equal 1/√2 before rounding.",
      "trap": "Do not confuse damping ratio with a dimensional damping coefficient; the requested ratio has no units."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-35",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q35",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "The oscillatory response requires 0≤ζ<1 and its frequency ratio is √(1−ζ²). \\frac{\\omega_d}{\\omega_n}=\\sqrt{1-\\zeta^2}",
      "The problem equates ζ to that same ratio. \\zeta=\\sqrt{1-\\zeta^2}",
      "Squaring gives ζ²=1−ζ², so 2ζ²=1. Since damping ratio is non-negative, take the positive root. \\zeta=\\frac{1}{\\sqrt2}=0.7071068",
      "The requested value is 0.71. It is below one, consistent with the underdamped formula. The given mass and stiffness set ωn but cancel from this ratio equation."
    ]
  },
  {
    "number": 36,
    "topic": "me-math",
    "page": 25,
    "prompt": "In the closed interval \\([0,3]\\), the minimum value of the function \\[f(x)=2x^3-9x^2+12x\\] is",
    "choices": [
      "0",
      "4",
      "5",
      "9"
    ],
    "answer": "A — 0",
    "type": "MCQ",
    "key": "A",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "f(x)=2x³−9x²+12x",
        "Closed interval 0≤x≤3"
      ],
      "find": "The global minimum value on the closed interval.",
      "principle": "A differentiable function’s extrema on a closed interval can occur at stationary points or at interval endpoints.",
      "steps": [
        {
          "title": "Find the stationary points",
          "text": "Differentiate and factor. The two roots of the derivative are inside the interval.",
          "equation": "f\\prime(x)=6x^2-18x+12=6(x-1)(x-2)=0\\quad\\Rightarrow\\quad x=1,2"
        },
        {
          "title": "Evaluate the interior candidates",
          "text": "At x=1, f=2−9+12=5. At x=2, f=16−36+24=4."
        },
        {
          "title": "Evaluate the endpoints",
          "text": "The endpoint values are f(0)=0 and f(3)=54−81+36=9."
        },
        {
          "title": "Compare all candidate values",
          "text": "The smallest of 0,5,4,9 is 0, attained at x=0. Thus the global minimum is option A, even though x=2 is a local minimum."
        }
      ],
      "check": "For x in [0,3], f=x(2x²−9x+12), whose quadratic factor is positive; f therefore cannot drop below zero.",
      "trap": "A local minimum inside an interval need not be the global minimum when endpoints are included."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-36",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q36",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "0",
        "4",
        "5",
        "9"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Differentiate and factor. The two roots of the derivative are inside the interval. f\\prime(x)=6x^2-18x+12=6(x-1)(x-2)=0\\quad\\Rightarrow\\quad x=1,2",
      "At x=1, f=2−9+12=5. At x=2, f=16−36+24=4.",
      "The endpoint values are f(0)=0 and f(3)=54−81+36=9.",
      "The smallest of 0,5,4,9 is 0, attained at x=0. Thus the global minimum is option A, even though x=2 is a local minimum."
    ]
  },
  {
    "number": 37,
    "topic": "me-industrial",
    "page": 25,
    "prompt": "Considering the actual demand and the forecast for a product given in the table below, the mean forecast error and the mean absolute deviation, respectively, are",
    "choices": [
      "0.8 and 42.0",
      "0.8 and 4.2",
      "8.0 and 42.0",
      "8.0 and 4.2"
    ],
    "answer": "B — 0.8 and 4.2",
    "type": "MCQ",
    "key": "B",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Ten actual-demand and forecast observations."
      ],
      "find": "Mean forecast error and mean absolute deviation.",
      "principle": "Forecast error is taken as actual minus forecast; its mean measures bias, while the mean absolute error measures typical error size.",
      "steps": [
        {
          "title": "Calculate period errors",
          "text": "Subtract forecast from actual in each period. The errors are −2, −7, 4, 8, 4, −2, 3, −2, −4 and 6."
        },
        {
          "title": "Compute the signed mean",
          "text": "The signed error sum is 8. Divide by all ten periods to obtain mean forecast error 0.8.",
          "equation": "\\mathrm{MFE}=\\frac{\\sum e_t}{10}=\\frac8{10}=0.8"
        },
        {
          "title": "Compute the absolute mean",
          "text": "Taking magnitudes gives 2,7,4,8,4,2,3,2,4,6, with total 42. Divide by ten.",
          "equation": "\\mathrm{MAD}=\\frac{\\sum|e_t|}{10}=\\frac{42}{10}=4.2"
        },
        {
          "title": "Interpret and select",
          "text": "The forecast has a small positive actual-minus-forecast bias of 0.8 units, but individual errors average 4.2 units in magnitude. The pair is B."
        }
      ],
      "check": "Signed errors cancel partly, so MFE is smaller than MAD.",
      "trap": "42 is the sum of absolute deviations, not their mean."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "tables": [
      {
        "headers": [
          "Period",
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10"
        ],
        "rows": [
          [
            "Actual demand",
            "425",
            "415",
            "420",
            "430",
            "427",
            "418",
            "422",
            "416",
            "426",
            "421"
          ],
          [
            "Forecast",
            "427",
            "422",
            "416",
            "422",
            "423",
            "420",
            "419",
            "418",
            "430",
            "415"
          ]
        ]
      }
    ],
    "id": "me-g25-37",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q37",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "0.8 and 42.0",
        "0.8 and 4.2",
        "8.0 and 42.0",
        "8.0 and 4.2"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Subtract forecast from actual in each period. The errors are −2, −7, 4, 8, 4, −2, 3, −2, −4 and 6.",
      "The signed error sum is 8. Divide by all ten periods to obtain mean forecast error 0.8. \\mathrm{MFE}=\\frac{\\sum e_t}{10}=\\frac8{10}=0.8",
      "Taking magnitudes gives 2,7,4,8,4,2,3,2,4,6, with total 42. Divide by ten. \\mathrm{MAD}=\\frac{\\sum|e_t|}{10}=\\frac{42}{10}=4.2",
      "The forecast has a small positive actual-minus-forecast bias of 0.8 units, but individual errors average 4.2 units in magnitude. The pair is B."
    ]
  },
  {
    "number": 38,
    "topic": "me-manufacturing",
    "page": 26,
    "prompt": "Match the mold elements in the casting process with the most suitable function.",
    "choices": [
      "P-II, Q-IV, R-V, S-I, T-VI, U-III",
      "P-II, Q-V, R-VI, S-I, T-III, U-IV",
      "P-V, Q-I, R-VI, S-III, T-II, U-IV",
      "P-II, Q-IV, R-I, S-V, T-VI, U-III"
    ],
    "answer": "A — P-II, Q-IV, R-V, S-I, T-VI, U-III",
    "type": "MCQ",
    "key": "A",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Six mold elements and six listed functions."
      ],
      "find": "The complete set of correct element–function matches.",
      "principle": "Relate each casting feature to feeding, local cooling, impurity control, cavity formation or nucleation.",
      "steps": [
        {
          "title": "Match feeding and cavity features",
          "text": "A blind riser supplies a molten-metal reservoir to feed shrinkage, so P→II. A core creates an internal cavity, so S→I."
        },
        {
          "title": "Match the cooling-control features",
          "text": "A chill promotes faster local heat removal, Q→IV. An insulating sleeve slows heat loss and increases solidification time, T→VI."
        },
        {
          "title": "Match the cleanliness and nucleation features",
          "text": "A skim bob separates or collects impurities from the flowing melt, R→V. An inoculant supplies nucleation sites, U→III."
        },
        {
          "title": "Assemble the full mapping",
          "text": "Combining those independent matches gives P-II, Q-IV, R-V, S-I, T-VI, U-III. Only A contains all six."
        }
      ],
      "check": "The chill and insulating sleeve have opposite thermal functions; their matches should not be interchanged.",
      "trap": "A riser is a feeding reservoir, whereas a core is used to form the internal shape."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "tables": [
      {
        "headers": [
          "Label",
          "Mold element"
        ],
        "rows": [
          [
            "P",
            "Blind riser"
          ],
          [
            "Q",
            "Chill"
          ],
          [
            "R",
            "Skim bob"
          ],
          [
            "S",
            "Core"
          ],
          [
            "T",
            "Insulating sleeve"
          ],
          [
            "U",
            "Inoculant"
          ]
        ]
      },
      {
        "headers": [
          "Label",
          "Function"
        ],
        "rows": [
          [
            "I",
            "Casting with internal cavity"
          ],
          [
            "II",
            "Molten metal reservoir"
          ],
          [
            "III",
            "Nucleating agent"
          ],
          [
            "IV",
            "Assisting in faster heat removal from melt"
          ],
          [
            "V",
            "Removal of impurities"
          ],
          [
            "VI",
            "Increasing the solidification time"
          ]
        ]
      }
    ],
    "id": "me-g25-38",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q38",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "P-II, Q-IV, R-V, S-I, T-VI, U-III",
        "P-II, Q-V, R-VI, S-I, T-III, U-IV",
        "P-V, Q-I, R-VI, S-III, T-II, U-IV",
        "P-II, Q-IV, R-I, S-V, T-VI, U-III"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A blind riser supplies a molten-metal reservoir to feed shrinkage, so P→II. A core creates an internal cavity, so S→I.",
      "A chill promotes faster local heat removal, Q→IV. An insulating sleeve slows heat loss and increases solidification time, T→VI.",
      "A skim bob separates or collects impurities from the flowing melt, R→V. An inoculant supplies nucleation sites, U→III.",
      "Combining those independent matches gives P-II, Q-IV, R-V, S-I, T-VI, U-III. Only A contains all six."
    ]
  },
  {
    "number": 39,
    "topic": "me-manufacturing",
    "page": 27,
    "prompt": "Wire drawing operation is performed on a perfectly plastic metal without any strain hardening. Assuming no friction and no redundant work, the maximum possible percentage reduction in area in a single pass is closest to",
    "choices": [
      "51.2",
      "63.2",
      "75.0",
      "93.2"
    ],
    "answer": "B — 63.2%",
    "type": "MCQ",
    "key": "B",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Perfectly plastic material with constant flow stress Y",
        "Friction and redundant work neglected."
      ],
      "find": "Maximum ideal single-pass area reduction.",
      "principle": "The ideal drawing stress is Y ln(A₀/Af), and it cannot exceed the wire’s tensile flow strength Y without tensile failure at the exit.",
      "steps": [
        {
          "title": "Write the ideal drawing-stress expression",
          "text": "The plastic work per unit volume gives a drawing stress proportional to the logarithmic area reduction.",
          "equation": "\\sigma_d=Y\\ln\\left(\\frac{A_0}{A_f}\\right)"
        },
        {
          "title": "Apply the limiting drawability condition",
          "text": "At the maximum stable ideal reduction, the pulling stress reaches Y. Any higher required stress would cause the emerging wire to yield in tension instead of being drawn stably.",
          "equation": "Y\\ln\\left(\\frac{A_0}{A_f}\\right)\\le Y"
        },
        {
          "title": "Solve for the minimum exit-area ratio",
          "text": "Cancel Y and exponentiate: ln(A₀/Af)≤1, hence Af/A₀≥e⁻¹."
        },
        {
          "title": "Convert to percentage reduction",
          "text": "The largest reduction is (1−e⁻¹)×100=63.212%, closest to B.",
          "equation": "r_{\\max}=\\left(1-e^{-1}\\right)100\\%=63.2\\%"
        }
      ],
      "check": "Friction and redundant deformation would reduce the achievable limit relative to this ideal estimate.",
      "trap": "The logarithmic strain is ln(A₀/Af), not the simple engineering area reduction itself."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-39",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q39",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "51.2",
        "63.2",
        "75.0",
        "93.2"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The plastic work per unit volume gives a drawing stress proportional to the logarithmic area reduction. \\sigma_d=Y\\ln\\left(\\frac{A_0}{A_f}\\right)",
      "At the maximum stable ideal reduction, the pulling stress reaches Y. Any higher required stress would cause the emerging wire to yield in tension instead of being drawn stably. Y\\ln\\left(\\frac{A_0}{A_f}\\right)\\le Y",
      "Cancel Y and exponentiate: ln(A₀/Af)≤1, hence Af/A₀≥e⁻¹.",
      "The largest reduction is (1−e⁻¹)×100=63.212%, closest to B. r_{\\max}=\\left(1-e^{-1}\\right)100\\%=63.2\\%"
    ]
  },
  {
    "number": 40,
    "topic": "me-manufacturing",
    "page": 28,
    "prompt": "In relation to additive manufacturing, match the process, layer creation technique and material.",
    "choices": [
      "P-3-III, Q-1-IV, R-4-I, S-2-II",
      "P-3-II, Q-2-IV, R-4-I, S-1-III",
      "P-4-III, Q-2-IV, R-1-II, S-3-I",
      "P-3-II, Q-2-IV, R-1-I, S-4-III"
    ],
    "answer": "B — P-3-II, Q-2-IV, R-4-I, S-1-III",
    "type": "MCQ",
    "key": "B",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Four additive-manufacturing processes, four layer techniques and four materials."
      ],
      "find": "The correct process–technique–material triples.",
      "principle": "Match each process to its physical layer-formation mechanism before assigning the compatible material.",
      "steps": [
        {
          "title": "Match stereolithography and FDM",
          "text": "Stereolithography cures a liquid photopolymer layer: P→3→II (epoxy). Fused deposition modelling extrudes molten polymer: Q→2→IV (ABS)."
        },
        {
          "title": "Match laminated object manufacturing",
          "text": "LOM stacks and bonds sheet material, historically including paper. Therefore R→4→I."
        },
        {
          "title": "Match laser-engineered net shaping",
          "text": "LENS uses a laser to melt a fed powder stream and can deposit titanium. Therefore S→1→III."
        },
        {
          "title": "Compare the complete mapping",
          "text": "The four triples together are P-3-II, Q-2-IV, R-4-I, S-1-III, exactly B."
        }
      ],
      "check": "The selected techniques distinguish liquid curing, filament extrusion, sheet lamination and powder-fed deposition.",
      "trap": "Powder-stream injection is associated with LENS here, not with FDM or LOM."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "tables": [
      {
        "headers": [
          "Label",
          "Process"
        ],
        "rows": [
          [
            "P",
            "Stereolithography"
          ],
          [
            "Q",
            "Fused deposition modeling"
          ],
          [
            "R",
            "Laminated object manufacturing"
          ],
          [
            "S",
            "Laser-engineered net shaping"
          ]
        ]
      },
      {
        "headers": [
          "Label",
          "Layer creation technique"
        ],
        "rows": [
          [
            "1",
            "Injection of powder stream"
          ],
          [
            "2",
            "Extrusion of melted polymer"
          ],
          [
            "3",
            "Liquid layer curing"
          ],
          [
            "4",
            "Sheet material deposition"
          ]
        ]
      },
      {
        "headers": [
          "Label",
          "Material"
        ],
        "rows": [
          [
            "I",
            "Paper"
          ],
          [
            "II",
            "Epoxy"
          ],
          [
            "III",
            "Titanium"
          ],
          [
            "IV",
            "Acrylonitrile butadiene styrene (ABS)"
          ]
        ]
      }
    ],
    "id": "me-g25-40",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q40",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "P-3-III, Q-1-IV, R-4-I, S-2-II",
        "P-3-II, Q-2-IV, R-4-I, S-1-III",
        "P-4-III, Q-2-IV, R-1-II, S-3-I",
        "P-3-II, Q-2-IV, R-1-I, S-4-III"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Stereolithography cures a liquid photopolymer layer: P→3→II (epoxy). Fused deposition modelling extrudes molten polymer: Q→2→IV (ABS).",
      "LOM stacks and bonds sheet material, historically including paper. Therefore R→4→I.",
      "LENS uses a laser to melt a fed powder stream and can deposit titanium. Therefore S→1→III.",
      "The four triples together are P-3-II, Q-2-IV, R-4-I, S-1-III, exactly B."
    ]
  },
  {
    "number": 41,
    "topic": "me-manufacturing",
    "page": 29,
    "prompt": "A plate of 30 mm thickness is fed through a rolling mill with two powered rolls. Each roll has a diameter of 500 mm. The plate thickness is to be reduced to 27 mm in a single pass. Assume no change in width. Use a coefficient of friction of 0.12. The process feasibility and the maximum draft (in mm), respectively, are:",
    "choices": [
      "feasible and 3.6",
      "NOT feasible and 2.6",
      "feasible and 3.0",
      "NOT feasible and 6.0"
    ],
    "answer": "A — Feasible; maximum draft 3.6 mm",
    "type": "MCQ",
    "key": "A",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Initial thickness 30 mm",
        "Final thickness 27 mm",
        "Roll diameter 500 mm; friction coefficient μ=0.12"
      ],
      "find": "Bite feasibility and maximum draft.",
      "principle": "The no-slip bite condition tanα≤μ and small-angle roll geometry give the standard rolling approximation Δhmax=μ²R.",
      "steps": [
        {
          "title": "Calculate the requested thickness reduction",
          "text": "The actual draft is initial minus final thickness: 30−27=3 mm."
        },
        {
          "title": "Use roll radius, not diameter",
          "text": "Each roll has diameter 500 mm, so the radius entering the draft expression is 250 mm.",
          "equation": "R=\\frac{500}{2}=250\\ \\mathrm{mm}"
        },
        {
          "title": "Calculate the maximum draft",
          "text": "For the standard small-bite-angle rolling model, Δhmax=μ²R.",
          "equation": "\\Delta h_{\\max}=(0.12)^2(250)=3.6\\ \\mathrm{mm}"
        },
        {
          "title": "Check whether the draft can be bitten",
          "text": "The requested 3 mm draft is below the maximum 3.6 mm, so the process is feasible under the stated model. Select A."
        }
      ],
      "check": "The requested reduction is 10% of initial thickness and lies within the friction-controlled bite limit.",
      "trap": "Using the 500 mm diameter in place of radius doubles the calculated maximum draft."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-41",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q41",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "feasible and 3.6",
        "NOT feasible and 2.6",
        "feasible and 3.0",
        "NOT feasible and 6.0"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The actual draft is initial minus final thickness: 30−27=3 mm.",
      "Each roll has diameter 500 mm, so the radius entering the draft expression is 250 mm. R=\\frac{500}{2}=250\\ \\mathrm{mm}",
      "For the standard small-bite-angle rolling model, Δhmax=μ²R. \\Delta h_{\\max}=(0.12)^2(250)=3.6\\ \\mathrm{mm}",
      "The requested 3 mm draft is below the maximum 3.6 mm, so the process is feasible under the stated model. Select A."
    ]
  },
  {
    "number": 42,
    "topic": "me-vibrations",
    "page": 30,
    "prompt": "The system shown in the figure below consists of a cantilever beam (with flexural rigidity \\(EI\\) and negligible mass), a spring (with spring constant \\(K\\) and negligible mass) and a block of mass \\(m\\). Assuming a lumped parameter model for the system, the fundamental natural frequency \\(\\omega_n\\) of the system is",
    "choices": [
      "\\(\\sqrt{\\dfrac{3EI/L^3+K}{m}}\\)",
      "\\(\\sqrt{\\dfrac{EI/L^3+K}{m}}\\)",
      "\\(\\sqrt{\\dfrac{3EI/L^3+K}{2m}}\\)",
      "\\(\\sqrt{\\dfrac{EI/L^3+K}{2m}}\\)"
    ],
    "answer": "A — √[(3EI/L³+K)/m]",
    "type": "MCQ",
    "key": "A",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Massless cantilever of length L and rigidity EI",
        "Massless spring K",
        "Mass m is attached at their shared movable point."
      ],
      "find": "Small-amplitude vertical natural frequency.",
      "principle": "Both elastic elements undergo the same endpoint displacement, so their restoring forces add: they act in parallel.",
      "steps": [
        {
          "title": "Replace the cantilever by an endpoint stiffness",
          "text": "A static force F at the free end of a cantilever produces δ=FL³/(3EI). Therefore its equivalent stiffness is F/δ=3EI/L³.",
          "equation": "k_b=\\frac{3EI}{L^3}"
        },
        {
          "title": "Combine the parallel restoring forces",
          "text": "When the block moves vertically by x, both the beam endpoint and spring end move by x. Their total incremental restoring force is −(kb+K)x.",
          "equation": "k_{\\mathrm{eq}}=\\frac{3EI}{L^3}+K"
        },
        {
          "title": "Write motion about the static equilibrium",
          "text": "Gravity changes the equilibrium deflection but cancels from the linearized vibration equation about that equilibrium.",
          "equation": "m\\ddot x+\\left(\\frac{3EI}{L^3}+K\\right)x=0"
        },
        {
          "title": "Read the natural frequency",
          "text": "Comparing with x¨+ωn²x=0 gives the expression in A. There is only the one specified inertial mass m.",
          "equation": "\\omega_n=\\sqrt{\\frac{3EI/L^3+K}{m}}"
        }
      ],
      "check": "Putting K=0 recovers the cantilever-tip-mass frequency; adding a positive spring raises the frequency.",
      "trap": "The two elastic elements are parallel, not series; their displacements are the same."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-42-diagram-1.svg",
        "alt": "Cantilever free end connected in parallel with a vertical spring and carrying mass m"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-42",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q42",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(\\sqrt{\\dfrac{3EI/L^3+K}{m}}\\)",
        "\\(\\sqrt{\\dfrac{EI/L^3+K}{m}}\\)",
        "\\(\\sqrt{\\dfrac{3EI/L^3+K}{2m}}\\)",
        "\\(\\sqrt{\\dfrac{EI/L^3+K}{2m}}\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A static force F at the free end of a cantilever produces δ=FL³/(3EI). Therefore its equivalent stiffness is F/δ=3EI/L³. k_b=\\frac{3EI}{L^3}",
      "When the block moves vertically by x, both the beam endpoint and spring end move by x. Their total incremental restoring force is −(kb+K)x. k_{\\mathrm{eq}}=\\frac{3EI}{L^3}+K",
      "Gravity changes the equilibrium deflection but cancels from the linearized vibration equation about that equilibrium. m\\ddot x+\\left(\\frac{3EI}{L^3}+K\\right)x=0",
      "Comparing with x¨+ωn²x=0 gives the expression in A. There is only the one specified inertial mass m. \\omega_n=\\sqrt{\\frac{3EI/L^3+K}{m}}"
    ]
  },
  {
    "number": 43,
    "topic": "me-design",
    "page": 31,
    "prompt": "The endurance limit of a specific grade of steel is same as its yield strength. The ultimate strength of this grade of steel is twice of its yield strength. A component made of this steel is loaded in tension and unloaded periodically. It is required that the component does NOT fail for at least 10⁶ loading cycles, as per the Soderberg law. Considering a factor of safety of 2, the maximum applied tensile principal stress is",
    "choices": [
      "one-fourth of the endurance limit",
      "half of the endurance limit",
      "the endurance limit",
      "twice the endurance limit"
    ],
    "answer": "B — Half of the endurance limit",
    "type": "MCQ",
    "key": "B",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Endurance limit Se=Sy",
        "Ultimate strength Sut=2Sy",
        "Stress cycles from zero to σmax",
        "Factor of safety n=2"
      ],
      "find": "Maximum permissible tensile stress under Soderberg.",
      "principle": "Soderberg combines alternating stress divided by endurance limit with mean stress divided by yield strength.",
      "steps": [
        {
          "title": "Resolve the pulsating stress cycle",
          "text": "Loading in tension and then unloading makes σmin=0. Therefore both mean stress and alternating amplitude are σmax/2.",
          "equation": "\\sigma_m=\\sigma_a=\\frac{\\sigma_{\\max}}2"
        },
        {
          "title": "Write Soderberg with safety factor",
          "text": "For the usual proportional safety-factor convention, σa/Se+σm/Sy≤1/n.",
          "equation": "\\frac{\\sigma_a}{S_e}+\\frac{\\sigma_m}{S_y}\\le\\frac1n"
        },
        {
          "title": "Use the material equality",
          "text": "Since Se=Sy, the two half-stress terms add to σmax/Se. With n=2, that total must be at most 1/2.",
          "equation": "\\frac{\\sigma_{\\max}}{S_e}\\le\\frac12"
        },
        {
          "title": "Report the limiting stress",
          "text": "The maximum permissible stress is Se/2, option B. Sut is not needed because the Soderberg mean-stress intercept is yield strength, not ultimate strength."
        }
      ],
      "check": "At σmax=Se/2, each normalized contribution is 1/4 and their sum is the permitted 1/2.",
      "trap": "Do not use Sut in Soderberg; doing so changes the criterion to a Goodman-type relation."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-43",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q43",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "one-fourth of the endurance limit",
        "half of the endurance limit",
        "the endurance limit",
        "twice the endurance limit"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Loading in tension and then unloading makes σmin=0. Therefore both mean stress and alternating amplitude are σmax/2. \\sigma_m=\\sigma_a=\\frac{\\sigma_{\\max}}2",
      "For the usual proportional safety-factor convention, σa/Se+σm/Sy≤1/n. \\frac{\\sigma_a}{S_e}+\\frac{\\sigma_m}{S_y}\\le\\frac1n",
      "Since Se=Sy, the two half-stress terms add to σmax/Se. With n=2, that total must be at most 1/2. \\frac{\\sigma_{\\max}}{S_e}\\le\\frac12",
      "The maximum permissible stress is Se/2, option B. Sut is not needed because the Soderberg mean-stress intercept is yield strength, not ultimate strength."
    ]
  },
  {
    "number": 44,
    "topic": "me-fluids",
    "page": 31,
    "prompt": "For a fully-developed pipe flow, which of the following options is/are correct?",
    "choices": [
      "For the same maximum velocity, the average velocity is higher in the turbulent regime than that of the laminar regime",
      "Compressibility effects are important if Mach number is less than 0.3",
      "For laminar flow, the friction factor is independent of surface roughness",
      "For laminar flow, friction factor decreases with decrease in Reynolds number"
    ],
    "answer": "A and C",
    "type": "MSQ",
    "key": "AC",
    "marks": 2,
    "unit": "",
    "places": null,
    "solution": {
      "given": [
        "Fully developed pipe flow",
        "Comparison of standard laminar and turbulent regimes."
      ],
      "find": "All correct statements.",
      "principle": "Use velocity-profile shape, the low-Mach approximation and the fully developed laminar friction law separately.",
      "steps": [
        {
          "title": "Assess the average-to-maximum velocity ratio",
          "text": "A laminar circular-pipe profile is parabolic, with Vavg=Vmax/2. Turbulent profiles are fuller, so for the same Vmax their average is higher. A is correct."
        },
        {
          "title": "Assess the compressibility claim",
          "text": "For ordinary gas-flow engineering calculations at Mach numbers below about 0.3, density changes are usually small enough that compressibility can be neglected. B states the opposite and is false."
        },
        {
          "title": "Assess roughness dependence in laminar flow",
          "text": "Fully developed Newtonian laminar pipe flow has Darcy f=64/Re (or Fanning f=16/Re). Neither relation contains wall relative roughness, so C is correct.",
          "equation": "f_D=\\frac{64}{\\mathrm{Re}}"
        },
        {
          "title": "Assess the Reynolds-number trend",
          "text": "The laminar friction factor varies inversely with Re. Decreasing Re increases f, so D is false. The complete correct set is A and C."
        }
      ],
      "check": "The friction-factor convention changes the coefficient 64 to 16, but not roughness independence or the inverse-Re trend.",
      "trap": "This is an MSQ: selecting only one of A and C does not give the full correct set."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-44",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q44",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "MSQ",
      "choices": [
        "For the same maximum velocity, the average velocity is higher in the turbulent regime than that of the laminar regime",
        "Compressibility effects are important if Mach number is less than 0.3",
        "For laminar flow, the friction factor is independent of surface roughness",
        "For laminar flow, friction factor decreases with decrease in Reynolds number"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A laminar circular-pipe profile is parabolic, with Vavg=Vmax/2. Turbulent profiles are fuller, so for the same Vmax their average is higher. A is correct.",
      "For ordinary gas-flow engineering calculations at Mach numbers below about 0.3, density changes are usually small enough that compressibility can be neglected. B states the opposite and is false.",
      "Fully developed Newtonian laminar pipe flow has Darcy f=64/Re (or Fanning f=16/Re). Neither relation contains wall relative roughness, so C is correct. f_D=\\frac{64}{\\mathrm{Re}}",
      "The laminar friction factor varies inversely with Re. Decreasing Re increases f, so D is false. The complete correct set is A and C."
    ]
  },
  {
    "number": 45,
    "topic": "me-math",
    "page": 32,
    "prompt": "If \\(C\\) is the unit circle in the complex plane with its center at the origin, then the value of \\(n\\) in the equation \\[\\oint_C\\frac{z^3}{(z^2+4)(z^2-4)}\\,dz=2\\pi i n\\] is ______ (rounded off to 1 decimal place).",
    "choices": [],
    "answer": "0.0",
    "type": "NAT",
    "key": "-0.1:0.1",
    "marks": 2,
    "unit": "",
    "places": 1,
    "solution": {
      "given": [
        "Contour |z|=1",
        "Integrand z³/[(z²+4)(z²−4)]"
      ],
      "find": "The value of n.",
      "principle": "Cauchy’s integral theorem makes a closed-contour integral zero when the integrand is analytic on and inside the contour.",
      "steps": [
        {
          "title": "Locate all possible singularities",
          "text": "The denominator vanishes at z=±2i from z²+4=0 and at z=±2 from z²−4=0."
        },
        {
          "title": "Compare their distances with the contour radius",
          "text": "Every pole has modulus 2. The contour is the unit circle, with radius one, so none lies on or inside it."
        },
        {
          "title": "Apply analyticity inside C",
          "text": "The rational function is analytic throughout the disk |z|≤1. Consequently its integral around C is zero.",
          "equation": "\\oint_C\\frac{z^3}{(z^2+4)(z^2-4)}\\,dz=0"
        },
        {
          "title": "Compare with the stated right-hand side",
          "text": "The equation is 0=2πin, so n=0. Report 0.0 to one decimal place."
        }
      ],
      "check": "No residue needs to be calculated because no poles are enclosed.",
      "trap": "Do not sum residues at all four poles without first checking whether they lie inside the contour."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-45",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q45",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "The denominator vanishes at z=±2i from z²+4=0 and at z=±2 from z²−4=0.",
      "Every pole has modulus 2. The contour is the unit circle, with radius one, so none lies on or inside it.",
      "The rational function is analytic throughout the disk |z|≤1. Consequently its integral around C is zero. \\oint_C\\frac{z^3}{(z^2+4)(z^2-4)}\\,dz=0",
      "The equation is 0=2πin, so n=0. Report 0.0 to one decimal place."
    ]
  },
  {
    "number": 46,
    "topic": "me-math",
    "page": 32,
    "prompt": "The directional derivative of \\(f(x,y)=x^2+xy^2\\) at the point \\((1,0)\\) in the direction of \\(\\tfrac12(\\hat{\\mathbf i}+\\sqrt3\\hat{\\mathbf j})\\) is ______ (rounded off to 1 decimal place).",
    "choices": [],
    "answer": "1.0",
    "type": "NAT",
    "key": "0.9:1.1",
    "marks": 2,
    "unit": "",
    "places": 1,
    "solution": {
      "given": [
        "f=x²+xy²",
        "Evaluation point (1,0)",
        "Direction vector (1/2,√3/2)."
      ],
      "find": "The derivative per unit distance along the specified direction.",
      "principle": "The directional derivative is the gradient dotted with a unit direction vector.",
      "steps": [
        {
          "title": "Check the direction normalization",
          "text": "Its squared magnitude is (1/2)²+(√3/2)²=1, so it is already a unit vector and needs no further scaling."
        },
        {
          "title": "Calculate the gradient",
          "text": "Differentiate f with respect to each coordinate.",
          "equation": "\\nabla f=(2x+y^2)\\hat{\\mathbf i}+2xy\\hat{\\mathbf j}"
        },
        {
          "title": "Evaluate at the point",
          "text": "At (1,0), the gradient is 2i+0j.",
          "equation": "\\nabla f(1,0)=(2,0)"
        },
        {
          "title": "Take the dot product",
          "text": "Multiply corresponding components and add: 2×1/2+0×√3/2=1. The requested value is 1.0.",
          "equation": "D_{\\hat u}f=\\nabla f\\cdot\\hat u=(2,0)\\cdot\\left(\\frac12,\\frac{\\sqrt3}{2}\\right)=1"
        }
      ],
      "check": "The derivative cannot exceed |∇f|=2 in magnitude; the result 1 is consistent.",
      "trap": "The magnitude of the gradient is the maximum directional derivative, not necessarily the derivative in the specified direction."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-46",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q46",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "Its squared magnitude is (1/2)²+(√3/2)²=1, so it is already a unit vector and needs no further scaling.",
      "Differentiate f with respect to each coordinate. \\nabla f=(2x+y^2)\\hat{\\mathbf i}+2xy\\hat{\\mathbf j}",
      "At (1,0), the gradient is 2i+0j. \\nabla f(1,0)=(2,0)",
      "Multiply corresponding components and add: 2×1/2+0×√3/2=1. The requested value is 1.0. D_{\\hat u}f=\\nabla f\\cdot\\hat u=(2,0)\\cdot\\left(\\frac12,\\frac{\\sqrt3}{2}\\right)=1"
    ]
  },
  {
    "number": 47,
    "topic": "me-math",
    "page": 32,
    "prompt": "Let \\(y\\) be the solution of \\[x^2\\frac{d^2y}{dx^2}+3x\\frac{dy}{dx}+y=0,\\qquad y(1)=0,\\quad y\\prime(1)=1.\\] If \\(y(2)=A\\ln2\\), then the value of \\(A\\) is ______ (rounded off to 2 decimal places).",
    "choices": [],
    "answer": "0.50",
    "type": "NAT",
    "key": "0.45:0.55",
    "marks": 2,
    "unit": "",
    "places": 2,
    "solution": {
      "given": [
        "Euler–Cauchy ODE x²y″+3xy′+y=0",
        "y(1)=0 and y′(1)=1"
      ],
      "find": "The coefficient A in y(2)=A ln2.",
      "principle": "For an Euler–Cauchy equation on x>0, a repeated power-law root produces a logarithmic second solution.",
      "steps": [
        {
          "title": "Form the indicial equation",
          "text": "Try y=x^r. Substitution gives r(r−1)+3r+1=0, or (r+1)²=0.",
          "equation": "r(r-1)+3r+1=(r+1)^2=0"
        },
        {
          "title": "Write the repeated-root solution",
          "text": "The repeated root r=−1 yields y=(C₁+C₂ ln x)/x. The condition y(1)=0 immediately makes C₁=0.",
          "equation": "y(x)=\\frac{C_1+C_2\\ln x}{x}\\quad\\Rightarrow\\quad C_1=0"
        },
        {
          "title": "Apply the derivative condition",
          "text": "Differentiate C₂ ln x/x to obtain C₂(1−ln x)/x². At x=1 this is C₂, so C₂=1.",
          "equation": "y\\prime(x)=C_2\\frac{1-\\ln x}{x^2},\\qquad y\\prime(1)=C_2=1"
        },
        {
          "title": "Evaluate at x=2",
          "text": "The solution gives y(2)=ln2/2. Comparing with A ln2 yields A=1/2=0.50.",
          "equation": "y(2)=\\frac{\\ln2}{2}=A\\ln2\\quad\\Rightarrow\\quad A=0.50"
        }
      ],
      "check": "Substitution of y=ln x/x satisfies the ODE and both initial conditions.",
      "trap": "A repeated indicial root needs the logarithmic second solution; writing two copies of x⁻¹ loses one independent solution."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-47",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q47",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Try y=x^r. Substitution gives r(r−1)+3r+1=0, or (r+1)²=0. r(r-1)+3r+1=(r+1)^2=0",
      "The repeated root r=−1 yields y=(C₁+C₂ ln x)/x. The condition y(1)=0 immediately makes C₁=0. y(x)=\\frac{C_1+C_2\\ln x}{x}\\quad\\Rightarrow\\quad C_1=0",
      "Differentiate C₂ ln x/x to obtain C₂(1−ln x)/x². At x=1 this is C₂, so C₂=1. y\\prime(x)=C_2\\frac{1-\\ln x}{x^2},\\qquad y\\prime(1)=C_2=1",
      "The solution gives y(2)=ln2/2. Comparing with A ln2 yields A=1/2=0.50. y(2)=\\frac{\\ln2}{2}=A\\ln2\\quad\\Rightarrow\\quad A=0.50"
    ]
  },
  {
    "number": 48,
    "topic": "me-heat",
    "page": 33,
    "prompt": "Consider a cylindrical furnace of 5 m diameter and 5 m length with bottom, top and curved surfaces maintained at uniform temperatures of 800 K, 1500 K and 500 K, respectively. The view factor between the bottom and top surfaces, \\(F_{12}\\), is 0.2. The magnitude of net radiation heat transfer rate between the bottom surface and the curved surface is ______ kW (rounded off to 1 decimal place). All surfaces of the furnace can be assumed as black. The Stefan–Boltzmann constant is \\(\\sigma=5.67\\times10^{-8}\\ \\mathrm{W\\,m^{-2}K^{-4}}\\).",
    "choices": [],
    "answer": "309.1 kW",
    "type": "NAT",
    "key": "308:310",
    "marks": 2,
    "unit": "kW",
    "places": 1,
    "solution": {
      "given": [
        "Diameter D=5 m",
        "Tbottom=800 K, Tcurved=500 K",
        "Fbottom,top=0.2",
        "All surfaces are black."
      ],
      "find": "Pairwise net radiation exchange between bottom and curved surfaces.",
      "principle": "For two black surfaces, pairwise net radiation is σAiFij(Ti⁴−Tj⁴). The required view factor follows from the summation rule.",
      "steps": [
        {
          "title": "Find the bottom area",
          "text": "The bottom is a disk of diameter 5 m.",
          "equation": "A_1=\\frac{\\pi D^2}{4}=\\frac{25\\pi}{4}=19.635\\ \\mathrm{m^2}"
        },
        {
          "title": "Find the bottom-to-curved view factor",
          "text": "A flat disk cannot see itself, so F₁₁=0. The only other furnace surfaces are the top and curved wall. Thus F₁₃=1−F₁₂=0.8.",
          "equation": "F_{11}+F_{12}+F_{13}=1\\quad\\Rightarrow\\quad F_{13}=0.8"
        },
        {
          "title": "Use the black-surface exchange formula",
          "text": "For the requested bottom–wall pair, use 800 K and 500 K. The top temperature does not enter this pairwise exchange because black surfaces have no reflected-radiation contribution.",
          "equation": "Q_{13}=\\sigma A_1F_{13}\\left(T_1^4-T_3^4\\right)"
        },
        {
          "title": "Substitute and convert to kW",
          "text": "The result is 309141.67 W flowing from the hotter bottom to the cooler wall, or a magnitude of 309.1 kW.",
          "equation": "|Q_{13}|=5.67\\times10^{-8}\\frac{25\\pi}{4}(0.8)(800^4-500^4)=309.1\\ \\mathrm{kW}"
        }
      ],
      "check": "The requested rate is pairwise exchange, not the total net radiation leaving the bottom after including its exchange with the hotter top.",
      "trap": "Do not substitute the curved-wall area without the corresponding reciprocal view factor."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-48",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q48",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kW",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "The bottom is a disk of diameter 5 m. A_1=\\frac{\\pi D^2}{4}=\\frac{25\\pi}{4}=19.635\\ \\mathrm{m^2}",
      "A flat disk cannot see itself, so F₁₁=0. The only other furnace surfaces are the top and curved wall. Thus F₁₃=1−F₁₂=0.8. F_{11}+F_{12}+F_{13}=1\\quad\\Rightarrow\\quad F_{13}=0.8",
      "For the requested bottom–wall pair, use 800 K and 500 K. The top temperature does not enter this pairwise exchange because black surfaces have no reflected-radiation contribution. Q_{13}=\\sigma A_1F_{13}\\left(T_1^4-T_3^4\\right)",
      "The result is 309141.67 W flowing from the hotter bottom to the cooler wall, or a magnitude of 309.1 kW. |Q_{13}|=5.67\\times10^{-8}\\frac{25\\pi}{4}(0.8)(800^4-500^4)=309.1\\ \\mathrm{kW}"
    ]
  },
  {
    "number": 49,
    "topic": "me-fluids",
    "page": 34,
    "prompt": "A pitot tube connected to a U-tube mercury manometer measures the speed of air flowing in the wind tunnel as shown in the figure below. The density of air is \\(1.23\\ \\mathrm{kg\\,m^{-3}}\\) while the density of water is \\(1000\\ \\mathrm{kg\\,m^{-3}}\\). For the manometer reading of \\(h=30\\ \\mathrm{mm}\\) of mercury, the speed of air in the wind tunnel is ______ m s\\(^{-1}\\) (rounded off to 1 decimal place). Assume specific gravity of mercury =13.6 and acceleration due to gravity =10 m s\\(^{-2}\\).",
    "choices": [],
    "answer": "81.4 m/s",
    "type": "NAT",
    "key": "80:83",
    "marks": 2,
    "unit": "m/s",
    "places": 1,
    "solution": {
      "given": [
        "Air density 1.23 kg/m³",
        "Mercury density 13.6×1000=13600 kg/m³",
        "Manometer level difference h=0.030 m",
        "g=10 m/s²"
      ],
      "find": "Air speed inferred from stagnation–static pressure difference.",
      "principle": "Pitot dynamic pressure is ρairV²/2, and the differential mercury manometer supplies (ρHg−ρair)gh.",
      "steps": [
        {
          "title": "Convert the manometer data",
          "text": "Specific gravity multiplies water density. Convert the 30 mm vertical level difference to 0.030 m.",
          "equation": "\\rho_{Hg}=13.6(1000)=13600\\ \\mathrm{kg/m^3},\\qquad h=0.030\\ \\mathrm m"
        },
        {
          "title": "Calculate the pressure difference",
          "text": "Balance the two air columns and mercury levels. For the shown differential manometer the stagnation-minus-static pressure is (ρHg−ρair)gh.",
          "equation": "\\Delta p=(13600-1.23)(10)(0.030)=4079.631\\ \\mathrm{Pa}"
        },
        {
          "title": "Equate it to dynamic pressure",
          "text": "Apply the incompressible Pitot relation between the flow and stagnation point.",
          "equation": "\\Delta p=\\frac12\\rho_{air}V^2\\quad\\Rightarrow\\quad V=\\sqrt{\\frac{2\\Delta p}{\\rho_{air}}}"
        },
        {
          "title": "Evaluate the speed",
          "text": "Substituting gives V=√(2×4079.631/1.23)=81.4466 m/s. At one decimal place, report 81.4 m/s.",
          "equation": "V=81.4\\ \\mathrm{m/s}"
        }
      ],
      "check": "Neglecting the very small air-density correction in the manometer gives practically the same speed.",
      "trap": "Use air density in the dynamic-pressure term and mercury density in the manometer term; interchanging them changes the answer drastically."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-49-diagram-1.svg",
        "alt": "Pitot–static connection to a mercury U-tube manometer with differential height h"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-49",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q49",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "m/s",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "Specific gravity multiplies water density. Convert the 30 mm vertical level difference to 0.030 m. \\rho_{Hg}=13.6(1000)=13600\\ \\mathrm{kg/m^3},\\qquad h=0.030\\ \\mathrm m",
      "Balance the two air columns and mercury levels. For the shown differential manometer the stagnation-minus-static pressure is (ρHg−ρair)gh. \\Delta p=(13600-1.23)(10)(0.030)=4079.631\\ \\mathrm{Pa}",
      "Apply the incompressible Pitot relation between the flow and stagnation point. \\Delta p=\\frac12\\rho_{air}V^2\\quad\\Rightarrow\\quad V=\\sqrt{\\frac{2\\Delta p}{\\rho_{air}}}",
      "Substituting gives V=√(2×4079.631/1.23)=81.4466 m/s. At one decimal place, report 81.4 m/s. V=81.4\\ \\mathrm{m/s}"
    ]
  },
  {
    "number": 50,
    "topic": "me-fluids",
    "page": 34,
    "prompt": "Consider a velocity field \\(\\mathbf V=3z\\hat{\\mathbf i}+0\\hat{\\mathbf j}+Cx\\hat{\\mathbf k}\\), where \\(C\\) is a constant. If the flow is irrotational, the value of \\(C\\) is ______ (rounded off to 1 decimal place).",
    "choices": [],
    "answer": "3.0",
    "type": "NAT",
    "key": "2.9:3.1",
    "marks": 2,
    "unit": "",
    "places": 1,
    "solution": {
      "given": [
        "u=3z, v=0, w=Cx"
      ],
      "find": "C such that the vorticity vanishes.",
      "principle": "Irrotational flow requires ∇×V=0, not merely zero divergence.",
      "steps": [
        {
          "title": "Write the curl condition",
          "text": "The three curl components, written in cyclic order, are ∂w/∂y−∂v/∂z, ∂u/∂z−∂w/∂x, and ∂v/∂x−∂u/∂y.",
          "equation": "\\nabla\\times\\mathbf V=\\left(\\frac{\\partial w}{\\partial y}-\\frac{\\partial v}{\\partial z},\\frac{\\partial u}{\\partial z}-\\frac{\\partial w}{\\partial x},\\frac{\\partial v}{\\partial x}-\\frac{\\partial u}{\\partial y}\\right)"
        },
        {
          "title": "Differentiate the given components",
          "text": "The x and z curl components are zero because u and w do not depend on y and v is zero. The y curl component is 3−C."
        },
        {
          "title": "Impose zero vorticity",
          "text": "Every component must vanish, so the remaining condition is 3−C=0.",
          "equation": "\\nabla\\times\\mathbf V=(0,3-C,0)=\\mathbf0"
        },
        {
          "title": "Solve and report",
          "text": "The required constant is C=3, or 3.0 to one decimal place. This choice makes the x–z cross derivatives equal."
        }
      ],
      "check": "The field’s divergence is zero for any C; it cannot determine the requested value.",
      "trap": "Do not confuse incompressibility (zero divergence here) with irrotationality (zero curl)."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-50",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q50",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "The three curl components, written in cyclic order, are ∂w/∂y−∂v/∂z, ∂u/∂z−∂w/∂x, and ∂v/∂x−∂u/∂y. \\nabla\\times\\mathbf V=\\left(\\frac{\\partial w}{\\partial y}-\\frac{\\partial v}{\\partial z},\\frac{\\partial u}{\\partial z}-\\frac{\\partial w}{\\partial x},\\frac{\\partial v}{\\partial x}-\\frac{\\partial u}{\\partial y}\\right)",
      "The x and z curl components are zero because u and w do not depend on y and v is zero. The y curl component is 3−C.",
      "Every component must vanish, so the remaining condition is 3−C=0. \\nabla\\times\\mathbf V=(0,3-C,0)=\\mathbf0",
      "The required constant is C=3, or 3.0 to one decimal place. This choice makes the x–z cross derivatives equal."
    ]
  },
  {
    "number": 51,
    "topic": "me-heat",
    "page": 35,
    "prompt": "Water enters a tube of diameter \\(D=60\\ \\mathrm{mm}\\) with mass flow rate of \\(0.01\\ \\mathrm{kg\\,s^{-1}}\\) as shown in the figure below. The inlet mean temperature is \\(T_{m,i}=293\\ \\mathrm K\\) and the uniform heat flux at the surface of the tube is \\(2000\\ \\mathrm{W\\,m^{-2}}\\). For the exit mean temperature \\(T_{m,o}=353\\ \\mathrm K\\), the length of the tube \\(L\\) is ______ m (rounded off to 1 decimal place). Use the specific heat of water as \\(4181\\ \\mathrm{J\\,kg^{-1}K^{-1}}\\).",
    "choices": [],
    "answer": "6.7 m",
    "type": "NAT",
    "key": "6.5:6.8",
    "marks": 2,
    "unit": "m",
    "places": 1,
    "solution": {
      "given": [
        "D=0.060 m",
        "ṁ=0.01 kg/s",
        "cp=4181 J/(kg K)",
        "Uniform wall heat flux q″=2000 W/m²",
        "Mean temperature rise 60 K"
      ],
      "find": "Heated tube length.",
      "principle": "A steady-flow energy balance equates wall heat input q″πDL to the water enthalpy increase ṁcpΔTm.",
      "steps": [
        {
          "title": "Calculate the required fluid heating rate",
          "text": "The water gains 60 K in mean temperature, so the heat-input rate is 0.01×4181×60=2508.6 W.",
          "equation": "\\dot Q=\\dot m c_p(T_{m,o}-T_{m,i})=2508.6\\ \\mathrm W"
        },
        {
          "title": "Write the heated wall area",
          "text": "For a tube of diameter D heated along length L, the lateral surface area is πDL, not its flow cross-sectional area."
        },
        {
          "title": "Equate supplied heat and enthalpy rise",
          "text": "Uniform heat flux times wall area must equal the heating rate.",
          "equation": "q^{\\prime\\prime}\\pi DL=\\dot m c_p\\Delta T_m\\quad\\Rightarrow\\quad L=\\frac{\\dot m c_p\\Delta T_m}{q^{\\prime\\prime}\\pi D}"
        },
        {
          "title": "Evaluate and round",
          "text": "L=2508.6/(2000π×0.060)=6.65427 m, which is 6.7 m at one decimal place.",
          "equation": "L=6.7\\ \\mathrm m"
        }
      ],
      "check": "A length of about 6.65 m supplies approximately 2.51 kW through its cylindrical wall area.",
      "trap": "The area πD²/4 is for flow, not for the heat-transfer surface in this energy balance."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-51-diagram-1.svg",
        "alt": "Water heated through the cylindrical wall of a 60 mm tube over length L"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-51",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q51",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "m",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "The water gains 60 K in mean temperature, so the heat-input rate is 0.01×4181×60=2508.6 W. \\dot Q=\\dot m c_p(T_{m,o}-T_{m,i})=2508.6\\ \\mathrm W",
      "For a tube of diameter D heated along length L, the lateral surface area is πDL, not its flow cross-sectional area.",
      "Uniform heat flux times wall area must equal the heating rate. q^{\\prime\\prime}\\pi DL=\\dot m c_p\\Delta T_m\\quad\\Rightarrow\\quad L=\\frac{\\dot m c_p\\Delta T_m}{q^{\\prime\\prime}\\pi D}",
      "L=2508.6/(2000π×0.060)=6.65427 m, which is 6.7 m at one decimal place. L=6.7\\ \\mathrm m"
    ]
  },
  {
    "number": 52,
    "topic": "me-power",
    "page": 35,
    "prompt": "A thermal power plant is running with no reheat or regeneration. The specific enthalpy and specific entropy of steam at the turbine inlet are \\(3344\\ \\mathrm{kJ\\,kg^{-1}}\\) and \\(6.5\\ \\mathrm{kJ\\,kg^{-1}K^{-1}}\\), respectively. The turbine isentropic efficiency is 0.9, and the mass flow rate of steam at the turbine inlet is \\(102\\ \\mathrm{kg\\,s^{-1}}\\). The turbine power output is ______ MW (rounded off to 1 decimal place). Properties of saturated liquid and saturated vapor at turbine exit pressure are given in the table.",
    "choices": [],
    "answer": "100.0 MW",
    "type": "NAT",
    "key": "98.5:101.5",
    "marks": 2,
    "unit": "MW",
    "places": 1,
    "solution": {
      "given": [
        "h₁=3344 kJ/kg, s₁=6.5 kJ/(kg K)",
        "ηt=0.9, ṁ=102 kg/s",
        "Exit-pressure saturated properties in the table."
      ],
      "find": "Actual turbine power.",
      "principle": "Find the isentropic exit state at s₂s=s₁, then multiply its ideal enthalpy drop by turbine efficiency and mass flow.",
      "steps": [
        {
          "title": "Determine the isentropic exit quality",
          "text": "At exit pressure, sf=1.1 and sg=7.6. Because s₁ lies between them, the isentropic exit is a mixture with quality (s₁−sf)/(sg−sf).",
          "equation": "x_{2s}=\\frac{6.5-1.1}{7.6-1.1}=0.830769"
        },
        {
          "title": "Determine the isentropic exit enthalpy",
          "text": "Interpolate between saturated-liquid and saturated-vapour enthalpies using that quality.",
          "equation": "h_{2s}=341+0.830769(2645-341)=2255.0923\\ \\mathrm{kJ/kg}"
        },
        {
          "title": "Apply turbine isentropic efficiency",
          "text": "Turbine efficiency is actual enthalpy drop divided by isentropic enthalpy drop. Thus actual specific work is 0.9(3344−2255.0923)=980.0169 kJ/kg.",
          "equation": "w_t=\\eta_t(h_1-h_{2s})=980.0169\\ \\mathrm{kJ/kg}"
        },
        {
          "title": "Multiply by mass flow and convert units",
          "text": "The product in kg/s×kJ/kg is kW. Multiplying by 102 gives 99961.7 kW=99.9617 MW, rounded to 100.0 MW.",
          "equation": "\\dot W_t=102(980.0169)/1000=100.0\\ \\mathrm{MW}"
        }
      ],
      "check": "Actual work is 90% of the isentropic work and therefore lower than the ideal-turbine value, as it should be.",
      "trap": "The mass flow printed in this paper is 102 kg/s (one hundred and two), not 10² kg/s; also use entropy, not enthalpy, to locate the isentropic exit."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "tables": [
      {
        "headers": [
          "State at turbine exit pressure",
          "h (kJ/kg)",
          "s (kJ/(kg K))"
        ],
        "rows": [
          [
            "Saturated liquid",
            "341",
            "1.1"
          ],
          [
            "Saturated vapour",
            "2645",
            "7.6"
          ]
        ]
      }
    ],
    "id": "me-g25-52",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q52",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "MW",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "At exit pressure, sf=1.1 and sg=7.6. Because s₁ lies between them, the isentropic exit is a mixture with quality (s₁−sf)/(sg−sf). x_{2s}=\\frac{6.5-1.1}{7.6-1.1}=0.830769",
      "Interpolate between saturated-liquid and saturated-vapour enthalpies using that quality. h_{2s}=341+0.830769(2645-341)=2255.0923\\ \\mathrm{kJ/kg}",
      "Turbine efficiency is actual enthalpy drop divided by isentropic enthalpy drop. Thus actual specific work is 0.9(3344−2255.0923)=980.0169 kJ/kg. w_t=\\eta_t(h_1-h_{2s})=980.0169\\ \\mathrm{kJ/kg}",
      "The product in kg/s×kJ/kg is kW. Multiplying by 102 gives 99961.7 kW=99.9617 MW, rounded to 100.0 MW. \\dot W_t=102(980.0169)/1000=100.0\\ \\mathrm{MW}"
    ]
  },
  {
    "number": 53,
    "topic": "me-hydraulic",
    "page": 36,
    "prompt": "Consider a Pelton wheel of 1 m diameter. The magnitude of relative velocity of water at the bucket inlet is same as the magnitude of relative velocity of water at the bucket exit. The absolute speed of water at the bucket inlet is \\(125.66\\ \\mathrm{m\\,s^{-1}}\\). For maximum power output from the Pelton wheel, the rpm of the Pelton wheel is ______ (rounded off to 1 decimal place).",
    "choices": [],
    "answer": "1200.0 rpm",
    "type": "NAT",
    "key": "1197:1203",
    "marks": 2,
    "unit": "rpm",
    "places": 1,
    "solution": {
      "given": [
        "Wheel diameter D=1 m",
        "Jet speed V=125.66 m/s",
        "No relative-speed reduction in the bucket."
      ],
      "find": "Runner rotational speed for maximum ideal power.",
      "principle": "For a fixed jet and bucket turning angle, ideal Pelton power is proportional to u(V−u), so its maximum occurs at u=V/2.",
      "steps": [
        {
          "title": "Express the useful speed-dependent factor",
          "text": "The runner work rate follows jet momentum change times bucket speed. With the stated equal relative-speed magnitudes, its speed dependence is u(V−u); the turning-angle factor is constant."
        },
        {
          "title": "Maximize with respect to bucket speed",
          "text": "Differentiate u(V−u) to obtain V−2u. Setting it to zero gives u=V/2, and the negative second derivative confirms a maximum.",
          "equation": "\\frac{d}{du}[u(V-u)]=V-2u=0\\quad\\Rightarrow\\quad u=\\frac V2"
        },
        {
          "title": "Calculate the optimum peripheral speed",
          "text": "u=125.66/2=62.83 m/s."
        },
        {
          "title": "Convert peripheral speed to rpm",
          "text": "Use u=πDN/60, giving N=60×62.83/(π×1)=1199.9646 rpm. At one decimal place this is 1200.0 rpm.",
          "equation": "N=\\frac{60u}{\\pi D}=1200.0\\ \\mathrm{rpm}"
        }
      ],
      "check": "The dimensionless optimum speed ratio u/V is 0.5.",
      "trap": "Do not set runner peripheral speed equal to jet speed; then the relative inflow and useful momentum transfer vanish."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-53",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q53",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "rpm",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "The runner work rate follows jet momentum change times bucket speed. With the stated equal relative-speed magnitudes, its speed dependence is u(V−u); the turning-angle factor is constant.",
      "Differentiate u(V−u) to obtain V−2u. Setting it to zero gives u=V/2, and the negative second derivative confirms a maximum. \\frac{d}{du}[u(V-u)]=V-2u=0\\quad\\Rightarrow\\quad u=\\frac V2",
      "u=125.66/2=62.83 m/s.",
      "Use u=πDN/60, giving N=60×62.83/(π×1)=1199.9646 rpm. At one decimal place this is 1200.0 rpm. N=\\frac{60u}{\\pi D}=1200.0\\ \\mathrm{rpm}"
    ]
  },
  {
    "number": 54,
    "topic": "me-thermo",
    "page": 36,
    "prompt": "A thermodynamically closed system contains 1 kg of hydrogen. The system undergoes a reversible polytropic process with polytropic index 1.3. The work output during the process is 400 kJ. During the process, hydrogen behaves as an ideal gas with constant specific heats. The absolute value of heat transfer during the process is ______ kJ (rounded off to 1 decimal place). Specific heat at constant pressure =14.56 kJ kg\\(^{-1}\\) K\\(^{-1}\\); specific heat at constant volume =10.4 kJ kg\\(^{-1}\\) K\\(^{-1}\\).",
    "choices": [],
    "answer": "100.0 kJ",
    "type": "NAT",
    "key": "99:101",
    "marks": 2,
    "unit": "kJ",
    "places": 1,
    "solution": {
      "given": [
        "m=1 kg; polytropic exponent n=1.3",
        "Work output W=400 kJ",
        "cp=14.56, cv=10.4 kJ/(kg K)"
      ],
      "find": "Absolute heat transfer.",
      "principle": "For an ideal-gas polytropic process W=mR(T₂−T₁)/(1−n), and the closed-system first law is Q=ΔU+W with work output positive.",
      "steps": [
        {
          "title": "Calculate the gas constant",
          "text": "For an ideal gas R=cp−cv, so R=14.56−10.4=4.16 kJ/(kg K)."
        },
        {
          "title": "Use the work to obtain the temperature change",
          "text": "Rearrange the polytropic work relation. The positive expansion work with n>1 makes the temperature change negative.",
          "equation": "T_2-T_1=\\frac{W(1-n)}{mR}=\\frac{400(1-1.3)}{1(4.16)}=-28.84615\\ \\mathrm K"
        },
        {
          "title": "Calculate the internal-energy change",
          "text": "With constant cv, ΔU=mcvΔT=1×10.4×(−28.84615)=−300 kJ.",
          "equation": "\\Delta U=-300\\ \\mathrm{kJ}"
        },
        {
          "title": "Apply the first law",
          "text": "Q=ΔU+W=−300+400=+100 kJ. Heat enters the system despite its falling temperature, and the requested absolute value is 100.0 kJ.",
          "equation": "Q=\\Delta U+W=100.0\\ \\mathrm{kJ}"
        }
      ],
      "check": "The system supplies 400 kJ of work by using 300 kJ of its internal energy plus 100 kJ of incoming heat.",
      "trap": "A temperature drop does not necessarily mean heat rejection; work output also removes energy."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-54",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q54",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kJ",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "For an ideal gas R=cp−cv, so R=14.56−10.4=4.16 kJ/(kg K).",
      "Rearrange the polytropic work relation. The positive expansion work with n>1 makes the temperature change negative. T_2-T_1=\\frac{W(1-n)}{mR}=\\frac{400(1-1.3)}{1(4.16)}=-28.84615\\ \\mathrm K",
      "With constant cv, ΔU=mcvΔT=1×10.4×(−28.84615)=−300 kJ. \\Delta U=-300\\ \\mathrm{kJ}",
      "Q=ΔU+W=−300+400=+100 kJ. Heat enters the system despite its falling temperature, and the requested absolute value is 100.0 kJ. Q=\\Delta U+W=100.0\\ \\mathrm{kJ}"
    ]
  },
  {
    "number": 55,
    "topic": "me-rac",
    "page": 36,
    "prompt": "A heat pump, operating in reversed Carnot cycle, maintains a steady air temperature of 300 K inside an auditorium. The heat pump receives heat from the ambient air. The ambient air temperature is 280 K. Heat loss from the auditorium is 15 kW. The power consumption of the heat pump is ______ kW (rounded off to 2 decimal places).",
    "choices": [],
    "answer": "1.00 kW",
    "type": "NAT",
    "key": "0.95:1.10",
    "marks": 2,
    "unit": "kW",
    "places": 2,
    "solution": {
      "given": [
        "Hot space TH=300 K",
        "Cold ambient TC=280 K",
        "Auditorium heat loss 15 kW",
        "Reversed Carnot heat pump."
      ],
      "find": "Required input power.",
      "principle": "A Carnot heat pump has COPHP=TH/(TH−TC), and at steady room temperature its heating rate must replace the room heat loss.",
      "steps": [
        {
          "title": "Set the required heating rate",
          "text": "Because the auditorium temperature is steady, the heat pump must supply the same 15 kW that the room loses. This is QH, not the evaporator heat QC."
        },
        {
          "title": "Calculate the Carnot heat-pump COP",
          "text": "Use absolute temperatures.",
          "equation": "\\mathrm{COP}_{HP}=\\frac{T_H}{T_H-T_C}=\\frac{300}{300-280}=15"
        },
        {
          "title": "Calculate input power",
          "text": "By definition COPHP=QH/W, so W=QH/COPHP.",
          "equation": "\\dot W=\\frac{15}{15}=1\\ \\mathrm{kW}"
        },
        {
          "title": "Check the heat balance",
          "text": "The remaining 14 kW is extracted from ambient air, and 14+1=15 kW is delivered to the auditorium. Report 1.00 kW."
        }
      ],
      "check": "A heat pump can deliver much more heat than its electrical work input because it also moves heat from the environment.",
      "trap": "Using the refrigerator COP TC/(TH−TC)=14 with the 15 kW heating load would mix two different COP definitions."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-55",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q55",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kW",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Because the auditorium temperature is steady, the heat pump must supply the same 15 kW that the room loses. This is QH, not the evaporator heat QC.",
      "Use absolute temperatures. \\mathrm{COP}_{HP}=\\frac{T_H}{T_H-T_C}=\\frac{300}{300-280}=15",
      "By definition COPHP=QH/W, so W=QH/COPHP. \\dot W=\\frac{15}{15}=1\\ \\mathrm{kW}",
      "The remaining 14 kW is extracted from ambient air, and 14+1=15 kW is delivered to the auditorium. Report 1.00 kW."
    ]
  },
  {
    "number": 56,
    "topic": "me-strength",
    "page": 37,
    "prompt": "The state of stress at a point is shown in the figure given below. Under plane stress assumption, the normal strain along the thickness direction \\(\\varepsilon_{zz}\\) is ______ (rounded off to 2 decimal places). Use Young’s modulus \\(E=200\\ \\mathrm{GPa}\\) and Poisson’s ratio \\(\\nu=0.27\\).",
    "choices": [],
    "answer": "−0.27",
    "type": "NAT",
    "key": "-0.29:-0.25|0.25:0.29",
    "marks": 2,
    "unit": "",
    "places": 2,
    "solution": {
      "given": [
        "Diagram: σxx=+350 GPa, σyy=−150 GPa and τxy=50 GPa",
        "Plane stress: σzz=0",
        "E=200 GPa, ν=0.27"
      ],
      "find": "Thickness-direction normal strain.",
      "principle": "Three-dimensional isotropic Hooke’s law allows nonzero thickness strain even when thickness normal stress is zero.",
      "steps": [
        {
          "title": "Read the normal-stress signs",
          "text": "The arrows on the x faces pull outward, so σxx=+350 GPa. The arrows on the y faces push inward, so σyy=−150 GPa. The shear arrows do not contribute to εzz in isotropic linear elasticity."
        },
        {
          "title": "Apply plane stress to Hooke’s law",
          "text": "Plane stress sets σzz=0, not εzz=0. Therefore the remaining normal stresses create a Poisson thickness strain.",
          "equation": "\\varepsilon_{zz}=\\frac{\\sigma_{zz}-\\nu(\\sigma_{xx}+\\sigma_{yy})}{E}=-\\frac{\\nu}{E}(\\sigma_{xx}+\\sigma_{yy})"
        },
        {
          "title": "Substitute matching GPa units",
          "text": "The in-plane normal-stress sum is 350−150=200 GPa.",
          "equation": "\\varepsilon_{zz}=-\\frac{0.27}{200}(350-150)=-0.27"
        },
        {
          "title": "Interpret the sign and report",
          "text": "The thickness contracts because the net in-plane normal-stress sum is tensile. The formal answer for the displayed signs is −0.27; the official key also accepts the corresponding positive-magnitude interval. Use the stated linear-elastic model and printed GPa values."
        }
      ],
      "check": "The shear stress does not enter this particular normal-strain equation. Strain is dimensionless, so do not append GPa.",
      "trap": "Do not silently change the printed GPa stresses to MPa; doing so introduces an erroneous factor of 1000."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-56-diagram-1.svg",
        "alt": "Plane-stress element with 350 GPa x tension, 150 GPa y compression and 50 GPa shear"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-56",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q56",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "The arrows on the x faces pull outward, so σxx=+350 GPa. The arrows on the y faces push inward, so σyy=−150 GPa. The shear arrows do not contribute to εzz in isotropic linear elasticity.",
      "Plane stress sets σzz=0, not εzz=0. Therefore the remaining normal stresses create a Poisson thickness strain. \\varepsilon_{zz}=\\frac{\\sigma_{zz}-\\nu(\\sigma_{xx}+\\sigma_{yy})}{E}=-\\frac{\\nu}{E}(\\sigma_{xx}+\\sigma_{yy})",
      "The in-plane normal-stress sum is 350−150=200 GPa. \\varepsilon_{zz}=-\\frac{0.27}{200}(350-150)=-0.27",
      "The thickness contracts because the net in-plane normal-stress sum is tensile. The formal answer for the displayed signs is −0.27; the official key also accepts the corresponding positive-magnitude interval. Use the stated linear-elastic model and printed GPa values."
    ]
  },
  {
    "number": 57,
    "topic": "me-strength",
    "page": 37,
    "prompt": "A simply supported beam of length 1 m is subjected to a uniformly distributed bending moment of 1 N m per m throughout the length as shown in the figure given below. The bending moment at the mid-point of the beam is ______ N m (rounded off to the nearest integer).",
    "choices": [],
    "answer": "0 N m",
    "type": "NAT",
    "key": "0:0",
    "marks": 2,
    "unit": "N m",
    "places": 0,
    "solution": {
      "given": [
        "Beam span L=1 m",
        "Uniform distributed couple intensity c=1 N m/m",
        "Pin and roller supports."
      ],
      "find": "Internal bending moment at midspan.",
      "principle": "A distributed couple enters moment equilibrium directly; it is not a transverse uniformly distributed force.",
      "steps": [
        {
          "title": "Find the total applied couple",
          "text": "The clockwise distributed couples sum to cL=1 N m. There is no applied vertical force, so RA+RB=0."
        },
        {
          "title": "Find the support reactions",
          "text": "Take counterclockwise moments about A. RB L must balance cL, giving RB=c=+1 N and RA=−1 N.",
          "equation": "R_B L-cL=0\\quad\\Rightarrow\\quad R_B=1\\ \\mathrm N,\\quad R_A=-1\\ \\mathrm N"
        },
        {
          "title": "Cut at a general position x",
          "text": "On the left segment, the moment of the downward reaction about the cut is c x in one sense. The applied clockwise couples on that segment total c x in the opposite sense. They cancel exactly."
        },
        {
          "title": "Evaluate the midpoint",
          "text": "The balancing internal bending moment is therefore zero for any interior cut under this ideal distributed-couple loading. In particular M(L/2)=0 N m.",
          "equation": "M(x)=R_Ax+cx=-cx+cx=0"
        }
      ],
      "check": "The reactions form a couple that balances the total distributed couple, but their moment contributions cancel locally with the applied couple density.",
      "trap": "Treating 1 N m per m as a 1 N/m downward force produces the wrong shear-force and bending-moment diagrams."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-57-diagram-1.svg",
        "alt": "Simply supported one-metre beam carrying uniformly distributed clockwise couples"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-57",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q57",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "N m",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "The clockwise distributed couples sum to cL=1 N m. There is no applied vertical force, so RA+RB=0.",
      "Take counterclockwise moments about A. RB L must balance cL, giving RB=c=+1 N and RA=−1 N. R_B L-cL=0\\quad\\Rightarrow\\quad R_B=1\\ \\mathrm N,\\quad R_A=-1\\ \\mathrm N",
      "On the left segment, the moment of the downward reaction about the cut is c x in one sense. The applied clockwise couples on that segment total c x in the opposite sense. They cancel exactly.",
      "The balancing internal bending moment is therefore zero for any interior cut under this ideal distributed-couple loading. In particular M(L/2)=0 N m. M(x)=R_Ax+cx=-cx+cx=0"
    ]
  },
  {
    "number": 58,
    "topic": "me-strength",
    "page": 38,
    "prompt": "An isotropic brittle material is tested in the universal testing machine. The stress–strain diagram for the material shows a bi-linear elastic behavior as shown in the figure given below. The strain energy density is ______ MJ m⁻³ (rounded off to 2 decimal places).",
    "choices": [],
    "answer": "1.05 MJ/m³",
    "type": "NAT",
    "key": "1.00:1.10",
    "marks": 2,
    "unit": "MJ/m³",
    "places": 2,
    "solution": {
      "given": [
        "Stress–strain points: (0,0), (0.010,100 MPa), (0.015,120 MPa)"
      ],
      "find": "Strain energy stored per unit volume up to the shown final strain.",
      "principle": "For elastic loading, strain-energy density is the area under the stress–strain curve; integrate each linear segment geometrically.",
      "steps": [
        {
          "title": "Separate the two linear portions",
          "text": "The first portion runs from the origin to strain 0.010 and stress 100 MPa. The second runs to strain 0.015 and stress 120 MPa."
        },
        {
          "title": "Calculate the first triangular area",
          "text": "The triangle area is one half times strain base times stress height.",
          "equation": "u_1=\\frac12(0.010)(100\\ \\mathrm{MPa})=0.50\\ \\mathrm{MJ/m^3}"
        },
        {
          "title": "Calculate the second trapezoidal area",
          "text": "The second strain interval is 0.005. Its average stress is (100+120)/2=110 MPa.",
          "equation": "u_2=(0.015-0.010)\\frac{100+120}{2}=0.55\\ \\mathrm{MJ/m^3}"
        },
        {
          "title": "Add the energy densities",
          "text": "The total is 0.50+0.55=1.05 MJ/m³. One MPa times dimensionless strain equals one MJ/m³.",
          "equation": "u=u_1+u_2=1.05\\ \\mathrm{MJ/m^3}"
        }
      ],
      "check": "Using one straight triangle to the final point would ignore the higher area contributed by the steeper first segment.",
      "trap": "For a bi-linear stress–strain law, do not apply σ²/(2E) with one constant E across the entire curve."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-58-diagram-1.svg",
        "alt": "Bi-linear elastic stress–strain curve through 0.010 at 100 MPa and 0.015 at 120 MPa"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-58",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q58",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "MJ/m³",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "The first portion runs from the origin to strain 0.010 and stress 100 MPa. The second runs to strain 0.015 and stress 120 MPa.",
      "The triangle area is one half times strain base times stress height. u_1=\\frac12(0.010)(100\\ \\mathrm{MPa})=0.50\\ \\mathrm{MJ/m^3}",
      "The second strain interval is 0.005. Its average stress is (100+120)/2=110 MPa. u_2=(0.015-0.010)\\frac{100+120}{2}=0.55\\ \\mathrm{MJ/m^3}",
      "The total is 0.50+0.55=1.05 MJ/m³. One MPa times dimensionless strain equals one MJ/m³. u=u_1+u_2=1.05\\ \\mathrm{MJ/m^3}"
    ]
  },
  {
    "number": 59,
    "topic": "me-machines",
    "page": 38,
    "prompt": "A pair of spur gears is required to maintain a velocity ratio of 1:2. The module of the gears is 10 mm and the addendum is 10 mm. If the operating pressure angle is 15°, the minimum number of teeth required on the pinion to ensure NO interference/undercutting is ______ (answer in integer).",
    "choices": [],
    "answer": "25 teeth",
    "type": "NAT",
    "key": "25:25",
    "marks": 2,
    "unit": "teeth",
    "places": 0,
    "solution": {
      "given": [
        "Gear-to-pinion tooth ratio G=2",
        "Module m=10 mm",
        "Addendum a=10 mm, so addendum coefficient k=a/m=1",
        "Pressure angle φ=15°."
      ],
      "find": "Minimum integer pinion tooth count.",
      "principle": "The addendum tip of the larger gear must not contact the pinion below the start of its involute; the limiting path of approach yields the minimum-pinion-teeth formula.",
      "steps": [
        {
          "title": "Set the dimensionless geometry",
          "text": "Use G=Zg/Zp=2 and k=a/m=1. The module cancels from the no-interference tooth-count condition."
        },
        {
          "title": "State the governing interference limit",
          "text": "For the gear addendum contacting the pinion, the limiting tooth count is obtained from the approach-path condition.",
          "equation": "Z_{p,\\min}=\\frac{2k\\left[G+\\sqrt{G^2+(1+2G)\\sin^2\\phi}\\right]}{(1+2G)\\sin^2\\phi}"
        },
        {
          "title": "Insert the supplied ratio and angle",
          "text": "With sin²15°=0.0669873, the expression gives 24.3751 teeth.",
          "equation": "Z_{p,\\min}=\\frac{2[2+\\sqrt{4+5\\sin^2 15^\\circ}]}{5\\sin^2 15^\\circ}=24.3751"
        },
        {
          "title": "Round upward to satisfy the limit",
          "text": "Tooth counts are integers and must not be below the theoretical minimum. Therefore choose 25 teeth, not the nearest rounded integer 24."
        }
      ],
      "check": "The corresponding gear would have 50 teeth, preserving the 1:2 speed ratio.",
      "trap": "A minimum feasibility threshold must be rounded up, even when its fractional part is below 0.5."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-59",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q59",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "teeth",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Use G=Zg/Zp=2 and k=a/m=1. The module cancels from the no-interference tooth-count condition.",
      "For the gear addendum contacting the pinion, the limiting tooth count is obtained from the approach-path condition. Z_{p,\\min}=\\frac{2k\\left[G+\\sqrt{G^2+(1+2G)\\sin^2\\phi}\\right]}{(1+2G)\\sin^2\\phi}",
      "With sin²15°=0.0669873, the expression gives 24.3751 teeth. Z_{p,\\min}=\\frac{2[2+\\sqrt{4+5\\sin^2 15^\\circ}]}{5\\sin^2 15^\\circ}=24.3751",
      "Tooth counts are integers and must not be below the theoretical minimum. Therefore choose 25 teeth, not the nearest rounded integer 24."
    ]
  },
  {
    "number": 60,
    "topic": "me-machines",
    "page": 39,
    "prompt": "An offset slider-crank mechanism is shown in the figure below. The length of the stroke of the slider is ______ mm (rounded off to nearest integer).",
    "choices": [],
    "answer": "62 mm",
    "type": "NAT",
    "key": "61:63",
    "marks": 2,
    "unit": "mm",
    "places": 0,
    "solution": {
      "given": [
        "Crank radius r=30 mm",
        "Connecting-rod length l=50 mm",
        "Slider-line offset e=10 mm"
      ],
      "find": "Distance between the two slider dead-centre positions.",
      "principle": "At each dead centre, crank and connecting rod are collinear; the pivot-to-slider distance is l+r or l−r, and the offset converts each to a horizontal coordinate.",
      "steps": [
        {
          "title": "Identify the extended dead centre",
          "text": "When the crank and rod are collinear in the extended configuration, the pivot-to-slider distance is l+r=80 mm. Its horizontal projection is √(80²−10²).",
          "equation": "x_{\\max}=\\sqrt{(l+r)^2-e^2}=\\sqrt{80^2-10^2}=79.3725\\ \\mathrm{mm}"
        },
        {
          "title": "Identify the folded dead centre",
          "text": "In the folded configuration the corresponding pivot-to-slider distance is l−r=20 mm.",
          "equation": "x_{\\min}=\\sqrt{(l-r)^2-e^2}=\\sqrt{20^2-10^2}=17.3205\\ \\mathrm{mm}"
        },
        {
          "title": "Subtract the extreme slider coordinates",
          "text": "Both dead-centre coordinates are measured from the same pivot projection onto the slider line.",
          "equation": "\\text{Stroke}=x_{\\max}-x_{\\min}=79.3725-17.3205=62.0520\\ \\mathrm{mm}"
        },
        {
          "title": "Round to the nearest integer",
          "text": "The stroke is 62 mm. Because the slider is offset, it is not exactly twice the 30 mm crank radius."
        }
      ],
      "check": "For e=0 the same expression reduces to (l+r)−(l−r)=2r, the familiar in-line result.",
      "trap": "Setting stroke=2r ignores the shown offset and misses the actual mechanism geometry."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-60-diagram-1.svg",
        "alt": "Offset slider-crank with 30 mm crank, 50 mm rod and 10 mm slider offset"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-60",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q60",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "mm",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "When the crank and rod are collinear in the extended configuration, the pivot-to-slider distance is l+r=80 mm. Its horizontal projection is √(80²−10²). x_{\\max}=\\sqrt{(l+r)^2-e^2}=\\sqrt{80^2-10^2}=79.3725\\ \\mathrm{mm}",
      "In the folded configuration the corresponding pivot-to-slider distance is l−r=20 mm. x_{\\min}=\\sqrt{(l-r)^2-e^2}=\\sqrt{20^2-10^2}=17.3205\\ \\mathrm{mm}",
      "Both dead-centre coordinates are measured from the same pivot projection onto the slider line. \\text{Stroke}=x_{\\max}-x_{\\min}=79.3725-17.3205=62.0520\\ \\mathrm{mm}",
      "The stroke is 62 mm. Because the slider is offset, it is not exactly twice the 30 mm crank radius."
    ]
  },
  {
    "number": 61,
    "topic": "me-design",
    "page": 39,
    "prompt": "Two plates of thickness 10 mm each are to be joined by a transverse fillet weld on one side and the resulting structure is loaded as shown in the figure below. If the ultimate tensile strength of the weld material is 150 MPa and the factor of safety to be used is 3, the minimum length of the weld required to ensure that the weld does NOT fail is ______ mm (rounded off to 2 decimal places).",
    "choices": [],
    "answer": "14.14 mm under the nominal transverse-weld throat-stress model",
    "type": "NAT",
    "key": "12.00:14.20|18.00:28.40|32.00:34.20",
    "marks": 2,
    "unit": "mm",
    "places": 2,
    "solution": {
      "given": [
        "Load P=5 kN",
        "Fillet leg size taken as plate thickness s=10 mm",
        "Ultimate tensile strength 150 MPa",
        "Factor of safety 3"
      ],
      "find": "Required weld length using the standard nominal throat tensile-stress formula.",
      "principle": "A 45° equal-leg fillet has effective throat thickness s/√2. Limit nominal load divided by effective throat area to the stated tensile allowable.",
      "steps": [
        {
          "title": "Calculate the allowable stress",
          "text": "The factor of safety reduces the stated tensile strength to 150/3=50 MPa, equal to 50 N/mm².",
          "equation": "\\sigma_{allow}=\\frac{150}{3}=50\\ \\mathrm{N/mm^2}"
        },
        {
          "title": "Calculate effective throat thickness",
          "text": "For an equal-leg fillet of size 10 mm, throat thickness is 10sin45°=7.0711 mm. For weld length L, effective throat area is 7.0711L mm².",
          "equation": "t=s\\sin45^\\circ=\\frac{10}{\\sqrt2}=7.0711\\ \\mathrm{mm}"
        },
        {
          "title": "Set the limiting throat-stress equation",
          "text": "Using the common nominal transverse-weld tensile model, P/(tL)=σallow. The two 5 kN arrows describe the same transmitted force, not a total 10 kN load.",
          "equation": "\\frac{5000}{7.0711L}=50"
        },
        {
          "title": "Solve and document the convention",
          "text": "L=5000/(7.0711×50)=14.1421 mm, or 14.14 mm. The official final key accepts several separate ranges for this question; this nominal-throat result lies in its 12.00–14.20 mm accepted range. Alternate combined-stress assumptions produce other accepted ranges.",
          "equation": "L_{\\min}=14.14\\ \\mathrm{mm}"
        }
      ],
      "check": "The answer explicitly states the nominal throat-stress model; the source does not prescribe a unique combined-stress failure criterion, which is reflected in its multiple accepted ranges.",
      "trap": "Do not add the equal and opposite end-load arrows. They form one tensile load transmitted through the joint."
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g25-61-diagram-1.svg",
        "alt": "Single transverse fillet weld joining two 10 mm plates under a transmitted 5 kN tensile load"
      }
    ],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "reviewNote": "The official key accepts 12.00–14.20, 18.00–28.40 or 32.00–34.20 mm. The worked value 14.14 mm uses the conventional nominal transverse-weld throat tensile-stress model; the missing explicit weld failure model permits alternative interpretations.",
    "id": "me-g25-61",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q61",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "mm",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "The factor of safety reduces the stated tensile strength to 150/3=50 MPa, equal to 50 N/mm². \\sigma_{allow}=\\frac{150}{3}=50\\ \\mathrm{N/mm^2}",
      "For an equal-leg fillet of size 10 mm, throat thickness is 10sin45°=7.0711 mm. For weld length L, effective throat area is 7.0711L mm². t=s\\sin45^\\circ=\\frac{10}{\\sqrt2}=7.0711\\ \\mathrm{mm}",
      "Using the common nominal transverse-weld tensile model, P/(tL)=σallow. The two 5 kN arrows describe the same transmitted force, not a total 10 kN load. \\frac{5000}{7.0711L}=50",
      "L=5000/(7.0711×50)=14.1421 mm, or 14.14 mm. The official final key accepts several separate ranges for this question; this nominal-throat result lies in its 12.00–14.20 mm accepted range. Alternate combined-stress assumptions produce other accepted ranges. L_{\\min}=14.14\\ \\mathrm{mm}"
    ]
  },
  {
    "number": 62,
    "topic": "me-manufacturing",
    "page": 40,
    "prompt": "Two metal parts (a cylinder and a cube) of same volume are cast under identical conditions. The diameter of the cylinder is equal to its height. The ratio of the solidification time of the cube to that of the cylinder is ______ (rounded off to 2 decimal places). Assume that solidification time follows Chvorinov’s rule with an exponent of 2.",
    "choices": [],
    "answer": "0.85",
    "type": "NAT",
    "key": "0.83:0.87",
    "marks": 2,
    "unit": "",
    "places": 2,
    "solution": {
      "given": [
        "Equal-volume cylinder and cube",
        "Cylinder height equals its diameter d",
        "Identical casting conditions; Chvorinov exponent n=2."
      ],
      "find": "The ratio tcube/tcylinder.",
      "principle": "Identical mold constants cancel in Chvorinov’s rule; with equal volumes the time ratio is the square of the inverse area ratio.",
      "steps": [
        {
          "title": "Express both volumes using cylinder diameter d",
          "text": "The cylinder volume is πd³/4. For cube edge a, equal volume gives a³=πd³/4, hence a=(π/4)^(1/3)d.",
          "equation": "a=\\left(\\frac\\pi4\\right)^{1/3}d"
        },
        {
          "title": "Calculate the heat-transfer surface areas",
          "text": "Including both circular ends, cylinder area is πd²+2(πd²/4)=3πd²/2. Cube area is 6a².",
          "equation": "A_{cyl}=\\frac{3\\pi d^2}{2},\\qquad A_{cube}=6\\left(\\frac\\pi4\\right)^{2/3}d^2"
        },
        {
          "title": "Form the Chvorinov ratio",
          "text": "For t=B(V/A)² and equal V and B, tcube/tcyl=(Acyl/Acube)².",
          "equation": "\\frac{t_{cube}}{t_{cyl}}=\\left(\\frac{A_{cyl}}{A_{cube}}\\right)^2=\\left(\\frac\\pi4\\right)^{2/3}"
        },
        {
          "title": "Evaluate and interpret",
          "text": "The numerical ratio is 0.851255, rounded to 0.85. The cube has a larger surface area at this equal volume, so it solidifies faster."
        }
      ],
      "check": "A ratio below one agrees with the cube’s smaller casting modulus V/A.",
      "trap": "Do not omit one or both cylinder ends when calculating its cooling surface area."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-62",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q62",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "The cylinder volume is πd³/4. For cube edge a, equal volume gives a³=πd³/4, hence a=(π/4)^(1/3)d. a=\\left(\\frac\\pi4\\right)^{1/3}d",
      "Including both circular ends, cylinder area is πd²+2(πd²/4)=3πd²/2. Cube area is 6a². A_{cyl}=\\frac{3\\pi d^2}{2},\\qquad A_{cube}=6\\left(\\frac\\pi4\\right)^{2/3}d^2",
      "For t=B(V/A)² and equal V and B, tcube/tcyl=(Acyl/Acube)². \\frac{t_{cube}}{t_{cyl}}=\\left(\\frac{A_{cyl}}{A_{cube}}\\right)^2=\\left(\\frac\\pi4\\right)^{2/3}",
      "The numerical ratio is 0.851255, rounded to 0.85. The cube has a larger surface area at this equal volume, so it solidifies faster."
    ]
  },
  {
    "number": 63,
    "topic": "me-manufacturing",
    "page": 40,
    "prompt": "Cylindrical workpieces of diameter 60 mm and length 400 mm are machined on a lathe at a cutting speed of \\(25\\ \\mathrm{m\\,min^{-1}}\\) and a feed of \\(0.2\\ \\mathrm{mm\\,rev^{-1}}\\). The Taylor’s tool life parameters \\(C\\) and \\(n\\) for this setup are 75 and 0.25, respectively. The tool changing time is 3 minutes. With a labor and overhead cost of ₹5 per minute, the tool changing cost per piece is ₹______ (rounded off to 2 decimal places).",
    "choices": [],
    "answer": "₹2.79 per piece",
    "type": "NAT",
    "key": "2.65:2.95",
    "marks": 2,
    "unit": "₹/piece",
    "places": 2,
    "solution": {
      "given": [
        "D=60 mm, L=400 mm",
        "V=25 m/min, f=0.2 mm/rev",
        "Taylor parameters C=75, n=0.25",
        "Tool-change time 3 min, labor/overhead ₹5/min"
      ],
      "find": "Tool-changing labor/overhead cost allocated to one machined piece.",
      "principle": "Spread the cost of each tool change over the number of parts machined during the tool’s cutting life.",
      "steps": [
        {
          "title": "Calculate the tool cutting life",
          "text": "Taylor’s equation is VT^n=C. Thus T=(C/V)^(1/n)=(75/25)^4=81 min.",
          "equation": "T=\\left(\\frac CV\\right)^{1/n}=3^4=81\\ \\mathrm{min}"
        },
        {
          "title": "Calculate cutting time per piece",
          "text": "Spindle speed N=1000V/(πD), and feed speed is fN. Therefore machining time is L/(fN)=πDL/(1000Vf).",
          "equation": "t_m=\\frac{\\pi(60)(400)}{1000(25)(0.2)}=15.0796\\ \\mathrm{min/piece}"
        },
        {
          "title": "Allocate tool-change time to each piece",
          "text": "One tool supports T/tm pieces in the continuous average-cost model. Therefore tool-change time per piece is 3tm/T.",
          "equation": "t_{change,piece}=3\\frac{15.0796}{81}=0.558505\\ \\mathrm{min/piece}"
        },
        {
          "title": "Apply the time cost",
          "text": "Multiply by ₹5/min to obtain ₹2.79253, rounded to ₹2.79 per piece.",
          "equation": "C_{change,piece}=5\\left(3\\frac{t_m}{T}\\right)=\\text{Rs.}\\,2.79"
        }
      ],
      "check": "The tool-changing cost is much smaller than the machining labor cost; the question asks only for tool changing.",
      "trap": "Do not charge all three change minutes to every piece. A tool change is shared over the parts produced during one tool life."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "id": "me-g25-63",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q63",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "₹/piece",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Taylor’s equation is VT^n=C. Thus T=(C/V)^(1/n)=(75/25)^4=81 min. T=\\left(\\frac CV\\right)^{1/n}=3^4=81\\ \\mathrm{min}",
      "Spindle speed N=1000V/(πD), and feed speed is fN. Therefore machining time is L/(fN)=πDL/(1000Vf). t_m=\\frac{\\pi(60)(400)}{1000(25)(0.2)}=15.0796\\ \\mathrm{min/piece}",
      "One tool supports T/tm pieces in the continuous average-cost model. Therefore tool-change time per piece is 3tm/T. t_{change,piece}=3\\frac{15.0796}{81}=0.558505\\ \\mathrm{min/piece}",
      "Multiply by ₹5/min to obtain ₹2.79253, rounded to ₹2.79 per piece. C_{change,piece}=5\\left(3\\frac{t_m}{T}\\right)=\\text{Rs.}\\,2.79"
    ]
  },
  {
    "number": 64,
    "topic": "me-industrial",
    "page": 40,
    "prompt": "A company uses 3000 units of a part annually. The units are priced as given in the table below. It costs ₹150 to place an order. Carrying costs are 40 percent of the purchase price per unit on an annual basis. The minimum total annual cost is ₹______ (rounded off to 1 decimal place).",
    "choices": [],
    "answer": "₹26050.0 per year",
    "type": "NAT",
    "key": "26000.0:26100.0",
    "marks": 2,
    "unit": "₹/year",
    "places": 1,
    "solution": {
      "given": [
        "Annual demand D=3000",
        "Order cost S=₹150",
        "Annual holding rate i=0.40",
        "All-units price breaks shown in the table."
      ],
      "find": "Minimum annual purchase, ordering and holding cost.",
      "principle": "For each all-units price bracket evaluate its feasible EOQ or a bracket boundary, then compare total annual costs including purchase cost.",
      "steps": [
        {
          "title": "Write total annual cost for unit price c",
          "text": "For lot size Q, purchase cost is Dc, ordering cost DS/Q and average cycle-stock holding cost icQ/2.",
          "equation": "TC(Q,c)=Dc+\\frac{DS}{Q}+\\frac{icQ}{2}"
        },
        {
          "title": "Evaluate the ₹8 bracket",
          "text": "Its unconstrained EOQ is √[2DS/(0.4×8)]=530.33 units, below the required 1000. Cost in this bracket is minimized at Q=1000.",
          "equation": "TC(1000,8)=3000(8)+\\frac{3000(150)}{1000}+\\frac{0.4(8)(1000)}2=26050"
        },
        {
          "title": "Check the other feasible candidates",
          "text": "For c=8.5 the EOQ is 514.50, within 500–999, and TC≈₹27249.29. For c=9 the EOQ is 500, outside the upper limit 499, so the best boundary Q=499 gives TC≈₹28800.00."
        },
        {
          "title": "Select the smallest full cost",
          "text": "₹26050.00 is lower than both competing bracket minima. The optimum is an order of 1000 units at ₹8 each, with minimum annual cost ₹26050.0."
        }
      ],
      "check": "At the optimum the cost components are ₹24000 purchase, ₹450 ordering and ₹1600 holding, which sum to ₹26050.",
      "trap": "Ignoring the annual purchase term would lose the economic benefit of the all-units discount."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "tables": [
      {
        "headers": [
          "Order quantity",
          "Unit price (₹)"
        ],
        "rows": [
          [
            "1–499",
            "9.0"
          ],
          [
            "500–999",
            "8.5"
          ],
          [
            "1000 or more",
            "8.0"
          ]
        ]
      }
    ],
    "id": "me-g25-64",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q64",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "₹/year",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "For lot size Q, purchase cost is Dc, ordering cost DS/Q and average cycle-stock holding cost icQ/2. TC(Q,c)=Dc+\\frac{DS}{Q}+\\frac{icQ}{2}",
      "Its unconstrained EOQ is √[2DS/(0.4×8)]=530.33 units, below the required 1000. Cost in this bracket is minimized at Q=1000. TC(1000,8)=3000(8)+\\frac{3000(150)}{1000}+\\frac{0.4(8)(1000)}2=26050",
      "For c=8.5 the EOQ is 514.50, within 500–999, and TC≈₹27249.29. For c=9 the EOQ is 500, outside the upper limit 499, so the best boundary Q=499 gives TC≈₹28800.00.",
      "₹26050.00 is lower than both competing bracket minima. The optimum is an order of 1000 units at ₹8 each, with minimum annual cost ₹26050.0."
    ]
  },
  {
    "number": 65,
    "topic": "me-or",
    "page": 41,
    "prompt": "A project involves eight activities with the precedence relationship and duration as shown in the table below. The slack for the activity D is ______ hours (answer in integer).",
    "choices": [],
    "answer": "2 hours",
    "type": "NAT",
    "key": "2:2",
    "marks": 2,
    "unit": "h",
    "places": 0,
    "solution": {
      "given": [
        "The activity-on-node precedence data in the table."
      ],
      "find": "Total slack of activity D.",
      "principle": "Perform a forward pass for earliest times and a backward pass from the project completion for latest times; activity slack is LS−ES.",
      "steps": [
        {
          "title": "Perform the forward pass",
          "text": "A runs 0–4. B then runs 4–12 and C 4–9. D runs 12–14, E 12–19 and F 9–15. G follows D and runs 14–17."
        },
        {
          "title": "Determine H and project completion",
          "text": "H waits for E, F and G. Their finishes are 19,15 and17, so H runs 19–28 and the project completion time is 28 h."
        },
        {
          "title": "Perform the backward pass on D’s branch",
          "text": "H must start by 19. G, duration 3, must therefore start by 16. D must finish by G’s latest start 16 and, with duration 2, may start as late as 14."
        },
        {
          "title": "Subtract earliest from latest start",
          "text": "D’s earliest start is 12 and its latest start is 14, giving slack 2 h.",
          "equation": "TF_D=LS_D-ES_D=14-12=2\\ \\mathrm h"
        }
      ],
      "check": "D may be delayed by two hours without moving H’s start beyond 19; its successor G then finishes exactly at 19.",
      "trap": "D’s own duration is not automatically its slack. Slack follows from the complete predecessor/successor network."
    },
    "diagrams": [],
    "keySource": "https://gate2025.iitr.ac.in/doc/2025/2025_Key/ME_Keys.pdf",
    "tables": [
      {
        "headers": [
          "Activity",
          "Immediate predecessor",
          "Duration (hours)"
        ],
        "rows": [
          [
            "A",
            "—",
            "4"
          ],
          [
            "B",
            "A",
            "8"
          ],
          [
            "C",
            "A",
            "5"
          ],
          [
            "D",
            "B",
            "2"
          ],
          [
            "E",
            "B",
            "7"
          ],
          [
            "F",
            "C",
            "6"
          ],
          [
            "G",
            "D",
            "3"
          ],
          [
            "H",
            "E, F, G",
            "9"
          ]
        ]
      }
    ],
    "id": "me-g25-65",
    "paperId": "me-gate-2025",
    "ref": "GATE ME 2025 · Q65",
    "exam": "gate",
    "file": "me/ME2025.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "h",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "A runs 0–4. B then runs 4–12 and C 4–9. D runs 12–14, E 12–19 and F 9–15. G follows D and runs 14–17.",
      "H waits for E, F and G. Their finishes are 19,15 and17, so H runs 19–28 and the project completion time is 28 h.",
      "H must start by 19. G, duration 3, must therefore start by 16. D must finish by G’s latest start 16 and, with duration 2, may start as late as 14.",
      "D’s earliest start is 12 and its latest start is 14, giving slack 2 h. TF_D=LS_D-ES_D=14-12=2\\ \\mathrm h"
    ]
  },
  {
    "number": 1,
    "topic": "me-apt",
    "key": "C",
    "answer": "C — scored; despite",
    "page": 1,
    "prompt": "“The team ______ more than 300 runs in 20 overs ______ rains. However, some players needed to improve their batting skills.”\n\nChoose the option with the correct sequence of words to fill the blanks.",
    "type": "MCQ",
    "choices": [
      "score; despite",
      "scoring; instead of",
      "scored; despite",
      "scoring; in spite of"
    ],
    "solution": {
      "given": [],
      "find": "Fill both blanks so that the complete sentence is grammatical and retains the intended meaning.",
      "principle": "Choose a finite verb that fits a completed event, then choose the preposition that expresses contrast.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "The completed performance requires the past tense scored."
        },
        {
          "title": "Apply the stated conditions",
          "text": "Despite introduces the contrasting circumstance of rain and takes a noun phrase. Instead of would change the intended meaning."
        },
        {
          "title": "Calculate the result",
          "text": "Insert scored and despite, then read the complete sentence to verify its grammar."
        },
        {
          "title": "Check the interpretation",
          "text": "“The team scored ... despite rains” has a past-tense finite verb and a grammatical concessive phrase. A participle such as scoring cannot by itself be the main verb here."
        }
      ],
      "check": "“The team scored ... despite rains” has a past-tense finite verb and a grammatical concessive phrase. A participle such as scoring cannot by itself be the main verb here.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-1",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q1",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "score; despite",
        "scoring; instead of",
        "scored; despite",
        "scoring; in spite of"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The completed performance requires the past tense scored.",
      "Despite introduces the contrasting circumstance of rain and takes a noun phrase. Instead of would change the intended meaning.",
      "Insert scored and despite, then read the complete sentence to verify its grammar.",
      "“The team scored ... despite rains” has a past-tense finite verb and a grammatical concessive phrase. A participle such as scoring cannot by itself be the main verb here."
    ]
  },
  {
    "number": 2,
    "topic": "me-apt",
    "key": "A",
    "answer": "A — 2^16",
    "page": 2,
    "prompt": "If a positive real number \\(x\\) satisfies \\[\\log_2x+\\log_{\\sqrt2}x=48,\\] then the value of \\(x\\) is:",
    "type": "MCQ",
    "choices": [
      "\\(2^{16}\\)",
      "\\(4^{16}\\)",
      "\\(2^{14}\\)",
      "\\(4^{14}\\)"
    ],
    "solution": {
      "given": [],
      "find": "Convert the logarithms into an equation for one logarithm, solve it, then recover the original number.",
      "principle": "Convert both logarithms to the same base before combining them. The argument must remain positive.",
      "steps": [
        {
          "title": "Use one logarithm base",
          "text": "Set a = log₂x. Since √2 = 2^(1/2), log_(√2)x = 2 a.",
          "equation": "a=\\log_2x,\\qquad\\log_{\\sqrt2}x=\\frac{\\log_2x}{\\log_2\\sqrt2}=2a"
        },
        {
          "title": "Solve for the logarithm",
          "text": "Then a + 2 a = 48, so a = 16.",
          "equation": "a+2a=48\\quad\\Rightarrow\\quad a=16"
        },
        {
          "title": "Recover the original number",
          "text": "Exponentiate: x = 2^16. The positive-domain condition is satisfied.",
          "equation": "x=2^{16}"
        },
        {
          "title": "Check the interpretation",
          "text": "Substituting x=2¹⁶ gives log₂x=16 and log_(√2)x=32; their sum is 48."
        }
      ],
      "check": "Substituting x=2¹⁶ gives log₂x=16 and log_(√2)x=32; their sum is 48.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-2",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q2",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(2^{16}\\)",
        "\\(4^{16}\\)",
        "\\(2^{14}\\)",
        "\\(4^{14}\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Set a = log₂x. Since √2 = 2^(1/2), log_(√2)x = 2 a. a=\\log_2x,\\qquad\\log_{\\sqrt2}x=\\frac{\\log_2x}{\\log_2\\sqrt2}=2a",
      "Then a + 2 a = 48, so a = 16. a+2a=48\\quad\\Rightarrow\\quad a=16",
      "Exponentiate: x = 2^16. The positive-domain condition is satisfied. x=2^{16}",
      "Substituting x=2¹⁶ gives log₂x=16 and log_(√2)x=32; their sum is 48."
    ]
  },
  {
    "number": 3,
    "topic": "me-apt",
    "key": "A",
    "answer": "A",
    "page": 3,
    "prompt": "The next figure, indicated by “?”, in the sequence below is:",
    "type": "MCQ",
    "choices": [
      "Figure A",
      "Figure B",
      "Figure C",
      "Figure D"
    ],
    "solution": {
      "given": [],
      "find": "Find the next position of each shape and select the diagram satisfying both movements.",
      "principle": "Track the triangle and circle independently while keeping the grid orientation fixed.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Keep the grid orientation fixed using the small reference marker at its top-left. Number rows from the top."
        },
        {
          "title": "Apply the stated conditions",
          "text": "The triangle stays in column 3 and descends from row 1 to row 2 to row 3. Its next position is row 4."
        },
        {
          "title": "Calculate the result",
          "text": "The circle stays in column 1 and cycles row 3, row 4, row 1, so next it occupies row 2."
        },
        {
          "title": "Complete the calculation",
          "text": "Only option A has the triangle at (4,3) and the circle at (2,1)."
        }
      ],
      "check": "Both shape rules must hold at once. Following only the circle or only the triangle can leave a distractor looking plausible.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-3-diagram-1.svg",
        "alt": "Sequence of triangle and circle positions in a three-column, four-row grid"
      }
    ],
    "tables": [],
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g26-3-choice-1.svg",
        "alt": "A: next grid"
      },
      {
        "src": "./native-figures/me-g26-3-choice-2.svg",
        "alt": "B: next grid"
      },
      {
        "src": "./native-figures/me-g26-3-choice-3.svg",
        "alt": "C: next grid"
      },
      {
        "src": "./native-figures/me-g26-3-choice-4.svg",
        "alt": "D: next grid"
      }
    ],
    "places": 2,
    "unit": "",
    "id": "me-g26-3",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q3",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Figure A",
        "Figure B",
        "Figure C",
        "Figure D"
      ]
    },
    "steps": [
      "Keep the grid orientation fixed using the small reference marker at its top-left. Number rows from the top.",
      "The triangle stays in column 3 and descends from row 1 to row 2 to row 3. Its next position is row 4.",
      "The circle stays in column 1 and cycles row 3, row 4, row 1, so next it occupies row 2.",
      "Only option A has the triangle at (4,3) and the circle at (2,1)."
    ]
  },
  {
    "number": 4,
    "topic": "me-apt",
    "key": "D",
    "answer": "D — At least one mango is not good",
    "page": 4,
    "prompt": "“All the mangoes in the basket are good.”\n\nIf the above statement is false, which one of the following statements is necessarily true?",
    "type": "MCQ",
    "choices": [
      "All the mangoes in the basket are not good.",
      "No mango in the basket is good.",
      "Some mangoes in the basket are good and some are not good.",
      "There exists at least one mango in the basket that is not good."
    ],
    "solution": {
      "given": [],
      "find": "Find the logical negation of the universal statement.",
      "principle": "Negating “all” requires one counterexample; it does not assert that every member fails.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Write the statement as: for every mango x in the basket, Good(x)."
        },
        {
          "title": "Apply the stated conditions",
          "text": "Negating a universal statement gives an existential counterexample: there exists x such that not Good(x)."
        },
        {
          "title": "Calculate the result",
          "text": "This does not establish that all mangoes are bad or that some good mango must also exist."
        },
        {
          "title": "Check the interpretation",
          "text": "A basket containing one bad mango already makes the original statement false, whether the other mangoes are good or bad."
        }
      ],
      "check": "A basket containing one bad mango already makes the original statement false, whether the other mangoes are good or bad.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-4",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q4",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "All the mangoes in the basket are not good.",
        "No mango in the basket is good.",
        "Some mangoes in the basket are good and some are not good.",
        "There exists at least one mango in the basket that is not good."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Write the statement as: for every mango x in the basket, Good(x).",
      "Negating a universal statement gives an existential counterexample: there exists x such that not Good(x).",
      "This does not establish that all mangoes are bad or that some good mango must also exist.",
      "A basket containing one bad mango already makes the original statement false, whether the other mangoes are good or bad."
    ]
  },
  {
    "number": 5,
    "topic": "me-apt",
    "key": "C",
    "answer": "C — S 1 and S 3 imply S 2",
    "page": 5,
    "prompt": "Consider the following statements about four numbers.\n\n(S 1) Their average is 25.\n(S 2) Each number is at most 40.\n(S 3) Each number is at least 20.\n\nChoose the option that is necessarily correct.",
    "type": "MCQ",
    "choices": [
      "S 1 and S 2 together imply S 3.",
      "S 2 and S 3 together imply S 1.",
      "S 1 and S 3 together imply S 2.",
      "S 1 implies S 3."
    ],
    "solution": {
      "given": [],
      "find": "Determine which implication holds for every possible set of four numbers.",
      "principle": "Translate the mean into a total, then use lower bounds on three entries to bound the fourth.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "S 1 makes the sum of four numbers 4 × 25 = 100.",
          "equation": "x_1+x_2+x_3+x_4=4(25)=100"
        },
        {
          "title": "Apply the stated conditions",
          "text": "If S 3 holds, any three sum to at least 60. The remaining number can therefore be at most 100 − 60 = 40. Apply this argument to each number.",
          "equation": "x_2+x_3+x_4\\ge3(20)=60"
        },
        {
          "title": "Calculate the result",
          "text": "S 1 and S 2 do not force S 3: 10, 30, 30, 30 is a counterexample. S 2 and S 3 allow four 20 s, whose mean is not 25.",
          "equation": "x_1\\le100-60=40"
        },
        {
          "title": "Check the interpretation",
          "text": "The extremal set 40,20,20,20 attains the upper bound 40. Thus the bound is sharp, rather than merely sufficient."
        }
      ],
      "check": "The extremal set 40,20,20,20 attains the upper bound 40. Thus the bound is sharp, rather than merely sufficient.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-5",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q5",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "S 1 and S 2 together imply S 3.",
        "S 2 and S 3 together imply S 1.",
        "S 1 and S 3 together imply S 2.",
        "S 1 implies S 3."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "S 1 makes the sum of four numbers 4 × 25 = 100. x_1+x_2+x_3+x_4=4(25)=100",
      "If S 3 holds, any three sum to at least 60. The remaining number can therefore be at most 100 − 60 = 40. Apply this argument to each number. x_2+x_3+x_4\\ge3(20)=60",
      "S 1 and S 2 do not force S 3: 10, 30, 30, 30 is a counterexample. S 2 and S 3 allow four 20 s, whose mean is not 25. x_1\\le100-60=40",
      "The extremal set 40,20,20,20 attains the upper bound 40. Thus the bound is sharp, rather than merely sufficient."
    ]
  },
  {
    "number": 6,
    "topic": "me-apt",
    "key": "B",
    "answer": "B — a; an; and; at",
    "page": 6,
    "prompt": "“People are crowding around ___ pit into which ___ elephant has fallen. I have never seen an elephant looking more bewildered ___ miserable. Here it is in a most undignified position, thrust into a pit and made to look up ___ a vast, curiosity-stricken crowd.”\n\nChoose the correct sequence.",
    "type": "MCQ",
    "choices": [
      "an; a; at; and",
      "a; an; and; at",
      "and; a; an; at",
      "at; a; an; and"
    ],
    "solution": {
      "given": [],
      "find": "Supply articles, a conjunction, and a preposition in their correct positions.",
      "principle": "Articles depend on the following sound; conjunctions connect descriptions and prepositions complete the verb phrase.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Pit begins with a consonant sound, so use a pit; elephant begins with a vowel sound, so use an elephant."
        },
        {
          "title": "Apply the stated conditions",
          "text": "Bewildered and miserable are coordinated descriptions."
        },
        {
          "title": "Calculate the result",
          "text": "The idiom is look up at a crowd. These choices give a; an; and; at."
        },
        {
          "title": "Check the interpretation",
          "text": "Reading the completed sentence aloud gives “a pit”, “an elephant”, “bewildered and miserable”, and “look up at”."
        }
      ],
      "check": "Reading the completed sentence aloud gives “a pit”, “an elephant”, “bewildered and miserable”, and “look up at”.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-6",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q6",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "an; a; at; and",
        "a; an; and; at",
        "and; a; an; at",
        "at; a; an; and"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Pit begins with a consonant sound, so use a pit; elephant begins with a vowel sound, so use an elephant.",
      "Bewildered and miserable are coordinated descriptions.",
      "The idiom is look up at a crowd. These choices give a; an; and; at.",
      "Reading the completed sentence aloud gives “a pit”, “an elephant”, “bewildered and miserable”, and “look up at”."
    ]
  },
  {
    "number": 7,
    "topic": "me-apt",
    "key": "B",
    "answer": "B — 50 units of P",
    "page": 7,
    "prompt": "The table lists unit selling prices for five products. A total of 250 items were sold on a day at an average selling price of ₹60. The quantity of S sold was twice that of T; R was three times T; Q was four times T. What quantity of P was sold?",
    "type": "MCQ",
    "choices": [
      "40",
      "50",
      "60",
      "70"
    ],
    "solution": {
      "given": [],
      "find": "Find the unknown quantity of P by combining the count and weighted-price constraints.",
      "principle": "Use one equation for total item count and a second for total revenue.",
      "steps": [
        {
          "title": "Write the quantity equation",
          "text": "Let the quantity of T be t. Then S = 2 t, R = 3 t and Q = 4 t. If P = p, the quantity equation is p + 10 t = 250.",
          "equation": "p+4t+3t+2t+t=250\\quad\\Rightarrow\\quad p+10t=250"
        },
        {
          "title": "Write the revenue equation",
          "text": "Revenue is 250 × 60 = 15000. Its product-wise expression is 100 p + (50×4 + 40×3 + 60×2 + 60)t = 100 p + 500 t.",
          "equation": "100p+50(4t)+40(3t)+60(2t)+60t=15000"
        },
        {
          "title": "Solve the two equations",
          "text": "Substitute p = 250 − 10 t: 25000 − 500 t = 15000, giving t = 20 and p = 50.",
          "equation": "25000-500t=15000\\quad\\Rightarrow\\quad t=20,\\quad p=50"
        },
        {
          "title": "Check the interpretation",
          "text": "The resulting quantities are P=50,Q=80,R=60,S=40,T=20. They sum to 250 and yield revenue₹15000, so the average is₹60."
        }
      ],
      "check": "The resulting quantities are P=50,Q=80,R=60,S=40,T=20. They sum to 250 and yield revenue₹15000, so the average is₹60.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [
      {
        "headers": [
          "Product",
          "P",
          "Q",
          "R",
          "S",
          "T"
        ],
        "rows": [
          [
            "Unit price (₹)",
            "100",
            "50",
            "40",
            "60",
            "60"
          ]
        ]
      }
    ],
    "places": 2,
    "unit": "",
    "id": "me-g26-7",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q7",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "40",
        "50",
        "60",
        "70"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Let the quantity of T be t. Then S = 2 t, R = 3 t and Q = 4 t. If P = p, the quantity equation is p + 10 t = 250. p+4t+3t+2t+t=250\\quad\\Rightarrow\\quad p+10t=250",
      "Revenue is 250 × 60 = 15000. Its product-wise expression is 100 p + (50×4 + 40×3 + 60×2 + 60)t = 100 p + 500 t. 100p+50(4t)+40(3t)+60(2t)+60t=15000",
      "Substitute p = 250 − 10 t: 25000 − 500 t = 15000, giving t = 20 and p = 50. 25000-500t=15000\\quad\\Rightarrow\\quad t=20,\\quad p=50",
      "The resulting quantities are P=50,Q=80,R=60,S=40,T=20. They sum to 250 and yield revenue₹15000, so the average is₹60."
    ]
  },
  {
    "number": 8,
    "topic": "me-apt",
    "key": "C",
    "answer": "C — π/[2(π − 1)]",
    "page": 8,
    "prompt": "A string P of length \\(l\\) is laid out as a straight-line segment. Another string K forms a semicircular arc with P as its diameter, as shown in(i). Both strings are shortened by the same length \\(x\\). The shortened K can then form a full circle whose diameter is the shortened P, as shown in(ii). Find \\(x/l\\).",
    "type": "MCQ",
    "choices": [
      "\\(\\pi\\)",
      "\\(\\frac{\\pi-1}{2\\pi}\\)",
      "\\(\\frac{\\pi}{2(\\pi-1)}\\)",
      "\\(\\frac{\\pi}{\\pi-1}\\)"
    ],
    "solution": {
      "given": [],
      "find": "Set up the before-and-after length relation and solve for the dimensionless ratio.",
      "principle": "Relate arc length to diameter in each configuration and account for the same length removed from each string.",
      "steps": [
        {
          "title": "Find the original curved-string length",
          "text": "Initially the semicircular string K has length πl/2 because its diameter is l.",
          "equation": "L_K=\\frac{\\pi l}{2}"
        },
        {
          "title": "Write the shortened-circle condition",
          "text": "After cutting both strings, the circle has circumference K − x = π(l − x).",
          "equation": "\\frac{\\pi l}{2}-x=\\pi(l-x)"
        },
        {
          "title": "Solve for the required ratio",
          "text": "Thus πl/2 − x = πl − πx, giving (π − 1)x = πl/2. Divide by l(π − 1).",
          "equation": "\\frac{x}{l}=\\frac{\\pi}{2(\\pi-1)}"
        },
        {
          "title": "Check the interpretation",
          "text": "The ratioπ/[2(π−1)]≈0.733 lies between 0 and 1, so both shortened strings have physically admissible positive lengths."
        }
      ],
      "check": "The ratioπ/[2(π−1)]≈0.733 lies between 0 and 1, so both shortened strings have physically admissible positive lengths.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-8-diagram-1.svg",
        "alt": "Original semicircle and shortened full-circle string configurations"
      }
    ],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-8",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q8",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(\\pi\\)",
        "\\(\\frac{\\pi-1}{2\\pi}\\)",
        "\\(\\frac{\\pi}{2(\\pi-1)}\\)",
        "\\(\\frac{\\pi}{\\pi-1}\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Initially the semicircular string K has length πl/2 because its diameter is l. L_K=\\frac{\\pi l}{2}",
      "After cutting both strings, the circle has circumference K − x = π(l − x). \\frac{\\pi l}{2}-x=\\pi(l-x)",
      "Thus πl/2 − x = πl − πx, giving (π − 1)x = πl/2. Divide by l(π − 1). \\frac{x}{l}=\\frac{\\pi}{2(\\pi-1)}",
      "The ratioπ/[2(π−1)]≈0.733 lies between 0 and 1, so both shortened strings have physically admissible positive lengths."
    ]
  },
  {
    "number": 9,
    "topic": "me-apt",
    "key": "B",
    "answer": "B — Meritorius’ brother",
    "page": 9,
    "prompt": "The Roman senator Meritorius, his brother, his son, and his daughter have different oratory skill levels. They occupy a two-row, two-column seating grid, one person per box.\n\n(i) The daughter and brother occupy the same column.\n(ii) The son is diagonally across the sibling of the worst orator.\n(iii) The best and worst orators occupy the same row.\n\nWho is the best orator?",
    "type": "MCQ",
    "choices": [
      "Meritorius",
      "Meritorius’ brother",
      "Meritorius’ son",
      "Meritorius’ daughter"
    ],
    "solution": {
      "given": [],
      "find": "Identify the best orator without assuming a particular rotation or reflection of the seating grid.",
      "principle": "Use the sibling relation to limit the identity of the worst orator, then test the seating constraints.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Because seating can be reflected or rows interchanged without changing the conditions, place the daughter and brother in the left column, daughter above brother. The father and son must occupy the two right-column seats."
        },
        {
          "title": "Apply the stated conditions",
          "text": "If the son occupies the upper-right seat, he is diagonal to the brother. The worst orator is then Meritorius, the brother’s sibling. Meritorius sits lower-right, so the best orator in his row is the brother."
        },
        {
          "title": "Calculate the result",
          "text": "If the son occupies the lower-right seat, he is diagonal to the daughter. The worst orator is then the son, the daughter’s sibling. The other person in the son’s row is again the brother."
        },
        {
          "title": "Complete the calculation",
          "text": "Both possible placements identify the same best orator: Meritorius’ brother. This reasoning includes both sibling pairs in the family."
        }
      ],
      "check": "The conclusion is unchanged by swapping the rows or columns. It depends only on same-row, same-column, and diagonal relations.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-9",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q9",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Meritorius",
        "Meritorius’ brother",
        "Meritorius’ son",
        "Meritorius’ daughter"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Because seating can be reflected or rows interchanged without changing the conditions, place the daughter and brother in the left column, daughter above brother. The father and son must occupy the two right-column seats.",
      "If the son occupies the upper-right seat, he is diagonal to the brother. The worst orator is then Meritorius, the brother’s sibling. Meritorius sits lower-right, so the best orator in his row is the brother.",
      "If the son occupies the lower-right seat, he is diagonal to the daughter. The worst orator is then the son, the daughter’s sibling. The other person in the son’s row is again the brother.",
      "Both possible placements identify the same best orator: Meritorius’ brother. This reasoning includes both sibling pairs in the family."
    ]
  },
  {
    "number": 10,
    "topic": "me-apt",
    "key": "B",
    "answer": "B — pattern Q",
    "page": 10,
    "prompt": "Which pattern, labelled P, Q, R, or S, is used to generate the repeated figure shown below?",
    "type": "MCQ",
    "choices": [
      "Pattern P",
      "Pattern Q",
      "Pattern R",
      "Pattern S"
    ],
    "solution": {
      "given": [],
      "find": "Choose the tile whose translated copies join to form the target pattern.",
      "principle": "Identify a complete repeating motif, including its boundaries, rather than matching one isolated black patch.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Compare the candidate patterns with the target at the same scale and orientation. Use the hooked black shape at the upper boundary as a reference."
        },
        {
          "title": "Apply the stated conditions",
          "text": "Translate Q horizontally and inspect the joining boundary: the black and white cells continue the target motif without a discontinuity."
        },
        {
          "title": "Calculate the result",
          "text": "The alternative candidates change the arrangement near a hook or junction. Repeating Q gives the shown larger figure; choose B."
        },
        {
          "title": "Check the interpretation",
          "text": "Check a second translated copy as well as the first. The matching edge continuation rules out a pattern that resembles only one local feature."
        }
      ],
      "check": "Check a second translated copy as well as the first. The matching edge continuation rules out a pattern that resembles only one local feature.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-10-diagram-1.svg",
        "alt": "Target repeating black-and-white pattern"
      }
    ],
    "tables": [],
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g26-10-choice-1.svg",
        "alt": "P"
      },
      {
        "src": "./native-figures/me-g26-10-choice-2.svg",
        "alt": "Q"
      },
      {
        "src": "./native-figures/me-g26-10-choice-3.svg",
        "alt": "R"
      },
      {
        "src": "./native-figures/me-g26-10-choice-4.svg",
        "alt": "S"
      }
    ],
    "places": 2,
    "unit": "",
    "id": "me-g26-10",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q10",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Pattern P",
        "Pattern Q",
        "Pattern R",
        "Pattern S"
      ]
    },
    "steps": [
      "Compare the candidate patterns with the target at the same scale and orientation. Use the hooked black shape at the upper boundary as a reference.",
      "Translate Q horizontally and inspect the joining boundary: the black and white cells continue the target motif without a discontinuity.",
      "The alternative candidates change the arrangement near a hook or junction. Repeating Q gives the shown larger figure; choose B.",
      "Check a second translated copy as well as the first. The matching edge continuation rules out a pattern that resembles only one local feature."
    ]
  },
  {
    "number": 11,
    "topic": "me-math",
    "key": "A",
    "answer": "A — 1/5",
    "page": 11,
    "prompt": "The domain \\(A\\) is bounded by \\(x^2=4y\\), the ordinate \\(x=2\\), and the x-axis. Evaluate \\[\\iint_A y\\,dx\\,dy.\\]",
    "type": "MCQ",
    "choices": [
      "\\(1/5\\)",
      "\\(1/3\\)",
      "\\(5/12\\)",
      "\\(1/2\\)"
    ],
    "solution": {
      "given": [],
      "find": "Integrate y over the region under the parabola between x=0 and x=2.",
      "principle": "Write limits that describe the bounded region before integrating. The order of integration may be changed when the region is correctly represented.",
      "steps": [
        {
          "title": "Describe the bounded region",
          "text": "The region is 0 ≤ x ≤ 2 and 0 ≤ y ≤ x²/4. Put the inner integral in y.",
          "equation": "0\\le x\\le2,\\qquad0\\le y\\le\\frac{x^2}{4}"
        },
        {
          "title": "Perform the inner integral",
          "text": "Integrate y: ∫₀² [y²/2]₀^(x²/4) dx = ∫₀² x⁴/32 dx.",
          "equation": "\\iint_Ay\\,dA=\\int_0^2\\int_0^{x^2/4}y\\,dy\\,dx=\\int_0^2\\frac{x^4}{32}\\,dx"
        },
        {
          "title": "Evaluate the remaining integral",
          "text": "The result is [x⁵/160]₀² = 32/160 = 1/5.",
          "equation": "\\left[\\frac{x^5}{160}\\right]_0^2=\\frac15"
        },
        {
          "title": "Check the interpretation",
          "text": "The integrand and region are non-negative, so the answer must be positive. The bounds also give a direct one-variable integral that evaluates exactly to 1/5."
        }
      ],
      "check": "The integrand and region are non-negative, so the answer must be positive. The bounds also give a direct one-variable integral that evaluates exactly to 1/5.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-11",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q11",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(1/5\\)",
        "\\(1/3\\)",
        "\\(5/12\\)",
        "\\(1/2\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The region is 0 ≤ x ≤ 2 and 0 ≤ y ≤ x²/4. Put the inner integral in y. 0\\le x\\le2,\\qquad0\\le y\\le\\frac{x^2}{4}",
      "Integrate y: ∫₀² [y²/2]₀^(x²/4) dx = ∫₀² x⁴/32 dx. \\iint_Ay\\,dA=\\int_0^2\\int_0^{x^2/4}y\\,dy\\,dx=\\int_0^2\\frac{x^4}{32}\\,dx",
      "The result is [x⁵/160]₀² = 32/160 = 1/5. \\left[\\frac{x^5}{160}\\right]_0^2=\\frac15",
      "The integrand and region are non-negative, so the answer must be positive. The bounds also give a direct one-variable integral that evaluates exactly to 1/5."
    ]
  },
  {
    "number": 12,
    "topic": "me-math",
    "key": "A",
    "answer": "A — Normal to the constant-φ surface",
    "page": 11,
    "prompt": "Let \\(\\varphi\\) be a scalar function. Then \\(\\nabla\\varphi\\) is:",
    "type": "MCQ",
    "choices": [
      "Always perpendicular to a surface of constantφ.",
      "Always parallel to a surface of constantφ.",
      "The minimum rate of change ofφ.",
      "Always zero."
    ],
    "solution": {
      "given": [],
      "find": "Relate the gradient direction to a surface on which the scalar value is fixed.",
      "principle": "A tangent displacement on a regular level surface produces no change in the scalar field.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Take any tangent displacement dr on a level surface φ = constant. Its differential is dφ = ∇φ · dr = 0.",
          "equation": "d\\varphi=\\nabla\\varphi\\cdot d\\mathbf r=0"
        },
        {
          "title": "Apply the stated conditions",
          "text": "Thus ∇φ is orthogonal to every tangent direction wherever the level surface is regular. It is its normal direction.",
          "equation": "\\nabla\\varphi\\perp d\\mathbf r"
        },
        {
          "title": "Calculate the result",
          "text": "The gradient indicates the direction of maximum increase, not minimum increase. At a stationary point the zero vector does not define a unique surface normal."
        },
        {
          "title": "Check the interpretation",
          "text": "The statement concerns regular level-surface points. At a stationary point a zero gradient cannot supply a unique normal direction."
        }
      ],
      "check": "The statement concerns regular level-surface points. At a stationary point a zero gradient cannot supply a unique normal direction.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-12",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q12",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Always perpendicular to a surface of constantφ.",
        "Always parallel to a surface of constantφ.",
        "The minimum rate of change ofφ.",
        "Always zero."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Take any tangent displacement dr on a level surface φ = constant. Its differential is dφ = ∇φ · dr = 0. d\\varphi=\\nabla\\varphi\\cdot d\\mathbf r=0",
      "Thus ∇φ is orthogonal to every tangent direction wherever the level surface is regular. It is its normal direction. \\nabla\\varphi\\perp d\\mathbf r",
      "The gradient indicates the direction of maximum increase, not minimum increase. At a stationary point the zero vector does not define a unique surface normal.",
      "The statement concerns regular level-surface points. At a stationary point a zero gradient cannot supply a unique normal direction."
    ]
  },
  {
    "number": 13,
    "topic": "me-math",
    "key": "A",
    "answer": "A — 2",
    "page": 12,
    "prompt": "The order and degree of the differential equation below are \\(m\\) and \\(n\\), respectively. Find \\(m-n\\).\\[\\frac{\\partial^3\\varphi}{\\partial x^3}+\\frac{\\partial^2\\varphi}{\\partial y^2}\\frac{\\partial\\varphi}{\\partial x}+\\left(\\frac{\\partial^2\\varphi}{\\partial x^2}\\right)^2+\\frac{\\partial\\varphi}{\\partial y}=0.\\]",
    "type": "MCQ",
    "choices": [
      "2",
      "3",
      "1",
      "0"
    ],
    "solution": {
      "given": [],
      "find": "Identify the highest derivative and its power separately, then subtract.",
      "principle": "Order is the highest derivative order. Degree is the power of that highest-order derivative when the equation is polynomial in derivatives.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "The highest-order derivative is ∂³φ/∂x³, so the order m is 3.",
          "equation": "m=3"
        },
        {
          "title": "Apply the stated conditions",
          "text": "The PDE is polynomial in its derivatives. That highest-order derivative occurs to power 1, so the degree n is 1.",
          "equation": "n=1"
        },
        {
          "title": "Calculate the result",
          "text": "The squared second derivative does not set the degree, since it is not the highest-order derivative. Hence m − n = 2.",
          "equation": "m-n=3-1=2"
        },
        {
          "title": "Check the interpretation",
          "text": "The squared second derivative does not change the degree of the third derivative. Confusing these two derivatives would incorrectly give degree 2."
        }
      ],
      "check": "The squared second derivative does not change the degree of the third derivative. Confusing these two derivatives would incorrectly give degree 2.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-13",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q13",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "2",
        "3",
        "1",
        "0"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The highest-order derivative is ∂³φ/∂x³, so the order m is 3. m=3",
      "The PDE is polynomial in its derivatives. That highest-order derivative occurs to power 1, so the degree n is 1. n=1",
      "The squared second derivative does not set the degree, since it is not the highest-order derivative. Hence m − n = 2. m-n=3-1=2",
      "The squared second derivative does not change the degree of the third derivative. Confusing these two derivatives would incorrectly give degree 2."
    ]
  },
  {
    "number": 14,
    "topic": "me-math",
    "key": "A",
    "answer": "A — Taylor series",
    "page": 12,
    "prompt": "The Newton–Raphson method for solving algebraic equations is based on:",
    "type": "MCQ",
    "choices": [
      "Taylor series",
      "Fourier series",
      "Laurent series",
      "Power series"
    ],
    "solution": {
      "given": [],
      "find": "Identify the expansion that leads to the tangent-based iteration.",
      "principle": "Newton–Raphson replaces a function locally by its first-order Taylor approximation.",
      "steps": [
        {
          "title": "Linearize the function",
          "text": "Expand f(x+h) = f(x) + h f′(x) + terms of order h².",
          "equation": "f(x+h)=f(x)+hf\\prime(x)+O(h^2)"
        },
        {
          "title": "Find the tangent intercept",
          "text": "Drop higher-order terms and require the next approximation to satisfy f(x+h) ≈ 0. Then h = −f(x)/f′(x).",
          "equation": "0\\approx f(x)+hf\\prime(x)\\quad\\Rightarrow\\quad h=-\\frac{f(x)}{f\\prime(x)}"
        },
        {
          "title": "Write the iteration",
          "text": "The resulting update x_next = x − f(x)/f′(x) follows from the first-order Taylor expansion, provided the derivative is usable.",
          "equation": "x_{n+1}=x_n-\\frac{f(x_n)}{f\\prime(x_n)}"
        },
        {
          "title": "Check the interpretation",
          "text": "The tangent line meets the x-axis at the next iterate. This explains both the update formula and the need for a usable derivative."
        }
      ],
      "check": "The tangent line meets the x-axis at the next iterate. This explains both the update formula and the need for a usable derivative.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-14",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q14",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Taylor series",
        "Fourier series",
        "Laurent series",
        "Power series"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Expand f(x+h) = f(x) + h f′(x) + terms of order h². f(x+h)=f(x)+hf\\prime(x)+O(h^2)",
      "Drop higher-order terms and require the next approximation to satisfy f(x+h) ≈ 0. Then h = −f(x)/f′(x). 0\\approx f(x)+hf\\prime(x)\\quad\\Rightarrow\\quad h=-\\frac{f(x)}{f\\prime(x)}",
      "The resulting update x_next = x − f(x)/f′(x) follows from the first-order Taylor expansion, provided the derivative is usable. x_{n+1}=x_n-\\frac{f(x_n)}{f\\prime(x_n)}",
      "The tangent line meets the x-axis at the next iterate. This explains both the update formula and the need for a usable derivative."
    ]
  },
  {
    "number": 15,
    "topic": "me-math",
    "key": "A",
    "answer": "A — about 0.074",
    "page": 13,
    "prompt": "Let \\(n\\) be the exact value of \\[\\int_0^4\\frac{dx}{1+x}.\\] Let \\(m\\) be its numerical value obtained by the trapezoidal rule using four equal subintervals. Find \\(m-n\\).",
    "type": "MCQ",
    "choices": [
      "0.074",
      "−0.074",
      "−0.003",
      "0.003"
    ],
    "solution": {
      "given": [],
      "find": "Find the numerical integration error with the sign m−n.",
      "principle": "Compute both the exact logarithmic integral and the composite trapezoidal sum on the stated mesh.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "The exact integral is ln(1+x) from 0 to 4, so n = ln 5 ≈ 1.60944.",
          "equation": "n=\\left[\\ln(1+x)\\right]_0^4=\\ln5=1.6094379"
        },
        {
          "title": "Apply the stated conditions",
          "text": "Four equal intervals give h=1 and m = [1/2 + 1/2 + 1/3 + 1/4 + (1/5)/2] = 1.68333.",
          "equation": "m=\\frac12+\\frac12+\\frac13+\\frac14+\\frac1{10}=1.6833333"
        },
        {
          "title": "Calculate the result",
          "text": "Subtract: m − n ≈ 0.07390. Since 1/(1+x) is convex, the positive trapezoidal error is consistent.",
          "equation": "m-n=0.0738954\\approx0.074"
        },
        {
          "title": "Check the interpretation",
          "text": "Because f″(x)=2/(1+x)³ is positive, trapezoidal chords lie above the curve. The positive computed error is therefore consistent."
        }
      ],
      "check": "Because f″(x)=2/(1+x)³ is positive, trapezoidal chords lie above the curve. The positive computed error is therefore consistent.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-15",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q15",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "0.074",
        "−0.074",
        "−0.003",
        "0.003"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The exact integral is ln(1+x) from 0 to 4, so n = ln 5 ≈ 1.60944. n=\\left[\\ln(1+x)\\right]_0^4=\\ln5=1.6094379",
      "Four equal intervals give h=1 and m = [1/2 + 1/2 + 1/3 + 1/4 + (1/5)/2] = 1.68333. m=\\frac12+\\frac12+\\frac13+\\frac14+\\frac1{10}=1.6833333",
      "Subtract: m − n ≈ 0.07390. Since 1/(1+x) is convex, the positive trapezoidal error is consistent. m-n=0.0738954\\approx0.074",
      "Because f″(x)=2/(1+x)³ is positive, trapezoidal chords lie above the curve. The positive computed error is therefore consistent."
    ]
  },
  {
    "number": 16,
    "topic": "me-mechanics",
    "key": "A",
    "answer": "A — 1.2 m/s²",
    "page": 13,
    "prompt": "A horizontal disk has a radial frictionless slot containing a small sliding block. The disk rotates anticlockwise at a constant 3 rad/s. The block slides along the slot at 0.2 m/s relative to the disk. Find the magnitude of its Coriolis acceleration in m/s².",
    "type": "MCQ",
    "choices": [
      "1.2",
      "0.6",
      "2.4",
      "0.3"
    ],
    "solution": {
      "given": [],
      "find": "Calculate only the Coriolis component, rather than adding the centripetal or relative components.",
      "principle": "For a moving point described in a rotating frame, Coriolis acceleration is twice the cross product of frame angular velocity and relative velocity.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Use a_C = 2 Ω × v_relative for motion measured in a rotating frame.",
          "equation": "\\mathbf a_C=2\\boldsymbol\\Omega\\times\\mathbf v_{\\mathrm{rel}}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "The radial slot velocity is perpendicular to the disk’s angular-velocity vector, so the magnitude is 2Ωv.",
          "equation": "a_C=2\\Omega v_{\\mathrm{rel}}\\sin90^\\circ"
        },
        {
          "title": "Calculate the result",
          "text": "Substitute Ω = 3 rad/s and v = 0.2 m/s: a_C = 2×3×0.2 = 1.2 m/s². Centripetal acceleration is a separate contribution.",
          "equation": "a_C=2(3)(0.2)=1.2\\ \\mathrm{m/s^2}"
        },
        {
          "title": "Check the interpretation",
          "text": "The dimensions(1/s)(m/s) give m/s². If either disk rotation or sliding speed vanished, this acceleration component would vanish."
        }
      ],
      "check": "The dimensions(1/s)(m/s) give m/s². If either disk rotation or sliding speed vanished, this acceleration component would vanish.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-16",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q16",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "1.2",
        "0.6",
        "2.4",
        "0.3"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Use a_C = 2 Ω × v_relative for motion measured in a rotating frame. \\mathbf a_C=2\\boldsymbol\\Omega\\times\\mathbf v_{\\mathrm{rel}}",
      "The radial slot velocity is perpendicular to the disk’s angular-velocity vector, so the magnitude is 2Ωv. a_C=2\\Omega v_{\\mathrm{rel}}\\sin90^\\circ",
      "Substitute Ω = 3 rad/s and v = 0.2 m/s: a_C = 2×3×0.2 = 1.2 m/s². Centripetal acceleration is a separate contribution. a_C=2(3)(0.2)=1.2\\ \\mathrm{m/s^2}",
      "The dimensions(1/s)(m/s) give m/s². If either disk rotation or sliding speed vanished, this acceleration component would vanish."
    ]
  },
  {
    "number": 17,
    "topic": "me-machines",
    "key": "A",
    "answer": "A — gear 4",
    "page": 14,
    "prompt": "The gear train shown contains five gears with tooth counts \\(N_1,N_2,N_3,N_4,N_5\\). Which gear is the idler?",
    "type": "MCQ",
    "choices": [
      "Gear 4",
      "Gear 2",
      "Gear 3",
      "Gear 1"
    ],
    "solution": {
      "given": [],
      "find": "Follow the meshes and common shafts to identify the cancelling tooth count.",
      "principle": "An idler changes the rotation direction or spacing but cancels out of the overall speed-ratio magnitude.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Gear 1 drives gear 2. Gears 2 and 3 share a shaft, so their angular velocities are equal.",
          "equation": "\\omega_2=\\omega_3"
        },
        {
          "title": "Apply the stated conditions",
          "text": "Gear 3 drives gear 4, and gear 4 drives gear 5. Multiplying the speed ratios cancels N 4: ω5/ω1 = −N 1 N 3/(N 2 N 5), with sign depending on the three external meshes.",
          "equation": "\\frac{\\omega_5}{\\omega_1}=\\left(-\\frac{N_1}{N_2}\\right)\\left(-\\frac{N_3}{N_4}\\right)\\left(-\\frac{N_4}{N_5}\\right)=-\\frac{N_1N_3}{N_2N_5}"
        },
        {
          "title": "Calculate the result",
          "text": "Gear 4 changes direction and spacing but its tooth count cancels from the speed magnitude ratio, so it is the idler."
        },
        {
          "title": "Check the interpretation",
          "text": "Gear 2 and gear 3 are compounded on one shaft; treating them as an independent mesh would give an incorrect ratio."
        }
      ],
      "check": "Gear 2 and gear 3 are compounded on one shaft; treating them as an independent mesh would give an incorrect ratio.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-17-diagram-1.svg",
        "alt": "Compound gear train with gears 1–5 and their tooth-count labels"
      }
    ],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-17",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q17",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Gear 4",
        "Gear 2",
        "Gear 3",
        "Gear 1"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Gear 1 drives gear 2. Gears 2 and 3 share a shaft, so their angular velocities are equal. \\omega_2=\\omega_3",
      "Gear 3 drives gear 4, and gear 4 drives gear 5. Multiplying the speed ratios cancels N 4: ω5/ω1 = −N 1 N 3/(N 2 N 5), with sign depending on the three external meshes. \\frac{\\omega_5}{\\omega_1}=\\left(-\\frac{N_1}{N_2}\\right)\\left(-\\frac{N_3}{N_4}\\right)\\left(-\\frac{N_4}{N_5}\\right)=-\\frac{N_1N_3}{N_2N_5}",
      "Gear 4 changes direction and spacing but its tooth count cancels from the speed magnitude ratio, so it is the idler.",
      "Gear 2 and gear 3 are compounded on one shaft; treating them as an independent mesh would give an incorrect ratio."
    ]
  },
  {
    "number": 18,
    "topic": "me-vibrations",
    "key": "A",
    "answer": "A — about 0.63",
    "page": 15,
    "prompt": "A single-degree-of-freedom system has only viscous damping. Its critical damping coefficient is 350 N·s/m and actual damping coefficient is 35 N·s/m. Find its logarithmic decrement.",
    "type": "MCQ",
    "choices": [
      "0.63",
      "1.26",
      "0.32",
      "1.89"
    ],
    "solution": {
      "given": [],
      "find": "Find the natural logarithm of the ratio of two successive displacement peaks.",
      "principle": "Use the damping ratio first, then the relation between consecutive same-side peak amplitudes for an underdamped system.",
      "steps": [
        {
          "title": "Calculate damping ratio",
          "text": "The damping ratio is ζ = c/c_critical = 35/350 = 0.1, an underdamped system.",
          "equation": "\\zeta=\\frac{c}{c_c}=\\frac{35}{350}=0.1"
        },
        {
          "title": "Relate successive peak amplitudes",
          "text": "For successive same-side peaks, δ = 2πζ/√(1−ζ²).",
          "equation": "\\delta=\\ln\\frac{x_n}{x_{n+1}}=\\frac{2\\pi\\zeta}{\\sqrt{1-\\zeta^2}}"
        },
        {
          "title": "Substitute and evaluate",
          "text": "Substitute: δ = 0.2π/√0.99 ≈ 0.6315. This is dimensionless.",
          "equation": "\\delta=\\frac{2\\pi(0.1)}{\\sqrt{0.99}}=0.63148\\approx0.63"
        },
        {
          "title": "Check the interpretation",
          "text": "The damping ratio 0.1 is less than 1, so the underdamped logarithmic-decrement formula applies. The decrement is dimensionless."
        }
      ],
      "check": "The damping ratio 0.1 is less than 1, so the underdamped logarithmic-decrement formula applies. The decrement is dimensionless.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-18",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q18",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "0.63",
        "1.26",
        "0.32",
        "1.89"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The damping ratio is ζ = c/c_critical = 35/350 = 0.1, an underdamped system. \\zeta=\\frac{c}{c_c}=\\frac{35}{350}=0.1",
      "For successive same-side peaks, δ = 2πζ/√(1−ζ²). \\delta=\\ln\\frac{x_n}{x_{n+1}}=\\frac{2\\pi\\zeta}{\\sqrt{1-\\zeta^2}}",
      "Substitute: δ = 0.2π/√0.99 ≈ 0.6315. This is dimensionless. \\delta=\\frac{2\\pi(0.1)}{\\sqrt{0.99}}=0.63148\\approx0.63",
      "The damping ratio 0.1 is less than 1, so the underdamped logarithmic-decrement formula applies. The decrement is dimensionless."
    ]
  },
  {
    "number": 19,
    "topic": "me-design",
    "key": "A",
    "answer": "A — 8 FD/(πd³) + 4 F/(πd²)",
    "page": 15,
    "prompt": "A closely coiled helical compression spring has mean coil diameter \\(D\\), wire diameter \\(d\\), and axial force \\(F\\). The maximum nominal shear stress in the wire is:",
    "type": "MCQ",
    "choices": [
      "\\(\\frac{8FD}{\\pi d^3}+\\frac{4F}{\\pi d^2}\\)",
      "\\(\\frac{8FD}{\\pi d^3}+\\frac{2F}{\\pi d^2}\\)",
      "\\(\\frac{16FD}{\\pi d^3}+\\frac{4F}{\\pi d^2}\\)",
      "\\(\\frac{32FD}{\\pi d^3}+\\frac{4F}{\\pi d^2}\\)"
    ],
    "solution": {
      "given": [],
      "find": "Find the elementary maximum shear expression represented by the answer choices.",
      "principle": "Combine torsional shear caused by the coil moment with direct shear caused by the axial force.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "The axial spring force F produces wire torque T = FD/2. For a circular wire, torsional surface shear is 16 T/(πd³) = 8 FD/(πd³).",
          "equation": "T=\\frac{FD}{2},\\qquad\\tau_t=\\frac{16T}{\\pi d^3}=\\frac{8FD}{\\pi d^3}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "Direct shear adds F/A = 4 F/(πd²).",
          "equation": "\\tau_d=\\frac{F}{A}=\\frac{4F}{\\pi d^2}"
        },
        {
          "title": "Calculate the result",
          "text": "At the location where both contributions add, the nominal maximum is their sum. The options use this elementary result; a separate curvature or Wahl correction is not included.",
          "equation": "\\tau_{\\max}=\\frac{8FD}{\\pi d^3}+\\frac{4F}{\\pi d^2}"
        },
        {
          "title": "Check the interpretation",
          "text": "Both contributions have force/area dimensions. A curvature/Wahl correction would be a further refinement, not one of the given expressions."
        }
      ],
      "check": "Both contributions have force/area dimensions. A curvature/Wahl correction would be a further refinement, not one of the given expressions.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-19",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q19",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(\\frac{8FD}{\\pi d^3}+\\frac{4F}{\\pi d^2}\\)",
        "\\(\\frac{8FD}{\\pi d^3}+\\frac{2F}{\\pi d^2}\\)",
        "\\(\\frac{16FD}{\\pi d^3}+\\frac{4F}{\\pi d^2}\\)",
        "\\(\\frac{32FD}{\\pi d^3}+\\frac{4F}{\\pi d^2}\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The axial spring force F produces wire torque T = FD/2. For a circular wire, torsional surface shear is 16 T/(πd³) = 8 FD/(πd³). T=\\frac{FD}{2},\\qquad\\tau_t=\\frac{16T}{\\pi d^3}=\\frac{8FD}{\\pi d^3}",
      "Direct shear adds F/A = 4 F/(πd²). \\tau_d=\\frac{F}{A}=\\frac{4F}{\\pi d^2}",
      "At the location where both contributions add, the nominal maximum is their sum. The options use this elementary result; a separate curvature or Wahl correction is not included. \\tau_{\\max}=\\frac{8FD}{\\pi d^3}+\\frac{4F}{\\pi d^2}",
      "Both contributions have force/area dimensions. A curvature/Wahl correction would be a further refinement, not one of the given expressions."
    ]
  },
  {
    "number": 20,
    "topic": "me-machines",
    "key": "A",
    "answer": "A — 8.73 N m",
    "page": 16,
    "prompt": "An aeroplane engine rotor has mass moment of inertia 1.0 kg·m² and rotates clockwise, viewed from the front, at 500 RPM. The aeroplane flies at 1200 km/h and makes a level turn of radius 2 km. Find the magnitude of the gyroscopic moment on the structure in N·m.",
    "type": "MCQ",
    "choices": [
      "8.73",
      "17.46",
      "4.37",
      "26.19"
    ],
    "solution": {
      "given": [],
      "find": "Convert both speeds to SI angular rates before calculating the moment magnitude.",
      "principle": "The moment needed to turn angular momentum is the product of rotor inertia, spin rate, and perpendicular precession rate.",
      "steps": [
        {
          "title": "Convert rotor speed",
          "text": "Convert rotor speed: ω = 500×2π/60 = 52.36 rad/s.",
          "equation": "\\omega=500\\frac{2\\pi}{60}=52.3599\\ \\mathrm{rad/s}"
        },
        {
          "title": "Calculate the turn rate",
          "text": "The precession rate for level turning is Ω = v/R = (1200/3.6)/2000 = 1/6 rad/s.",
          "equation": "\\Omega=\\frac{v}{R}=\\frac{1200/3.6}{2000}=\\frac16\\ \\mathrm{rad/s}"
        },
        {
          "title": "Calculate the gyroscopic moment",
          "text": "The spin and precession axes are perpendicular, so C = IωΩ = 1×52.36/6 = 8.73 N m. Spin direction affects the moment direction, but not its magnitude.",
          "equation": "C=I\\omega\\Omega=1(52.3599)\\left(\\frac16\\right)=8.73\\ \\mathrm{N\\,m}"
        },
        {
          "title": "Check the interpretation",
          "text": "The rotor spin direction determines the moment direction. The question asks magnitude, so clockwise versus anticlockwise does not change the positive numerical result."
        }
      ],
      "check": "The rotor spin direction determines the moment direction. The question asks magnitude, so clockwise versus anticlockwise does not change the positive numerical result.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-20",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q20",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "8.73",
        "17.46",
        "4.37",
        "26.19"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Convert rotor speed: ω = 500×2π/60 = 52.36 rad/s. \\omega=500\\frac{2\\pi}{60}=52.3599\\ \\mathrm{rad/s}",
      "The precession rate for level turning is Ω = v/R = (1200/3.6)/2000 = 1/6 rad/s. \\Omega=\\frac{v}{R}=\\frac{1200/3.6}{2000}=\\frac16\\ \\mathrm{rad/s}",
      "The spin and precession axes are perpendicular, so C = IωΩ = 1×52.36/6 = 8.73 N m. Spin direction affects the moment direction, but not its magnitude. C=I\\omega\\Omega=1(52.3599)\\left(\\frac16\\right)=8.73\\ \\mathrm{N\\,m}",
      "The rotor spin direction determines the moment direction. The question asks magnitude, so clockwise versus anticlockwise does not change the positive numerical result."
    ]
  },
  {
    "number": 21,
    "topic": "me-design",
    "key": "A",
    "answer": "A — √2 h l τ_allow",
    "page": 17,
    "prompt": "A rectangular plate is welded to a gusset plate by the two parallel fillet welds shown. Each weld has length \\(l\\), leg size \\(h\\), and allowable shear strength \\(\\tau_{\\mathrm{all}}\\). A tensile force \\(P\\) acts parallel to the weld lengths. Treating the throat as the weakest section, find the critical load.",
    "type": "MCQ",
    "choices": [
      "\\(\\sqrt2hl\\tau_{\\mathrm{all}}\\)",
      "\\(hl\\tau_{\\mathrm{all}}\\)",
      "\\(hl\\tau_{\\mathrm{all}}/\\sqrt2\\)",
      "\\(hl\\tau_{\\mathrm{all}}/2\\)"
    ],
    "solution": {
      "given": [],
      "find": "Convert leg size into throat thickness and find the total permissible load.",
      "principle": "For an equal-leg fillet weld, the effective throat is h/√2. Add the throat areas of the two welds before applying allowable shear stress.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "For an equal-leg fillet, the effective throat thickness is h sin 45° = h/√2.",
          "equation": "t_{\\mathrm{throat}}=h\\sin45^\\circ=\\frac{h}{\\sqrt2}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "Two welds of length l give total throat area 2 l(h/√2) = √2 hl.",
          "equation": "A_{\\mathrm{total}}=2l\\frac{h}{\\sqrt2}=\\sqrt2hl"
        },
        {
          "title": "Calculate the result",
          "text": "Allowable load is throat area × allowable shear strength: P = √2 hlτ_allow. Use throat area rather than the leg-size rectangle.",
          "equation": "P_{\\mathrm{crit}}=A_{\\mathrm{total}}\\tau_{\\mathrm{all}}=\\sqrt2hl\\tau_{\\mathrm{all}}"
        },
        {
          "title": "Check the interpretation",
          "text": "Two welds increase the total resisting throat area by a factor 2. Using the leg size as the throat thickness overestimates capacity."
        }
      ],
      "check": "Two welds increase the total resisting throat area by a factor 2. Using the leg size as the throat thickness overestimates capacity.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-21-diagram-1.svg",
        "alt": "Two parallel fillet welds attaching the plate to the gusset"
      }
    ],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-21",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q21",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(\\sqrt2hl\\tau_{\\mathrm{all}}\\)",
        "\\(hl\\tau_{\\mathrm{all}}\\)",
        "\\(hl\\tau_{\\mathrm{all}}/\\sqrt2\\)",
        "\\(hl\\tau_{\\mathrm{all}}/2\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For an equal-leg fillet, the effective throat thickness is h sin 45° = h/√2. t_{\\mathrm{throat}}=h\\sin45^\\circ=\\frac{h}{\\sqrt2}",
      "Two welds of length l give total throat area 2 l(h/√2) = √2 hl. A_{\\mathrm{total}}=2l\\frac{h}{\\sqrt2}=\\sqrt2hl",
      "Allowable load is throat area × allowable shear strength: P = √2 hlτ_allow. Use throat area rather than the leg-size rectangle. P_{\\mathrm{crit}}=A_{\\mathrm{total}}\\tau_{\\mathrm{all}}=\\sqrt2hl\\tau_{\\mathrm{all}}",
      "Two welds increase the total resisting throat area by a factor 2. Using the leg size as the throat thickness overestimates capacity."
    ]
  },
  {
    "number": 22,
    "topic": "me-machines",
    "key": "A",
    "answer": "A — Non-parallel and non-intersecting shafts",
    "page": 18,
    "prompt": "A worm gearset transmits rotary motion between:",
    "type": "MCQ",
    "choices": [
      "Non-parallel, non-intersecting shafts.",
      "Intersecting shafts.",
      "Parallel shafts.",
      "Non-parallel, intersecting shafts."
    ],
    "solution": {
      "given": [],
      "find": "Identify the shaft-axis geometry associated with worm gearing.",
      "principle": "Classify the axes of the worm and wheel as skew lines.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "A worm and worm wheel have skew axes, commonly arranged at 90 degrees."
        },
        {
          "title": "Apply the stated conditions",
          "text": "Their axes are neither parallel as in spur gearing nor intersecting as in bevel gearing."
        },
        {
          "title": "Calculate the result",
          "text": "Therefore the correct shaft arrangement is non-parallel and non-intersecting."
        },
        {
          "title": "Check the interpretation",
          "text": "Spur gears normally connect parallel axes; bevel gears connect intersecting axes. A worm pair commonly has perpendicular but non-intersecting axes."
        }
      ],
      "check": "Spur gears normally connect parallel axes; bevel gears connect intersecting axes. A worm pair commonly has perpendicular but non-intersecting axes.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-22",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q22",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Non-parallel, non-intersecting shafts.",
        "Intersecting shafts.",
        "Parallel shafts.",
        "Non-parallel, intersecting shafts."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A worm and worm wheel have skew axes, commonly arranged at 90 degrees.",
      "Their axes are neither parallel as in spur gearing nor intersecting as in bevel gearing.",
      "Therefore the correct shaft arrangement is non-parallel and non-intersecting.",
      "Spur gears normally connect parallel axes; bevel gears connect intersecting axes. A worm pair commonly has perpendicular but non-intersecting axes."
    ]
  },
  {
    "number": 23,
    "topic": "me-thermo",
    "key": "A",
    "answer": "A — h₂ = h₃",
    "page": 18,
    "prompt": "An ideal gas starts at state 1 and follows two different processes ending at states 2 and 3 on the same isotherm. If \\(P\\) denotes pressure and \\(h\\) specific enthalpy, which relation is correct?",
    "type": "MCQ",
    "choices": [
      "\\(h_2=h_3\\)",
      "\\(h_2>h_3\\)",
      "\\(P_2h_3=P_3h_2\\)",
      "\\(P_3h_3=P_2h_2\\)"
    ],
    "solution": {
      "given": [],
      "find": "Compare final enthalpies without assuming the two processes or pressures are identical.",
      "principle": "For an ideal gas, enthalpy depends only on temperature, even when specific heat varies with temperature.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "For an ideal gas, specific enthalpy depends only on temperature: dh = cp(T)dT.",
          "equation": "dh=c_p(T)\\,dT"
        },
        {
          "title": "Apply the stated conditions",
          "text": "Final states 2 and 3 are on the same isotherm, so T₂ = T₃.",
          "equation": "T_2=T_3"
        },
        {
          "title": "Calculate the result",
          "text": "Their enthalpies must therefore be equal even if their pressures differ.",
          "equation": "h_2=h_3"
        },
        {
          "title": "Check the interpretation",
          "text": "Equal temperature fixes ideal-gas enthalpy. It does not fix pressure, so pressure-weighted enthalpy equalities are not generally valid."
        }
      ],
      "check": "Equal temperature fixes ideal-gas enthalpy. It does not fix pressure, so pressure-weighted enthalpy equalities are not generally valid.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-23",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q23",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(h_2=h_3\\)",
        "\\(h_2>h_3\\)",
        "\\(P_2h_3=P_3h_2\\)",
        "\\(P_3h_3=P_2h_2\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For an ideal gas, specific enthalpy depends only on temperature: dh = cp(T)dT. dh=c_p(T)\\,dT",
      "Final states 2 and 3 are on the same isotherm, so T₂ = T₃. T_2=T_3",
      "Their enthalpies must therefore be equal even if their pressures differ. h_2=h_3",
      "Equal temperature fixes ideal-gas enthalpy. It does not fix pressure, so pressure-weighted enthalpy equalities are not generally valid."
    ]
  },
  {
    "number": 24,
    "topic": "me-fluids",
    "key": "A",
    "answer": "A — P_outer > P_inner",
    "page": 19,
    "prompt": "Steady incompressible laminar flow passes through a horizontal 90° tube bend. Pressure taps at the inner and outer walls in the horizontal diametric plane readPi andPo. Which statement is correct?",
    "type": "MCQ",
    "choices": [
      "\\(P_o>P_i\\)",
      "\\(P_o<P_i\\)",
      "\\(P_o-P_i\\) is directly proportional to bend radius.",
      "\\(P_i-P_o\\) is inversely proportional to mean flow velocity."
    ],
    "solution": {
      "given": [],
      "find": "Determine which wall has higher pressure and why.",
      "principle": "Curved streamlines require an inward centripetal acceleration supplied by a transverse pressure gradient.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "A particle moving along a curved path needs inward centripetal acceleration V²/R.",
          "equation": "\\frac{dp}{dr}=\\rho\\frac{V^2}{r}>0"
        },
        {
          "title": "Apply the stated conditions",
          "text": "A higher pressure on the outer side creates the required inward net pressure force. The normal pressure gradient is dp/dr = ρV²/r for radius measured outward from the curvature centre.",
          "equation": "P_o>P_i"
        },
        {
          "title": "Calculate the result",
          "text": "Therefore pressure at the outer wall exceeds that at the inner wall. The pressure difference does not increase directly with bend radius at fixed speed and width."
        },
        {
          "title": "Check the interpretation",
          "text": "Higher outer pressure pushes fluid inward. A smaller curvature radius generally needs a stronger pressure gradient at a fixed speed, not a directly proportional increase with radius."
        }
      ],
      "check": "Higher outer pressure pushes fluid inward. A smaller curvature radius generally needs a stronger pressure gradient at a fixed speed, not a directly proportional increase with radius.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-24",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q24",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(P_o>P_i\\)",
        "\\(P_o<P_i\\)",
        "\\(P_o-P_i\\) is directly proportional to bend radius.",
        "\\(P_i-P_o\\) is inversely proportional to mean flow velocity."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "A particle moving along a curved path needs inward centripetal acceleration V²/R. \\frac{dp}{dr}=\\rho\\frac{V^2}{r}>0",
      "A higher pressure on the outer side creates the required inward net pressure force. The normal pressure gradient is dp/dr = ρV²/r for radius measured outward from the curvature centre. P_o>P_i",
      "Therefore pressure at the outer wall exceeds that at the inner wall. The pressure difference does not increase directly with bend radius at fixed speed and width.",
      "Higher outer pressure pushes fluid inward. A smaller curvature radius generally needs a stronger pressure gradient at a fixed speed, not a directly proportional increase with radius."
    ]
  },
  {
    "number": 25,
    "topic": "me-fluids",
    "key": "A",
    "answer": "A — Average velocity increases along the flow",
    "page": 19,
    "prompt": "An ideal gas flows steadily and isothermally through a long, horizontal pipe of uniform cross-section. The pressure gradient produces a finite density change. The flow is pressure-driven and subsonic throughout. What happens to its average velocity along the flow?",
    "type": "MCQ",
    "choices": [
      "It increases.",
      "It decreases.",
      "It remains constant.",
      "It increases in the entrance region, then decreases."
    ],
    "solution": {
      "given": [],
      "find": "Connect falling pressure to density and then to mean velocity.",
      "principle": "Conserve mass flow, not volume flow, when the gas density changes appreciably.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Steady mass conservation in a constant area requires ρVA = constant.",
          "equation": "\\dot m=\\rho VA=\\mathrm{constant}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "For an isothermal ideal gas, ρ = p/(RT). Pressure decreases in the pressure-driven flow, so density decreases.",
          "equation": "\\rho=\\frac{p}{RT},\\qquad T=\\mathrm{constant}"
        },
        {
          "title": "Calculate the result",
          "text": "To keep mass flux constant, V must increase as ρ falls. Treating the gas as incompressible would miss this acceleration.",
          "equation": "V=\\frac{\\dot mRT}{Ap}\\propto\\frac1p"
        },
        {
          "title": "Check the interpretation",
          "text": "The productρVA stays fixed. A constant area does not make velocity constant when the density is changing."
        }
      ],
      "check": "The productρVA stays fixed. A constant area does not make velocity constant when the density is changing.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-25",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q25",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "It increases.",
        "It decreases.",
        "It remains constant.",
        "It increases in the entrance region, then decreases."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Steady mass conservation in a constant area requires ρVA = constant. \\dot m=\\rho VA=\\mathrm{constant}",
      "For an isothermal ideal gas, ρ = p/(RT). Pressure decreases in the pressure-driven flow, so density decreases. \\rho=\\frac{p}{RT},\\qquad T=\\mathrm{constant}",
      "To keep mass flux constant, V must increase as ρ falls. Treating the gas as incompressible would miss this acceleration. V=\\frac{\\dot mRT}{Ap}\\propto\\frac1p",
      "The productρVA stays fixed. A constant area does not make velocity constant when the density is changing."
    ]
  },
  {
    "number": 26,
    "topic": "me-fluids",
    "key": "A",
    "answer": "A — Arbitrary points in rotational flow",
    "page": 20,
    "prompt": "Under the usual inviscid assumptions, Bernoulli’s equation CANNOT generally be applied between:",
    "type": "MCQ",
    "choices": [
      "Any two arbitrary points in a steady, incompressible, rotational flow.",
      "Any two arbitrary points in a steady, incompressible, irrotational flow.",
      "Any two points on one streamline in a steady, incompressible flow.",
      "Any two points on one streamline in a steady, incompressible, rotational flow."
    ],
    "solution": {
      "given": [],
      "find": "Identify when choosing points on different streamlines is invalid.",
      "principle": "Bernoulli’s constant is generally streamline-specific; irrotational flow allows one common constant in a connected region.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "For steady inviscid incompressible flow with conservative body forces, p/ρ + V²/2 + gz is constant along each streamline.",
          "equation": "\\frac p\\rho+\\frac{V^2}{2}+gz=C_{\\mathrm{streamline}}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "In irrotational flow, the same Bernoulli constant applies throughout a connected region."
        },
        {
          "title": "Calculate the result",
          "text": "Rotational flow can have different constants on different streamlines. Thus Bernoulli cannot generally connect arbitrary points on different streamlines of rotational flow. Its usual inviscid assumptions remain necessary."
        },
        {
          "title": "Check the interpretation",
          "text": "Rotational flow does not prevent Bernoulli being used along a streamline. It prevents assuming the same constant for arbitrary different streamlines."
        }
      ],
      "check": "Rotational flow does not prevent Bernoulli being used along a streamline. It prevents assuming the same constant for arbitrary different streamlines.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-26",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q26",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Any two arbitrary points in a steady, incompressible, rotational flow.",
        "Any two arbitrary points in a steady, incompressible, irrotational flow.",
        "Any two points on one streamline in a steady, incompressible flow.",
        "Any two points on one streamline in a steady, incompressible, rotational flow."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For steady inviscid incompressible flow with conservative body forces, p/ρ + V²/2 + gz is constant along each streamline. \\frac p\\rho+\\frac{V^2}{2}+gz=C_{\\mathrm{streamline}}",
      "In irrotational flow, the same Bernoulli constant applies throughout a connected region.",
      "Rotational flow can have different constants on different streamlines. Thus Bernoulli cannot generally connect arbitrary points on different streamlines of rotational flow. Its usual inviscid assumptions remain necessary.",
      "Rotational flow does not prevent Bernoulli being used along a streamline. It prevents assuming the same constant for arbitrary different streamlines."
    ]
  },
  {
    "number": 27,
    "topic": "me-heat",
    "key": "A",
    "answer": "A — T₁ > T₃ > T₂",
    "page": 21,
    "prompt": "A quiescent fluid at bulk temperature \\(T_3\\) lies between two vertical parallel plates. Plate 1 is held at \\(T_1\\), plate 2 at \\(T_2\\). Heat transfer creates the velocity profile shown. Which temperature ordering is correct?",
    "type": "MCQ",
    "choices": [
      "\\(T_1>T_3>T_2\\)",
      "\\(T_1>T_3\\) and \\(T_2>T_3\\)",
      "\\(T_1<T_3<T_2\\)",
      "\\(T_1<T_3\\) and \\(T_2<T_3\\)"
    ],
    "solution": {
      "given": [],
      "find": "Use the velocity directions near the plates to infer whether each plate heats or cools the fluid.",
      "principle": "For ordinary thermal expansion, warmer fluid rises and cooler fluid descends under buoyancy.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "The velocity profile shows fluid rising at the left plate and descending at the right plate."
        },
        {
          "title": "Apply the stated conditions",
          "text": "Fluid warmed above the bulk temperature becomes less dense and rises; fluid cooled below bulk becomes denser and descends."
        },
        {
          "title": "Calculate the result",
          "text": "Therefore plate 1 is hotter than T₃ and plate 2 is colder than T₃: T₁ > T₃ > T₂."
        },
        {
          "title": "Check the interpretation",
          "text": "The upward-moving boundary layer at plate 1 implies heating relative to the bulk. The downward layer at plate 2 implies cooling."
        }
      ],
      "check": "The upward-moving boundary layer at plate 1 implies heating relative to the bulk. The downward layer at plate 2 implies cooling.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-27-diagram-1.svg",
        "alt": "Buoyancy-driven upward flow at plate 1 and downward flow at plate 2"
      }
    ],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-27",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q27",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(T_1>T_3>T_2\\)",
        "\\(T_1>T_3\\) and \\(T_2>T_3\\)",
        "\\(T_1<T_3<T_2\\)",
        "\\(T_1<T_3\\) and \\(T_2<T_3\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The velocity profile shows fluid rising at the left plate and descending at the right plate.",
      "Fluid warmed above the bulk temperature becomes less dense and rises; fluid cooled below bulk becomes denser and descends.",
      "Therefore plate 1 is hotter than T₃ and plate 2 is colder than T₃: T₁ > T₃ > T₂.",
      "The upward-moving boundary layer at plate 1 implies heating relative to the bulk. The downward layer at plate 2 implies cooling."
    ]
  },
  {
    "number": 28,
    "topic": "me-thermo",
    "key": "A",
    "answer": "A — The process is possible",
    "page": 22,
    "prompt": "During isothermal expansion of an ideal gas in a piston–cylinder, the net heat supplied equals the net work done. Which statement is correct?",
    "type": "MCQ",
    "choices": [
      "The process is possible.",
      "It is impossible because it violates the second law.",
      "It is impossible because it violates the first law.",
      "It is possible, but violates the second law."
    ],
    "solution": {
      "given": [],
      "find": "Decide whether equality of heat input and work output during this non-cyclic process is physically possible.",
      "principle": "Ideal-gas internal energy depends on temperature alone. Apply the closed-system first law before considering feasibility.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "For an ideal gas, internal energy is a function of temperature only. An isothermal change has ΔU = 0.",
          "equation": "\\Delta U=mc_v\\Delta T=0"
        },
        {
          "title": "Apply the stated conditions",
          "text": "The closed-system first law ΔU = Q − W then gives Q = W.",
          "equation": "\\Delta U=Q-W"
        },
        {
          "title": "Calculate the result",
          "text": "A reversible isothermal expansion supplied with heat at the gas temperature is a possible example; the equality does not itself violate the second law.",
          "equation": "Q=W"
        },
        {
          "title": "Check the interpretation",
          "text": "The gas returns no requirement to its original state here; it expands. A heat-to-work equality in this individual isothermal process is not a single-reservoir cyclic engine."
        }
      ],
      "check": "The gas returns no requirement to its original state here; it expands. A heat-to-work equality in this individual isothermal process is not a single-reservoir cyclic engine.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-28",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q28",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "The process is possible.",
        "It is impossible because it violates the second law.",
        "It is impossible because it violates the first law.",
        "It is possible, but violates the second law."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For an ideal gas, internal energy is a function of temperature only. An isothermal change has ΔU = 0. \\Delta U=mc_v\\Delta T=0",
      "The closed-system first law ΔU = Q − W then gives Q = W. \\Delta U=Q-W",
      "A reversible isothermal expansion supplied with heat at the gas temperature is a possible example; the equality does not itself violate the second law. Q=W",
      "The gas returns no requirement to its original state here; it expands. A heat-to-work equality in this individual isothermal process is not a single-reservoir cyclic engine."
    ]
  },
  {
    "number": 29,
    "topic": "me-hydraulic",
    "key": "A",
    "answer": "A — 61.26 kPa gauge",
    "page": 23,
    "prompt": "A hydraulic actuator inclined 60° above the horizontal supports a 500 kg mass as shown. Piston diameter is 30 cm, andg=10 m/s². Neglect piston mass. Find the gauge-pressure reading in kPa.",
    "type": "MCQ",
    "choices": [
      "61.26",
      "6.13",
      "35.35",
      "70.71"
    ],
    "solution": {
      "given": [],
      "find": "Find the pressure needed to balance the component of the load along the actuator axis.",
      "principle": "Resolve the gravitational load along the guided piston motion, then divide the required axial force by piston area.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "The required axial piston force is the component of weight along the 60-degree actuator: F = mg sin 60°. The shown support constrains the other component.",
          "equation": "F=mg\\sin60^\\circ=500(10)\\sin60^\\circ=4330.13\\ \\mathrm N"
        },
        {
          "title": "Apply the stated conditions",
          "text": "F = 500×10×0.8660 = 4330.13 N. Piston area A = π(0.30)²/4 = 0.0706858 m².",
          "equation": "A=\\frac{\\pi d^2}{4}=\\frac{\\pi(0.30)^2}{4}=0.0706858\\ \\mathrm{m^2}"
        },
        {
          "title": "Calculate the result",
          "text": "Gauge pressure p = F/A = 61258.8 Pa = 61.26 kPa. Using the whole weight along the actuator would give a different value.",
          "equation": "p_g=\\frac FA=61258.8\\ \\mathrm{Pa}=61.26\\ \\mathrm{kPa}"
        },
        {
          "title": "Check the interpretation",
          "text": "The support guides carry the transverse component of weight. Pressure need only provide the component along the piston axis."
        }
      ],
      "check": "The support guides carry the transverse component of weight. Pressure need only provide the component along the piston axis.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-29-diagram-1.svg",
        "alt": "Hydraulic piston supporting a guided 500 kg load on a 60° axis"
      }
    ],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-29",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q29",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "61.26",
        "6.13",
        "35.35",
        "70.71"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The required axial piston force is the component of weight along the 60-degree actuator: F = mg sin 60°. The shown support constrains the other component. F=mg\\sin60^\\circ=500(10)\\sin60^\\circ=4330.13\\ \\mathrm N",
      "F = 500×10×0.8660 = 4330.13 N. Piston area A = π(0.30)²/4 = 0.0706858 m². A=\\frac{\\pi d^2}{4}=\\frac{\\pi(0.30)^2}{4}=0.0706858\\ \\mathrm{m^2}",
      "Gauge pressure p = F/A = 61258.8 Pa = 61.26 kPa. Using the whole weight along the actuator would give a different value. p_g=\\frac FA=61258.8\\ \\mathrm{Pa}=61.26\\ \\mathrm{kPa}",
      "The support guides carry the transverse component of weight. Pressure need only provide the component along the piston axis."
    ]
  },
  {
    "number": 30,
    "topic": "me-manufacturing",
    "key": "A",
    "answer": "A — P–II, Q–III, R–I",
    "page": 24,
    "prompt": "Match the following casting defects with their descriptions.",
    "type": "MCQ",
    "choices": [
      "P–II, Q–III, R–I",
      "P–II, Q–I, R–III",
      "P–III, Q–I, R–II",
      "P–III, Q–II, R–I"
    ],
    "solution": {
      "given": [],
      "find": "Match each named defect to its defining physical appearance.",
      "principle": "Distinguish floating non-metallic impurities, a sand-related protruding layer, and a shallow surface blow.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Dross refers to light non-metallic impurities that float and can appear at the upper casting surface: P matches II."
        },
        {
          "title": "Apply the stated conditions",
          "text": "A scab is a protruding rough metal layer associated with a thin sand layer: Q matches III."
        },
        {
          "title": "Calculate the result",
          "text": "A scar is the shallow blow on a flat surface described in I: R matches I. The combined matching is option A."
        },
        {
          "title": "Check the interpretation",
          "text": "Use the specific defect definitions rather than treating every surface discontinuity as a gas blow."
        }
      ],
      "check": "Use the specific defect definitions rather than treating every surface discontinuity as a gas blow.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [
      {
        "headers": [
          "Defect label",
          "Defect",
          "Description label",
          "Description"
        ],
        "rows": [
          [
            "P",
            "Dross",
            "I",
            "Shallow blow on a flat casting surface"
          ],
          [
            "Q",
            "Scab",
            "II",
            "Lighter impurities appearing on the upper casting surface"
          ],
          [
            "R",
            "Scar",
            "III",
            "Rough thin metal layer protruding above the surface over a thin sand layer"
          ]
        ]
      }
    ],
    "places": 2,
    "unit": "",
    "id": "me-g26-30",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q30",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "P–II, Q–III, R–I",
        "P–II, Q–I, R–III",
        "P–III, Q–I, R–II",
        "P–III, Q–II, R–I"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Dross refers to light non-metallic impurities that float and can appear at the upper casting surface: P matches II.",
      "A scab is a protruding rough metal layer associated with a thin sand layer: Q matches III.",
      "A scar is the shallow blow on a flat surface described in I: R matches I. The combined matching is option A.",
      "Use the specific defect definitions rather than treating every surface discontinuity as a gas blow."
    ]
  },
  {
    "number": 31,
    "topic": "me-manufacturing",
    "key": "A",
    "answer": "A — Staircase effect",
    "page": 25,
    "prompt": "Which is NOT an error associated with an STL file in additive manufacturing?",
    "type": "MCQ",
    "choices": [
      "Staircase effect",
      "Missing facet",
      "Non-manifold topology",
      "Degenerate facets"
    ],
    "solution": {
      "given": [],
      "find": "Identify the fabrication effect that can occur even when the STL mesh is valid.",
      "principle": "Separate defects in the triangular surface mesh from artifacts introduced by layer-based manufacture.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "STL represents a surface using triangular facets. Missing facets, non-manifold edges and zero-area or degenerate facets are defects of that mesh representation."
        },
        {
          "title": "Apply the stated conditions",
          "text": "The staircase effect arises when a curved or inclined surface is approximated by finite-thickness printed layers."
        },
        {
          "title": "Calculate the result",
          "text": "A valid STL can still produce staircase texture during layer-based fabrication, so this is not itself an STL file error."
        },
        {
          "title": "Check the interpretation",
          "text": "A watertight, manifold, non-degenerate mesh may still print with visible layer steps. Reducing layer height addresses that discretization artifact."
        }
      ],
      "check": "A watertight, manifold, non-degenerate mesh may still print with visible layer steps. Reducing layer height addresses that discretization artifact.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-31",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q31",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Staircase effect",
        "Missing facet",
        "Non-manifold topology",
        "Degenerate facets"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "STL represents a surface using triangular facets. Missing facets, non-manifold edges and zero-area or degenerate facets are defects of that mesh representation.",
      "The staircase effect arises when a curved or inclined surface is approximated by finite-thickness printed layers.",
      "A valid STL can still produce staircase texture during layer-based fabrication, so this is not itself an STL file error.",
      "A watertight, manifold, non-degenerate mesh may still print with visible layer steps. Reducing layer height addresses that discretization artifact."
    ]
  },
  {
    "number": 32,
    "topic": "me-manufacturing",
    "key": "A",
    "answer": "A — 200 mm",
    "page": 26,
    "prompt": "A workpiece is held in a fixture and machined by the plain slab milling cutter shown. Which fixture heightH, in mm, is the most suitable?",
    "type": "MCQ",
    "choices": [
      "200",
      "210",
      "150",
      "70"
    ],
    "solution": {
      "given": [],
      "find": "Choose the highest safe support position below the 205 mm machined surface.",
      "principle": "Support the workpiece close to the cut while keeping the fixture clear of the cutter path.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Read the figure: the machined upper surface is 205 mm above the fixture base."
        },
        {
          "title": "Apply the stated conditions",
          "text": "The fixture should support the workpiece as high as practical while staying below the cutter path and allowing clearance."
        },
        {
          "title": "Calculate the result",
          "text": "A 210 mm fixture would interfere. Of the safe options, 200 mm provides the closest support below 205 mm; 150 and 70 mm leave more unsupported workpiece."
        },
        {
          "title": "Check the interpretation",
          "text": "A 210 mm fixture interferes with machining. A 200 mm fixture leaves 5 mm clearance and supports more of the workpiece than the 150 or 70 mm choices."
        }
      ],
      "check": "A 210 mm fixture interferes with machining. A 200 mm fixture leaves 5 mm clearance and supports more of the workpiece than the 150 or 70 mm choices.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-32-diagram-1.svg",
        "alt": "Slab-milling fixture,205 mm workpiece height, feed direction and cutter clearance"
      }
    ],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-32",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q32",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "200",
        "210",
        "150",
        "70"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Read the figure: the machined upper surface is 205 mm above the fixture base.",
      "The fixture should support the workpiece as high as practical while staying below the cutter path and allowing clearance.",
      "A 210 mm fixture would interfere. Of the safe options, 200 mm provides the closest support below 205 mm; 150 and 70 mm leave more unsupported workpiece.",
      "A 210 mm fixture interferes with machining. A 200 mm fixture leaves 5 mm clearance and supports more of the workpiece than the 150 or 70 mm choices."
    ]
  },
  {
    "number": 33,
    "topic": "me-manufacturing",
    "key": "A",
    "answer": "A — 4.57 µm",
    "page": 27,
    "prompt": "A contact stylus profilometer gives the surface trace shown. Heights of peaks and valleys above reference lineAA are inμm; AA is parallel to the general lay. Find the ten-point height average inμm.",
    "type": "MCQ",
    "choices": [
      "4.57",
      "5.99",
      "3.09",
      "2.90"
    ],
    "solution": {
      "given": [],
      "find": "Select the appropriate ten extrema and compute their average peak-to-valley separation.",
      "principle": "Average the five highest peak ordinates and subtract the average of the five lowest valley ordinates. A parallel reference offset cancels.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "From the supplied profile, the five highest peaks relative to AA are 8.3, 6.9, 6.7, 6.3 and 6.2 µm. Their sum is 34.4 µm.",
          "equation": "\\sum y_{\\mathrm{peaks}}=8.3+6.9+6.7+6.3+6.2=34.4\\ \\mu\\mathrm m"
        },
        {
          "title": "Apply the stated conditions",
          "text": "The five lowest valleys have ordinates 1.92, 1.97, 2.01, 2.81 and 2.82 µm above AA, summing to 11.53 µm.",
          "equation": "\\sum y_{\\mathrm{valleys}}=1.92+1.97+2.01+2.81+2.82=11.53\\ \\mu\\mathrm m"
        },
        {
          "title": "Calculate the result",
          "text": "The difference of the mean peak and mean valley ordinates is (34.4−11.53)/5 = 4.574 µm, or 4.57 µm. The reference line need not be the mean line because it cancels in the difference.",
          "equation": "R_z=\\frac{34.4-11.53}{5}=4.574\\ \\mu\\mathrm m"
        },
        {
          "title": "Check the interpretation",
          "text": "The datumAA need not coincide with the mean line because the same reference offset appears in both averages and subtracts out."
        }
      ],
      "check": "The datumAA need not coincide with the mean line because the same reference offset appears in both averages and subtracts out.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-33-diagram-1.svg",
        "alt": "Surface profile with all peak and valley ordinates measured aboveAA"
      }
    ],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-33",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q33",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "4.57",
        "5.99",
        "3.09",
        "2.90"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "From the supplied profile, the five highest peaks relative to AA are 8.3, 6.9, 6.7, 6.3 and 6.2 µm. Their sum is 34.4 µm. \\sum y_{\\mathrm{peaks}}=8.3+6.9+6.7+6.3+6.2=34.4\\ \\mu\\mathrm m",
      "The five lowest valleys have ordinates 1.92, 1.97, 2.01, 2.81 and 2.82 µm above AA, summing to 11.53 µm. \\sum y_{\\mathrm{valleys}}=1.92+1.97+2.01+2.81+2.82=11.53\\ \\mu\\mathrm m",
      "The difference of the mean peak and mean valley ordinates is (34.4−11.53)/5 = 4.574 µm, or 4.57 µm. The reference line need not be the mean line because it cancels in the difference. R_z=\\frac{34.4-11.53}{5}=4.574\\ \\mu\\mathrm m",
      "The datumAA need not coincide with the mean line because the same reference offset appears in both averages and subtracts out."
    ]
  },
  {
    "number": 34,
    "topic": "me-design",
    "key": "102:105",
    "answer": "103.9 MPa",
    "page": 28,
    "prompt": "A steel plate with yield strength 550 MPa has biaxial normal stresses \\(\\sigma_x=\\sigma\\), \\(\\sigma_y=-2\\sigma\\), and zero in-plane shear. Use distortion-energy theory and a factor of safety 2. Find the permissible value of \\(\\sigma\\) in MPa, rounded to one decimal place.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Convert the biaxial stress state into one equivalent stress, then find the allowable applied parameter.",
      "principle": "Von Mises theory compares the equivalent distortional stress with yield strength divided by the factor of safety.",
      "steps": [
        {
          "title": "Write the equivalent stress",
          "text": "For plane stress without shear, σ_VM = √(σx² + σy² − σxσy).",
          "equation": "\\sigma_{\\mathrm{VM}}=\\sqrt{\\sigma_x^2+\\sigma_y^2-\\sigma_x\\sigma_y}"
        },
        {
          "title": "Substitute the stress state",
          "text": "With σx = σ and σy = −2σ, σ_VM = √7 |σ|. The allowable equivalent stress is Sy/FOS = 550/2 = 275 MPa.",
          "equation": "\\sigma_{\\mathrm{VM}}=\\sqrt{\\sigma^2+4\\sigma^2+2\\sigma^2}=\\sqrt7\\,|\\sigma|"
        },
        {
          "title": "Apply the factor of safety",
          "text": "Thus |σ| = 275/√7 = 103.94 MPa, rounded to 103.9 MPa. Official accepted interval: 102.0–105.0 MPa.",
          "equation": "|\\sigma|\\le\\frac{S_y}{n\\sqrt7}=\\frac{550}{2\\sqrt7}=103.94\\ \\mathrm{MPa}"
        },
        {
          "title": "Check the interpretation",
          "text": "The two principal stresses have opposite signs, increasing their separation. This is why the factor is√7 rather than√3 or√5."
        }
      ],
      "check": "The two principal stresses have opposite signs, increasing their separation. This is why the factor is√7 rather than√3 or√5.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 1,
    "unit": "MPa",
    "id": "me-g26-34",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q34",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "MPa",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "For plane stress without shear, σ_VM = √(σx² + σy² − σxσy). \\sigma_{\\mathrm{VM}}=\\sqrt{\\sigma_x^2+\\sigma_y^2-\\sigma_x\\sigma_y}",
      "With σx = σ and σy = −2σ, σ_VM = √7 |σ|. The allowable equivalent stress is Sy/FOS = 550/2 = 275 MPa. \\sigma_{\\mathrm{VM}}=\\sqrt{\\sigma^2+4\\sigma^2+2\\sigma^2}=\\sqrt7\\,|\\sigma|",
      "Thus |σ| = 275/√7 = 103.94 MPa, rounded to 103.9 MPa. Official accepted interval: 102.0–105.0 MPa. |\\sigma|\\le\\frac{S_y}{n\\sqrt7}=\\frac{550}{2\\sqrt7}=103.94\\ \\mathrm{MPa}",
      "The two principal stresses have opposite signs, increasing their separation. This is why the factor is√7 rather than√3 or√5."
    ]
  },
  {
    "number": 35,
    "topic": "me-heat",
    "key": "24.50:26.00",
    "answer": "25.39 s (lumped model)",
    "page": 28,
    "prompt": "A sphere of radius 5 mm is initially at 400°C. It is suddenly immersed in well-stirred water at 20°C withh=500 W/(m²·K). Its density is 3000 kg/m³, conductivity 10 W/(m·K), and specific heat 1000 J/(kg·K). Neglect radiation. Find the time for the sphere centre to reach 50°C in seconds, rounded to two decimals.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Estimate cooling time by comparing the remaining temperature difference with its initial value.",
      "principle": "Check the Biot number using characteristic lengthV/A before applying the lumped heat-capacity model.",
      "steps": [
        {
          "title": "Check the lumped-model assumption",
          "text": "Use characteristic length V/A = r/3 = 0.005/3 m. Bi = h(V/A)/k = 0.0833, supporting the lumped approximation used by the answer range.",
          "equation": "L_c=\\frac VA=\\frac r3,\\qquad\\mathrm{Bi}=\\frac{hL_c}{k}=0.0833<0.1"
        },
        {
          "title": "Find the thermal time constant",
          "text": "The time constant is ρcV/(hA) = ρcr/(3 h) = 10 s. Temperature ratio is (50−20)/(400−20) = 30/380.",
          "equation": "\\tau=\\frac{\\rho cV}{hA}=\\frac{\\rho cr}{3h}=10\\ \\mathrm s"
        },
        {
          "title": "Calculate the cooling time",
          "text": "Use θ/θ_initial = exp(−t/τ): t = 10 ln(380/30) = 25.39 s. The model approximates the centre by the uniform-body temperature; official accepted interval is 24.50–26.00 s.",
          "equation": "t=\\tau\\ln\\frac{T_i-T_\\infty}{T-T_\\infty}=10\\ln\\frac{380}{30}=25.39\\ \\mathrm s"
        },
        {
          "title": "Check the interpretation",
          "text": "The lumped result is an approximation to centre temperature. Bi based on V/A is 0.0833, below the usual 0.1 criterion, and the answer lies in the official accepted range 24.50–26.00 s."
        }
      ],
      "check": "The lumped result is an approximation to centre temperature. Bi based on V/A is 0.0833, below the usual 0.1 criterion, and the answer lies in the official accepted range 24.50–26.00 s.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "s",
    "sourceNote": "The worked result uses the lumped-capacitance approximation supported by Bi=0.0833 based on V/A; it is not claimed to be an exact transient centre-temperature solution.",
    "id": "me-g26-35",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q35",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "s",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Use characteristic length V/A = r/3 = 0.005/3 m. Bi = h(V/A)/k = 0.0833, supporting the lumped approximation used by the answer range. L_c=\\frac VA=\\frac r3,\\qquad\\mathrm{Bi}=\\frac{hL_c}{k}=0.0833<0.1",
      "The time constant is ρcV/(hA) = ρcr/(3 h) = 10 s. Temperature ratio is (50−20)/(400−20) = 30/380. \\tau=\\frac{\\rho cV}{hA}=\\frac{\\rho cr}{3h}=10\\ \\mathrm s",
      "Use θ/θ_initial = exp(−t/τ): t = 10 ln(380/30) = 25.39 s. The model approximates the centre by the uniform-body temperature; official accepted interval is 24.50–26.00 s. t=\\tau\\ln\\frac{T_i-T_\\infty}{T-T_\\infty}=10\\ln\\frac{380}{30}=25.39\\ \\mathrm s",
      "The lumped result is an approximation to centre temperature. Bi based on V/A is 0.0833, below the usual 0.1 criterion, and the answer lies in the official accepted range 24.50–26.00 s."
    ]
  },
  {
    "number": 36,
    "topic": "me-math",
    "key": "A",
    "answer": "A — Locally analytic away from z = 0, with a branch choice",
    "page": 29,
    "prompt": "Let \\(w=\\log_e z=\\log_e(x+iy)\\), where \\(i=\\sqrt{-1}\\). Which statement is correct?",
    "type": "MCQ",
    "choices": [
      "\\(w\\) is analytic everywhere except at \\(z=0\\).",
      "\\(w\\) is non-analytic everywhere.",
      "The conjugate functions are \\(\\ln(x^2+y^2)\\) and \\(\\ln(x^2-y^2)\\).",
      "The conjugate functions are \\(\\tan^{-1}(x/y)\\) and \\(\\tan^{-1}(y/x)\\)."
    ],
    "solution": {
      "given": [],
      "find": "Select the intended official option while stating the branch restriction precisely.",
      "principle": "Write the complex logarithm in modulus–argument form and distinguish local analyticity from the global branch issue.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Write log z = ln|z| + i arg z. On a domain that avoids zero and permits a continuous argument, its derivative is 1/z.",
          "equation": "\\log z=\\ln|z|+i\\arg z"
        },
        {
          "title": "Apply the stated conditions",
          "text": "The real and imaginary parts are u = ½ln(x²+y²) and v = arg(x+iy), satisfying the Cauchy–Riemann equations locally away from zero.",
          "equation": "u=\\frac12\\ln(x^2+y^2),\\qquad v=\\arg(x+iy)"
        },
        {
          "title": "Calculate the result",
          "text": "The official answer is A. Strictly, no single-valued logarithm is analytic on the entire punctured plane: a branch cut is needed. Interpret the option as local analyticity of a chosen branch, with zero the singular point.",
          "equation": "\\frac{dw}{dz}=\\frac1z\\quad\\text{on a valid branch domain}"
        },
        {
          "title": "Check the interpretation",
          "text": "On a chosen branch, differentiation gives 1/z away from zero. However, a single-valued logarithm cannot be holomorphic over the entire punctured plane; a branch domain is required."
        }
      ],
      "check": "On a chosen branch, differentiation gives 1/z away from zero. However, a single-valued logarithm cannot be holomorphic over the entire punctured plane; a branch domain is required.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "sourceNote": "Official answer:A. Its wording suppresses a necessary branch qualification: a branch of log z is locally analytic away from zero on its branch domain, but no single-valued logarithm is holomorphic on the entire punctured plane.",
    "id": "me-g26-36",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q36",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(w\\) is analytic everywhere except at \\(z=0\\).",
        "\\(w\\) is non-analytic everywhere.",
        "The conjugate functions are \\(\\ln(x^2+y^2)\\) and \\(\\ln(x^2-y^2)\\).",
        "The conjugate functions are \\(\\tan^{-1}(x/y)\\) and \\(\\tan^{-1}(y/x)\\)."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Write log z = ln|z| + i arg z. On a domain that avoids zero and permits a continuous argument, its derivative is 1/z. \\log z=\\ln|z|+i\\arg z",
      "The real and imaginary parts are u = ½ln(x²+y²) and v = arg(x+iy), satisfying the Cauchy–Riemann equations locally away from zero. u=\\frac12\\ln(x^2+y^2),\\qquad v=\\arg(x+iy)",
      "The official answer is A. Strictly, no single-valued logarithm is analytic on the entire punctured plane: a branch cut is needed. Interpret the option as local analyticity of a chosen branch, with zero the singular point. \\frac{dw}{dz}=\\frac1z\\quad\\text{on a valid branch domain}",
      "On a chosen branch, differentiation gives 1/z away from zero. However, a single-valued logarithm cannot be holomorphic over the entire punctured plane; a branch domain is required."
    ]
  },
  {
    "number": 37,
    "topic": "me-math",
    "key": "A",
    "answer": "A — y = 10 exp(−2 x−t)",
    "page": 29,
    "prompt": "Solve \\[\\frac{\\partial y}{\\partial x}=3\\frac{\\partial y}{\\partial t}+y\\] subject to \\(y(x,0)=10e^{-2x}\\).",
    "type": "MCQ",
    "choices": [
      "\\(y=10e^{-2x-t}\\)",
      "\\(y=10e^{-2x+t}\\)",
      "\\(y=10e^{-2x-2t}\\)",
      "\\(y=10e^{-2x+2t}\\)"
    ],
    "solution": {
      "given": [],
      "find": "Find the time-dependent exponential factor and verify both the PDE and initial condition.",
      "principle": "The initial condition suggests an exponential in x; an exponential time factor reduces the PDE to one algebraic coefficient equation.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Try y = 10 exp(−2 x + at) to satisfy y(x,0)=10 exp(−2 x).",
          "equation": "y=10e^{-2x+at}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "Then y_x = −2 y and y_t = ay. Substitute into y_x = 3 y_t + y: −2 = 3 a + 1.",
          "equation": "-2y=3ay+y\\quad\\Rightarrow\\quad a=-1"
        },
        {
          "title": "Calculate the result",
          "text": "This gives a = −1 and the stated solution. Direct differentiation verifies the PDE and initial condition.",
          "equation": "y(x,t)=10e^{-2x-t}"
        },
        {
          "title": "Check the interpretation",
          "text": "Direct substitution givesy_x=−2 y and 3 y_t+y=−3 y+y=−2 y. Att=0 the solution also reduces to the prescribed initial profile."
        }
      ],
      "check": "Direct substitution givesy_x=−2 y and 3 y_t+y=−3 y+y=−2 y. Att=0 the solution also reduces to the prescribed initial profile.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-37",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q37",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(y=10e^{-2x-t}\\)",
        "\\(y=10e^{-2x+t}\\)",
        "\\(y=10e^{-2x-2t}\\)",
        "\\(y=10e^{-2x+2t}\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Try y = 10 exp(−2 x + at) to satisfy y(x,0)=10 exp(−2 x). y=10e^{-2x+at}",
      "Then y_x = −2 y and y_t = ay. Substitute into y_x = 3 y_t + y: −2 = 3 a + 1. -2y=3ay+y\\quad\\Rightarrow\\quad a=-1",
      "This gives a = −1 and the stated solution. Direct differentiation verifies the PDE and initial condition. y(x,t)=10e^{-2x-t}",
      "Direct substitution givesy_x=−2 y and 3 y_t+y=−3 y+y=−2 y. Att=0 the solution also reduces to the prescribed initial profile."
    ]
  },
  {
    "number": 38,
    "topic": "me-math",
    "key": "A",
    "answer": "A — 16 s/[(s²+4)(s²+36)]",
    "page": 30,
    "prompt": "For \\(t>0\\), find the Laplace transform of \\(f(t)=\\sin2t\\sin4t\\), using \\[\\mathcal L\\{f(t)\\}=\\int_0^\\infty e^{-st}f(t)\\,dt.\\]",
    "type": "MCQ",
    "choices": [
      "\\(\\frac{16s}{(s^2+4)(s^2+36)}\\)",
      "\\(\\frac{32s}{(s^2+4)(s^2+36)}\\)",
      "\\(\\frac{16}{(s^2+4)(s^2+36)}\\)",
      "\\(\\frac{32}{(s^2+4)(s^2+36)}\\)"
    ],
    "solution": {
      "given": [],
      "find": "Replace the product by a difference of cosines before applying standard transform pairs.",
      "principle": "Use the trigonometric product-to-sum identity, then linearity of the Laplace transform.",
      "steps": [
        {
          "title": "Remove the trigonometric product",
          "text": "Use sin 2 t sin 4 t = ½[cos 2 t − cos 6 t].",
          "equation": "\\sin2t\\sin4t=\\frac12(\\cos2t-\\cos6t)"
        },
        {
          "title": "Transform each cosine",
          "text": "For Re(s)>0, transform each cosine: L = ½[s/(s²+4) − s/(s²+36)].",
          "equation": "\\mathcal L\\{f\\}=\\frac12\\left(\\frac{s}{s^2+4}-\\frac{s}{s^2+36}\\right)"
        },
        {
          "title": "Combine the fractions",
          "text": "Combine the fractions: ½s[(s²+36)−(s²+4)]/[(s²+4)(s²+36)] = 16 s/[(s²+4)(s²+36)].",
          "equation": "\\mathcal L\\{f\\}=\\frac{16s}{(s^2+4)(s^2+36)}"
        },
        {
          "title": "Check the interpretation",
          "text": "For large s, the transform behaves as 16/s³. Near t=0, sin 2 t sin 4 t≈8 t², whose transform is 16/s³; the asymptotic check agrees."
        }
      ],
      "check": "For large s, the transform behaves as 16/s³. Near t=0, sin 2 t sin 4 t≈8 t², whose transform is 16/s³; the asymptotic check agrees.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-38",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q38",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(\\frac{16s}{(s^2+4)(s^2+36)}\\)",
        "\\(\\frac{32s}{(s^2+4)(s^2+36)}\\)",
        "\\(\\frac{16}{(s^2+4)(s^2+36)}\\)",
        "\\(\\frac{32}{(s^2+4)(s^2+36)}\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Use sin 2 t sin 4 t = ½[cos 2 t − cos 6 t]. \\sin2t\\sin4t=\\frac12(\\cos2t-\\cos6t)",
      "For Re(s)>0, transform each cosine: L = ½[s/(s²+4) − s/(s²+36)]. \\mathcal L\\{f\\}=\\frac12\\left(\\frac{s}{s^2+4}-\\frac{s}{s^2+36}\\right)",
      "Combine the fractions: ½s[(s²+36)−(s²+4)]/[(s²+4)(s²+36)] = 16 s/[(s²+4)(s²+36)]. \\mathcal L\\{f\\}=\\frac{16s}{(s^2+4)(s^2+36)}",
      "For large s, the transform behaves as 16/s³. Near t=0, sin 2 t sin 4 t≈8 t², whose transform is 16/s³; the asymptotic check agrees."
    ]
  },
  {
    "number": 39,
    "topic": "me-math",
    "key": "A",
    "answer": "A — 79/120",
    "page": 31,
    "prompt": "A 10-member student council contains 2 engineering students,3 science students, and 5 arts students. Three students are selected uniformly at random. Find the probability that exactly two come from one school and the third comes from a different school.",
    "type": "MCQ",
    "choices": [
      "\\(79/120\\)",
      "\\(2/120\\)",
      "\\(89/120\\)",
      "\\(69/120\\)"
    ],
    "solution": {
      "given": [],
      "find": "Count selections with a unique same-school pair, excluding triples and all-different-school selections.",
      "principle": "Count unordered three-person selections and partition the favourable cases by the school supplying the pair.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "There are C(10,3)=120 equally likely three-student selections.",
          "equation": "N=\\binom{10}{3}=120"
        },
        {
          "title": "Apply the stated conditions",
          "text": "Choose the paired school, then the student from outside it: engineering pair contributes C(2,2)×8=8; science contributes C(3,2)×7=21; arts contributes C(5,2)×5=50.",
          "equation": "N_f=\\binom22(8)+\\binom32(7)+\\binom52(5)=8+21+50=79"
        },
        {
          "title": "Calculate the result",
          "text": "The cases are disjoint because a selection with exactly two from one school has a unique paired school. Total favourable selections = 8+21+50=79, giving 79/120.",
          "equation": "P=\\frac{79}{120}"
        },
        {
          "title": "Check the interpretation",
          "text": "As an independent check, exclude 11 same-school triples and 30 all-different-school choices from 120:120−11−30=79."
        }
      ],
      "check": "As an independent check, exclude 11 same-school triples and 30 all-different-school choices from 120:120−11−30=79.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-39",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q39",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(79/120\\)",
        "\\(2/120\\)",
        "\\(89/120\\)",
        "\\(69/120\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "There are C(10,3)=120 equally likely three-student selections. N=\\binom{10}{3}=120",
      "Choose the paired school, then the student from outside it: engineering pair contributes C(2,2)×8=8; science contributes C(3,2)×7=21; arts contributes C(5,2)×5=50. N_f=\\binom22(8)+\\binom32(7)+\\binom52(5)=8+21+50=79",
      "The cases are disjoint because a selection with exactly two from one school has a unique paired school. Total favourable selections = 8+21+50=79, giving 79/120. P=\\frac{79}{120}",
      "As an independent check, exclude 11 same-school triples and 30 all-different-school choices from 120:120−11−30=79."
    ]
  },
  {
    "number": 40,
    "topic": "me-strength",
    "key": "A",
    "answer": "A",
    "page": 32,
    "prompt": "A massless cantilever of length \\(L\\) has a downward point load \\(P\\) at midspan and an end couple \\(M=PL/2\\), directed as shown. Which pair correctly represents its shear-force diagram and bending-moment diagram?",
    "type": "MCQ",
    "choices": [
      "Diagram A",
      "Diagram B",
      "Diagram C",
      "Diagram D"
    ],
    "solution": {
      "given": [],
      "find": "Build the shear and moment diagrams from the free-end loads, including the applied couple.",
      "principle": "A point force jumps shear; a point couple jumps moment. Between loads, moment slope equals shear under a consistent sign convention.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Start from the free end. Between the applied midpoint force and the free end, no transverse force acts, so shear is zero; the applied end couple keeps the bending moment constant at PL/2.",
          "equation": "V(x)=0\\quad\\text{on the unloaded outer half}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "At the midpoint force P, shear changes by P. On the fixed-end half, the moment varies linearly because shear is constant.",
          "equation": "|M|=\\frac{PL}{2}\\quad\\text{on the outer half}"
        },
        {
          "title": "Calculate the result",
          "text": "The end couple and point load have opposing moment contributions at the wall: P(L/2) − PL/2 = 0. Hence the BMD rises from zero at the wall to PL/2 at midspan and stays flat thereafter, matching A under the shown sign convention.",
          "equation": "M_{\\mathrm{wall}}=P\\frac L2-\\frac{PL}{2}=0"
        },
        {
          "title": "Check the interpretation",
          "text": "The fixed-end moment is zero because the two external moment contributions cancel. The shear is zero on the unloaded outer half, while the end couple maintains a constant bending moment there."
        }
      ],
      "check": "The fixed-end moment is zero because the two external moment contributions cancel. The shear is zero on the unloaded outer half, while the end couple maintains a constant bending moment there.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-40-diagram-1.svg",
        "alt": "Cantilever with midpoint forceP and opposing end couplePL/2"
      }
    ],
    "tables": [],
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g26-40-choice-1.svg",
        "alt": "A: shear and bending-moment diagrams"
      },
      {
        "src": "./native-figures/me-g26-40-choice-2.svg",
        "alt": "B: shear and bending-moment diagrams"
      },
      {
        "src": "./native-figures/me-g26-40-choice-3.svg",
        "alt": "C: shear and bending-moment diagrams"
      },
      {
        "src": "./native-figures/me-g26-40-choice-4.svg",
        "alt": "D: shear and bending-moment diagrams"
      }
    ],
    "places": 2,
    "unit": "",
    "id": "me-g26-40",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q40",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Diagram A",
        "Diagram B",
        "Diagram C",
        "Diagram D"
      ]
    },
    "steps": [
      "Start from the free end. Between the applied midpoint force and the free end, no transverse force acts, so shear is zero; the applied end couple keeps the bending moment constant at PL/2. V(x)=0\\quad\\text{on the unloaded outer half}",
      "At the midpoint force P, shear changes by P. On the fixed-end half, the moment varies linearly because shear is constant. |M|=\\frac{PL}{2}\\quad\\text{on the outer half}",
      "The end couple and point load have opposing moment contributions at the wall: P(L/2) − PL/2 = 0. Hence the BMD rises from zero at the wall to PL/2 at midspan and stays flat thereafter, matching A under the shown sign convention. M_{\\mathrm{wall}}=P\\frac L2-\\frac{PL}{2}=0",
      "The fixed-end moment is zero because the two external moment contributions cancel. The shear is zero on the unloaded outer half, while the end couple maintains a constant bending moment there."
    ]
  },
  {
    "number": 41,
    "topic": "me-mechanics",
    "key": "A",
    "answer": "A — 5 kN",
    "page": 33,
    "prompt": "Two massless structural members are joined by an internal hinge and loaded as shown. A and B are roller supports, and C is a pin support. Find the magnitude of the vertical reaction at C in kN.",
    "type": "MCQ",
    "choices": [
      "5",
      "10",
      "20",
      "15"
    ],
    "solution": {
      "given": [],
      "find": "Find the hinge load from the left member, then use equilibrium of the right member to obtainC’s vertical reaction.",
      "principle": "An internal hinge carries forces but no bending moment. Analyse one member first, then apply its equal-and-opposite hinge force to the other.",
      "steps": [
        {
          "title": "Find the internal hinge force",
          "text": "Isolate the left member. Its 10 kN load is midway between A and the internal hinge, each 0.5 m away. Moment equilibrium about A gives a 5 kN upward hinge force on the left member.",
          "equation": "H(1.0)=10(0.5)\\quad\\Rightarrow\\quad H=5\\ \\mathrm{kN}"
        },
        {
          "title": "Balance right-member vertical forces",
          "text": "The right member therefore receives a 5 kN downward hinge force. Relative to the hinge, B is at 0.2 m, the 25 kN load at 0.4 m and C at 1.0 m.",
          "equation": "R_B+R_C=25+5=30\\ \\mathrm{kN}"
        },
        {
          "title": "Take moments about the hinge",
          "text": "On the right member, RB+RC=30 kN. Taking moments about the hinge gives 0.2 RB+RC=25×0.4=10.",
          "equation": "0.2R_B+R_C=25(0.4)=10"
        },
        {
          "title": "Solve for the support reaction",
          "text": "Substitute RB=30−RC: 6+0.8 RC=10, so RC=5 kN.",
          "equation": "0.2(30-R_C)+R_C=10\\quad\\Rightarrow\\quad R_C=5\\ \\mathrm{kN}"
        }
      ],
      "check": "The reactions areRA=5 kN,RB=25 kN,RC=5 kN; together they balance the total 35 kN downward load.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-41-diagram-1.svg",
        "alt": "Hinged members with 10 kN and 25 kN loads and all support distances"
      }
    ],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-41",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q41",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "5",
        "10",
        "20",
        "15"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Isolate the left member. Its 10 kN load is midway between A and the internal hinge, each 0.5 m away. Moment equilibrium about A gives a 5 kN upward hinge force on the left member. H(1.0)=10(0.5)\\quad\\Rightarrow\\quad H=5\\ \\mathrm{kN}",
      "The right member therefore receives a 5 kN downward hinge force. Relative to the hinge, B is at 0.2 m, the 25 kN load at 0.4 m and C at 1.0 m. R_B+R_C=25+5=30\\ \\mathrm{kN}",
      "On the right member, RB+RC=30 kN. Taking moments about the hinge gives 0.2 RB+RC=25×0.4=10. 0.2R_B+R_C=25(0.4)=10",
      "Substitute RB=30−RC: 6+0.8 RC=10, so RC=5 kN. 0.2(30-R_C)+R_C=10\\quad\\Rightarrow\\quad R_C=5\\ \\mathrm{kN}"
    ]
  },
  {
    "number": 42,
    "topic": "me-vibrations",
    "key": "A",
    "answer": "A — 10 rad/s",
    "page": 34,
    "prompt": "A 5 kg mass is attached to the tip of the massless overhanging beam shown. The pin and roller supports are 1 m apart, and the overhang is 2 m. The beam hasE=200 GPa andI=10⁻⁸ m⁴. Find its natural frequency in rad/s.",
    "type": "MCQ",
    "choices": [
      "10",
      "\\(10/3\\)",
      "5",
      "\\(20/3\\)"
    ],
    "solution": {
      "given": [],
      "find": "Find the tip compliance of the supported overhang; do not treat the whole beam as a cantilever.",
      "principle": "Replace the elastic beam by its static tip stiffness, then use the single-degree-of-freedom frequency relation.",
      "steps": [
        {
          "title": "Calculate beam rigidity",
          "text": "EI = 200×10^9 × 10^−8 = 2000 N m². The support span is a=1 m and the overhang b=2 m.",
          "equation": "EI=200\\times10^9\\times10^{-8}=2000\\ \\mathrm{N\\,m^2}"
        },
        {
          "title": "Find tip compliance",
          "text": "For a point force F at the overhang tip, strain energy integration gives tip compliance δ/F = b²(a+b)/(3 EI). This follows by integrating M²/(2 EI) on the support span and overhang and differentiating with respect to F.",
          "equation": "\\frac{\\delta}{F}=\\frac{b^2(a+b)}{3EI}=\\frac{2^2(1+2)}{3(2000)}=0.002\\ \\mathrm{m/N}"
        },
        {
          "title": "Convert compliance into stiffness",
          "text": "Here δ/F = 4×3/(3×2000)=0.002 m/N, so k=500 N/m.",
          "equation": "k=\\frac F\\delta=500\\ \\mathrm{N/m}"
        },
        {
          "title": "Calculate natural frequency",
          "text": "With a massless beam and lumped mass m=5 kg, ωn=√(k/m)=√100=10 rad/s. Do not use the stiffness of a simple cantilever with the same total length.",
          "equation": "\\omega_n=\\sqrt{\\frac km}=\\sqrt{\\frac{500}{5}}=10\\ \\mathrm{rad/s}"
        }
      ],
      "check": "The beam is massless, so the only inertia is the attached 5 kg mass. With tip stiffness 500 N/m, the resulting frequency is 10 rad/s.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-42-diagram-1.svg",
        "alt": "Massless beam with 1 m support span,2 m overhang, and 5 kg tip mass"
      }
    ],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-42",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q42",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "10",
        "\\(10/3\\)",
        "5",
        "\\(20/3\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "EI = 200×10^9 × 10^−8 = 2000 N m². The support span is a=1 m and the overhang b=2 m. EI=200\\times10^9\\times10^{-8}=2000\\ \\mathrm{N\\,m^2}",
      "For a point force F at the overhang tip, strain energy integration gives tip compliance δ/F = b²(a+b)/(3 EI). This follows by integrating M²/(2 EI) on the support span and overhang and differentiating with respect to F. \\frac{\\delta}{F}=\\frac{b^2(a+b)}{3EI}=\\frac{2^2(1+2)}{3(2000)}=0.002\\ \\mathrm{m/N}",
      "Here δ/F = 4×3/(3×2000)=0.002 m/N, so k=500 N/m. k=\\frac F\\delta=500\\ \\mathrm{N/m}",
      "With a massless beam and lumped mass m=5 kg, ωn=√(k/m)=√100=10 rad/s. Do not use the stiffness of a simple cantilever with the same total length. \\omega_n=\\sqrt{\\frac km}=\\sqrt{\\frac{500}{5}}=10\\ \\mathrm{rad/s}"
    ]
  },
  {
    "number": 43,
    "topic": "me-heat",
    "key": "A",
    "answer": "A — 4/π",
    "page": 35,
    "prompt": "A very long fin of square cross-section is replaced by a very long circular fin of the same material. Both have the same uniform convection coefficient and base-to-fluid temperature difference. The circle diameter equals the square side length. Find heat rate before replacement divided by heat rate after replacement.",
    "type": "MCQ",
    "choices": [
      "\\(4/\\pi\\)",
      "\\(16/\\pi^2\\)",
      "\\(1/\\pi\\)",
      "\\(1/\\pi^2\\)"
    ],
    "solution": {
      "given": [],
      "find": "Compare the productPA for the two cross-sections before taking its square root.",
      "principle": "For a very long fin, the heat rate is proportional to the square root of wetted perimeter times cross-sectional area.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "For a very long fin of uniform properties, q = √(hPkAc) (Tb−T∞). Material, h and base excess temperature are identical.",
          "equation": "Q_\\infty=\\sqrt{hPkA_c}(T_b-T_\\infty)"
        },
        {
          "title": "Apply the stated conditions",
          "text": "For a square side d: PAc = (4 d)(d²)=4 d³. For a circle diameter d: PAc = (πd)(πd²/4)=π²d³/4.",
          "equation": "(PA_c)_\\square=4d^3,\\qquad(PA_c)_\\circ=\\frac{\\pi^2d^3}{4}"
        },
        {
          "title": "Calculate the result",
          "text": "The heat-rate ratio before/after replacement is √[4/(π²/4)] = 4/π. Comparing area alone would miss the perimeter dependence.",
          "equation": "\\frac{Q_\\square}{Q_\\circ}=\\sqrt{\\frac4{\\pi^2/4}}=\\frac4\\pi"
        },
        {
          "title": "Check the interpretation",
          "text": "The ratio 4/π≈1.273 is greater than 1: the square fin transfers more heat for this equal side/diameter comparison. Comparing cross-sectional areas alone would miss the perimeter contribution."
        }
      ],
      "check": "The ratio 4/π≈1.273 is greater than 1: the square fin transfers more heat for this equal side/diameter comparison. Comparing cross-sectional areas alone would miss the perimeter contribution.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-43",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q43",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(4/\\pi\\)",
        "\\(16/\\pi^2\\)",
        "\\(1/\\pi\\)",
        "\\(1/\\pi^2\\)"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For a very long fin of uniform properties, q = √(hPkAc) (Tb−T∞). Material, h and base excess temperature are identical. Q_\\infty=\\sqrt{hPkA_c}(T_b-T_\\infty)",
      "For a square side d: PAc = (4 d)(d²)=4 d³. For a circle diameter d: PAc = (πd)(πd²/4)=π²d³/4. (PA_c)_\\square=4d^3,\\qquad(PA_c)_\\circ=\\frac{\\pi^2d^3}{4}",
      "The heat-rate ratio before/after replacement is √[4/(π²/4)] = 4/π. Comparing area alone would miss the perimeter dependence. \\frac{Q_\\square}{Q_\\circ}=\\sqrt{\\frac4{\\pi^2/4}}=\\frac4\\pi",
      "The ratio 4/π≈1.273 is greater than 1: the square fin transfers more heat for this equal side/diameter comparison. Comparing cross-sectional areas alone would miss the perimeter contribution."
    ]
  },
  {
    "number": 44,
    "topic": "me-power",
    "key": "A",
    "answer": "A",
    "page": 36,
    "prompt": "For the ideal regenerative Rankine cycle shown, which option is the correct temperature–entropy diagram?",
    "type": "MCQ",
    "choices": [
      "Diagram A",
      "Diagram B",
      "Diagram C",
      "Diagram D"
    ],
    "solution": {
      "given": [],
      "find": "Match the numbered physical states and process directions to the correctT–s diagram.",
      "principle": "Identify the pump, regenerative feedwater-heating, boiler, turbine, and condenser processes before tracing them onT–s coordinates.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "The pump raises the condensed liquid from state 1 to 2 with an approximately vertical isentropic line on the compressed-liquid side."
        },
        {
          "title": "Apply the stated conditions",
          "text": "Regenerative feedwater heating raises the feedwater temperature before boiler heat addition: state 2 to 3. Boiler heat addition then leads through vaporization and superheating to 4."
        },
        {
          "title": "Calculate the result",
          "text": "The ideal turbine expands isentropically from 4 to 5, shown vertically. Condensation returns the low-pressure mixture to 1 at constant saturation temperature."
        },
        {
          "title": "Complete the calculation",
          "text": "Option A places the pump rise, feedwater heating, turbine descent and condensation in this order."
        }
      ],
      "check": "The ideal turbine leg must be vertical onT–s coordinates; the condenser leg is horizontal at low pressure, and regenerative heating raises the liquid-feed temperature before boiler heating.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-44-diagram-1.svg",
        "alt": "Regenerative Rankine-cycle components and state numbers 1–5"
      }
    ],
    "tables": [],
    "choiceDiagrams": [
      {
        "src": "./native-figures/me-g26-44-choice-1.svg",
        "alt": "A: T–s diagram"
      },
      {
        "src": "./native-figures/me-g26-44-choice-2.svg",
        "alt": "B: T–s diagram"
      },
      {
        "src": "./native-figures/me-g26-44-choice-3.svg",
        "alt": "C: T–s diagram"
      },
      {
        "src": "./native-figures/me-g26-44-choice-4.svg",
        "alt": "D: T–s diagram"
      }
    ],
    "places": 2,
    "unit": "",
    "id": "me-g26-44",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q44",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "Diagram A",
        "Diagram B",
        "Diagram C",
        "Diagram D"
      ]
    },
    "steps": [
      "The pump raises the condensed liquid from state 1 to 2 with an approximately vertical isentropic line on the compressed-liquid side.",
      "Regenerative feedwater heating raises the feedwater temperature before boiler heat addition: state 2 to 3. Boiler heat addition then leads through vaporization and superheating to 4.",
      "The ideal turbine expands isentropically from 4 to 5, shown vertically. Condensation returns the low-pressure mixture to 1 at constant saturation temperature.",
      "Option A places the pump rise, feedwater heating, turbine descent and condensation in this order."
    ]
  },
  {
    "number": 45,
    "topic": "me-manufacturing",
    "key": "A",
    "answer": "A — P 3 is invalid",
    "page": 37,
    "prompt": "Euler variables for four proposed closed polyhedral objects are listed below. Which object is not topologically valid under Euler’s law?",
    "type": "MCQ",
    "choices": [
      "P 3",
      "P 1",
      "P 4",
      "P 2"
    ],
    "solution": {
      "given": [],
      "find": "Evaluate the required Euler characteristic for each listed object.",
      "principle": "For one closed genus-zero body with no inner face loops, Euler’s relation isV−E+F=2.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "For each listed object, L=0, B=1 and G=0, so the generalized Euler relation reduces to V−E+F=2.",
          "equation": "V-E+F=2(B-G)+L=2"
        },
        {
          "title": "Apply the stated conditions",
          "text": "P 1 gives 8−12+6=2; P 2 gives 5−8+5=2; P 4 gives 16−24+10=2.",
          "equation": "P_1:8-12+6=2,\\quad P_2:5-8+5=2,\\quad P_4:16-24+10=2"
        },
        {
          "title": "Calculate the result",
          "text": "P 3 gives 8−12+5=1, violating the required Euler characteristic for the stated topology. Thus P 3 is not valid.",
          "equation": "P_3:8-12+5=1\\ne2"
        },
        {
          "title": "Check the interpretation",
          "text": "P 1,P 2 andP 4 each give 2; onlyP 3 gives 1. The given genus and body counts therefore cannot describeP 3 as a valid closed object."
        }
      ],
      "check": "P 1,P 2 andP 4 each give 2; onlyP 3 gives 1. The given genus and body counts therefore cannot describeP 3 as a valid closed object.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [
      {
        "headers": [
          "Object",
          "FacesF",
          "EdgesE",
          "VerticesV",
          "Inner loopsL",
          "BodiesB",
          "GenusG"
        ],
        "rows": [
          [
            "P 1",
            "6",
            "12",
            "8",
            "0",
            "1",
            "0"
          ],
          [
            "P 2",
            "5",
            "8",
            "5",
            "0",
            "1",
            "0"
          ],
          [
            "P 3",
            "5",
            "12",
            "8",
            "0",
            "1",
            "0"
          ],
          [
            "P 4",
            "10",
            "24",
            "16",
            "0",
            "1",
            "0"
          ]
        ]
      }
    ],
    "places": 2,
    "unit": "",
    "id": "me-g26-45",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q45",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "P 3",
        "P 1",
        "P 4",
        "P 2"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "For each listed object, L=0, B=1 and G=0, so the generalized Euler relation reduces to V−E+F=2. V-E+F=2(B-G)+L=2",
      "P 1 gives 8−12+6=2; P 2 gives 5−8+5=2; P 4 gives 16−24+10=2. P_1:8-12+6=2,\\quad P_2:5-8+5=2,\\quad P_4:16-24+10=2",
      "P 3 gives 8−12+5=1, violating the required Euler characteristic for the stated topology. Thus P 3 is not valid. P_3:8-12+5=1\\ne2",
      "P 1,P 2 andP 4 each give 2; onlyP 3 gives 1. The given genus and body counts therefore cannot describeP 3 as a valid closed object."
    ]
  },
  {
    "number": 46,
    "topic": "me-or",
    "key": "A",
    "answer": "A",
    "page": 38,
    "prompt": "The primal linear program is\\[\\begin{aligned}\\min Z&=0.07x_1+0.05x_2\\\\0.1x_1&\\ge0.4\\\\0.1x_2&\\ge0.6\\\\0.1x_1+0.2x_2&\\ge2.0\\\\0.2x_1+0.1x_2&\\ge1.8,\\qquad x_1,x_2\\ge0.\\end{aligned}\\]Let \\(k_1,k_2,k_3,k_4\\) be the corresponding dual variables. Which dual is correct?",
    "type": "MCQ",
    "choices": [
      "\\(\\max W=0.4k_1+0.6k_2+2k_3+1.8k_4\\); constraints \\(0.1k_1+0.1k_3+0.2k_4\\le0.07\\), \\(0.1k_2+0.2k_3+0.1k_4\\le0.05\\), and all \\(k_i\\ge0\\).",
      "The same maximization objective, with \\(0.1k_1+0.1k_2+0.2k_4\\le0.07\\) and \\(0.1k_2+0.2k_3+0.1k_4\\le0.05\\), all \\(k_i\\ge0\\).",
      "The same maximization objective, with \\(0.1k_1+0.1k_3+0.2k_4\\le0.07\\) and \\(0.1k_2+0.1k_3+0.2k_4\\le0.05\\), all \\(k_i\\ge0\\).",
      "The same maximization objective, with \\(0.1k_1+0.1k_2+0.2k_3\\le0.07\\) and \\(0.1k_2+0.2k_3+0.1k_4\\le0.05\\), all \\(k_i\\ge0\\)."
    ],
    "solution": {
      "given": [],
      "find": "Transpose the constraint coefficient matrix, keeping the right-hand sides and objective coefficients in their correct roles.",
      "principle": "For a minimization primal withAx≥b and non-negativex, the dual maximizesbᵀk withAᵀk≤c and non-negativek.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "The primal is min cᵀx with Ax ≥ b and x ≥ 0. Its dual is max bᵀk with Aᵀk ≤ c and k ≥ 0.",
          "equation": "\\min\\{c^Tx:Ax\\ge b,x\\ge0\\}\\ \\longleftrightarrow\\ \\max\\{b^Tk:A^Tk\\le c,k\\ge0\\}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "The right-hand sides become objective coefficients: W=0.4 k 1+0.6 k 2+2.0 k 3+1.8 k 4.",
          "equation": "W=0.4k_1+0.6k_2+2k_3+1.8k_4"
        },
        {
          "title": "Calculate the result",
          "text": "Transpose the x 1 coefficients to get 0.1 k 1+0.1 k 3+0.2 k 4 ≤ 0.07. The x 2 column gives 0.1 k 2+0.2 k 3+0.1 k 4 ≤ 0.05.",
          "equation": "\\begin{aligned}0.1k_1+0.1k_3+0.2k_4&\\le0.07\\\\0.1k_2+0.2k_3+0.1k_4&\\le0.05\\end{aligned}"
        },
        {
          "title": "Complete the calculation",
          "text": "All four dual variables are non-negative. These are exactly the constraints in option A."
        }
      ],
      "check": "The primal has 4 constraints and 2 variables, so the dual must have 4 variables and 2 constraints. This count is a useful first check.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-46",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q46",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "\\(\\max W=0.4k_1+0.6k_2+2k_3+1.8k_4\\); constraints \\(0.1k_1+0.1k_3+0.2k_4\\le0.07\\), \\(0.1k_2+0.2k_3+0.1k_4\\le0.05\\), and all \\(k_i\\ge0\\).",
        "The same maximization objective, with \\(0.1k_1+0.1k_2+0.2k_4\\le0.07\\) and \\(0.1k_2+0.2k_3+0.1k_4\\le0.05\\), all \\(k_i\\ge0\\).",
        "The same maximization objective, with \\(0.1k_1+0.1k_3+0.2k_4\\le0.07\\) and \\(0.1k_2+0.1k_3+0.2k_4\\le0.05\\), all \\(k_i\\ge0\\).",
        "The same maximization objective, with \\(0.1k_1+0.1k_2+0.2k_3\\le0.07\\) and \\(0.1k_2+0.2k_3+0.1k_4\\le0.05\\), all \\(k_i\\ge0\\)."
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "The primal is min cᵀx with Ax ≥ b and x ≥ 0. Its dual is max bᵀk with Aᵀk ≤ c and k ≥ 0. \\min\\{c^Tx:Ax\\ge b,x\\ge0\\}\\ \\longleftrightarrow\\ \\max\\{b^Tk:A^Tk\\le c,k\\ge0\\}",
      "The right-hand sides become objective coefficients: W=0.4 k 1+0.6 k 2+2.0 k 3+1.8 k 4. W=0.4k_1+0.6k_2+2k_3+1.8k_4",
      "Transpose the x 1 coefficients to get 0.1 k 1+0.1 k 3+0.2 k 4 ≤ 0.07. The x 2 column gives 0.1 k 2+0.2 k 3+0.1 k 4 ≤ 0.05. \\begin{aligned}0.1k_1+0.1k_3+0.2k_4&\\le0.07\\\\0.1k_2+0.2k_3+0.1k_4&\\le0.05\\end{aligned}",
      "All four dual variables are non-negative. These are exactly the constraints in option A."
    ]
  },
  {
    "number": 47,
    "topic": "me-industrial",
    "key": "A",
    "answer": "A — Jobs N and O",
    "page": 39,
    "prompt": "At production day 20, four jobs have the due dates and remaining work listed below. Which jobs have a critical ratio less than 1?",
    "type": "MCQ",
    "choices": [
      "N and O",
      "M and N",
      "P",
      "O and P"
    ],
    "solution": {
      "given": [],
      "find": "Calculate(due date−today)/work remaining for each job and select those below 1.",
      "principle": "Critical ratio compares the time still available with the processing time still needed.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Critical ratio is (due date − current day)/(work remaining). A value below 1 signals insufficient time at the current work estimate.",
          "equation": "\\mathrm{CR}=\\frac{\\text{due date}-\\text{current day}}{\\text{remaining work}}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "At day 20: M gives (26−20)/5=1.2; N gives (24−20)/10=0.4.",
          "equation": "\\mathrm{CR}_M=1.2,\\quad\\mathrm{CR}_N=0.4"
        },
        {
          "title": "Calculate the result",
          "text": "O gives (28−20)/10=0.8; P gives (31−20)/5=2.2. Hence only N and O have ratios below 1.",
          "equation": "\\mathrm{CR}_O=0.8,\\quad\\mathrm{CR}_P=2.2"
        },
        {
          "title": "Check the interpretation",
          "text": "N andO have ratios 0.4 and 0.8, so their remaining work exceeds their available time. M andP have ratios above 1."
        }
      ],
      "check": "N andO have ratios 0.4 and 0.8, so their remaining work exceeds their available time. M andP have ratios above 1.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [
      {
        "headers": [
          "Job",
          "Due date(day)",
          "Work remaining(days)"
        ],
        "rows": [
          [
            "M",
            "26",
            "5"
          ],
          [
            "N",
            "24",
            "10"
          ],
          [
            "O",
            "28",
            "10"
          ],
          [
            "P",
            "31",
            "5"
          ]
        ]
      }
    ],
    "places": 2,
    "unit": "",
    "id": "me-g26-47",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q47",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "MCQ",
      "choices": [
        "N and O",
        "M and N",
        "P",
        "O and P"
      ]
    },
    "choiceDiagrams": [],
    "steps": [
      "Critical ratio is (due date − current day)/(work remaining). A value below 1 signals insufficient time at the current work estimate. \\mathrm{CR}=\\frac{\\text{due date}-\\text{current day}}{\\text{remaining work}}",
      "At day 20: M gives (26−20)/5=1.2; N gives (24−20)/10=0.4. \\mathrm{CR}_M=1.2,\\quad\\mathrm{CR}_N=0.4",
      "O gives (28−20)/10=0.8; P gives (31−20)/5=2.2. Hence only N and O have ratios below 1. \\mathrm{CR}_O=0.8,\\quad\\mathrm{CR}_P=2.2",
      "N andO have ratios 0.4 and 0.8, so their remaining work exceeds their available time. M andP have ratios above 1."
    ]
  },
  {
    "number": 48,
    "topic": "me-mechanics",
    "key": "18.5:19.5",
    "answer": "19.0 kg",
    "page": 40,
    "prompt": "A 50 kg block rests on a 30° inclined plane. A massless inextensible string and two frictionless massless pulleys connect it to a hanging massM as shown. The coefficient of static friction is 0.3. Find the minimumM to start moving the block upward, inkg, rounded to one decimal place.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Balance the down-slope weight component and limiting friction against twice the string tension.",
      "principle": "At impending upward motion, friction acts down the plane. The pulley carried by the block is pulled by two equal string tensions.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "The pulley attached to the block is pulled by two string segments, so the upward force along the slope is 2 T. For the hanging mass at the threshold, T=Mg.",
          "equation": "T=Mg,\\qquad F_{\\mathrm{up}}=2T"
        },
        {
          "title": "Apply the stated conditions",
          "text": "At impending upward motion, friction on the 50 kg block acts down the slope. Resistance is 50 g sin 30° + 0.3×50 g cos 30°.",
          "equation": "F_{\\mathrm{down}}=50g\\sin30^\\circ+0.3(50g\\cos30^\\circ)"
        },
        {
          "title": "Calculate the result",
          "text": "Equate 2 Mg = 50 g(sin 30°+0.3 cos 30°). Cancel g and divide by 2: M=25(0.5+0.259808)=18.995 kg, rounded to 19.0 kg.",
          "equation": "M=\\frac{50}{2}(\\sin30^\\circ+0.3\\cos30^\\circ)=18.995\\ \\mathrm{kg}\\approx19.0\\ \\mathrm{kg}"
        },
        {
          "title": "Check the interpretation",
          "text": "The movable pulley halves the required hanging mass relative to a single direct pull. Omitting that factor would incorrectly give about 38 kg."
        }
      ],
      "check": "The movable pulley halves the required hanging mass relative to a single direct pull. Omitting that factor would incorrectly give about 38 kg.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-48-diagram-1.svg",
        "alt": "Inclined block, movable pulley, fixed pulley and hanging massM"
      }
    ],
    "tables": [],
    "places": 1,
    "unit": "kg",
    "id": "me-g26-48",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q48",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kg",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "The pulley attached to the block is pulled by two string segments, so the upward force along the slope is 2 T. For the hanging mass at the threshold, T=Mg. T=Mg,\\qquad F_{\\mathrm{up}}=2T",
      "At impending upward motion, friction on the 50 kg block acts down the slope. Resistance is 50 g sin 30° + 0.3×50 g cos 30°. F_{\\mathrm{down}}=50g\\sin30^\\circ+0.3(50g\\cos30^\\circ)",
      "Equate 2 Mg = 50 g(sin 30°+0.3 cos 30°). Cancel g and divide by 2: M=25(0.5+0.259808)=18.995 kg, rounded to 19.0 kg. M=\\frac{50}{2}(\\sin30^\\circ+0.3\\cos30^\\circ)=18.995\\ \\mathrm{kg}\\approx19.0\\ \\mathrm{kg}",
      "The movable pulley halves the required hanging mass relative to a single direct pull. Omitting that factor would incorrectly give about 38 kg."
    ]
  },
  {
    "number": 49,
    "topic": "me-strength",
    "key": "2.9:3.1",
    "answer": "3.0 kN",
    "page": 40,
    "prompt": "A simply supported beam has a 20 mm×45 mm rectangular cross-section. It carries point loadP at 2 m from supportA on a 5 m span, as shown. At neutral-axis pointC betweenA andP, the shear stress is 3 MPa. Neglect beam weight. FindP in kN, rounded to one decimal place.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Distinguish neutral-axis maximum shear stress from the average stressV/A.",
      "principle": "Use the parabolic shear distribution of a rectangular section to find the section shear force, then use beam reactions to obtainP.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "At the neutral axis of a rectangular cross-section, maximum shear is τmax=3 V/(2 A). A=20×45=900 mm².",
          "equation": "\\tau_{\\max}=\\frac{3V}{2A},\\qquad A=20(45)=900\\ \\mathrm{mm^2}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "With τmax=3 N/mm², V=2 Aτ/3=1800 N=1.8 kN at C. C is between A and the applied force, so V=RA.",
          "equation": "V=\\frac{2A\\tau_{\\max}}3=\\frac{2(900)(3)}3=1800\\ \\mathrm N"
        },
        {
          "title": "Calculate the result",
          "text": "The load is 2 m from A on a total span of 5 m. Hence RA=P(3/5). Set 1.8=0.6 P to obtain P=3.0 kN.",
          "equation": "R_A=\\frac35P=1.8\\ \\mathrm{kN}\\quad\\Rightarrow\\quad P=3.0\\ \\mathrm{kN}"
        },
        {
          "title": "Check the interpretation",
          "text": "The rectangular-section maximum is 1.5 timesV/A. Usingτ=V/A would give an incorrect shear force and load."
        }
      ],
      "check": "The rectangular-section maximum is 1.5 timesV/A. Usingτ=V/A would give an incorrect shear force and load.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-49-diagram-1.svg",
        "alt": "Simply supported beam withA–C=1 m,C–P=1 m,andP–B=3 m"
      }
    ],
    "tables": [],
    "places": 1,
    "unit": "kN",
    "id": "me-g26-49",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q49",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kN",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "At the neutral axis of a rectangular cross-section, maximum shear is τmax=3 V/(2 A). A=20×45=900 mm². \\tau_{\\max}=\\frac{3V}{2A},\\qquad A=20(45)=900\\ \\mathrm{mm^2}",
      "With τmax=3 N/mm², V=2 Aτ/3=1800 N=1.8 kN at C. C is between A and the applied force, so V=RA. V=\\frac{2A\\tau_{\\max}}3=\\frac{2(900)(3)}3=1800\\ \\mathrm N",
      "The load is 2 m from A on a total span of 5 m. Hence RA=P(3/5). Set 1.8=0.6 P to obtain P=3.0 kN. R_A=\\frac35P=1.8\\ \\mathrm{kN}\\quad\\Rightarrow\\quad P=3.0\\ \\mathrm{kN}",
      "The rectangular-section maximum is 1.5 timesV/A. Usingτ=V/A would give an incorrect shear force and load."
    ]
  },
  {
    "number": 50,
    "topic": "me-mechanics",
    "key": "4.20:4.29",
    "answer": "4.24 m/s",
    "page": 41,
    "prompt": "A rigid slender barAB slides against two perpendicular frictionless walls. At the instant shown the bar makes 45° with the horizontal, andA moves downward at 6 m/s. Find the absolute speed of its midpointG in m/s, rounded to two decimal places.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Find the midpoint’s two velocity components before calculating its speed.",
      "principle": "Differentiate the rigid length constraint to obtain the other endpoint velocity, then average endpoint velocity vectors to obtain midpoint velocity.",
      "steps": [
        {
          "title": "Differentiate the length constraint",
          "text": "At the shown 45-degree orientation, the length constraint x²+y²=L² gives x vx+y vy=0. Since x=y and A descends at 6 m/s, B moves horizontally at 6 m/s.",
          "equation": "x^2+y^2=L^2\\quad\\Rightarrow\\quad x\\dot x+y\\dot y=0"
        },
        {
          "title": "Find the horizontal endpoint speed",
          "text": "The midpoint position is the average of the endpoint positions. Its velocity components are therefore vxG=6/2=3 m/s and vyG=−6/2=−3 m/s.",
          "equation": "x=y,\\quad\\dot y=-6\\quad\\Rightarrow\\quad\\dot x=6\\ \\mathrm{m/s}"
        },
        {
          "title": "Find midpoint velocity components",
          "text": "Its speed is √(3²+3²)=3√2=4.2426 m/s, rounded to 4.24 m/s. Midpoint speed is not the average of the endpoint speed magnitudes.",
          "equation": "\\mathbf v_G=\\frac{\\mathbf v_A+\\mathbf v_B}{2}=3\\mathbf i-3\\mathbf j\\ \\mathrm{m/s}"
        },
        {
          "title": "Check the interpretation",
          "text": "Averaging the two speed magnitudes would give 6 m/s, which is wrong because the endpoint velocities are perpendicular vectors."
        }
      ],
      "check": "Averaging the two speed magnitudes would give 6 m/s, which is wrong because the endpoint velocities are perpendicular vectors.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-50-diagram-1.svg",
        "alt": "BarAB at 45° sliding on perpendicular walls, with midpointG"
      }
    ],
    "tables": [],
    "places": 2,
    "unit": "m/s",
    "id": "me-g26-50",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q50",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "m/s",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "At the shown 45-degree orientation, the length constraint x²+y²=L² gives x vx+y vy=0. Since x=y and A descends at 6 m/s, B moves horizontally at 6 m/s. x^2+y^2=L^2\\quad\\Rightarrow\\quad x\\dot x+y\\dot y=0",
      "The midpoint position is the average of the endpoint positions. Its velocity components are therefore vxG=6/2=3 m/s and vyG=−6/2=−3 m/s. x=y,\\quad\\dot y=-6\\quad\\Rightarrow\\quad\\dot x=6\\ \\mathrm{m/s}",
      "Its speed is √(3²+3²)=3√2=4.2426 m/s, rounded to 4.24 m/s. Midpoint speed is not the average of the endpoint speed magnitudes. \\mathbf v_G=\\frac{\\mathbf v_A+\\mathbf v_B}{2}=3\\mathbf i-3\\mathbf j\\ \\mathrm{m/s}",
      "Averaging the two speed magnitudes would give 6 m/s, which is wrong because the endpoint velocities are perpendicular vectors."
    ]
  },
  {
    "number": 51,
    "topic": "me-strength",
    "key": "838:842",
    "answer": "840.0 kPa",
    "page": 41,
    "prompt": "A closed steel cylindrical pressure vessel has diameter 3 m and wall thickness 15 mm. Young’s modulus is 210 GPa and Poisson’s ratio is 0.3. The allowable normal strain on its outer cylindrical surface is 0.00034. Find the permissible internal pressure inkPa, rounded to one decimal place.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Find the pressure at which the larger tensile surface strain reaches its allowed limit.",
      "principle": "Thin-cylinder stresses are biaxial. Include the axial-stress Poisson effect when converting hoop stress into hoop strain.",
      "steps": [
        {
          "title": "Write the two membrane stresses",
          "text": "For a closed thin cylinder, hoop stress σh=pd/(2 t) and axial stress σa=pd/(4 t)=σh/2.",
          "equation": "\\sigma_h=\\frac{pd}{2t},\\qquad\\sigma_a=\\frac{pd}{4t}"
        },
        {
          "title": "Apply biaxial Hooke’s law",
          "text": "Plane-stress Hooke’s law gives hoop strain εh=(σh−νσa)/E = [pd/(2 tE)](1−ν/2). This is the larger tensile normal strain.",
          "equation": "\\varepsilon_h=\\frac{\\sigma_h-\\nu\\sigma_a}{E}=\\frac{pd}{2tE}\\left(1-\\frac\\nu2\\right)"
        },
        {
          "title": "Solve for pressure inSI units",
          "text": "Solve p=εh 2 tE/[d(1−ν/2)] using εh=0.00034, t=0.015 m, E=210×10^9 Pa, d=3 m and ν=0.3.",
          "equation": "p=\\frac{0.00034(2)(0.015)(210\\times10^9)}{3(1-0.3/2)}=840000\\ \\mathrm{Pa}"
        },
        {
          "title": "Convert and round",
          "text": "This yields p=840000 Pa=840.0 kPa. Official accepted interval is 838.0–842.0 kPa.",
          "equation": "p=840.0\\ \\mathrm{kPa}"
        }
      ],
      "check": "The ratio diameter/thickness is 200, supporting the thin-wall model. The computed pressure 0.84 MPa gives hoop stress 84 MPa and hoop strain 0.00034.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 1,
    "unit": "kPa",
    "id": "me-g26-51",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q51",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kPa",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "For a closed thin cylinder, hoop stress σh=pd/(2 t) and axial stress σa=pd/(4 t)=σh/2. \\sigma_h=\\frac{pd}{2t},\\qquad\\sigma_a=\\frac{pd}{4t}",
      "Plane-stress Hooke’s law gives hoop strain εh=(σh−νσa)/E = [pd/(2 tE)](1−ν/2). This is the larger tensile normal strain. \\varepsilon_h=\\frac{\\sigma_h-\\nu\\sigma_a}{E}=\\frac{pd}{2tE}\\left(1-\\frac\\nu2\\right)",
      "Solve p=εh 2 tE/[d(1−ν/2)] using εh=0.00034, t=0.015 m, E=210×10^9 Pa, d=3 m and ν=0.3. p=\\frac{0.00034(2)(0.015)(210\\times10^9)}{3(1-0.3/2)}=840000\\ \\mathrm{Pa}",
      "This yields p=840000 Pa=840.0 kPa. Official accepted interval is 838.0–842.0 kPa. p=840.0\\ \\mathrm{kPa}"
    ]
  },
  {
    "number": 52,
    "topic": "me-strength",
    "key": "-0.61:-0.57|0.57:0.61",
    "answer": "Magnitude 0.59 (signed result depends on convention)",
    "page": 41,
    "prompt": "A 1 m×1 m square plate has a diagonal weld and the biaxial stresses shown:25 MPa tension vertically and 6.5 MPa compression horizontally. Find the normal stress perpendicular to the weld divided by the weld shear stress, rounded to two decimal places.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Calculate the weld-plane normal and shear tractions, with a stated sign convention.",
      "principle": "Resolve the two principal normal stresses onto the 45° weld plane using stress transformation.",
      "steps": [
        {
          "title": "Read the signed stress state",
          "text": "From the figure, take σx=−6.5 MPa (compression), σy=25 MPa (tension), and τxy=0. The weld is at 45 degrees.",
          "equation": "\\sigma_x=-6.5\\ \\mathrm{MPa},\\quad\\sigma_y=25\\ \\mathrm{MPa},\\quad\\tau_{xy}=0"
        },
        {
          "title": "Find weld-normal traction",
          "text": "For the plane normal at 45 degrees, normal traction is (σx+σy)/2=9.25 MPa; shear magnitude is |σx−σy|/2=15.75 MPa.",
          "equation": "\\sigma_n=\\frac{\\sigma_x+\\sigma_y}{2}=9.25\\ \\mathrm{MPa}"
        },
        {
          "title": "Find weld shear traction",
          "text": "The ratio magnitude is 9.25/15.75=0.5873, rounded to 0.59. Reversing the chosen tangent or normal changes the signed shear ratio; the key accepts both signs in its listed ranges.",
          "equation": "|\\tau|=\\frac{|\\sigma_x-\\sigma_y|}{2}=15.75\\ \\mathrm{MPa}"
        },
        {
          "title": "Check the interpretation",
          "text": "The ratio magnitude is 0.5873. The shear sign reverses with the chosen tangent direction; the official key accepts corresponding positive or negative ranges."
        }
      ],
      "check": "The ratio magnitude is 0.5873. The shear sign reverses with the chosen tangent direction; the official key accepts corresponding positive or negative ranges.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-52-diagram-1.svg",
        "alt": "Square plate with 45° weld,25 MPa vertical tension and 6.5 MPa horizontal compression"
      }
    ],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-52",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q52",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "From the figure, take σx=−6.5 MPa (compression), σy=25 MPa (tension), and τxy=0. The weld is at 45 degrees. \\sigma_x=-6.5\\ \\mathrm{MPa},\\quad\\sigma_y=25\\ \\mathrm{MPa},\\quad\\tau_{xy}=0",
      "For the plane normal at 45 degrees, normal traction is (σx+σy)/2=9.25 MPa; shear magnitude is |σx−σy|/2=15.75 MPa. \\sigma_n=\\frac{\\sigma_x+\\sigma_y}{2}=9.25\\ \\mathrm{MPa}",
      "The ratio magnitude is 9.25/15.75=0.5873, rounded to 0.59. Reversing the chosen tangent or normal changes the signed shear ratio; the key accepts both signs in its listed ranges. |\\tau|=\\frac{|\\sigma_x-\\sigma_y|}{2}=15.75\\ \\mathrm{MPa}",
      "The ratio magnitude is 0.5873. The shear sign reverses with the chosen tangent direction; the official key accepts corresponding positive or negative ranges."
    ]
  },
  {
    "number": 53,
    "topic": "me-fluids",
    "key": "15.50:17.10",
    "answer": "16.30 N",
    "page": 42,
    "prompt": "Water of density 1000 kg/m³ exits a condenser through a horizontal pipe of radius 0.15 m at 4.5 m³/min. A coaxial diffuser of length 0.5 m is flanged to the pipe and raises outlet pressure to atmospheric without backflow. The diffuser inner radius is\\[r(x)=0.15+0.4x^2\\quad(\\mathrm m),\\]where x is inmetres from the inlet. For frictionless flow, find the magnitude of the diffuser force on the flange in N, rounded to two decimals.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Include the inlet pressure force as well as the change in momentum; the exit is at zero gauge pressure.",
      "principle": "Use continuity for both velocities, Bernoulli for inlet gauge pressure, and the momentum equation for the wall force.",
      "steps": [
        {
          "title": "Convert flow and find both areas",
          "text": "Convert flow to Q=4.5/60=0.075 m³/s. Inlet radius is 0.15 m; outlet radius is 0.15+0.4(0.5)²=0.25 m.",
          "equation": "Q=0.075\\ \\mathrm{m^3/s},\\quad r_1=0.15\\ \\mathrm m,\\quad r_2=0.25\\ \\mathrm m"
        },
        {
          "title": "Use continuity",
          "text": "Continuity gives V 1=Q/(π0.15²)≈1.0610 m/s and V 2=Q/(π0.25²)≈0.3820 m/s. Outlet gauge pressure is zero.",
          "equation": "V_1=\\frac Q{\\pi r_1^2}=1.0610,\\quad V_2=\\frac Q{\\pi r_2^2}=0.3820\\ \\mathrm{m/s}"
        },
        {
          "title": "Find inlet gauge pressure",
          "text": "Bernoulli gives inlet gauge pressure p 1=ρ(V 2²−V 1²)/2≈−489.9 Pa. The inlet suction pressure must be included in the force balance.",
          "equation": "p_{1,g}=\\frac\\rho2(V_2^2-V_1^2)=-489.94\\ \\mathrm{Pa}"
        },
        {
          "title": "Apply the axial momentum balance",
          "text": "Let R be the axial force of diffuser walls on fluid. R+p 1 A 1=ρQ(V 2−V 1), so R≈−16.30 N. The reaction transmitted to the flange has this magnitude. Official range is 15.50–17.10 N.",
          "equation": "R=\\rho Q(V_2-V_1)-p_{1,g}A_1=-16.30\\ \\mathrm N"
        }
      ],
      "check": "The inlet gauge pressure is negative because the diffuser recovers pressure as it slows the flow. Omitting its force contribution substantially changes the flange load.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "N",
    "id": "me-g26-53",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q53",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "N",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Convert flow to Q=4.5/60=0.075 m³/s. Inlet radius is 0.15 m; outlet radius is 0.15+0.4(0.5)²=0.25 m. Q=0.075\\ \\mathrm{m^3/s},\\quad r_1=0.15\\ \\mathrm m,\\quad r_2=0.25\\ \\mathrm m",
      "Continuity gives V 1=Q/(π0.15²)≈1.0610 m/s and V 2=Q/(π0.25²)≈0.3820 m/s. Outlet gauge pressure is zero. V_1=\\frac Q{\\pi r_1^2}=1.0610,\\quad V_2=\\frac Q{\\pi r_2^2}=0.3820\\ \\mathrm{m/s}",
      "Bernoulli gives inlet gauge pressure p 1=ρ(V 2²−V 1²)/2≈−489.9 Pa. The inlet suction pressure must be included in the force balance. p_{1,g}=\\frac\\rho2(V_2^2-V_1^2)=-489.94\\ \\mathrm{Pa}",
      "Let R be the axial force of diffuser walls on fluid. R+p 1 A 1=ρQ(V 2−V 1), so R≈−16.30 N. The reaction transmitted to the flange has this magnitude. Official range is 15.50–17.10 N. R=\\rho Q(V_2-V_1)-p_{1,g}A_1=-16.30\\ \\mathrm N"
    ]
  },
  {
    "number": 54,
    "topic": "me-heat",
    "key": "2.50:2.60",
    "answer": "2.54 m^−2",
    "page": 42,
    "prompt": "Two 1 m² rectangular surfaces are perpendicular and share an edge. The hot surface is at 1000 K with emissivity 0.4. The other surface is insulated and in radiative balance with a large 300 K room. The fraction of radiation leaving the hot surface that reaches the insulated surface is 0.2. Find the equivalent overall resistance for heat loss from the hot surface inm⁻², rounded to two decimals.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Find network resistance, not heat rate; the Stefan–Boltzmann constant belongs in the final heat-rate numerator.",
      "principle": "Build a radiation network with the hot-surface resistance in series with the two parallel space paths to the room. The insulated surface is reradiating.",
      "steps": [
        {
          "title": "Find hot-surface resistance",
          "text": "For the hot surface, the surface resistance is (1−ε)/(Aε)=(1−0.4)/(1×0.4)=1.5 m^−2.",
          "equation": "R_s=\\frac{1-\\varepsilon}{A\\varepsilon}=1.5\\ \\mathrm{m^{-2}}"
        },
        {
          "title": "Find the two space paths",
          "text": "F_hot,cold=0.2 and both areas are 1 m², so reciprocity gives F_cold,hot=0.2. Each flat surface sees the room with factor 0.8.",
          "equation": "R_{1\\to0}=\\frac1{0.8}=1.25,\\qquad R_{1\\to2\\to0}=\\frac1{0.2}+\\frac1{0.8}=6.25"
        },
        {
          "title": "Combine parallel paths",
          "text": "The direct space resistance hot-to-room is 1/(1×0.8)=1.25. The path via the insulated reradiating surface has resistances 1/0.2+1/0.8=6.25 in series. Its zero-net-heat condition makes its surface resistance irrelevant to this path.",
          "equation": "R_{\\mathrm{space}}=\\left(\\frac1{1.25}+\\frac1{6.25}\\right)^{-1}=1.04167"
        },
        {
          "title": "Add the series surface resistance",
          "text": "The two space paths are parallel: Rspace=(1/1.25+1/6.25)^−1=1.04167. Add the hot surface resistance: Rtotal=2.54167 m^−2. Radiation heat rate would be σ(Th^4−Troom^4)/Rtotal.",
          "equation": "R_{\\mathrm{total}}=1.5+1.04167=2.54\\ \\mathrm{m^{-2}}"
        }
      ],
      "check": "The result 2.54 m⁻² is greater than the hot-surface resistance 1.5 m⁻² alone because space exchange adds resistance. The insulated intermediate surface has zero net heat input.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "m⁻²",
    "id": "me-g26-54",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q54",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "m⁻²",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "For the hot surface, the surface resistance is (1−ε)/(Aε)=(1−0.4)/(1×0.4)=1.5 m^−2. R_s=\\frac{1-\\varepsilon}{A\\varepsilon}=1.5\\ \\mathrm{m^{-2}}",
      "F_hot,cold=0.2 and both areas are 1 m², so reciprocity gives F_cold,hot=0.2. Each flat surface sees the room with factor 0.8. R_{1\\to0}=\\frac1{0.8}=1.25,\\qquad R_{1\\to2\\to0}=\\frac1{0.2}+\\frac1{0.8}=6.25",
      "The direct space resistance hot-to-room is 1/(1×0.8)=1.25. The path via the insulated reradiating surface has resistances 1/0.2+1/0.8=6.25 in series. Its zero-net-heat condition makes its surface resistance irrelevant to this path. R_{\\mathrm{space}}=\\left(\\frac1{1.25}+\\frac1{6.25}\\right)^{-1}=1.04167",
      "The two space paths are parallel: Rspace=(1/1.25+1/6.25)^−1=1.04167. Add the hot surface resistance: Rtotal=2.54167 m^−2. Radiation heat rate would be σ(Th^4−Troom^4)/Rtotal. R_{\\mathrm{total}}=1.5+1.04167=2.54\\ \\mathrm{m^{-2}}"
    ]
  },
  {
    "number": 55,
    "topic": "me-heat",
    "key": "49.5:51.5",
    "answer": "About 50.5 W",
    "page": 42,
    "prompt": "The counterflow heat exchanger shown has outside and inside convection coefficients 50 and 80 W/(m²·K), respectively. The inner tube has conductivity 386 W/(m·K), inside radius 10 mm, thickness 1 mm, and length 1 m. Fluid 1 cools from 60 to 40°C, while fluid 2 warms from 20 to 30°C. There is no heat exchange with the surroundings. Find the heat-transfer rate inW, rounded to one decimal place.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Pair the correct terminal temperatures, then divide the LMTD by total thermal resistance.",
      "principle": "Use the counterflow log-mean temperature difference and the series resistance of two cylindrical convection films plus the tube wall.",
      "steps": [
        {
          "title": "Pair counterflow terminal temperatures",
          "text": "The figure is counterflow: hot fluid changes 60→40°C and cold fluid 20→30°C. Terminal temperature differences are 60−30=30 K and 40−20=20 K.",
          "equation": "\\Delta T_1=60-30=30\\ \\mathrm K,\\quad\\Delta T_2=40-20=20\\ \\mathrm K"
        },
        {
          "title": "Calculate log-mean temperature difference",
          "text": "ΔTlm=(30−20)/ln(30/20)=24.663 K.",
          "equation": "\\Delta T_{\\mathrm{lm}}=\\frac{30-20}{\\ln(30/20)}=24.663\\ \\mathrm K"
        },
        {
          "title": "Add cylindrical thermal resistances",
          "text": "Thermal resistance is 1/(h 1 2πroL)+ln(ro/ri)/(2πkL)+1/(h 2 2πriL), with ro=0.011 m, ri=0.010 m, L=1 m, h 1=50 and h 2=80 W/m²K.",
          "equation": "R=\\frac1{50(2\\pi)(0.011)(1)}+\\frac{\\ln(0.011/0.010)}{2\\pi(386)(1)}+\\frac1{80(2\\pi)(0.010)(1)}"
        },
        {
          "title": "Calculate the heat-transfer rate",
          "text": "The sum is approximately 0.48836 K/W. Therefore q=24.663/0.48836≈50.5 W. Official interval: 49.5–51.5 W.",
          "equation": "Q=\\frac{24.663}{0.48836}\\approx50.5\\ \\mathrm W"
        }
      ],
      "check": "The terminal differences are 30 K and 20 K; the LMTD 24.66 K lies between them. Wall conduction is small compared with the two film resistances.",
      "trap": ""
    },
    "diagrams": [
      {
        "src": "./native-figures/me-g26-55-diagram-1.svg",
        "alt": "Counterflow heat exchanger with both fluid directions and inlet/outlet temperatures"
      }
    ],
    "tables": [],
    "places": 1,
    "unit": "W",
    "id": "me-g26-55",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q55",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "W",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "The figure is counterflow: hot fluid changes 60→40°C and cold fluid 20→30°C. Terminal temperature differences are 60−30=30 K and 40−20=20 K. \\Delta T_1=60-30=30\\ \\mathrm K,\\quad\\Delta T_2=40-20=20\\ \\mathrm K",
      "ΔTlm=(30−20)/ln(30/20)=24.663 K. \\Delta T_{\\mathrm{lm}}=\\frac{30-20}{\\ln(30/20)}=24.663\\ \\mathrm K",
      "Thermal resistance is 1/(h 1 2πroL)+ln(ro/ri)/(2πkL)+1/(h 2 2πriL), with ro=0.011 m, ri=0.010 m, L=1 m, h 1=50 and h 2=80 W/m²K. R=\\frac1{50(2\\pi)(0.011)(1)}+\\frac{\\ln(0.011/0.010)}{2\\pi(386)(1)}+\\frac1{80(2\\pi)(0.010)(1)}",
      "The sum is approximately 0.48836 K/W. Therefore q=24.663/0.48836≈50.5 W. Official interval: 49.5–51.5 W. Q=\\frac{24.663}{0.48836}\\approx50.5\\ \\mathrm W"
    ]
  },
  {
    "number": 56,
    "topic": "me-thermo",
    "key": "396:406",
    "answer": "399.60 kW",
    "page": 43,
    "prompt": "A reactor discharges liquid at 250°C and 100 L/min into an environment at 25°C. For the stated temperature range, density is 1000 kg/m³ and specific heat 4.18 kJ/(kg·K). Find the exergy flow rate associated with the hot liquid stream in kW, rounded to two decimals.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Find maximum useful work relative to the environment, rather than merely the stream’s heat content.",
      "principle": "Thermal flow exergy of an incompressible constant-specific-heat liquid equals its enthalpy excess minus ambient temperature times entropy excess.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Neglect pressure, kinetic and potential exergy. For constant cp, physical thermal flow exergy per mass is cp[(T−T 0)−T 0 ln(T/T 0)].",
          "equation": "b=c_p\\left[(T-T_0)-T_0\\ln\\frac T{T_0}\\right]"
        },
        {
          "title": "Apply the stated conditions",
          "text": "Use absolute temperatures T=523.15 K and T 0=298.15 K. Mass flow is 100 L/min × 0.001 m³/L ×1000 kg/m³ /60 = 1.6667 kg/s.",
          "equation": "\\dot m=\\frac{100(10^{-3})(1000)}{60}=1.6667\\ \\mathrm{kg/s}"
        },
        {
          "title": "Calculate the result",
          "text": "Multiply by cp=4.18 kJ/(kg K): exergy rate=(1.6667)(4.18)[225−298.15 ln(523.15/298.15)]≈400 kW. This is less than the thermal energy rate because the heat is not fully convertible to work.",
          "equation": "\\dot B=1.6667(4.18)\\left[225-298.15\\ln\\frac{523.15}{298.15}\\right]=399.60\\ \\mathrm{kW}"
        },
        {
          "title": "Check the interpretation",
          "text": "The thermal energy excess is 1567.5 kW, but the exergy is only about 399.6 kW. Heat at finite temperature is not fully convertible into useful work."
        }
      ],
      "check": "The thermal energy excess is 1567.5 kW, but the exergy is only about 399.6 kW. Heat at finite temperature is not fully convertible into useful work.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "kW",
    "id": "me-g26-56",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q56",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "kW",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Neglect pressure, kinetic and potential exergy. For constant cp, physical thermal flow exergy per mass is cp[(T−T 0)−T 0 ln(T/T 0)]. b=c_p\\left[(T-T_0)-T_0\\ln\\frac T{T_0}\\right]",
      "Use absolute temperatures T=523.15 K and T 0=298.15 K. Mass flow is 100 L/min × 0.001 m³/L ×1000 kg/m³ /60 = 1.6667 kg/s. \\dot m=\\frac{100(10^{-3})(1000)}{60}=1.6667\\ \\mathrm{kg/s}",
      "Multiply by cp=4.18 kJ/(kg K): exergy rate=(1.6667)(4.18)[225−298.15 ln(523.15/298.15)]≈400 kW. This is less than the thermal energy rate because the heat is not fully convertible to work. \\dot B=1.6667(4.18)\\left[225-298.15\\ln\\frac{523.15}{298.15}\\right]=399.60\\ \\mathrm{kW}",
      "The thermal energy excess is 1567.5 kW, but the exergy is only about 399.6 kW. Heat at finite temperature is not fully convertible into useful work."
    ]
  },
  {
    "number": 57,
    "topic": "me-thermo",
    "key": "11:11.90",
    "answer": "About 11.39 cm",
    "page": 43,
    "prompt": "A rigid closed vertical cylinder of diameter 15 cm contains 5 kg of water at 80°C with quality 0.10. It is heated to 130°C. Assume liquid and vapour are separated by a horizontal interface. Using the saturation properties below, find the fall in liquid level in cm, rounded to two decimals.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Find the final quality, calculate the initial and final liquid volumes, then convert their difference into a level change.",
      "principle": "The total specific volume stays constant in a rigid closed vessel, but the liquid mass fraction changes with saturation temperature.",
      "steps": [
        {
          "title": "Find the fixed mixture volume",
          "text": "The initial mixture specific volume is v=(1−0.1)0.001029+0.1×3.4053=0.3414561 m³/kg. Rigid volume and fixed mass keep v constant.",
          "equation": "v=(1-x_1)v_{f1}+x_1v_{g1}=0.3414561\\ \\mathrm{m^3/kg}"
        },
        {
          "title": "Find the final vapour quality",
          "text": "At 130°C, quality x 2=(v−vf 2)/(vg 2−vf 2)=(0.3414561−0.001070)/(0.66808−0.001070)≈0.5103.",
          "equation": "x_2=\\frac{v-v_{f2}}{v_{g2}-v_{f2}}\\approx0.5103"
        },
        {
          "title": "Find the liquid volumes",
          "text": "Initial liquid volume is 5(0.9)0.001029=0.0046305 m³. Final liquid volume is 5(1−x 2)0.001070≈0.002620 m³.",
          "equation": "V_{\\ell1}=5(0.9)(0.001029),\\quad V_{\\ell2}=5(1-x_2)(0.001070)"
        },
        {
          "title": "Convert volume change into level change",
          "text": "Divide their difference by vessel area π(0.15)²/4 and convert metres to centimetres. The level falls about 11.39 cm. Use liquid volume, not total mixture volume, for the interface height.",
          "equation": "\\Delta H=\\frac{V_{\\ell1}-V_{\\ell2}}{\\pi(0.15)^2/4}\\approx0.1139\\ \\mathrm m=11.39\\ \\mathrm{cm}"
        }
      ],
      "check": "Total mixture volume stays fixed. The interface moves because the amounts and specific volumes of the liquid and vapour phases change.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [
      {
        "headers": [
          "T(°C)",
          "\\(v_f\\)(m³/kg)",
          "\\(v_g\\)(m³/kg)",
          "\\(u_f\\)(kJ/kg)",
          "\\(u_g\\)(kJ/kg)"
        ],
        "rows": [
          [
            "80",
            "0.001029",
            "3.4053",
            "334.97",
            "2481.60"
          ],
          [
            "130",
            "0.001070",
            "0.66808",
            "546.10",
            "2539.50"
          ]
        ]
      }
    ],
    "places": 2,
    "unit": "cm",
    "id": "me-g26-57",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q57",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "cm",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "The initial mixture specific volume is v=(1−0.1)0.001029+0.1×3.4053=0.3414561 m³/kg. Rigid volume and fixed mass keep v constant. v=(1-x_1)v_{f1}+x_1v_{g1}=0.3414561\\ \\mathrm{m^3/kg}",
      "At 130°C, quality x 2=(v−vf 2)/(vg 2−vf 2)=(0.3414561−0.001070)/(0.66808−0.001070)≈0.5103. x_2=\\frac{v-v_{f2}}{v_{g2}-v_{f2}}\\approx0.5103",
      "Initial liquid volume is 5(0.9)0.001029=0.0046305 m³. Final liquid volume is 5(1−x 2)0.001070≈0.002620 m³. V_{\\ell1}=5(0.9)(0.001029),\\quad V_{\\ell2}=5(1-x_2)(0.001070)",
      "Divide their difference by vessel area π(0.15)²/4 and convert metres to centimetres. The level falls about 11.39 cm. Use liquid volume, not total mixture volume, for the interface height. \\Delta H=\\frac{V_{\\ell1}-V_{\\ell2}}{\\pi(0.15)^2/4}\\approx0.1139\\ \\mathrm m=11.39\\ \\mathrm{cm}"
    ]
  },
  {
    "number": 58,
    "topic": "me-hydraulic",
    "key": "57.5:61.5",
    "answer": "\\(59.4^\\circ\\)",
    "page": 43,
    "prompt": "An inward-flow reaction turbine has inlet outer diameter 1 m and runs at 600 RPM. At inlet, the normal(flow) component of absolute velocity is 10 m/s. The guide-blade angle is 15° to the tangent. Find the inlet runner-vane angle in degrees, rounded to one decimal place.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Distinguish the guide angle of absolute velocity from the runner angle of relative velocity.",
      "principle": "Use the absolute inlet triangle to find whirl velocity, then subtract blade speed to form the relative inlet triangle.",
      "steps": [
        {
          "title": "Calculate runner speed",
          "text": "Runner peripheral speed is u=πDN/60=π×1×600/60=31.416 m/s. Inlet flow or normal velocity is Vf=10 m/s.",
          "equation": "u=\\frac{\\pi DN}{60}=31.416\\ \\mathrm{m/s}"
        },
        {
          "title": "Find absolute whirl velocity",
          "text": "The guide angle is measured to the tangent, so whirl velocity Vw=Vf cot 15°=37.321 m/s.",
          "equation": "V_w=V_f\\cot\\alpha=10\\cot15^\\circ=37.321\\ \\mathrm{m/s}"
        },
        {
          "title": "Form the relative-velocity triangle",
          "text": "For the inlet relative-velocity triangle, tanβ=Vf/(Vw−u)=10/(37.321−31.416)=1.6936.",
          "equation": "\\tan\\beta=\\frac{V_f}{V_w-u}=\\frac{10}{37.321-31.416}"
        },
        {
          "title": "Calculate the vane angle",
          "text": "Hence β≈59.4° (within the official 57.5–61.5° interval). The runner angle is obtained from relative velocity, not the absolute guide angle.",
          "equation": "\\beta=59.44^\\circ\\approx59.4^\\circ"
        }
      ],
      "check": "The inlet whirl speed is 37.32 m/s, greater than the 31.42 m/s blade speed. Their difference determines the relative tangential component.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 1,
    "unit": "degrees",
    "id": "me-g26-58",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q58",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "degrees",
      "places": 1
    },
    "choiceDiagrams": [],
    "steps": [
      "Runner peripheral speed is u=πDN/60=π×1×600/60=31.416 m/s. Inlet flow or normal velocity is Vf=10 m/s. u=\\frac{\\pi DN}{60}=31.416\\ \\mathrm{m/s}",
      "The guide angle is measured to the tangent, so whirl velocity Vw=Vf cot 15°=37.321 m/s. V_w=V_f\\cot\\alpha=10\\cot15^\\circ=37.321\\ \\mathrm{m/s}",
      "For the inlet relative-velocity triangle, tanβ=Vf/(Vw−u)=10/(37.321−31.416)=1.6936. \\tan\\beta=\\frac{V_f}{V_w-u}=\\frac{10}{37.321-31.416}",
      "Hence β≈59.4° (within the official 57.5–61.5° interval). The runner angle is obtained from relative velocity, not the absolute guide angle. \\beta=59.44^\\circ\\approx59.4^\\circ"
    ]
  },
  {
    "number": 59,
    "topic": "me-manufacturing",
    "key": "0.59:0.63",
    "answer": "0.61",
    "page": 43,
    "prompt": "During deep drawing, a rectangular sheet stretches 30% in length and reduces 15% in thickness. Assuming volume constancy, find its normal anisotropy, rounded to two decimals.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Use volume conservation to find width strain before forming the strain ratio.",
      "principle": "Finite deformation requires logarithmic strains. Normal anisotropy is width true strain divided by thickness true strain.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Use true strains: εl=ln 1.30=0.26236 and εt=ln 0.85=−0.16252.",
          "equation": "\\varepsilon_l=\\ln1.30=0.26236,\\quad\\varepsilon_t=\\ln0.85=-0.16252"
        },
        {
          "title": "Apply the stated conditions",
          "text": "Plastic volume constancy gives εl+εw+εt=0, hence εw=−0.09985.",
          "equation": "\\varepsilon_w=-(\\varepsilon_l+\\varepsilon_t)=-0.09985"
        },
        {
          "title": "Calculate the result",
          "text": "Normal anisotropy r=εw/εt=(−0.09985)/(−0.16252)=0.6143, rounded to 0.61. Engineering percentage strains cannot be directly substituted into this finite-strain ratio.",
          "equation": "r=\\frac{\\varepsilon_w}{\\varepsilon_t}=0.6143\\approx0.61"
        },
        {
          "title": "Check the interpretation",
          "text": "Both width and thickness strains are negative, so their ratio is positive. Using engineering percentage strains directly would not enforce finite-strain volume conservation correctly."
        }
      ],
      "check": "Both width and thickness strains are negative, so their ratio is positive. Using engineering percentage strains directly would not enforce finite-strain volume conservation correctly.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-59",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q59",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Use true strains: εl=ln 1.30=0.26236 and εt=ln 0.85=−0.16252. \\varepsilon_l=\\ln1.30=0.26236,\\quad\\varepsilon_t=\\ln0.85=-0.16252",
      "Plastic volume constancy gives εl+εw+εt=0, hence εw=−0.09985. \\varepsilon_w=-(\\varepsilon_l+\\varepsilon_t)=-0.09985",
      "Normal anisotropy r=εw/εt=(−0.09985)/(−0.16252)=0.6143, rounded to 0.61. Engineering percentage strains cannot be directly substituted into this finite-strain ratio. r=\\frac{\\varepsilon_w}{\\varepsilon_t}=0.6143\\approx0.61",
      "Both width and thickness strains are negative, so their ratio is positive. Using engineering percentage strains directly would not enforce finite-strain volume conservation correctly."
    ]
  },
  {
    "number": 60,
    "topic": "me-industrial",
    "key": "572:572",
    "answer": "572 units",
    "page": 43,
    "prompt": "Casting demand is 500 units in January 2026 and 635 in February 2026. The January forecast is 250 units. With exponential-smoothing constant 0.7, find the March forecast as an integer.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Perform two successive updates, not one update directly from the January forecast to March.",
      "principle": "Exponential smoothing updates a forecast using the current actual demand and current forecast. Carry the updated forecast into the next month.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Use F_next=αA_current+(1−α)F_current. January actual is 500 and January forecast 250, with α=0.7.",
          "equation": "F_{n+1}=\\alpha A_n+(1-\\alpha)F_n"
        },
        {
          "title": "Apply the stated conditions",
          "text": "February forecast is 0.7×500+0.3×250=425.",
          "equation": "F_{\\mathrm{Feb}}=0.7(500)+0.3(250)=425"
        },
        {
          "title": "Calculate the result",
          "text": "March forecast is 0.7×635+0.3×425=444.5+127.5=572. Use the updated February forecast in the second step.",
          "equation": "F_{\\mathrm{Mar}}=0.7(635)+0.3(425)=572"
        },
        {
          "title": "Check the interpretation",
          "text": "The March forecast 572 lies between the February forecast 425 and February demand 635, as a convex weighted average should."
        }
      ],
      "check": "The March forecast 572 lies between the February forecast 425 and February demand 635, as a convex weighted average should.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 0,
    "unit": "units",
    "id": "me-g26-60",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q60",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "units",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Use F_next=αA_current+(1−α)F_current. January actual is 500 and January forecast 250, with α=0.7. F_{n+1}=\\alpha A_n+(1-\\alpha)F_n",
      "February forecast is 0.7×500+0.3×250=425. F_{\\mathrm{Feb}}=0.7(500)+0.3(250)=425",
      "March forecast is 0.7×635+0.3×425=444.5+127.5=572. Use the updated February forecast in the second step. F_{\\mathrm{Mar}}=0.7(635)+0.3(425)=572",
      "The March forecast 572 lies between the February forecast 425 and February demand 635, as a convex weighted average should."
    ]
  },
  {
    "number": 61,
    "topic": "me-industrial",
    "key": "1353:1355",
    "answer": "1354 units/order",
    "page": 44,
    "prompt": "Annual demand is 10000 units. Ordering cost is₹550/order, and holding cost is₹0.50/unit/month. Demand is fixed and shortages are prohibited. Find the classical economic order quantity in units/order, rounded to the nearest integer.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Convert the monthly holding charge to an annual charge, then compute the cost-minimizing lot size.",
      "principle": "The EOQ model balances annual ordering and holding costs. All time units must be consistent.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Put all cost and demand data on one time basis. Annual holding cost H=0.50×12=6 rupees per unit-year. Annual demand D=10000 and order cost S=550 rupees/order.",
          "equation": "H=0.50(12)=6\\ \\text{rupees per unit-year}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "The classical no-shortage EOQ is Q*=√(2 DS/H).",
          "equation": "Q^*=\\sqrt{\\frac{2DS}{H}}"
        },
        {
          "title": "Calculate the result",
          "text": "Q*=√(2×10000×550/6)=1354.006, rounded to 1354 units/order. Using 0.50 with annual demand would overestimate the lot size.",
          "equation": "Q^*=\\sqrt{\\frac{2(10000)(550)}6}=1354.006\\approx1354"
        },
        {
          "title": "Check the interpretation",
          "text": "AtQ≈1354, annual ordering costDS/Q and holding costHQ/2 are approximately equal. This is an independent EOQ optimality check."
        }
      ],
      "check": "AtQ≈1354, annual ordering costDS/Q and holding costHQ/2 are approximately equal. This is an independent EOQ optimality check.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 0,
    "unit": "units/order",
    "id": "me-g26-61",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q61",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "units/order",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Put all cost and demand data on one time basis. Annual holding cost H=0.50×12=6 rupees per unit-year. Annual demand D=10000 and order cost S=550 rupees/order. H=0.50(12)=6\\ \\text{rupees per unit-year}",
      "The classical no-shortage EOQ is Q*=√(2 DS/H). Q^*=\\sqrt{\\frac{2DS}{H}}",
      "Q*=√(2×10000×550/6)=1354.006, rounded to 1354 units/order. Using 0.50 with annual demand would overestimate the lot size. Q^*=\\sqrt{\\frac{2(10000)(550)}6}=1354.006\\approx1354",
      "AtQ≈1354, annual ordering costDS/Q and holding costHQ/2 are approximately equal. This is an independent EOQ optimality check."
    ]
  },
  {
    "number": 62,
    "topic": "me-materials",
    "key": "0.12:0.16",
    "answer": "0.14 nm",
    "page": 44,
    "prompt": "A metal has anFCC crystal structure, density 2.71 g/cm³, and molar mass 26.98 g/mol. Avogadro’s number is 6.023×10²³ mol⁻¹. Find its atomic radius in nm, rounded to two decimals.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Combine mass per unit cell with cell volume, then apply the FCC geometry relation.",
      "principle": "FCC has four atoms per unit cell, and atoms touch along the face diagonal. Use density to find the cell edge before converting to atomic radius.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "An FCC unit cell contains 4 atoms. With density ρ and molar mass M, a³=4 M/(ρNA), using grams and centimetres consistently.",
          "equation": "a^3=\\frac{4M}{\\rho N_A}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "a=[4×26.98/(2.71×6.023×10^23)]^(1/3)≈4.04×10^−8 cm=0.404 nm.",
          "equation": "a=\\left[\\frac{4(26.98)}{2.71(6.023\\times10^{23})}\\right]^{1/3}=4.04\\times10^{-8}\\ \\mathrm{cm}"
        },
        {
          "title": "Calculate the result",
          "text": "Atoms touch along the face diagonal, so 4 r=√2 a. Thus r=a/(2√2)≈0.143 nm, rounded to 0.14 nm.",
          "equation": "4r=\\sqrt2a\\quad\\Rightarrow\\quad r\\approx0.143\\ \\mathrm{nm}\\approx0.14\\ \\mathrm{nm}"
        },
        {
          "title": "Check the interpretation",
          "text": "The resulting radius isabout 0.143 nm, physically consistent with a metallic atomic size. Unit conversion from centimetres to nanometres is essential."
        }
      ],
      "check": "The resulting radius isabout 0.143 nm, physically consistent with a metallic atomic size. Unit conversion from centimetres to nanometres is essential.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "nm",
    "id": "me-g26-62",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q62",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "nm",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "An FCC unit cell contains 4 atoms. With density ρ and molar mass M, a³=4 M/(ρNA), using grams and centimetres consistently. a^3=\\frac{4M}{\\rho N_A}",
      "a=[4×26.98/(2.71×6.023×10^23)]^(1/3)≈4.04×10^−8 cm=0.404 nm. a=\\left[\\frac{4(26.98)}{2.71(6.023\\times10^{23})}\\right]^{1/3}=4.04\\times10^{-8}\\ \\mathrm{cm}",
      "Atoms touch along the face diagonal, so 4 r=√2 a. Thus r=a/(2√2)≈0.143 nm, rounded to 0.14 nm. 4r=\\sqrt2a\\quad\\Rightarrow\\quad r\\approx0.143\\ \\mathrm{nm}\\approx0.14\\ \\mathrm{nm}",
      "The resulting radius isabout 0.143 nm, physically consistent with a metallic atomic size. Unit conversion from centimetres to nanometres is essential."
    ]
  },
  {
    "number": 63,
    "topic": "me-manufacturing",
    "key": "571:574",
    "answer": "\\(572.15\\ \\mathrm N\\)",
    "page": 44,
    "prompt": "In orthogonal turning with a single-point tool, feed is 0.24 mm/rev and uncut chip thickness is 0.23 mm. The shear angle is 20°. Tangential and machine radial force components are 800 N and 150 N. Find the shear force in N, rounded to two decimals.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Convert the radial force to the orthogonal thrust, then resolve cutting and thrust forces along the shear plane.",
      "principle": "The machine radial force is not directly the thrust in the orthogonal cutting plane. Determine the cutting-edge angle from feed and uncut thickness before resolving forces.",
      "steps": [
        {
          "title": "Find the cutting-edge angle",
          "text": "Uncut chip thickness is the projection of feed normal to the principal cutting edge. Use that geometry to determine the angleκ.",
          "equation": "\\sin\\kappa=\\frac{t_1}{f}=\\frac{0.23}{0.24}"
        },
        {
          "title": "Convert radial force into thrust",
          "text": "The machine radial component is the projection of the orthogonal-plane thrust. Divide bycosκ to obtain the force that belongs in the cutting-force circle.",
          "equation": "F_t=\\frac{F_r}{\\cos\\kappa}=\\frac{150}{\\sqrt{1-(0.23/0.24)^2}}\\approx525.11\\ \\mathrm N"
        },
        {
          "title": "Resolve along the shear plane",
          "text": "Resolve the tangential cutting force and orthogonal thrust along the shear plane. Their projections oppose each other for the stated cutting-force convention.",
          "equation": "F_s=F_c\\cos\\phi-F_t\\sin\\phi"
        },
        {
          "title": "Substitute and calculate",
          "text": "Insert the correct orthogonal thrust and shear angle. The resulting force lies in the official accepted interval 571–574 N.",
          "equation": "F_s=800\\cos20^\\circ-525.11\\sin20^\\circ=572.15\\ \\mathrm N"
        }
      ],
      "check": "Directly inserting 150 N as orthogonal thrust would give 700.45 N, outside the official range. The geometric conversion gives 572.15 N.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "N",
    "id": "me-g26-63",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q63",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "N",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "Uncut chip thickness is the projection of feed normal to the principal cutting edge. Use that geometry to determine the angleκ. \\sin\\kappa=\\frac{t_1}{f}=\\frac{0.23}{0.24}",
      "The machine radial component is the projection of the orthogonal-plane thrust. Divide bycosκ to obtain the force that belongs in the cutting-force circle. F_t=\\frac{F_r}{\\cos\\kappa}=\\frac{150}{\\sqrt{1-(0.23/0.24)^2}}\\approx525.11\\ \\mathrm N",
      "Resolve the tangential cutting force and orthogonal thrust along the shear plane. Their projections oppose each other for the stated cutting-force convention. F_s=F_c\\cos\\phi-F_t\\sin\\phi",
      "Insert the correct orthogonal thrust and shear angle. The resulting force lies in the official accepted interval 571–574 N. F_s=800\\cos20^\\circ-525.11\\sin20^\\circ=572.15\\ \\mathrm N"
    ]
  },
  {
    "number": 64,
    "topic": "me-manufacturing",
    "key": "0.29:0.33",
    "answer": "0.31",
    "page": 44,
    "prompt": "At 200 RPM, a drill can produce 150 identical through-holes before failure. At 300 RPM it can produce 60 holes before failure. All other parameters are unchanged. Find the exponent in Taylor’s tool-life law, rounded to two decimals.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Convert holes-per-tool into a tool-life ratio, then solve the logarithmic speed–life relation.",
      "principle": "Taylor’s law uses cutting time, not number of holes. At fixed feed per revolution and hole depth, time per hole varies inversely with RPM.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "For the same drill diameter, cutting-speed ratio V 2/V 1=N 2/N 1=300/200=1.5.",
          "equation": "\\frac{V_2}{V_1}=\\frac{N_2}{N_1}=1.5"
        },
        {
          "title": "Apply the stated conditions",
          "text": "At fixed feed per revolution and hole depth, time per hole is inversely proportional to RPM. Tool-life ratio T 1/T 2=(150/200)/(60/300)=3.75.",
          "equation": "\\frac{T_1}{T_2}=\\frac{150/200}{60/300}=3.75"
        },
        {
          "title": "Calculate the result",
          "text": "Taylor’s equation V T^n=C gives n=ln(V 2/V 1)/ln(T 1/T 2)=ln 1.5/ln 3.75≈0.3068, rounded to 0.31. Hole count alone is not tool life in minutes.",
          "equation": "n=\\frac{\\ln(V_2/V_1)}{\\ln(T_1/T_2)}=\\frac{\\ln1.5}{\\ln3.75}=0.3068\\approx0.31"
        },
        {
          "title": "Check the interpretation",
          "text": "Higher speed produces shorter tool life. The positive exponentabout 0.31 is consistent withV increasing asT decreases."
        }
      ],
      "check": "Higher speed produces shorter tool life. The positive exponentabout 0.31 is consistent withV increasing asT decreases.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [],
    "places": 2,
    "unit": "",
    "id": "me-g26-64",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q64",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "",
      "places": 2
    },
    "choiceDiagrams": [],
    "steps": [
      "For the same drill diameter, cutting-speed ratio V 2/V 1=N 2/N 1=300/200=1.5. \\frac{V_2}{V_1}=\\frac{N_2}{N_1}=1.5",
      "At fixed feed per revolution and hole depth, time per hole is inversely proportional to RPM. Tool-life ratio T 1/T 2=(150/200)/(60/300)=3.75. \\frac{T_1}{T_2}=\\frac{150/200}{60/300}=3.75",
      "Taylor’s equation V T^n=C gives n=ln(V 2/V 1)/ln(T 1/T 2)=ln 1.5/ln 3.75≈0.3068, rounded to 0.31. Hole count alone is not tool life in minutes. n=\\frac{\\ln(V_2/V_1)}{\\ln(T_1/T_2)}=\\frac{\\ln1.5}{\\ln3.75}=0.3068\\approx0.31",
      "Higher speed produces shorter tool life. The positive exponentabout 0.31 is consistent withV increasing asT decreases."
    ]
  },
  {
    "number": 65,
    "topic": "me-or",
    "key": "22:22",
    "answer": "22 weeks",
    "page": 44,
    "prompt": "The activities of a PERT network have the optimistic, most-likely, and pessimistic times listed below. Find the expected project length inweeks, as an integer.",
    "type": "NAT",
    "choices": [],
    "solution": {
      "given": [],
      "find": "Find project duration from the critical path; do not add activities running on different paths.",
      "principle": "Compute each activity’s PERT mean, then perform a forward pass through the network to identify the longest path.",
      "steps": [
        {
          "title": "Identify the governing relation",
          "text": "Evaluate each expected activity duration te=(to+4 tm+tp)/6. This gives 1–2:5, 1–3:4, 1–4:5, 2–5:6, 3–4:6, 3–5:3, 4–5:7 and 5–6:5 weeks.",
          "equation": "t_e=\\frac{t_o+4t_m+t_p}{6}"
        },
        {
          "title": "Apply the stated conditions",
          "text": "Forward-pass earliest times: E 1=0, E 2=5, E 3=4 and E 4=max(5,4+6)=10.",
          "equation": "E_1=0,\\quad E_2=5,\\quad E_3=4,\\quad E_4=\\max(5,4+6)=10"
        },
        {
          "title": "Calculate the result",
          "text": "E 5=max(E 2+6,E 3+3,E 4+7)=max(11,7,17)=17. E 6=17+5=22.",
          "equation": "E_5=\\max(5+6,4+3,10+7)=17,\\qquad E_6=17+5=22"
        },
        {
          "title": "Complete the calculation",
          "text": "The critical path is 1–3–4–5–6, with expected length 4+6+7+5=22 weeks. Do not sum every network activity.",
          "equation": "1\\to3\\to4\\to5\\to6:\\quad4+6+7+5=22\\ \\text{weeks}"
        }
      ],
      "check": "The critical path 1–3–4–5–6 has duration 4+6+7+5=22 weeks. Alternative paths are shorter.",
      "trap": ""
    },
    "diagrams": [],
    "tables": [
      {
        "headers": [
          "Activity",
          "\\(t_o\\)(weeks)",
          "\\(t_m\\)(weeks)",
          "\\(t_p\\)(weeks)"
        ],
        "rows": [
          [
            "1–2",
            "2",
            "4",
            "12"
          ],
          [
            "1–3",
            "2",
            "4",
            "6"
          ],
          [
            "1–4",
            "3",
            "4",
            "11"
          ],
          [
            "2–5",
            "3",
            "6",
            "9"
          ],
          [
            "3–4",
            "2",
            "5",
            "14"
          ],
          [
            "3–5",
            "3",
            "3",
            "3"
          ],
          [
            "4–5",
            "3",
            "6",
            "15"
          ],
          [
            "5–6",
            "2",
            "5",
            "8"
          ]
        ]
      }
    ],
    "places": 0,
    "unit": "weeks",
    "id": "me-g26-65",
    "paperId": "me-gate-2026",
    "ref": "GATE ME 2026 · Q65",
    "exam": "gate",
    "file": "me/ME2026.pdf",
    "native": true,
    "response": {
      "type": "NAT",
      "unit": "weeks",
      "places": 0
    },
    "choiceDiagrams": [],
    "steps": [
      "Evaluate each expected activity duration te=(to+4 tm+tp)/6. This gives 1–2:5, 1–3:4, 1–4:5, 2–5:6, 3–4:6, 3–5:3, 4–5:7 and 5–6:5 weeks. t_e=\\frac{t_o+4t_m+t_p}{6}",
      "Forward-pass earliest times: E 1=0, E 2=5, E 3=4 and E 4=max(5,4+6)=10. E_1=0,\\quad E_2=5,\\quad E_3=4,\\quad E_4=\\max(5,4+6)=10",
      "E 5=max(E 2+6,E 3+3,E 4+7)=max(11,7,17)=17. E 6=17+5=22. E_5=\\max(5+6,4+3,10+7)=17,\\qquad E_6=17+5=22",
      "The critical path is 1–3–4–5–6, with expected length 4+6+7+5=22 weeks. Do not sum every network activity. 1\\to3\\to4\\to5\\to6:\\quad4+6+7+5=22\\ \\text{weeks}"
    ]
  }
];
export const nativeGatePapers = [
  {
    "id": "me-gate-2026",
    "title": "2026",
    "file": "me/ME2026.pdf",
    "year": 2026,
    "session": null
  },
  {
    "id": "me-gate-2025",
    "title": "2025",
    "file": "me/ME2025.pdf",
    "year": 2025,
    "session": null
  },
  {
    "id": "me-gate-2024",
    "title": "2024",
    "file": "me/ME2024.pdf",
    "year": 2024,
    "session": null
  },
  {
    "id": "me-gate-2023",
    "title": "2023",
    "file": "me/ME2023.pdf",
    "year": 2023,
    "session": null
  }
];
