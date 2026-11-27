import { HRQuestion } from '../types';

export const hrQuestionsData: HRQuestion[] = [
  {
    id: 'hr-1',
    category: 'Behavioral',
    question: 'Tell me about a time you faced a major roadblock on a project and how you handled it.',
    purpose: 'Evaluates resilience, problem-solving, composure under pressure, and accountability.',
    starFramework: {
      situation: 'During our college final-year capstone project, our production server crashed 48 hours before the hackathon evaluation due to unhandled database connection pool exhaustion.',
      task: 'As the backend lead, I needed to restore service stability and prevent memory leaks without compromising our demo dataset.',
      action: 'I profiled memory logs using Node clinic, identified unclosed Redis sockets, implemented connection pooling with exponential backoff retries, and set up health checks.',
      result: 'The server ran flawlessly during the 15-minute live judging demo, our latency dropped by 40%, and our project won 1st place in the university track.'
    },
    sampleAnswer: 'During our capstone project, 48 hours before the deadline, our live backend crashed from database connection exhaustion. As the backend lead, I profiled the logs, identified unclosed socket leaks, and implemented connection pooling with automated health check alarms. This stabilized the system, reduced API latency by 40%, and enabled us to deliver a seamless live demo that won 1st place in the department.',
    dos: [
      'Focus 70% of your time on Action and Result.',
      'Quantify your impact (e.g. 40% reduction, 48 hours deadline, 1st place).',
      'Use "I" for your individual contribution even in team settings.'
    ],
    donts: [
      'Do not blame teammates or external tools.',
      'Do not give vague outcomes like "everything turned out fine".'
    ],
    followUpQuestions: [
      'What would you do differently if you had to start that project again?',
      'How did you communicate the crisis to the rest of the team?'
    ]
  },
  {
    id: 'hr-2',
    category: 'Conflict Resolution',
    question: 'Describe a situation where you had a disagreement with a team member. How was it resolved?',
    purpose: 'Tests emotional intelligence, constructive communication, and commitment to project goals over ego.',
    starFramework: {
      situation: 'In a 4-person group development project, a teammate wanted to use a brand new, untested NoSQL database while I advocated for PostgreSQL.',
      task: 'We needed to finalize the architecture without causing friction or stalling our 2-week sprint deadline.',
      action: 'Rather than debating opinions, I proposed creating a comparison matrix based on our project requirements: ACID transactions, relational integrity, and our short delivery timeline. We ran a 1-hour spike benchmark together.',
      result: 'The benchmark proved PostgreSQL offered faster query joins for our relational schema. My teammate agreed with the data-driven choice, and we completed the module 2 days ahead of schedule.'
    },
    sampleAnswer: 'In our 4-person team project, a teammate wanted to adopt a new NoSQL database while I advocated for PostgreSQL. To resolve the debate without stalling the sprint, I proposed an objective comparison matrix evaluating transaction integrity and query patterns. We conducted a 1-hour spike test together, which clearly demonstrated PostgreSQL’s advantages for our relational data. My teammate appreciated the collaborative, data-backed approach, and we completed the sprint two days early.',
    dos: [
      'Emphasize active listening and objective, data-driven decisions.',
      'Show that you respect other viewpoints.'
    ],
    donts: [
      'Never portray the other person as foolish or obstinate.',
      'Avoid saying you simply gave in to avoid conflict.'
    ],
    followUpQuestions: [
      'What if the team member still refused to agree after the benchmark?',
      'How do you maintain a positive rapport after an intense debate?'
    ]
  },
  {
    id: 'hr-3',
    category: 'Self-Awareness',
    question: 'What is your greatest weakness, and what steps are you taking to improve it?',
    purpose: 'Assesses self-awareness, honesty, and proactive self-improvement mindset.',
    starFramework: {
      situation: 'Early in my programming journey, I found it difficult to say no to new feature requests, which occasionally spread my attention too thin.',
      task: 'I realized I needed better workload estimation and prioritization frameworks to deliver high quality on core deliverables.',
      action: 'I started using Eisenhower matrix prioritization, estimating tasks using time-boxing, and proactively communicating realistic trade-offs with stakeholders.',
      result: 'As a result, my project on-time delivery rate rose to 95%, and the code quality remained consistently high with thorough test coverage.'
    },
    sampleAnswer: 'Historically, my biggest challenge was taking on too many tasks simultaneously because I was enthusiastic about helping everyone. I recognized this affected my focus on core priorities. To address this, I adopted strict time-boxing and the Eisenhower prioritization matrix. Now, when new requests arrive, I proactively discuss priority trade-offs with leads, which has elevated my on-time feature delivery rate to 95% with higher test coverage.',
    dos: [
      'Pick a genuine, workable professional habit (e.g. over-committing, public speaking, delegation).',
      'Show concrete systems you use to manage and overcome it.'
    ],
    donts: [
      'Avoid fake humblebrags like "I am a perfectionist" or "I work too hard".',
      'Never list a deal-breaker weakness for the role (e.g. "I dislike coding").'
    ],
    followUpQuestions: [
      'Can you give an example where you recently had to push back on a request?'
    ]
  },
  {
    id: 'hr-4',
    category: 'Company Fit',
    question: 'Why do you want to join our company specifically?',
    purpose: 'Tests if you did thorough research and if your career goals align with the company’s vision and culture.',
    starFramework: {
      situation: 'I have followed your engineering blog and open-source contributions regarding micro-frontend scalability.',
      task: 'I want to apply my full-stack and systems engineering foundation in an environment solving high-volume user traffic challenges.',
      action: 'I studied your recent product initiatives and how your engineering culture fosters end-to-end ownership for junior developers.',
      result: 'Joining this team directly aligns with my goal to build high-scale, resilient distributed web systems while contributing meaningfully from Day 1.'
    },
    sampleAnswer: 'I have closely followed your company’s engineering blogs on high-scale distributed systems and real-time event streaming. What excites me most is your culture of giving engineers true end-to-end ownership. My background in building responsive web applications with TypeScript and distributed caching directly aligns with your current roadmap, and I am eager to contribute to products that impact millions of users every day.',
    dos: [
      'Mention specific products, tech stack innovations, or company values.',
      'Connect their mission directly with your career trajectory.'
    ],
    donts: [
      'Never say "Because of the high salary" or "Because you are a famous brand".',
      'Do not give generic answers that could apply to any company.'
    ],
    followUpQuestions: [
      'Where do you see yourself in our engineering team 3 years from now?'
    ]
  }
];
