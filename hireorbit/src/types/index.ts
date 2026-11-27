export type JobType = 'Full-time' | 'Internship' | 'Contract' | 'Part-time';
export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';
export type ExperienceLevel = 'Freshers / 0-1 yr' | '1-3 yrs' | '3-5 yrs' | '5+ yrs';

export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string;
  workMode: WorkMode;
  jobType: JobType;
  experience: ExperienceLevel;
  salary: string;
  minSalary: number; // in LPA for filtering
  postedDate: string;
  deadline: string;
  category: 'Software Engineering' | 'Frontend' | 'Backend' | 'Full Stack' | 'AI / ML' | 'Data & Analytics' | 'DevOps & Cloud';
  skills: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  perks: string[];
  companyOverview: string;
  applyUrl: string; // Official Company Career Page
}

export type ApplicationStatus = 'Saved' | 'Applied' | 'Screening' | 'Interview' | 'Offered' | 'Rejected';

export interface JobApplication {
  id: string;
  jobId: string;
  appliedDate: string;
  status: ApplicationStatus;
  notes?: string;
  applicantName: string;
  applicantEmail: string;
  phone?: string;
  portfolioUrl?: string;
  resumeFileName?: string;
  resumeFileSize?: string;
  resumeUrl?: string | null;
  appliedVia: 'Official Portal' | 'Direct In-App Apply';
  receiptId?: string;
}

export interface AptitudeTopic {
  id: string;
  title: string;
  category: 'Quantitative' | 'Logical Reasoning' | 'Verbal Ability';
  description: string;
  formulae: { name: string; formula: string; note?: string }[];
  keyConcepts: string[];
  questions: AptitudeQuestion[];
}

export interface AptitudeQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  companyTags?: string[];
}

export interface TechnicalTopic {
  id: string;
  subject: 'Operating Systems' | 'DBMS & SQL' | 'Computer Networks' | 'System Design' | 'OOPs & C++ / Java';
  title: string;
  summary: string;
  keyPoints: string[];
  codeSnippets?: { lang: string; code: string }[];
  faqs: { question: string; answer: string; importantFor?: string[] }[];
}

export interface HRQuestion {
  id: string;
  category: 'Behavioral' | 'Leadership' | 'Conflict Resolution' | 'Self-Awareness' | 'Company Fit' | 'Scenario-based';
  question: string;
  purpose: string;
  starFramework: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  sampleAnswer: string;
  dos: string[];
  donts: string[];
  followUpQuestions: string[];
}

export interface CompanyHiringGuide {
  id: string;
  name: string;
  logo: string;
  tier: 'Tier 1 Tech' | 'Product' | 'FinTech' | 'IT & Consulting';
  headquarters: string;
  avgPackage: string;
  eligibility: {
    cgpaCutoff: string;
    branches: string[];
    backlogPolicy: string;
    gapAllowed: string;
  };
  rounds: {
    roundNumber: number;
    title: string;
    duration: string;
    description: string;
    syllabus: string[];
    tips: string;
  }[];
  oaPattern: {
    totalDuration: string;
    sections: { name: string; questions: number; timeLimit?: string; markingScheme: string }[];
    negativeMarking: boolean;
    platform: string;
  };
  previousYearQuestions: {
    topic: string;
    question: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
  }[];
  prepTips: string[];
}

export interface DSAProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
  leetcodeUrl?: string;
  companies: string[];
  problemStatement: string;
  constraints: string[];
  examples: { input: string; output: string; explanation?: string }[];
  hints: string[];
  solutions: {
    language: 'cpp' | 'java' | 'python' | 'javascript';
    timeComplexity: string;
    spaceComplexity: string;
    code: string;
  }[];
}

export interface DSATopic {
  id: string;
  name: string;
  icon: string;
  description: string;
  problems: DSAProblem[];
}
