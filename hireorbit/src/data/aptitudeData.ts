import { AptitudeTopic } from '../types';

export const aptitudeData: AptitudeTopic[] = [
  {
    id: 'time-and-work',
    title: 'Time & Work, Pipes & Cisterns',
    category: 'Quantitative',
    description: 'Crucial for TCS, Infosys, Wipro, Accenture, and Amazon online assessments.',
    formulae: [
      { name: 'Work Done in 1 Day', formula: 'If A does work in N days, 1 day work = 1/N', note: 'Inverse relation between time and rate' },
      { name: 'Combined Work (A + B)', formula: 'Time = (A * B) / (A + B)', note: 'For two individuals working together' },
      { name: 'Efficiency Ratio', formula: 'Efficiency ∝ 1 / Time taken', note: 'If A is 3x as fast as B, A takes 1/3 time' },
      { name: 'Man-Day-Hours Formula', formula: '(M1 * D1 * H1) / W1 = (M2 * D2 * H2) / W2', note: 'M = Men, D = Days, H = Hours, W = Work done' }
    ],
    keyConcepts: [
      'Take the LCM of total days to assume total units of work. This eliminates fractions!',
      'Negative work concept: Pipes that empty a tank do negative rate of work.',
      'Alternate day work: Calculate cycle work for (A on Day 1, B on Day 2).'
    ],
    questions: [
      {
        id: 'tw-1',
        question: 'A can do a piece of work in 12 days and B can do it in 18 days. They work together for 4 days, then A leaves. How many more days will B take to finish the remaining work?',
        options: ['6 days', '8 days', '10 days', '12 days'],
        correctIndex: 1,
        explanation: `1. Total work = LCM(12, 18) = 36 units.
2. A's 1-day rate = 36/12 = 3 units/day.
3. B's 1-day rate = 36/18 = 2 units/day.
4. Combined rate = 3 + 2 = 5 units/day.
5. Work done in 4 days = 4 * 5 = 20 units.
6. Remaining work = 36 - 20 = 16 units.
7. Time for B alone = 16 / 2 = 8 days.`,
        difficulty: 'Medium',
        companyTags: ['TCS Ninja', 'Accenture', 'Infosys']
      },
      {
        id: 'tw-2',
        question: 'Pipe A can fill a tank in 20 minutes while Pipe B can empty it in 30 minutes. If both pipes are opened simultaneously when the tank is empty, how long will it take to fill the tank completely?',
        options: ['40 minutes', '50 minutes', '60 minutes', '75 minutes'],
        correctIndex: 2,
        explanation: `1. Let tank capacity = LCM(20, 30) = 60 liters.
2. Pipe A fill rate = +60/20 = +3 L/min.
3. Pipe B drain rate = -60/30 = -2 L/min.
4. Net rate = 3 - 2 = +1 L/min.
5. Total time required = 60 / 1 = 60 minutes.`,
        difficulty: 'Easy',
        companyTags: ['Cognizant', 'Wipro']
      }
    ]
  },
  {
    id: 'speed-time-distance',
    title: 'Speed, Distance, Trains & Boats',
    category: 'Quantitative',
    description: 'Relative speed, average speed, upstream/downstream problems.',
    formulae: [
      { name: 'Unit Conversion', formula: '1 km/hr = 5/18 m/s | 1 m/s = 18/5 km/hr', note: 'Always match units before computing' },
      { name: 'Average Speed (Equal Distances)', formula: 'Avg Speed = (2 * S1 * S2) / (S1 + S2)', note: 'Do NOT take arithmetic mean' },
      { name: 'Relative Speed (Opposite Direction)', formula: 'S_rel = S1 + S2', note: 'Objects moving towards each other' },
      { name: 'Relative Speed (Same Direction)', formula: 'S_rel = |S1 - S2|', note: 'Object overtaking another' },
      { name: 'Downstream / Upstream Speed', formula: 'Downstream = U + V | Upstream = U - V', note: 'U = Boat speed in still water, V = Stream speed' }
    ],
    keyConcepts: [
      'When a train crosses a pole or a person, distance covered = length of train.',
      'When a train crosses a platform or bridge, distance covered = (length of train + length of platform).'
    ],
    questions: [
      {
        id: 'std-1',
        question: 'A train 150 meters long is running at a speed of 54 km/hr. How much time will it take to cross a platform of length 200 meters?',
        options: ['18.5 seconds', '23.33 seconds', '25 seconds', '30 seconds'],
        correctIndex: 1,
        explanation: `1. Total distance = Length of train + Length of platform = 150 + 200 = 350 meters.
2. Speed in m/s = 54 * (5/18) = 15 m/s.
3. Time = Distance / Speed = 350 / 15 = 23.33 seconds.`,
        difficulty: 'Easy',
        companyTags: ['TCS Digital', 'Capgemini']
      },
      {
        id: 'std-2',
        question: 'A man can row upstream at 8 km/hr and downstream at 14 km/hr. What is the speed of the current / stream?',
        options: ['3 km/hr', '4 km/hr', '6 km/hr', '11 km/hr'],
        correctIndex: 0,
        explanation: `1. Speed of stream = (Downstream Speed - Upstream Speed) / 2
2. Stream speed = (14 - 8) / 2 = 6 / 2 = 3 km/hr.
3. Note: Speed of boat in still water = (14 + 8) / 2 = 11 km/hr.`,
        difficulty: 'Easy',
        companyTags: ['Accenture', 'Infosys']
      }
    ]
  },
  {
    id: 'blood-relations',
    title: 'Blood Relations & Family Tree',
    category: 'Logical Reasoning',
    description: 'Systematic family tree generation, coded relations, and generational mapping.',
    formulae: [
      { name: 'Tree Conventions', formula: '[Square / +] = Male, [Circle / -] = Female, [=] = Married couple, [|] = Child link' },
      { name: 'Generational Levels', formula: 'Grandparents (+2) -> Parents (+1) -> Self/Siblings (0) -> Children (-1)' }
    ],
    keyConcepts: [
      'Never assume gender merely from names like "Sonu" or "Kiran" unless specified by pronoun or relationship.',
      'Start drawing from the anchor person (Self / Subject).'
    ],
    questions: [
      {
        id: 'br-1',
        question: 'Pointing to a photograph, Rohit said, "She is the only daughter of the only son of my grandfather." How is the girl in the photograph related to Rohit?',
        options: ['Mother', 'Sister', 'Aunt', 'Daughter'],
        correctIndex: 1,
        explanation: `1. Rohit's grandfather's only son = Rohit's father.
2. Only daughter of Rohit's father = Rohit's sister.
3. Hence, the girl in the photograph is Rohit's sister.`,
        difficulty: 'Easy',
        companyTags: ['Amazon OA', 'Wipro']
      }
    ]
  },
  {
    id: 'syllogisms',
    title: 'Syllogisms & Deductive Logic',
    category: 'Logical Reasoning',
    description: 'Venn diagrams, definite vs possibility conclusions, "Some / All / No / Some Not" rules.',
    formulae: [
      { name: 'All A are B', formula: 'Circle A inside Circle B' },
      { name: 'Some A are B', formula: 'Overlapping circles A and B' },
      { name: 'No A is B', formula: 'Disjoint circles with a cross line' }
    ],
    keyConcepts: [
      'A conclusion is TRUE only if it holds in ALL valid Venn diagrams.',
      'Possibility conclusions: If there exists at least one valid diagram satisfying it, the possibility is true.'
    ],
    questions: [
      {
        id: 'syl-1',
        question: 'Statements: 1) All laptops are computers. 2) Some computers are tablets. Conclusions: I. Some laptops are tablets. II. No laptop is a tablet.',
        options: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither I nor II follows'],
        correctIndex: 2,
        explanation: `1. Checking independent certainty: We cannot say definitely whether Laptops intersect with Tablets or not.
2. However, both form a complementary pair ("Some" and "No") for the same subject and predicate (Laptop and Tablet).
3. Therefore, 'Either I or II follows'.`,
        difficulty: 'Medium',
        companyTags: ['Goldman Sachs', 'TCS Prime']
      }
    ]
  },
  {
    id: 'reading-comprehension',
    title: 'Verbal Ability & Para Jumbles',
    category: 'Verbal Ability',
    description: 'Sentence correction, critical reading, tone identification, and paragraph arrangement.',
    formulae: [
      { name: 'Subject-Verb Agreement', formula: 'Singular subject requires singular verb; ignore prepositional phrases' },
      { name: 'Transition Clues', formula: 'However / Furthermore / In contrast / Therefore indicate paragraph flow' }
    ],
    keyConcepts: [
      'For Para Jumbles, find the mandatory pair (Pronoun referring to noun, chronological sequences, acronym definitions).',
      'Look for the independent opening sentence containing no backward-referencing pronouns.'
    ],
    questions: [
      {
        id: 'va-1',
        question: 'Identify the grammatically correct sentence:',
        options: [
          'Neither the manager nor the employees was present at the convention.',
          'Neither the manager nor the employees were present at the convention.',
          'Neither the manager nor the employees has been present at the convention.',
          'Neither the manager or the employees was present at the convention.'
        ],
        correctIndex: 1,
        explanation: `With "neither... nor", the verb agrees with the closer subject. Here "employees" is plural and closer to the verb, so "were" is correct.`,
        difficulty: 'Medium',
        companyTags: ['Infosys', 'Accenture', 'Microsoft']
      }
    ]
  }
];
