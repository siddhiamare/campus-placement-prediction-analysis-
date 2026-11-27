import { CompanyHiringGuide } from '../types';

export const companiesData: CompanyHiringGuide[] = [
  {
    id: 'google',
    name: 'Google',
    logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=128&auto=format&fit=crop&q=80',
    tier: 'Tier 1 Tech',
    headquarters: 'Mountain View, CA / Bengaluru & Hyderabad, India',
    avgPackage: '₹35 - ₹55 LPA (L3 / SDE-1)',
    eligibility: {
      cgpaCutoff: '6.5+ CGPA or No minimum CGPA bar (skills prioritized)',
      branches: ['All engineering & computing disciplines welcome', 'CSE / IT / ECE / EE'],
      backlogPolicy: 'No active backlogs at the time of joining',
      gapAllowed: 'Up to 2 years education gap permitted with valid justification'
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Online Assessment (OA / Coding Challenge)',
        duration: '90 Minutes',
        description: 'Conducted on Google proprietary testing platform. Contains 2 algorithmic problems requiring optimal time & space complexity.',
        syllabus: ['Graphs (Dijkstra, BFS/DFS)', 'Dynamic Programming (2D, Bitmask)', 'Segment Trees / Binary Indexed Trees', 'String Algorithms'],
        tips: 'Google tests for edge cases extensively. Focus on writing clean, modular code with proper variable naming and optimal O(N) or O(N log N) solutions.'
      },
      {
        roundNumber: 2,
        title: 'Technical Round 1 (DSA & Problem Solving)',
        duration: '45 - 60 Minutes',
        description: 'Live coding on Google Docs / Interview Portal without IDE auto-complete. 1-2 medium to hard algorithmic questions.',
        syllabus: ['Binary Search on Answer', 'Trees & LCA', 'Graph Traversals', 'Sliding Window'],
        tips: 'Always communicate your thought process before writing a single line of code. State brute force, then optimize to target complexity.'
      },
      {
        roundNumber: 3,
        title: 'Technical Round 2 (Data Structures & Systems)',
        duration: '45 - 60 Minutes',
        description: 'Deep dive into algorithmic optimization, memory management, and data structure selection.',
        syllabus: ['Trie', 'Heaps & Priority Queues', 'DP on Trees', 'Concurrency & Hash Tables'],
        tips: 'Discuss trade-offs between time and space complexities openly.'
      },
      {
        roundNumber: 4,
        title: 'Googliness & Leadership (Behavioral)',
        duration: '45 Minutes',
        description: 'Focuses on Google’s cultural values: intellectual humility, thriving in ambiguity, bias to action, and inclusive teamwork.',
        syllabus: ['STAR Method responses', 'Ethical dilemmas in tech', 'Handling workplace conflict'],
        tips: 'Use the STAR format. Emphasize doing the right thing for users and collaborating empathetically with cross-functional peers.'
      }
    ],
    oaPattern: {
      totalDuration: '90 Mins',
      sections: [
        { name: 'Algorithmic Coding Q1', questions: 1, markingScheme: '50 marks (Passed test cases)' },
        { name: 'Algorithmic Coding Q2', questions: 1, markingScheme: '50 marks (Passed test cases)' }
      ],
      negativeMarking: false,
      platform: 'Google Internal OA Platform'
    },
    previousYearQuestions: [
      { topic: 'Dynamic Programming', question: 'Find minimum jumps to reach end with maximum power limits', difficulty: 'Medium' },
      { topic: 'Graphs', question: 'Shortest path in a grid with obstacle elimination (K obstacles)', difficulty: 'Hard' },
      { topic: 'Binary Search', question: 'Capacity to ship packages within D days', difficulty: 'Medium' }
    ],
    prepTips: [
      'Master LeetCode Medium to Hard problems with emphasis on Graphs and DP.',
      'Practice coding on plain text documents (Google Docs) without syntax highlighting or autocomplete.',
      'Prepare 4-5 STAR stories demonstrating leadership, handling failure, and collaborating under ambiguity.'
    ]
  },
  {
    id: 'amazon',
    name: 'Amazon',
    logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=128&auto=format&fit=crop&q=80',
    tier: 'Tier 1 Tech',
    headquarters: 'Seattle, WA / Bengaluru, Hyderabad, Chennai',
    avgPackage: '₹28 - ₹45 LPA (SDE-1)',
    eligibility: {
      cgpaCutoff: '6.5+ or 7.0+ CGPA in Bachelor’s degree',
      branches: ['CSE, IT, ECE, EE, and related technical branches'],
      backlogPolicy: 'No active backlogs at time of joining',
      gapAllowed: 'Up to 1-2 years allowed with explanation'
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Online Assessment (OA1 & OA2)',
        duration: '105 Minutes',
        description: 'Part 1: 2 Coding Problems (70 mins). Part 2: Work Style Assessment / Leadership Principles simulation (35 mins).',
        syllabus: ['Arrays, Strings, Hash Maps', 'Two Pointers, Sliding Window', 'Trees, BFS/DFS', 'Amazon 16 Leadership Principles'],
        tips: 'Do not neglect the Leadership Principles section! Amazon weighs LP responses equally with coding scores.'
      },
      {
        roundNumber: 2,
        title: 'Technical Round 1 (Coding & LP)',
        duration: '60 Minutes',
        description: '15 mins Leadership Principles behavioral questions + 40 mins DSA live coding problem + 5 mins Q&A.',
        syllabus: ['Binary Trees, Heaps, Graph BFS', 'STAR stories for Customer Obsession & Bias for Action'],
        tips: 'Tie every LP question to a concrete metric and quantify your accomplishments.'
      },
      {
        roundNumber: 3,
        title: 'Technical Round 2 & Low-Level Design (LLD)',
        duration: '60 Minutes',
        description: 'Data Structures problem + Object-Oriented Design (e.g. Design Parking Lot / File System).',
        syllabus: ['Design Patterns', 'OOPs', 'LRU Cache', 'System Concurrency'],
        tips: 'Demonstrate SOLID principles and clean modular class diagrams.'
      },
      {
        roundNumber: 4,
        title: 'Bar Raiser Round',
        duration: '60 Minutes',
        description: 'Conducted by an independent senior leader from a different team to ensure candidate exceeds the 50th percentile bar.',
        syllabus: ['Deep dive into past projects', 'Challenging DSA / Edge case problem', 'Deep LP probe (Frugality, Disagree and Commit)'],
        tips: 'Be prepared for deep follow-up questions probing the root cause of every engineering decision you made.'
      }
    ],
    oaPattern: {
      totalDuration: '105 Mins',
      sections: [
        { name: 'Coding Assessment', questions: 2, timeLimit: '70 Mins', markingScheme: 'Full / Partial points per test case' },
        { name: 'Work Style & LP Survey', questions: 35, timeLimit: '35 Mins', markingScheme: 'LP Fit Score' }
      ],
      negativeMarking: false,
      platform: 'HackerRank / Mettl'
    },
    previousYearQuestions: [
      { topic: 'Arrays & Two Pointers', question: 'Trapping Rain Water and Container With Most Water', difficulty: 'Hard' },
      { topic: 'Design & Hash Map', question: 'Design In-Memory LRU Cache with O(1) get and put', difficulty: 'Medium' },
      { topic: 'BFS / Shortest Path', question: 'Word Ladder and Rotten Oranges matrix simulation', difficulty: 'Medium' }
    ],
    prepTips: [
      'Learn Amazon 16 Leadership Principles by heart and map at least 2 distinct STAR stories to each.',
      'Practice Top Amazon tagged questions on LeetCode focusing on Strings, Trees, and Heaps.'
    ]
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    logo: 'https://images.unsplash.com/photo-1642427749670-f20e2e76ed8c?w=128&auto=format&fit=crop&q=80',
    tier: 'Tier 1 Tech',
    headquarters: 'Redmond, WA / Hyderabad, Bengaluru, Noida',
    avgPackage: '₹26 - ₹42 LPA (L59 / SDE-1)',
    eligibility: {
      cgpaCutoff: '7.0+ CGPA in B.Tech / M.Tech',
      branches: ['CSE, IT, ECE, EEE, Mathematics & Computing'],
      backlogPolicy: 'No active backlogs allowed',
      gapAllowed: 'Max 1 year educational gap'
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Online Assessment',
        duration: '90 - 100 Minutes',
        description: 'Hosted on Codility. 2 to 3 coding questions with heavy focus on clean bug-free code and time constraints.',
        syllabus: ['Arrays & Hash Maps', 'String algorithms', 'Dynamic Programming', 'Trees'],
        tips: 'Codility evaluates code correctness and time complexity strictly. Write clean, helper-function structured code.'
      },
      {
        roundNumber: 2,
        title: 'Technical Round 1 (Data Structures)',
        duration: '45 - 60 Minutes',
        description: 'Coding live with interviewers. Focus on Linked Lists, Binary Trees, and recursion.',
        syllabus: ['Linked List Reversal / Loops', 'Binary Search variations', 'Tree traversals'],
        tips: 'Walk through test cases manually with your interviewer before writing code.'
      },
      {
        roundNumber: 3,
        title: 'Technical Round 2 (Algorithms & OS/DBMS)',
        duration: '45 - 60 Minutes',
        description: 'Algorithmic problem + Core Computer Science fundamentals (Virtual memory, SQL, Multi-threading).',
        syllabus: ['Operating Systems', 'DBMS transactions', 'Graph traversals', 'OOPs'],
        tips: 'Be prepared to explain OS scheduling and memory leak prevention techniques.'
      },
      {
        roundNumber: 4,
        title: 'AA Round (Appropriate Assessment / Hiring Manager)',
        duration: '45 - 60 Minutes',
        description: 'High level design discussion, past project deep dive, and cultural alignment.',
        syllabus: ['Project architecture', 'Growth Mindset', 'System Design fundamentals'],
        tips: 'Demonstrate a growth mindset and passion for learning from engineering mistakes.'
      }
    ],
    oaPattern: {
      totalDuration: '90 Mins',
      sections: [
        { name: 'Codility Algorithmic Coding', questions: 3, timeLimit: '90 Mins', markingScheme: '100% test case correctness' }
      ],
      negativeMarking: false,
      platform: 'Codility'
    },
    previousYearQuestions: [
      { topic: 'Trees', question: 'Serialize and Deserialize a Binary Tree', difficulty: 'Hard' },
      { topic: 'Linked List', question: 'Reverse Nodes in k-Group', difficulty: 'Hard' },
      { topic: 'Strings', question: 'Longest Palindromic Substring', difficulty: 'Medium' }
    ],
    prepTips: [
      'Practice on Codility style problem sets where clean boundary condition checks are tested.',
      'Strongly brush up Core CS concepts: OS paging, deadlock, DBMS indexes, and TCP handshake.'
    ]
  },
  {
    id: 'tcs',
    name: 'Tata Consultancy Services (TCS Ninja / Digital / Prime)',
    logo: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=128&auto=format&fit=crop&q=80',
    tier: 'IT & Consulting',
    headquarters: 'Mumbai, India',
    avgPackage: '₹3.36 LPA (Ninja) | ₹7.0 LPA (Digital) | ₹9.0 - ₹11.5 LPA (Prime)',
    eligibility: {
      cgpaCutoff: '60% or 6.0 CGPA throughout 10th, 12th, Diploma, and Graduation',
      branches: ['All engineering disciplines (B.E. / B.Tech / M.E. / M.Tech / MCA)'],
      backlogPolicy: 'Maximum 1 active backlog permitted during assessment, 0 at joining',
      gapAllowed: 'Up to 24 months gap permitted with documentary proof'
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'TCS NQT (National Qualifier Test) - Online Exam',
        duration: '165 - 190 Minutes',
        description: 'Foundation Section (Ninja) + Advanced Section (Digital & Prime qualification).',
        syllabus: ['Numerical Ability', 'Reasoning Ability', 'Verbal Ability', 'Advanced Quantitative', 'Advanced Coding (2 Problems)'],
        tips: 'There is sectional timing! You cannot switch between sections freely. Time management is crucial.'
      },
      {
        roundNumber: 2,
        title: 'Technical Interview (TR)',
        duration: '30 - 45 Minutes',
        description: 'Questions based on resume projects, programming language basics (C, C++, Java or Python), SQL queries, and basic DSA.',
        syllabus: ['C/Java/Python fundamentals', 'SQL Joins & Group By', 'OOPs 4 Pillars', 'Project Walkthrough'],
        tips: 'Be thoroughly familiar with every bullet point written on your resume.'
      },
      {
        roundNumber: 3,
        title: 'Managerial & HR Interview (MR / HR)',
        duration: '20 - 30 Minutes',
        description: 'Assesses willingness to relocate, shift flexibility, communication skills, and situational maturity.',
        syllabus: ['Why TCS?', 'Willingness for 24/7 rotational shifts', 'Relocation to pan-India locations'],
        tips: 'Always confirm willingness to relocate and learn new technologies eagerly.'
      }
    ],
    oaPattern: {
      totalDuration: '180 Mins',
      sections: [
        { name: 'Foundation Numerical Ability', questions: 20, timeLimit: '25 Mins', markingScheme: '+1 mark' },
        { name: 'Foundation Reasoning Ability', questions: 20, timeLimit: '25 Mins', markingScheme: '+1 mark' },
        { name: 'Foundation Verbal Ability', questions: 25, timeLimit: '25 Mins', markingScheme: '+1 mark' },
        { name: 'Advanced Quantitative & Reasoning', questions: 15, timeLimit: '25 Mins', markingScheme: '+2 marks' },
        { name: 'Advanced Coding (1 Medium + 1 Hard)', questions: 2, timeLimit: '60 Mins', markingScheme: '15 + 30 marks' }
      ],
      negativeMarking: false,
      platform: 'TCS iON platform'
    },
    previousYearQuestions: [
      { topic: 'Basic Math & Arrays', question: 'Count frequency of each element and find unique pairs with sum K', difficulty: 'Easy' },
      { topic: 'Strings & Matrix', question: 'Check if matrix is symmetrical and rotate sub-grid by 90 degrees', difficulty: 'Medium' },
      { topic: 'Greedy & DP', question: 'Minimum coins to make change under specific stock constraints', difficulty: 'Medium' }
    ],
    prepTips: [
      'Practice on sectional timer interfaces to get used to TCS iON platform constraints.',
      'Master aptitude formulas (Time & Work, Profit & Loss, Percentages, Syllogisms).',
      'Solve previous year TCS NQT coding questions in C++ or Java.'
    ]
  },
  {
    id: 'infosys',
    name: 'Infosys (SE / DSE / Specialist Programmer)',
    logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=128&auto=format&fit=crop&q=80',
    tier: 'IT & Consulting',
    headquarters: 'Bengaluru, India',
    avgPackage: '₹3.6 LPA (SE) | ₹6.25 LPA (DSE) | ₹9.5 LPA (Specialist Programmer)',
    eligibility: {
      cgpaCutoff: '65% or 6.5 CGPA in 10th, 12th, and B.Tech',
      branches: ['B.E. / B.Tech / M.Tech in all branches / MCA'],
      backlogPolicy: 'No active backlogs allowed',
      gapAllowed: 'Max 2 years allowed with justification'
    },
    rounds: [
      {
        roundNumber: 1,
        title: 'Infosys Online Test / HackWithInfy',
        duration: '100 - 180 Minutes',
        description: 'For SE role: Aptitude + Pseudo Code + Puzzle Solving. For SP/DSE role: 3 Hard Algorithmic Coding Questions.',
        syllabus: ['Mathematical Critical Thinking', 'Verbal Reasoning', 'Pseudo Code', 'Advanced DP & Graphs (for SP role)'],
        tips: 'Pseudo Code questions test execution tracing of loops and bitwise operations.'
      },
      {
        roundNumber: 2,
        title: 'Technical & HR Composite Interview',
        duration: '30 - 45 Minutes',
        description: 'Coding question walkthrough, DBMS & SQL queries, OOPs concepts, and basic behavioral checks.',
        syllabus: ['SQL Joins and aggregate functions', 'Data Structures (Arrays, Strings, Linked Lists)', 'Resume projects'],
        tips: 'Write neat SQL syntax on notepad and explain edge cases.'
      }
    ],
    oaPattern: {
      totalDuration: '100 Mins (Standard SE)',
      sections: [
        { name: 'Reasoning Ability', questions: 15, timeLimit: '25 Mins', markingScheme: '+1 mark' },
        { name: 'Mathematical Ability', questions: 10, timeLimit: '35 Mins', markingScheme: '+1 mark' },
        { name: 'Verbal Ability', questions: 20, timeLimit: '20 Mins', markingScheme: '+1 mark' },
        { name: 'Pseudo-code', questions: 5, timeLimit: '10 Mins', markingScheme: '+2 marks' },
        { name: 'Numerical Puzzles', questions: 4, timeLimit: '10 Mins', markingScheme: '+3 marks' }
      ],
      negativeMarking: false,
      platform: 'Infosys Online Testing System'
    },
    previousYearQuestions: [
      { topic: 'Dynamic Programming', question: 'Longest Palindromic Subsequence with character cost matrix', difficulty: 'Medium' },
      { topic: 'Bit Manipulation', question: 'Find maximum XOR value among pairs with given constraints', difficulty: 'Medium' },
      { topic: 'Trees', question: 'Path sum in binary tree with alternating signs', difficulty: 'Easy' }
    ],
    prepTips: [
      'Focus heavily on Puzzle Solving and Pseudocode debugging.',
      'For Specialist Programmer (SP), practice LeetCode Hard DP and Graph problems.'
    ]
  }
];
