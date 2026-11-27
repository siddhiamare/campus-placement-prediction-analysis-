import { Job } from '../types';

export const initialJobs: Job[] = [
  {
    id: 'job-1',
    title: 'Software Development Engineer - I (Frontend)',
    company: 'Razorpay',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=128&auto=format&fit=crop&q=80',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    jobType: 'Full-time',
    experience: 'Freshers / 0-1 yr',
    salary: '₹18 - ₹24 LPA',
    minSalary: 18,
    postedDate: '2 days ago',
    deadline: '2026-09-30',
    category: 'Frontend',
    skills: ['React.js', 'TypeScript', 'Redux Toolkit', 'Next.js', 'CSS Modules'],
    description: 'We are seeking an ambitious SDE-1 Frontend Engineer to build high-scale, ultra-low latency checkout experiences for over 10 million merchants.',
    responsibilities: [
      'Architect, develop, and maintain high-performance frontend interfaces for payments & banking.',
      'Optimize web performance, Core Web Vitals, and bundle sizes.',
      'Collaborate closely with Product Managers, UX Designers, and Backend Engineers.',
      'Write clean, accessible, test-covered code with Jest and React Testing Library.'
    ],
    requirements: [
      'B.Tech / B.E. in Computer Science, IT or related fields (2025/2026 batches welcome).',
      'Strong grasp of JavaScript (ES6+), React.js, TypeScript, and state management.',
      'Solid foundation in Data Structures, Algorithms, and DOM optimization.',
      'Familiarity with RESTful APIs, WebSockets, and CI/CD pipelines.'
    ],
    perks: ['Health Insurance ₹10L', 'Annual Learning Stipend ₹50K', 'Work from Home Setup Allowance', 'Free Gourmet Meals'],
    companyOverview: 'Razorpay is India’s leading full-stack financial solutions company powering merchant payments.',
    applyUrl: 'https://razorpay.com/jobs/'
  },
  {
    id: 'job-2',
    title: 'Associate Backend Engineer (Go / Java)',
    company: 'Swiggy',
    logo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=128&auto=format&fit=crop&q=80',
    location: 'Hyderabad, India',
    workMode: 'Remote',
    jobType: 'Full-time',
    experience: 'Freshers / 0-1 yr',
    salary: '₹20 - ₹26 LPA',
    minSalary: 20,
    postedDate: '1 day ago',
    deadline: '2026-10-15',
    category: 'Backend',
    skills: ['Java', 'Spring Boot', 'Golang', 'PostgreSQL', 'Kafka', 'Redis'],
    description: 'Join the Core Logistics & Dispatch Engineering group at Swiggy, handling over 2.5 million daily real-time delivery route optimizations.',
    responsibilities: [
      'Design and deploy microservices with high throughput and sub-50ms latency.',
      'Build asynchronous event pipelines using Apache Kafka and RabbitMQ.',
      'Implement robust caching tiers with Redis and optimized queries in PostgreSQL.',
      'Participate in design reviews, monitoring with Prometheus/Grafana, and incident post-mortems.'
    ],
    requirements: [
      'Degree in Computer Science or equivalent practical experience.',
      'Proficiency in Java or Golang, OOPs, multi-threading, and concurrency.',
      'Strong knowledge of Database indexing, ACID properties, and Distributed Caching.',
      'Excellent analytical thinking and problem-solving abilities.'
    ],
    perks: ['100% Remote Flexibility', 'Relocation Bonus', 'Wellness Subsidies', 'ESOPs Grant'],
    companyOverview: 'Swiggy is an on-demand convenience platform connecting consumers to thousands of local restaurants and stores.',
    applyUrl: 'https://careers.swiggy.com/'
  },
  {
    id: 'job-3',
    title: 'Software Engineer - AI & Machine Learning',
    company: 'Atlassian',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=128&auto=format&fit=crop&q=80',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    jobType: 'Full-time',
    experience: '1-3 yrs',
    salary: '₹32 - ₹42 LPA',
    minSalary: 32,
    postedDate: '3 days ago',
    deadline: '2026-10-01',
    category: 'AI / ML',
    skills: ['Python', 'PyTorch', 'LLMs', 'FastAPI', 'LangChain', 'Vector DBs'],
    description: 'Help build Atlassian Intelligence - embedding generative AI into Jira, Confluence, and Loom to supercharge team collaboration globally.',
    responsibilities: [
      'Develop and scale RAG (Retrieval-Augmented Generation) pipelines and autonomous agents.',
      'Fine-tune open source LLMs and evaluate prompt performance.',
      'Build robust APIs and microservices serving AI inferencing to millions of daily users.',
      'Ensure AI ethics, rate limiting, token telemetry, and safety guardrails.'
    ],
    requirements: [
      '1+ year experience in Machine Learning / AI software development.',
      'Strong proficiency in Python, PyTorch/TensorFlow, and vector databases (Pinecone/Milvus/pgvector).',
      'Solid understanding of transformer architectures, embeddings, and API design.'
    ],
    perks: ['Competitive Equity', 'Unlimited Paid Time Off', 'Generous Parental Leave', 'Home Office Stipend'],
    companyOverview: 'Atlassian creates software like Jira, Confluence, and Trello that helps teams unleash their potential.',
    applyUrl: 'https://www.atlassian.com/company/careers'
  },
  {
    id: 'job-4',
    title: 'Graduate SDE Intern (Summer 2026 / Winter 2026)',
    company: 'Microsoft',
    logo: 'https://images.unsplash.com/photo-1642427749670-f20e2e76ed8c?w=128&auto=format&fit=crop&q=80',
    location: 'Noida / Hyderabad, India',
    workMode: 'Hybrid',
    jobType: 'Internship',
    experience: 'Freshers / 0-1 yr',
    salary: '₹1.25 Lakh / month',
    minSalary: 15,
    postedDate: 'Just now',
    deadline: '2026-09-15',
    category: 'Software Engineering',
    skills: ['C++', 'C#', 'Algorithms', 'Data Structures', 'OS', 'System Design'],
    description: 'Microsoft India is hiring interns across Azure Core, Office 365, and Developer Division to solve planetary scale computing problems.',
    responsibilities: [
      'Work alongside senior engineers to design and code production features.',
      'Test, benchmark, and deploy software across global Azure datacenters.',
      'Participate in Microsoft Hackathon and present findings to leadership.'
    ],
    requirements: [
      'Currently enrolled in B.Tech / M.Tech / Dual Degree graduating in 2026 or 2027.',
      'Excellent mastery over DSA (Graphs, Trees, DP, Sorting) and OOPs concepts.',
      'High coding proficiency in C++, Java, or C#.'
    ],
    perks: ['Pre-Placement Offer (PPO) Opportunity', 'Free Campus Shuttles', 'Executive Mentorship Program'],
    companyOverview: 'Microsoft enables digital transformation for the era of an intelligent cloud and an intelligent edge.',
    applyUrl: 'https://careers.microsoft.com/professionals/us/en/search-results'
  },
  {
    id: 'job-5',
    title: 'Cloud DevOps & Platform Engineer',
    company: 'Zomato',
    logo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=128&auto=format&fit=crop&q=80',
    location: 'Gurugram, India',
    workMode: 'On-site',
    jobType: 'Full-time',
    experience: '1-3 yrs',
    salary: '₹22 - ₹30 LPA',
    minSalary: 22,
    postedDate: '4 days ago',
    deadline: '2026-10-20',
    category: 'DevOps & Cloud',
    skills: ['Kubernetes', 'AWS', 'Terraform', 'Docker', 'Prometheus', 'CI/CD'],
    description: 'Manage massive Kubernetes clusters powering New Years Eve peaks of over 100,000 orders per minute without downtime.',
    responsibilities: [
      'Maintain multi-region AWS infrastructure with Terraform and ArgoCD.',
      'Automate deployment pipelines and manage zero-downtime canary releases.',
      'Implement cost-optimization strategies and automated auto-scaling.'
    ],
    requirements: [
      'Hands-on experience with Linux internals, Docker, and Kubernetes.',
      'Strong scripting ability in Python or Bash.',
      'Experience with monitoring tools like Grafana, Datadog, and OpenTelemetry.'
    ],
    perks: ['Zomato Gold Platinum Perks', 'Comprehensive Medical & Accident Cover', 'Annual Tech Summit Grants'],
    companyOverview: 'Zomato is a leading food tech and quick commerce ecosystem in India.',
    applyUrl: 'https://www.zomato.com/careers'
  },
  {
    id: 'job-6',
    title: 'Full Stack Engineer (React + Node.js)',
    company: 'Cred',
    logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=128&auto=format&fit=crop&q=80',
    location: 'Bengaluru, India',
    workMode: 'On-site',
    jobType: 'Full-time',
    experience: '1-3 yrs',
    salary: '₹28 - ₹38 LPA',
    minSalary: 28,
    postedDate: '5 days ago',
    deadline: '2026-10-10',
    category: 'Full Stack',
    skills: ['React.js', 'Node.js', 'TypeScript', 'GraphQL', 'MongoDB', 'AWS'],
    description: 'Craft high-aesthetic, buttery-smooth financial experiences for India’s top creditworthy individuals.',
    responsibilities: [
      'Build end-to-end features for CRED Pay, Garage, and Travel portals.',
      'Implement micro-animations and responsive components adhering to strict design standards.',
      'Develop scalable GraphQL and REST APIs backed by Node.js and MongoDB.'
    ],
    requirements: [
      'Proven expertise in modern web stacks (React, Node.js, TypeScript).',
      'Strong eye for UI/UX details, typography, and interactive responsiveness.',
      'Solid understanding of asynchronous programming and database indexing.'
    ],
    perks: ['Free Breakfast & Lunch Gourmet Bar', 'Comprehensive Wellness Benefits', 'Latest M3 Max MacBook Pro'],
    companyOverview: 'CRED is a members-only club that rewards individuals for their high credit score.',
    applyUrl: 'https://careers.cred.club/'
  },
  {
    id: 'job-7',
    title: 'Systems & Data Analyst',
    company: 'Goldman Sachs',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=128&auto=format&fit=crop&q=80',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    jobType: 'Full-time',
    experience: 'Freshers / 0-1 yr',
    salary: '₹24 - ₹30 LPA',
    minSalary: 24,
    postedDate: '6 days ago',
    deadline: '2026-09-28',
    category: 'Data & Analytics',
    skills: ['SQL', 'Python', 'Tableau', 'Power BI', 'Financial Analytics', 'Pandas'],
    description: 'Work with Global Markets and Asset Management divisions analyzing real-time trade telemetry, liquidity risks, and institutional models.',
    responsibilities: [
      'Extract, clean, and model structured financial data across global exchanges.',
      'Write optimized complex SQL queries and automated analytical pipelines.',
      'Build interactive dashboards for executive portfolio managers.'
    ],
    requirements: [
      'Strong mathematical, statistical, and analytical mindset.',
      'Advanced SQL and Python (NumPy, Pandas) skills.',
      'Good communication skills and ability to present quantitative insights.'
    ],
    perks: ['Global Mobility Options', 'Gym & Fitness Reimbursement', 'Tuition Assistance'],
    companyOverview: 'Goldman Sachs is a leading global investment banking, securities and investment management firm.',
    applyUrl: 'https://www.goldmansachs.com/careers/'
  },
  {
    id: 'job-8',
    title: 'Software Engineer - Systems & Infrastructure',
    company: 'Uber',
    logo: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=128&auto=format&fit=crop&q=80',
    location: 'Hyderabad, India',
    workMode: 'Hybrid',
    jobType: 'Full-time',
    experience: '3-5 yrs',
    salary: '₹45 - ₹60 LPA',
    minSalary: 45,
    postedDate: '1 week ago',
    deadline: '2026-10-31',
    category: 'Software Engineering',
    skills: ['Go', 'Java', 'Distributed Systems', 'Kafka', 'Cassandra', 'gRPC'],
    description: 'Architect planetary real-time geospatial infrastructure processing 25 million trips and deliveries every single day.',
    responsibilities: [
      'Scale distributed storage and real-time messaging engines across multiple regions.',
      'Optimize gRPC communication channels and reduce p99 RPC latencies.',
      'Build fault-tolerant disaster recovery and self-healing data layers.'
    ],
    requirements: [
      'Deep expertise in Distributed Systems, CAP theorem, Consensus protocols (Raft/Paxos).',
      'Extensive coding proficiency in Go or Java.',
      'Strong computer fundamentals (OS memory models, IO multiplexing, network socket buffers).'
    ],
    perks: ['Generous Uber Rides Credits', 'Comprehensive Family Medical Care', 'Annual Learning Budgets'],
    companyOverview: 'Uber is modernizing the way the world moves through cutting-edge mobility and delivery tech.',
    applyUrl: 'https://www.uber.com/us/en/careers/'
  }
];
