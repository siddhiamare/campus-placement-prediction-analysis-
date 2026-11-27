import { TechnicalTopic } from '../types';

export const coreTechData: TechnicalTopic[] = [
  {
    id: 'os-fundamentals',
    subject: 'Operating Systems',
    title: 'Process Management, Threads, & CPU Scheduling',
    summary: 'Process Control Block (PCB), Context Switching, Multi-threading models, and CPU scheduling algorithms (FCFS, SJF, Round Robin, Priority).',
    keyPoints: [
      'Process vs Thread: Process is an execution instance with its own address space, PCB, and open files. A thread is a lightweight execution unit sharing code, data, and heap with peer threads, but holding its own stack and registers.',
      'Context Switch Overhead: Saving CPU state (registers, PC, stack pointer) into PCB and loading another process state.',
      'Preemptive vs Non-Preemptive Scheduling: Round Robin & SRTF can interrupt a running process; FCFS & Non-preemptive SJF wait for completion/yield.',
      'Convoy Effect: In FCFS, short processes wait behind a massive CPU-bound process.'
    ],
    faqs: [
      {
        question: 'What are the 4 necessary conditions for Deadlock (Coffman Conditions)?',
        answer: '1. Mutual Exclusion (non-shareable resources)\n2. Hold and Wait (holding at least 1 resource while requesting others)\n3. No Preemption (resources cannot be forcibly taken)\n4. Circular Wait (a circular chain of processes waiting for each other)',
        importantFor: ['Amazon', 'Microsoft', 'Google', 'TCS Prime']
      },
      {
        question: 'What is Thrashing in Virtual Memory and how is it resolved?',
        answer: 'Thrashing occurs when the CPU spends significantly more time swapping pages in and out of secondary storage than actually executing user instructions, caused by page faults exceeding a threshold. Resolved using Working Set Model or increasing physical RAM.',
        importantFor: ['Goldman Sachs', 'Adobe', 'Uber']
      }
    ]
  },
  {
    id: 'dbms-sql',
    subject: 'DBMS & SQL',
    title: 'ACID Properties, Transactions, Indexing & Normalization',
    summary: 'Relational database theory, B+ Tree indexes, Normal forms (1NF to BCNF), and concurrency control.',
    keyPoints: [
      'ACID Properties: Atomicity (all or nothing via undo logs), Consistency (database constraints preserved), Isolation (transactions execute independently via locks/MVCC), Durability (committed changes persist via redo logs / WAL).',
      'Clustered vs Non-Clustered Index: Clustered index physically orders table rows (only 1 per table, usually Primary Key). Non-clustered index creates a separate B+ tree storing pointers to table rows.',
      'Normalization Goals: Minimize data redundancy and prevent insertion, deletion, and update anomalies.'
    ],
    codeSnippets: [
      {
        lang: 'sql',
        code: `-- Find the 2nd Highest Salary in an Employee table
SELECT MAX(salary) AS SecondHighestSalary
FROM Employees
WHERE salary < (SELECT MAX(salary) FROM Employees);

-- Alternative using DENSE_RANK()
WITH RankedSalaries AS (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) as rank_no
  FROM Employees
)
SELECT salary FROM RankedSalaries WHERE rank_no = 2;`
      }
    ],
    faqs: [
      {
        question: 'What is the difference between WHERE and HAVING clause?',
        answer: 'WHERE filters individual records BEFORE aggregation / GROUP BY occurs. HAVING filters aggregated groupings AFTER GROUP BY and can evaluate aggregate functions like COUNT(), SUM(), AVG().',
        importantFor: ['Accenture', 'Infosys DSE', 'Swiggy']
      },
      {
        question: 'What are the different SQL Transaction Isolation Levels?',
        answer: '1. Read Uncommitted (vulnerable to Dirty Reads)\n2. Read Committed (prevents Dirty Reads, vulnerable to Non-Repeatable Reads)\n3. Repeatable Read (prevents Non-Repeatable Reads, vulnerable to Phantom Reads in standard ANSI SQL)\n4. Serializable (highest isolation, completely serial execution)',
        importantFor: ['Razorpay', 'Atlassian', 'Microsoft']
      }
    ]
  },
  {
    id: 'computer-networks',
    subject: 'Computer Networks',
    title: 'OSI Model, TCP/IP, Handshake, DNS & HTTP/HTTPS',
    summary: 'Layered network stack, socket states, 3-way handshake, congestion control, and secure TLS handshake.',
    keyPoints: [
      'OSI 7 Layers: Physical -> Data Link (MAC/Switches) -> Network (IP/Routers) -> Transport (TCP/UDP) -> Session -> Presentation (Encryption) -> Application (HTTP, DNS, SSH).',
      'TCP 3-Way Handshake: SYN -> SYN-ACK -> ACK. 4-Way Teardown: FIN -> ACK -> FIN -> ACK.',
      'TCP vs UDP: TCP is connection-oriented, reliable, ordered, with flow/congestion control. UDP is connectionless, lightweight, low-latency, suitable for live streaming & gaming.',
      'HTTPS / TLS: Uses asymmetric encryption (RSA / ECC) to exchange a shared symmetric session key (AES), which then encrypts actual HTTP payload.'
    ],
    faqs: [
      {
        question: 'What happens behind the scenes when you type a URL like https://hireorbit.dev into your browser and hit Enter?',
        answer: '1. DNS Lookup: Browser cache -> OS hosts cache -> Resolver -> Root -> TLD (.dev) -> Authoritative Nameserver returns IP.\n2. TCP Handshake: 3-way SYN, SYN-ACK, ACK over port 443.\n3. TLS Handshake: Certificate verification and session key negotiation.\n4. HTTP Request: Browser sends GET / request.\n5. Server Processing & Response: Web server/load balancer processes request and returns HTML (200 OK).\n6. Browser Rendering: DOM & CSSOM tree parsing, Layout, Paint, and Compositing.',
        importantFor: ['Google', 'Amazon', 'Atlassian', 'Uber']
      }
    ]
  },
  {
    id: 'system-design',
    subject: 'System Design',
    title: 'High-Level Architecture, Caching, Load Balancing & CAP',
    summary: 'Core distributed system patterns: horizontal scaling, Redis caching strategies, database partitioning, and asynchronous queues.',
    keyPoints: [
      'CAP Theorem: A distributed system can simultaneously guarantee at most two of Consistency, Availability, and Partition Tolerance.',
      'Caching Strategies: Cache-Aside (Lazy loading), Write-Through (cache + DB synchronous), Write-Behind (asynchronous write to DB), Refresh-Ahead.',
      'Load Balancing Algorithms: Round Robin, Weighted Round Robin, Least Connections, IP Hash (sticky sessions), Consistent Hashing.',
      'Database Sharding: Horizontal partitioning of tables across multiple database instances using a shard key.'
    ],
    faqs: [
      {
        question: 'How do you design a URL Shortener like TinyURL / Bitly?',
        answer: '1. Functional Requirements: Shorten long URL, redirect short URL to original URL, custom alias, analytics.\n2. Non-Functional: High availability (99.99%), sub-10ms redirect latency, persistent storage.\n3. ID Generation: Base62 encoding on 64-bit auto-incrementing ID or distributed Snowflake ID.\n4. Caching: Redis cache for top 20% most accessed URLs.\n5. Database: NoSQL Key-Value store (Cassandra / DynamoDB) or relational DB with primary index on short_url hash.',
        importantFor: ['Amazon', 'Uber', 'Microsoft', 'Swiggy']
      }
    ]
  },
  {
    id: 'oops-concepts',
    subject: 'OOPs & C++ / Java',
    title: '4 Pillars of OOPs & SOLID Design Principles',
    summary: 'Encapsulation, Abstraction, Inheritance, Polymorphism, and scalable design patterns.',
    keyPoints: [
      'Encapsulation: Bundling data and methods that operate on that data within a single unit, hiding internal state via access specifiers (private, protected, public).',
      'Abstraction: Hiding complex implementation details and exposing only essential interfaces (Abstract classes, Interfaces).',
      'Polymorphism: Compile-time (Method Overloading / Operator Overloading) vs Runtime (Method Overriding using Virtual Functions / vtable).',
      'SOLID Principles: Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.'
    ],
    faqs: [
      {
        question: 'What is the Diamond Problem in Multiple Inheritance and how is it resolved?',
        answer: 'Occurs when class D inherits from B and C, which both inherit from A. If D calls a method from A, compiler faces ambiguity. Resolved in C++ using `virtual base classes` (`class B : virtual public A`). Java prevents it by disallowing multiple class inheritance and using interfaces with default methods.',
        importantFor: ['Adobe', 'TCS Digital', 'Infosys']
      }
    ]
  }
];
