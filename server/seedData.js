const bcrypt = require('bcryptjs');

const sampleVideos = {
  v1: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  v2: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  v3: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  v4: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  v5: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
  v6: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
};

const initialUsers = [
  {
    id: 'usr_learner',
    name: 'Aditya Sen',
    email: 'aditya@example.com',
    passwordHash: bcrypt.hashSync('Skillora123!', 12),
    role: 'learner', // 'learner' | 'creator' | 'admin'
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    title: 'Software Developer & Lifelong Learner',
    location: 'Bengaluru, India',
    learningStreak: 7,
    enrolledCourses: ['crs_nextjs_ai', 'crs_tax_wealth'],
    wishlist: ['crs_workplace_etiquette', 'crs_react19'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'usr_creator',
    name: 'Aarav Sharma',
    email: 'aarav@creator.skillora.in',
    passwordHash: bcrypt.hashSync('CreatorPass123!', 12),
    role: 'creator',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
    title: 'Lead Architect & Tech Creator',
    location: 'Bengaluru, India',
    bio: 'Ex-Google, building high-scale distributed systems and AI platforms. Passionate about empowering Indian developers with production-grade skills.',
    totalStudents: 4280,
    averageRating: 4.88,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'usr_admin',
    name: 'Skillora Operations Admin',
    email: 'admin@skillora.in',
    passwordHash: bcrypt.hashSync('AdminSecure2026!', 12),
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=250&q=80',
    title: 'Head of Quality & Marketplace Integrity',
    location: 'New Delhi, India',
    createdAt: new Date().toISOString(),
  }
];

const initialCourses = [
  {
    id: 'crs_nextjs_ai',
    title: 'Full-Stack Next.js 15 & AI Engineering Masterclass',
    slug: 'nextjs-15-ai-engineering-masterclass',
    subtitle: 'Build production-ready LLM apps with Next.js Server Actions, Vector RAG, and AWS deployment.',
    category: 'Technology & AI',
    isOriginal: true,
    priceTier: 'comprehensive',
    price: 1499,
    originalPrice: 3999,
    discountPercent: 62,
    rating: 4.9,
    ratingCount: 1420,
    enrolledCount: 3840,
    level: 'Intermediate',
    language: 'English',
    durationMinutes: 480,
    lastUpdated: 'October 2026',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: sampleVideos.v1,
    verifiedOutcomeBadge: 'Verified Project Ready',
    status: 'published',
    instructor: {
      id: 'usr_creator',
      name: 'Vikramaditya Rao',
      title: 'Principal AI Architect, ex-Unicorn',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
      bio: 'Author of 3 open-source vector search tools, trained 15,000+ Indian engineers in enterprise microservices.',
    },
    outcomes: [
      'Architect resilient full-stack applications with Next.js 15 App Router & Server Actions',
      'Implement Retrieval-Augmented Generation (RAG) with pgvector and embedding pipelines',
      'Integrate streaming responses and tool-calling with Gemini & OpenAI models',
      'Deploy low-latency containerized workflows to AWS Mumbai (ap-south-1)',
    ],
    resource: {
      name: 'NextJS_AI_Production_Architecture_Checklist.txt',
      content: `SKILLORA MASTERCLASS: Next.js 15 & AI Engineering Architecture Blueprint
=============================================================================
1. Performance Checklist:
   - Use dynamicIO with Cache Components
   - Implement streaming SSR with React Suspense boundaries
   - Token streaming optimization: 25ms TTFT (Time To First Token) target
2. Vector Storage (PostgreSQL + pgvector):
   - Dimensions: 768 / 1536 depending on embedding model
   - HNSW index indexing: CREATE INDEX ON items USING hnsw (embedding vector_cosine_ops)
3. Production Security:
   - Zero client-side API key leakage
   - Strict rate limits on /api/ai endpoints
Skillora Verified Production Guide (c) 2026 Skillora EdTech`,
    },
    quiz: [
      {
        question: 'Which Next.js 15 feature eliminates manual API route boilerplate for server mutations?',
        options: ['React Server Components', 'Server Actions', 'Edge Middleware', 'Static Site Generation'],
        correctIndex: 1,
        explanation: 'Server Actions allow asynchronous functions executed directly on the server to be called from forms and buttons with zero API route boilerplate.',
      },
      {
        question: 'Why is HNSW indexing preferred over IVFFlat for vector similarity search in production?',
        options: ['Lower memory usage', 'Superior recall and query throughput without requiring training steps', 'Supports non-vector columns only', 'Runs strictly on client browsers'],
        correctIndex: 1,
        explanation: 'HNSW builds multi-layer graphs offering exceptional speed and high recall without needing continuous batch retraining.',
      },
      {
        question: 'What is the primary benefit of streaming LLM responses to Indian consumers on 4G/5G?',
        options: ['Reduces total tokens consumed', 'Dramatically lowers perceived latency (TTFT) from 5s to under 300ms', 'Bypasses SSL encryption', 'Removes CORS headers'],
        correctIndex: 1,
        explanation: 'Streaming delivers text chunks immediately, providing instant perceived feedback on any mobile network connection.',
      },
    ],
    modules: [
      {
        id: 'mod_1',
        title: 'Module 1: Next.js 15 Architecture & Server Actions',
        lessons: [
          { id: 'les_1_1', title: '1. App Router Deep Dive & Hydration Models', duration: '18m', videoUrl: sampleVideos.v1, completed: true },
          { id: 'les_1_2', title: '2. Zero-Boilerplate Server Actions & Form Mutations', duration: '24m', videoUrl: sampleVideos.v2, completed: true },
          { id: 'les_1_3', title: '3. Optimistic Updates & Error Boundaries', duration: '20m', videoUrl: sampleVideos.v3, completed: false },
        ]
      },
      {
        id: 'mod_2',
        title: 'Module 2: AI Tool Calling & Streaming Integrations',
        lessons: [
          { id: 'les_2_1', title: '4. Gemini & LLM Token Streaming Architecture', duration: '22m', videoUrl: sampleVideos.v4, completed: false },
          { id: 'les_2_2', title: '5. Deterministic JSON Schemas with Function Calling', duration: '28m', videoUrl: sampleVideos.v5, completed: false },
        ]
      },
      {
        id: 'mod_3',
        title: 'Module 3: Vector Databases & RAG Pipelines',
        lessons: [
          { id: 'les_3_1', title: '6. Chunking Strategies for Indian Legal & Tech Docs', duration: '30m', videoUrl: sampleVideos.v6, completed: false },
          { id: 'les_3_2', title: '7. PostgreSQL + pgvector HNSW Indices in Production', duration: '35m', videoUrl: sampleVideos.v1, completed: false },
        ]
      },
      {
        id: 'mod_4',
        title: 'Module 4: AWS Mumbai Deployment & Monitoring',
        lessons: [
          { id: 'les_4_1', title: '8. Dockerization & Multi-Stage Production Builds', duration: '25m', videoUrl: sampleVideos.v2, completed: false },
          { id: 'les_4_2', title: '9. Rate Limiting & Latency Telemetry', duration: '20m', videoUrl: sampleVideos.v3, completed: false },
        ]
      }
    ],
    reviews: [
      { id: 'rev_1', author: 'Rohan Mehra', rating: 5, date: '3 days ago', comment: 'The RAG module alone was worth 10x the price. Landed an AI Engineer role in Indiranagar within 3 weeks of building the capstone!' },
      { id: 'rev_2', author: 'Deepa Krishnan', rating: 5, date: '1 week ago', comment: 'Clear, zero fluff. The Server Actions and AWS Mumbai deployment saved me weeks of debugging.' },
      { id: 'rev_3', author: 'Saurabh Verma', rating: 4, date: '2 weeks ago', comment: 'Very practical. Loved the emphasis on token latency and real-world fallback handling.' },
    ]
  },
  {
    id: 'crs_tax_wealth',
    title: 'Personal Finance, Indian Tax Basics & Early Wealth (ITR-1/2, ELSS & SIPs)',
    slug: 'personal-finance-indian-tax-wealth',
    subtitle: 'Demystify New vs Old tax regimes, file your own ITR in 30 mins, and construct a ₹1 Crore index fund SIP roadmap.',
    category: 'Professional & Personal Readiness',
    isOriginal: true,
    priceTier: 'short_focused',
    price: 399,
    originalPrice: 999,
    discountPercent: 60,
    rating: 4.95,
    ratingCount: 2840,
    enrolledCount: 7920,
    level: 'Beginner',
    language: 'Hinglish & English',
    durationMinutes: 240,
    lastUpdated: 'November 2026',
    thumbnail: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: sampleVideos.v2,
    verifiedOutcomeBadge: 'Tax & Wealth Certified',
    status: 'published',
    instructor: {
      id: 'usr_sneha',
      name: 'CA Sneha Kulkarni',
      title: 'Chartered Accountant & SEBI Registered RIA',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
      bio: 'Advised over 3,000 salaried Indian millennials. Former Big 4 Senior Tax Consultant.',
    },
    outcomes: [
      'Compare New vs Old Tax Regime dynamically based on your exact CTC breakdown',
      'Confidently file your own ITR-1/ITR-2 on the Income Tax Portal without paying middlemen',
      'Optimize Section 80C, 80D (Health Insurance), HRA exemptions, and NPS Tier 1',
      'Construct an automated 3-fund Index Portfolio (Nifty 50, Nifty Next 50, Midcap 150)',
    ],
    resource: {
      name: 'Indian_Tax_Filing_Checklist_AY2026.csv',
      content: `Section,Item,Deduction Limit,Requirement,Verified
80C,ELSS Mutual Funds / PPF / EPF,Rs 150000,Proof of statement,Yes
80D,Health Insurance (Self + Parents),Rs 75000,Policy premium certificate,Yes
80CCD(1B),NPS Additional Tier 1,Rs 50000,PRAN statement,Yes
10(13A),House Rent Allowance (HRA),Exempt as per lowest rule,Rent receipts + Landlord PAN,Yes
ITR-1,Income under Rs 50 Lakhs (Salary + 1 House),Form 16 + AIS + TIS check,Match tax credits with 26AS,Yes`,
    },
    quiz: [
      {
        question: 'Under the default New Tax Regime for FY 2025-26, what is the standard deduction for salaried employees?',
        options: ['₹40,000', '₹50,000', '₹75,000', '₹1,00,000'],
        correctIndex: 2,
        explanation: 'Salaried employees under the updated New Tax Regime receive a flat ₹75,000 standard deduction.',
      },
      {
        question: 'Which official portal document provides a comprehensive view of all interest, dividends, and share sales reported by banks?',
        options: ['Form 16 Part A', 'Annual Information Statement (AIS) & TIS', 'EPF Passbook', 'Rent Agreement'],
        correctIndex: 1,
        explanation: 'The Annual Information Statement (AIS) and Taxpayer Information Summary (TIS) reflect all financial transactions reported to the tax department.',
      },
      {
        question: 'Why is investing in low-cost Nifty 50 Index Funds recommended over high-expense regular mutual funds?',
        options: ['Index funds eliminate broker commissions and match market returns over 10+ years', 'Index funds guarantee fixed 20% annual returns', 'They are exempt from all taxes forever', 'They only invest in government bonds'],
        correctIndex: 0,
        explanation: 'Direct index funds charge minimal expense ratios (0.1%-0.2%), eliminating distributor commissions and matching market benchmark returns.',
      },
    ],
    modules: [
      {
        id: 'mod_t1',
        title: 'Module 1: CTC Deconstruction & Tax Regimes',
        lessons: [
          { id: 'les_t1_1', title: '1. Demystifying CTC: Basic, HRA, Special Allowance & EPF', duration: '15m', videoUrl: sampleVideos.v2, completed: true },
          { id: 'les_t1_2', title: '2. New vs Old Tax Regime Calculator: Which Wins for You?', duration: '20m', videoUrl: sampleVideos.v3, completed: true },
        ]
      },
      {
        id: 'mod_t2',
        title: 'Module 2: Practical Step-by-Step ITR Filing',
        lessons: [
          { id: 'les_t2_1', title: '3. Form 16, AIS, and Form 26AS Reconciliation', duration: '25m', videoUrl: sampleVideos.v4, completed: false },
          { id: 'les_t2_2', title: '4. Live Walkthrough: Filing ITR-1 on incometax.gov.in', duration: '32m', videoUrl: sampleVideos.v5, completed: false },
        ]
      },
      {
        id: 'mod_t3',
        title: 'Module 3: The ₹1 Crore Index Fund SIP Blueprint',
        lessons: [
          { id: 'les_t3_1', title: '5. Emergency Fund & Health Cover: Non-Negotiable Foundations', duration: '18m', videoUrl: sampleVideos.v6, completed: false },
          { id: 'les_t3_2', title: '6. Direct Mutual Fund Investing & Step-Up SIP Calculator', duration: '22m', videoUrl: sampleVideos.v1, completed: false },
        ]
      }
    ],
    reviews: [
      { id: 'rev_t1', author: 'Akash Gupta', rating: 5, date: 'Yesterday', comment: 'I saved ₹28,000 on taxes this year and filed my own ITR for the first time without paying a broker. Best ₹399 ever spent!' },
      { id: 'rev_t2', author: 'Pooja Hegde', rating: 5, date: '4 days ago', comment: 'Every college graduate in India must take this course. Made concepts like 80CCD and AIS so crystal clear.' },
    ]
  },
  {
    id: 'crs_figma_design',
    title: 'Modern UI/UX & Design Systems with Figma: From Wireframe to Code',
    slug: 'modern-ui-ux-design-systems-figma',
    subtitle: 'Create tokenized component libraries, accessible interfaces, and interactive prototypes for high-density consumer apps.',
    category: 'UI/UX & Design',
    isOriginal: false,
    priceTier: 'comprehensive',
    price: 799,
    originalPrice: 1999,
    discountPercent: 60,
    rating: 4.88,
    ratingCount: 1120,
    enrolledCount: 2950,
    level: 'Beginner to Intermediate',
    language: 'English',
    durationMinutes: 380,
    lastUpdated: 'September 2026',
    thumbnail: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: sampleVideos.v3,
    verifiedOutcomeBadge: 'Portfolio Ready',
    status: 'published',
    instructor: {
      id: 'usr_tanvi',
      name: 'Tanvi Mehra',
      title: 'Staff Product Designer, ex-Swiggy',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      bio: '10+ years designing mobile and desktop apps used by over 50M Indians daily. Design systems evangelist.',
    },
    outcomes: [
      'Master auto-layout 5.0, variables, and mode-switching (Light/Dark mode in Figma)',
      'Construct a complete production design system with design tokens compatible with Tailwind CSS',
      'Design high-density data tables, checkout funnels, and mobile-first navigation',
      'Create interactive prototypes with smart animate for executive design reviews',
    ],
    resource: {
      name: 'Figma_Design_System_Token_Tokens.txt',
      content: `SKILLORA DESIGN SYSTEM TOKENS (Figma to Code Map)
===================================================
Color Tokens:
--color-bg-base: #09090B (Dark) / #F8FAFC (Light)
--color-card-elevated: #121216
--color-brand-primary: #7C3AED (Skillora Purple)
--color-accent-amber: #F59E0B (Skillora Originals)
--color-accent-emerald: #10B981 (Verified Outcome)

Typography Hierarchy:
Display/Hero: Plus Jakarta Sans / Bold 48px / Line Height 1.15
Body UI: Inter / Regular 14px / Line Height 1.5
Metrics & Price: JetBrains Mono / Semibold 16px`,
    },
    quiz: [
      {
        question: 'What is the advantage of using Figma Variables over traditional Color Styles for theming?',
        options: ['Variables allow instantaneous mode-switching between Light, Dark, and High-Contrast across components', 'Variables render 3D scenes', 'Styles cannot be exported', 'Variables are only for fonts'],
        correctIndex: 0,
        explanation: 'Figma Variables support modes, enabling one design system component to automatically shift colors when dragged into a Dark Mode frame.',
      },
      {
        question: 'Which layout property in Figma ensures cards dynamically expand while retaining uniform padding?',
        options: ['Constraints: Scale', 'Auto Layout with Fill Container', 'Fixed Width with Clip Content', 'Group with manual alignment'],
        correctIndex: 1,
        explanation: 'Auto Layout combined with Fill Container allows responsive resizing while honoring padding and gap tokens.',
      },
      {
        question: 'Why should micro-interactions have durations between 150ms and 300ms?',
        options: ['To allow screen readers to refresh', 'They feel snappy and responsive without feeling sluggish or abrupt', 'It is mandated by W3C HTML specifications', 'It consumes less GPU memory on smartphones'],
        correctIndex: 1,
        explanation: 'Human perception perceives 150ms-300ms transitions as smooth and immediate without delaying user workflows.',
      },
    ],
    modules: [
      {
        id: 'mod_f1',
        title: 'Module 1: Advanced Figma Fundamentals',
        lessons: [
          { id: 'les_f1_1', title: '1. Mastering Auto Layout & Responsive Stacks', duration: '20m', videoUrl: sampleVideos.v3, completed: false },
          { id: 'les_f1_2', title: '2. Component Architecture & Nested Variants', duration: '25m', videoUrl: sampleVideos.v4, completed: false },
        ]
      },
      {
        id: 'mod_f2',
        title: 'Module 2: Design Tokens & System Scale',
        lessons: [
          { id: 'les_f2_1', title: '3. Tokenization: Spacing, Typography & Color Scales', duration: '28m', videoUrl: sampleVideos.v5, completed: false },
          { id: 'les_f2_2', title: '4. Dark Mode Variables & Semantic Mapping', duration: '30m', videoUrl: sampleVideos.v6, completed: false },
        ]
      }
    ],
    reviews: [
      { id: 'rev_f1', author: 'Nikhil Bansal', rating: 5, date: '5 days ago', comment: 'Tanvi breaks down design systems with extraordinary rigor. The auto-layout lessons are top tier!' },
    ]
  },
  {
    id: 'crs_workplace_etiquette',
    title: 'First-Job Navigator: Workplace Etiquette, Labour Laws & Salary Negotiation',
    slug: 'first-job-workplace-etiquette-negotiation',
    subtitle: 'Navigate corporate communications, CTC breakdowns, notice period realities, and how to counter-offer your first job offer.',
    category: 'Professional & Personal Readiness',
    isOriginal: true,
    priceTier: 'free',
    price: 0,
    originalPrice: 799,
    discountPercent: 100,
    rating: 4.96,
    ratingCount: 3500,
    enrolledCount: 11400,
    level: 'Beginner',
    language: 'English & Hindi',
    durationMinutes: 180,
    lastUpdated: 'October 2026',
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: sampleVideos.v4,
    verifiedOutcomeBadge: 'Career Launchpad Certified',
    status: 'published',
    instructor: {
      id: 'usr_rohit',
      name: 'Rohit Varma',
      title: 'Head of People Operations & HR Strategist',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=250&q=80',
      bio: 'Reviewed 20,000+ resumes, coached fresh graduates into top MNCs and high-growth Indian startups.',
    },
    outcomes: [
      'Decode offer letters: Fixed Pay vs Variable, Gratuity, ESOP vesting, and Non-Compete clauses',
      'Professional Slack, Email & Calendar etiquette that earns immediate respect from senior leaders',
      'Handle imposter syndrome, deliver impact in your first 90 days, and ask for help effectively',
      'Execute respectful, data-backed salary counter-offers using the Skillora Negotiation Script',
    ],
    resource: {
      name: 'Workplace_Salary_Negotiation_Scripts.txt',
      content: `SKILLORA CAREER PLAYBOOK: First-Job Negotiation & Etiquette Framework
=====================================================================
1. Offer Letter Counter-Offer Email Template:
   Subject: Re: Offer of Employment - [Your Name] - [Role]
   Dear [Hiring Manager / Recruiter Name],
   Thank you so much for the offer to join [Company]. I am genuinely excited about the team's mission.
   Based on my demonstrated contributions during the technical rounds and current industry benchmarks for [Role] in [City], I was targeting a fixed base of ₹[Target].
   Could we explore adjusting the fixed component to ₹[Target]? I would be thrilled to sign immediately.
   Warm regards, [Your Name]

2. First 90 Days Protocol:
   - Day 1-30: Listen, map stakeholder dependencies, document workflows
   - Day 31-60: Propose low-risk high-visibility improvements
   - Day 61-90: Establish ownership of one critical recurring process`,
    },
    quiz: [
      {
        question: 'In an Indian corporate CTC package, what is the key difference between Fixed Pay and Cost to Company (CTC)?',
        options: ['CTC includes employer EPF contributions, insurance premiums, and potential performance bonuses not paid in monthly bank cash', 'There is no difference', 'Fixed pay is paid in cash by hand', 'CTC only applies to government jobs'],
        correctIndex: 0,
        explanation: 'CTC includes employer EPF match, insurance, gratuity accrual, and variable incentives; only fixed base minus employee deductions reaches your monthly bank account.',
      },
      {
        question: 'When communicating on corporate Slack or Microsoft Teams, what is considered best practice?',
        options: ['Sending "Hi" and waiting for the recipient to reply before explaining your request', 'Sending a clear, context-rich message outlining the request, priority, and link directly in one message', 'Pinging senior executives on Sunday night', 'Using all caps for emphasis'],
        correctIndex: 1,
        explanation: 'Avoid the "no-hello" anti-pattern: state your context, question, and links directly so colleagues can respond asynchronously without unnecessary delay.',
      },
      {
        question: 'Under standard Indian labour practices, when is gratuity legally payable to an employee?',
        options: ['After 6 months of internship', 'Upon completion of at least 5 years of continuous service with the same employer', 'Only after retirement at age 60', 'Every Diwali along with bonus'],
        correctIndex: 1,
        explanation: 'Under the Payment of Gratuity Act, employees completing at least 5 continuous years of service are eligible for statutory gratuity payouts.',
      },
    ],
    modules: [
      {
        id: 'mod_w1',
        title: 'Module 1: The Offer Letter Breakdown',
        lessons: [
          { id: 'les_w1_1', title: '1. Fixed vs Variable: How Much Enters Your Bank Account?', duration: '16m', videoUrl: sampleVideos.v4, completed: true },
          { id: 'les_w1_2', title: '2. ESOPs, RSUs, and Clawback Clauses Decoded', duration: '20m', videoUrl: sampleVideos.v5, completed: false },
        ]
      },
      {
        id: 'mod_w2',
        title: 'Module 2: Professional Communication & The 90-Day Plan',
        lessons: [
          { id: 'les_w2_1', title: '3. Async Communication: Writing Effective Emails & Slack Messages', duration: '18m', videoUrl: sampleVideos.v6, completed: false },
          { id: 'les_w2_2', title: '4. The 30-60-90 Day Framework to Guarantee Promotion Track', duration: '22m', videoUrl: sampleVideos.v1, completed: false },
        ]
      }
    ],
    reviews: [
      { id: 'rev_w1', author: 'Kavya Raman', rating: 5, date: '2 days ago', comment: 'This course saved me from signing a terrible bond contract! The negotiation script helped me negotiate an extra 1.5 LPA base.' },
    ]
  },
  {
    id: 'crs_sql_analytics',
    title: 'Data Analytics & SQL Mastery with Indian E-Commerce Datasets',
    slug: 'data-analytics-sql-ecommerce',
    subtitle: 'Query Flipkart/Meesho-scale relational databases, window functions, and automate executive dashboards with Metabase.',
    category: 'Technology & AI',
    isOriginal: false,
    priceTier: 'comprehensive',
    price: 999,
    originalPrice: 2499,
    discountPercent: 60,
    rating: 4.87,
    ratingCount: 940,
    enrolledCount: 2410,
    level: 'Beginner to Intermediate',
    language: 'English',
    durationMinutes: 420,
    lastUpdated: 'November 2026',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: sampleVideos.v5,
    verifiedOutcomeBadge: 'Analytics Certified',
    status: 'published',
    instructor: {
      id: 'usr_rajesh',
      name: 'Rajesh Nair',
      title: 'Principal Data Engineer & Analytics Lead',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=250&q=80',
      bio: 'Built data pipelines processing 200M daily events. Specializes in PostgreSQL, BigQuery, and real-time streaming analytics.',
    },
    outcomes: [
      'Write complex SQL queries using Common Table Expressions (CTEs) and Window Functions',
      'Calculate Cohort Retention, Customer Lifetime Value (LTV), and Cart Abandonment Funnels',
      'Optimize query execution plans with EXPLAIN ANALYZE and strategic composite indexes',
      'Build automated live BI dashboards for executive revenue reviews',
    ],
    resource: {
      name: 'SQL_ECommerce_Query_CheatSheet.csv',
      content: `Analysis_Type,SQL_Pattern,Use_Case
Retention_Cohort,DATE_TRUNC('month' signup_date) + LAG(),Monthly user retention curve
Running_Total,SUM(amount) OVER (PARTITION BY user_id ORDER BY created_at),Cumulative customer spend
Percentile_Ranking,PERCENT_RANK() OVER (ORDER BY order_value DESC),High-value VIP segment discovery
Fast_Indexing,CREATE INDEX idx_orders_user_created ON orders (user_id created_at DESC),Sub-10ms checkout lookups`,
    },
    quiz: [
      {
        question: 'Which window function calculates a running total without collapsing individual rows?',
        options: ['SUM() with an OVER (ORDER BY ...) clause', 'GROUP BY with ROLLUP', 'DISTINCT COUNT()', 'HAVING SUM() > 0'],
        correctIndex: 0,
        explanation: 'The SUM() aggregation paired with an OVER (ORDER BY) window clause generates a progressive running calculation while preserving all row details.',
      },
      {
        question: 'What is the purpose of running EXPLAIN ANALYZE on a slow SQL query?',
        options: ['It formats the SQL text into lowercase', 'It executes the query and prints actual execution times and index scans versus sequential scans', 'It deletes duplicate rows automatically', 'It restarts the PostgreSQL database'],
        correctIndex: 1,
        explanation: 'EXPLAIN ANALYZE benchmarks the real cost, plan nodes, and index efficiency to pinpoint bottlenecks.',
      },
      {
        question: 'Why should you avoid using SELECT * in production analytics queries?',
        options: ['It causes SQL injection', 'It pulls unindexed columns across the network, degrading I/O and cache efficiency', 'It only works in SQLite', 'It converts numbers to strings'],
        correctIndex: 1,
        explanation: 'Selecting specific required columns saves memory bandwidth and allows databases to leverage covering index scans.',
      },
    ],
    modules: [
      {
        id: 'mod_s1',
        title: 'Module 1: Advanced Relational Querying',
        lessons: [
          { id: 'les_s1_1', title: '1. CTEs, Recursive Queries & Subquery Optimization', duration: '24m', videoUrl: sampleVideos.v5, completed: false },
          { id: 'les_s1_2', title: '2. Window Functions: RANK, DENSE_RANK, and ROW_NUMBER', duration: '28m', videoUrl: sampleVideos.v6, completed: false },
        ]
      }
    ],
    reviews: [
      { id: 'rev_s1', author: 'Harish Babu', rating: 5, date: '1 week ago', comment: 'Real Indian e-commerce data schema made all the difference. No toy examples!' },
    ]
  },
  {
    id: 'crs_microsaas_d2c',
    title: 'Micro-SaaS & D2C Business Playbook for the Indian Market',
    slug: 'microsaas-d2c-business-india',
    subtitle: 'From GST registration and Razorpay integration to Tier-2/3 acquisition via WhatsApp automation and Shiprocket.',
    category: 'Business & Finance',
    isOriginal: false,
    priceTier: 'comprehensive',
    price: 1299,
    originalPrice: 3200,
    discountPercent: 59,
    rating: 4.89,
    ratingCount: 760,
    enrolledCount: 1850,
    level: 'Intermediate',
    language: 'English & Hindi',
    durationMinutes: 340,
    lastUpdated: 'November 2026',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: sampleVideos.v6,
    verifiedOutcomeBadge: 'Founder Certified',
    status: 'published',
    instructor: {
      id: 'usr_kunal',
      name: 'Kunal Deshmukh',
      title: 'Serial Founder & Angel Investor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
      bio: 'Scaled 2 bootstrapped D2C and micro-SaaS companies to ₹5 Cr+ ARR without institutional venture funding.',
    },
    outcomes: [
      'Navigate company incorporation, MSME Udyam registration, and GST compliance in India',
      'Integrate Razorpay / Cashfree UPI checkout flows with high conversion rates',
      'Automate WhatsApp Business API for order confirmations and cart abandonment recovery',
      'Optimize Cash-on-Delivery (COD) RTO (Return to Origin) risks with logistics aggregators',
    ],
    resource: {
      name: 'D2C_Unit_Economics_Calculator.csv',
      content: `Metric,Formula,Target_Benchmark_India
Average_Order_Value,Gross Revenue / Orders,Rs 1200 - Rs 1800
Customer_Acquisition_Cost,Ad Spend / New Customers,Under 35% of AOV
Shipping_Fulfillment,Forward + Reverse Logistics,Rs 85 - Rs 110 per parcel
Payment_Gateway_Fee,UPI 0% / Card 2%,Approx 1.8% average
Net_Contribution_Margin,AOV - (COGS + CAC + Ship + Fee),Target 22%+`,
    },
    quiz: [
      {
        question: 'What is the most critical risk that erodes profitability for Indian D2C e-commerce brands?',
        options: ['Return to Origin (RTO) on unpaid Cash on Delivery (COD) orders', 'High AWS server costs', 'Lack of office space', 'Too many payment methods'],
        correctIndex: 0,
        explanation: 'RTO forces the merchant to incur two-way shipping costs without revenue; controlling COD with automated OTP confirmation is vital.',
      },
      {
        question: 'Which Indian government portal provides fast MSME registration with subsidies and priority lending benefits?',
        options: ['Udyam Registration Portal', 'Passport Seva', 'IRCTC', 'SEBI Score'],
        correctIndex: 0,
        explanation: 'Udyam Registration offers official recognition as a Micro, Small, or Medium Enterprise with various government concessions.',
      },
      {
        question: 'Why is UPI the preferred checkout payment method for Indian digital products?',
        options: ['It charges 10% convenience fee', 'Near-instant authorization, zero OTP friction on mobile apps, and lower merchant fees', 'It delays settlement by 30 days', 'It requires physical check verification'],
        correctIndex: 1,
        explanation: 'UPI enables instant biometric or MPIN authentication right inside phone apps with top-tier authorization success rates.',
      },
    ],
    modules: [
      {
        id: 'mod_m1',
        title: 'Module 1: Legal Setup & Payment Infrastructure',
        lessons: [
          { id: 'les_m1_1', title: '1. Sole Proprietorship vs LLP vs Pvt Ltd for Bootstrappers', duration: '20m', videoUrl: sampleVideos.v6, completed: false },
          { id: 'les_m1_2', title: '2. Setting up Razorpay/Cashfree Webhooks & Recurring Mandates', duration: '25m', videoUrl: sampleVideos.v1, completed: false },
        ]
      }
    ],
    reviews: [
      { id: 'rev_m1', author: 'Sameer Patel', rating: 5, date: '1 week ago', comment: 'The unit economics spreadsheet alone made me rethink my pricing. Saved me lakhs in costly logistics mistakes.' },
    ]
  },
  {
    id: 'crs_tenant_rights',
    title: 'Independent Living in Indian Metros: Rent Leases, Deposits & Tenant Rights',
    slug: 'independent-living-rent-leases-rights',
    subtitle: 'Essential guide to 11-month rental agreements, deposit refund traps in Bengaluru/Mumbai/Pune, and broker negotiations.',
    category: 'Professional & Personal Readiness',
    isOriginal: true,
    priceTier: 'short_focused',
    price: 299,
    originalPrice: 699,
    discountPercent: 57,
    rating: 4.93,
    ratingCount: 1680,
    enrolledCount: 4890,
    level: 'Beginner',
    language: 'English & Hindi',
    durationMinutes: 160,
    lastUpdated: 'October 2026',
    thumbnail: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: sampleVideos.v1,
    verifiedOutcomeBadge: 'Legal & Living Verified',
    status: 'published',
    instructor: {
      id: 'usr_ananya',
      name: 'Adv. Ananya Sen',
      title: 'High Court Advocate & Real Estate Legal Advisor',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80',
      bio: 'Represented hundreds of young tenants and homebuyers across Indian metros. Consumer forum advocate.',
    },
    outcomes: [
      'Spot predatory clauses in standard 11-month Leave & License agreements before signing',
      'Negotiate fair security deposits (capping arbitrary 10-month demands in Bengaluru)',
      'Protect your deposit refund with photographic move-in inspection inventories',
      'Resolve society maintenance disputes and unfair bachelor restrictions legally',
    ],
    resource: {
      name: 'Model_Tenant_Rental_Agreement_Checklist.txt',
      content: `SKILLORA HOUSING CHECKLIST: Move-In & Lease Agreement Safety Protocol
========================================================================
1. Agreement Clauses to Modify or Strike Out:
   - Clause: "Landlord can deduct painting charges arbitrarily"
     -> Replace with: "Painting deduction capped at max 1 month rent only if tenancy is under 12 months"
   - Clause: "Deposit refund after finding next tenant"
     -> Replace with: "Security deposit must be refunded via RTGS on the exact date of handover of keys"
2. Move-in Documentation Day 1:
   - Record continuous 4K video of all switchboards, plumbing, wall paint, and appliances
   - Email video link to landlord/broker within 48 hours as acknowledged move-in condition baseline`,
    },
    quiz: [
      {
        question: 'Why are residential rental agreements in India typically drafted for 11 months?',
        options: ['To bypass mandatory registration under the Registration Act 1908 and avoid complex tenancy laws', 'Because banks do not operate on the 12th month', 'It is mandated by Indian constitution', 'To celebrate Diwali'],
        correctIndex: 0,
        explanation: 'Under Section 17 of the Registration Act, leases of immovable property for less than one year do not require mandatory sub-registrar stamping/registration.',
      },
      {
        question: 'What is the most effective evidence to prevent landlords from making arbitrary deductions from your deposit upon move-out?',
        options: ['A verbal promise made on phone', 'A timestamped move-in photographic and video inventory shared with the landlord on day one', 'Threatening to call the police', 'Stopping rent payment 6 months prior without notice'],
        correctIndex: 1,
        explanation: 'Clear timestamped photo/video evidence delivered upon move-in conclusively disproves false claims of pre-existing property damage.',
      },
      {
        question: 'Can a Housing Resident Welfare Association (RWA) legally ban single working tenants or guests of different genders?',
        options: ['Yes RWAs have absolute sovereign law enforcement power', 'No fundamental rights and constitutional property ownership protections supersede arbitrary RWA bye-laws', 'Only if approved by society security guards', 'Only during monsoon season'],
        correctIndex: 1,
        explanation: 'Indian courts have repeatedly ruled that RWAs cannot violate fundamental rights or enforce moral policing beyond standard civic and noise bylaws.',
      },
    ],
    modules: [
      {
        id: 'mod_r1',
        title: 'Module 1: Rent Agreements & The Legal Traps',
        lessons: [
          { id: 'les_r1_1', title: '1. Decoding the 11-Month Leave & License Agreement', duration: '20m', videoUrl: sampleVideos.v1, completed: false },
          { id: 'les_r1_2', title: '2. Negotiating Deposit Clauses & Painting Deductions', duration: '22m', videoUrl: sampleVideos.v2, completed: false },
        ]
      }
    ],
    reviews: [
      { id: 'rev_r1', author: 'Vinay Kumar', rating: 5, date: '3 days ago', comment: 'Got 100% of my ₹1.2 Lakh deposit back in Whitefield using the move-out inspection email template from this course!' },
    ]
  },
  {
    id: 'crs_react19_microfrontends',
    title: 'Advanced React 19, TypeScript & Micro-Frontends',
    slug: 'advanced-react-19-microfrontends',
    subtitle: 'Server Actions, React Compiler, custom hook architectures, and Module Federation for large enterprise applications.',
    category: 'Technology & AI',
    isOriginal: false,
    priceTier: 'advanced',
    price: 1899,
    originalPrice: 4499,
    discountPercent: 58,
    rating: 4.91,
    ratingCount: 820,
    enrolledCount: 1980,
    level: 'Advanced',
    language: 'English',
    durationMinutes: 510,
    lastUpdated: 'November 2026',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: sampleVideos.v2,
    verifiedOutcomeBadge: 'Senior Eng Certified',
    status: 'published',
    instructor: {
      id: 'usr_arjun',
      name: 'Arjun Sethi',
      title: 'Senior Staff Frontend Architect',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=250&q=80',
      bio: 'Pioneered micro-frontend migrations across 40+ teams. Active speaker at React India.',
    },
    outcomes: [
      'Leverage React 19 Compiler to eliminate useMemo and useCallback boilerplate',
      'Build decoupled micro-frontends with Webpack 5 Module Federation',
      'Optimize web vitals (LCP, INP, CLS) for sub-second loads on mobile devices',
      'Implement robust TypeScript generics and strict state machine patterns',
    ],
    resource: {
      name: 'React19_Architecture_Boilerplate_Guide.txt',
      content: `SKILLORA ENTERPRISE GUIDE: React 19 Micro-Frontend Architecture
================================================================
1. React 19 Optimizations:
   - Use the React Compiler (forget manual useMemo and useCallback)
   - Utilize useActionState and useOptimistic for async form status
2. Module Federation Config:
   - Expose shared dependencies: react, react-dom, framer-motion as singletons
   - Set strictVersion: true to prevent multiple React instance clashes in DOM`,
    },
    quiz: [
      {
        question: 'What is the primary role of the React 19 Compiler?',
        options: ['It compiles TypeScript to Java', 'It automatically memoizes values and component trees, removing the need for manual useMemo/useCallback', 'It hosts web servers', 'It compiles React code to native iOS Swift'],
        correctIndex: 1,
        explanation: 'The React Compiler understands JavaScript semantics and automatically caches re-renders, optimizing performance without manual memo hooks.',
      },
      {
        question: 'Which new Google Web Vital metric replaced First Input Delay (FID) to measure page responsiveness?',
        options: ['Interaction to Next Paint (INP)', 'Cumulative Layout Shift (CLS)', 'Time to Interactive (TTI)', 'First Contentful Paint (FCP)'],
        correctIndex: 0,
        explanation: 'INP measures overall responsiveness throughout the entire page lifecycle, replacing FID.',
      },
      {
        question: 'In Webpack Module Federation, what does setting singleton: true on a shared library do?',
        options: ['Prevents anyone from using the library', 'Ensures only a single instance of the package is loaded across host and remote containers', 'Converts the app to server-side only', 'Duplicates the bundle across all tabs'],
        correctIndex: 1,
        explanation: 'Marking React as a singleton prevents runtime crashes caused by multiple competing copies of React context in the browser.',
      },
    ],
    modules: [
      {
        id: 'mod_rc1',
        title: 'Module 1: React 19 Core & The Compiler',
        lessons: [
          { id: 'les_rc1_1', title: '1. React 19 Actions, useActionState & useOptimistic', duration: '28m', videoUrl: sampleVideos.v2, completed: false },
          { id: 'les_rc1_2', title: '2. Under the Hood of the React Compiler', duration: '32m', videoUrl: sampleVideos.v3, completed: false },
        ]
      }
    ],
    reviews: [
      { id: 'rev_rc1', author: 'Karthik Rao', rating: 5, date: '1 week ago', comment: 'The Module Federation lesson fixed our multi-team deployment bottleneck in two days.' },
    ]
  },
  {
    id: 'crs_startup_valuation',
    title: 'Financial Modeling & Valuation for Indian Startups',
    slug: 'financial-modeling-valuation-startups',
    subtitle: 'Build 3-statement models, DCF & comparable multiples, burn rate runway, and cap tables for Seed to Series B.',
    category: 'Business & Finance',
    isOriginal: true,
    priceTier: 'advanced',
    price: 1699,
    originalPrice: 3999,
    discountPercent: 57,
    rating: 4.92,
    ratingCount: 610,
    enrolledCount: 1450,
    level: 'Advanced',
    language: 'English',
    durationMinutes: 440,
    lastUpdated: 'November 2026',
    thumbnail: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: sampleVideos.v3,
    verifiedOutcomeBadge: 'Valuation Certified',
    status: 'published',
    instructor: {
      id: 'usr_siddharth',
      name: 'Siddharth Goel',
      title: 'Venture Partner & ex-Investment Banker',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
      bio: 'Evaluated over 500 startup pitches, closed $80M in venture investments across Indian tech ecosystem.',
    },
    outcomes: [
      'Build fully dynamic 3-statement financial models connected across P&L, Balance Sheet, and Cash Flow',
      'Model working capital cycles, debtor days, and GST cash outflow timing in Indian operations',
      'Calculate pre-money and post-money valuations, convertible notes, and SAFEs',
      'Construct investor-ready cap tables showing dilution across multiple funding rounds',
    ],
    resource: {
      name: '3_Statement_Financial_Model_Template.csv',
      content: `Year,Revenue,COGS,Gross_Profit,EBITDA,PAT,Free_Cash_Flow
FY24A,12000000,4200000,7800000,1200000,850000,920000
FY25E,28000000,9100000,18900000,4500000,3200000,3400000
FY26E,65000000,19500000,45500000,14200000,10500000,11200000
FY27E,140000000,39200000,100800000,38500000,28900000,30500000`,
    },
    quiz: [
      {
        question: 'In startup cap table modeling, what is the impact of an expanding Employee Stock Option Pool (ESOP) before a priced round?',
        options: ['It dilutes only the incoming new investors', 'The dilution is absorbed entirely by existing common shareholders/founders prior to investment', 'It has zero effect on ownership percentage', 'It turns into cash debt'],
        correctIndex: 1,
        explanation: 'Investors routinely require an unallocated option pool created in the pre-money valuation, causing founder dilution.',
      },
      {
        question: 'Which metric measures the number of months a startup can continue operations before running out of bank reserves?',
        options: ['Net Burn Runway (Cash Balance / Net Monthly Burn)', 'Gross Margin', 'Customer Acquisition Cost', 'EBITDA multiple'],
        correctIndex: 0,
        explanation: 'Runway equals current liquid reserves divided by monthly net cash drain.',
      },
      {
        question: 'Why is Discounted Cash Flow (DCF) often supplemented with VC method multiples for early-stage startups?',
        options: ['Because Excel crashes on DCF formulas', 'Early-stage startups lack stable historical cash flows, making terminal value assumptions highly subjective', 'Indian law forbids DCF', 'Startups have zero shares'],
        correctIndex: 1,
        explanation: 'Early startups have volatile projections, making comparable revenue multiples and exit return scenarios more pragmatic.',
      },
    ],
    modules: [
      {
        id: 'mod_v1',
        title: 'Module 1: Financial Model Foundations',
        lessons: [
          { id: 'les_v1_1', title: '1. Revenue Drivers & Cohort Modeling', duration: '25m', videoUrl: sampleVideos.v3, completed: false },
          { id: 'les_v1_2', title: '2. Working Capital & Indian Tax Outflows', duration: '30m', videoUrl: sampleVideos.v4, completed: false },
        ]
      }
    ],
    reviews: [
      { id: 'rev_v1', author: 'Aditi Joshi', rating: 5, date: '2 weeks ago', comment: 'Used this model to close our $750k Seed round. Investors specifically praised our cohort retention clarity.' },
    ]
  },
  {
    id: 'crs_bharat_ux',
    title: 'Product Management for Bharat: Designing for the Next Billion Users',
    slug: 'product-management-design-bharat',
    subtitle: 'Voice UI, multilingual UX, low-bandwidth optimizations, and high-trust patterns for Tier-2/3 Indian consumers.',
    category: 'UI/UX & Design',
    isOriginal: true,
    priceTier: 'comprehensive',
    price: 1199,
    originalPrice: 2899,
    discountPercent: 58,
    rating: 4.9,
    ratingCount: 520,
    enrolledCount: 1390,
    level: 'Intermediate',
    language: 'English',
    durationMinutes: 320,
    lastUpdated: 'October 2026',
    thumbnail: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: sampleVideos.v4,
    verifiedOutcomeBadge: 'Bharat PM Certified',
    status: 'published',
    instructor: {
      id: 'usr_divya',
      name: 'Divya Nambiar',
      title: 'VP of Product, Vernacular Fintech',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
      bio: 'Scaled consumer products across Hindi, Tamil, Telugu, and Marathi reaching 45M monthly active users.',
    },
    outcomes: [
      'Overcome textual literacy barriers with voice search, audio cues, and visual iconography',
      'Design high-trust UPI checkout flows that alleviate fear of money loss for new digital users',
      'Optimize web and native apps for sub-₹10,000 Android devices with 3GB RAM on intermittent 4G',
      'Conduct grassroots qualitative user research in non-metro towns without researcher bias',
    ],
    resource: {
      name: 'Bharat_UX_Accessibility_Checklist.txt',
      content: `SKILLORA PRODUCT PLAYBOOK: Next Billion Users (NBU) UX Checklist
===================================================================
1. Visual & Audio Communication:
   - Provide voice search button prominently on home screen
   - Add spoken audio feedback on transaction completion (Soundbox pattern)
   - Do not rely on color alone (accessibility for varied lighting and display quality)
2. Network Resilience:
   - Offline-first caching for essential order and tracking state
   - Bundle size under 8MB initial load; defer non-critical assets
3. Trust Patterns:
   - Always display merchant official phone/WhatsApp support link on payment screen`,
    },
    quiz: [
      {
        question: 'Why did audio soundboxes (e.g. Paytm / PhonePe Soundbox) gain viral adoption among Indian merchants?',
        options: ['They play background music in shops', 'Instant auditory confirmation of payment prevents merchant fraud without forcing them to check a smartphone', 'They replace electric billing meters', 'They offer free Wi-Fi'],
        correctIndex: 1,
        explanation: 'Auditory confirmation provides immediate multi-lingual reassurance in busy marketplaces without taking hands off work.',
      },
      {
        question: 'When translating an English app into Indian languages, what common UI bug frequently breaks layouts?',
        options: ['Indian script words are often 30-50% longer than English words, causing text truncation in fixed-width buttons', 'All Indian languages use right-to-left text', 'Fonts cannot render on Android', 'Computers cannot calculate Indian currency'],
        correctIndex: 0,
        explanation: 'Languages like Hindi, Marathi, and Telugu require more horizontal room or vertical height, breaking brittle fixed-dimension UI components.',
      },
      {
        question: 'What is the recommended design strategy for low-spec Android devices with limited RAM?',
        options: ['Heavy 3D particle animations', 'Aggressive memory recycling, webp/avif image compression, and minimal background threads', 'Requiring 16GB RAM as minimum', 'Running uncompressed video background loops'],
        correctIndex: 1,
        explanation: 'Optimizing asset formats and avoiding memory leaks prevents out-of-memory OS terminations on budget smartphones.',
      },
    ],
    modules: [
      {
        id: 'mod_b1',
        title: 'Module 1: Understanding Non-Metro Consumer Psychology',
        lessons: [
          { id: 'les_b1_1', title: '1. Cultural Mental Models & Fear of Money Loss', duration: '22m', videoUrl: sampleVideos.v4, completed: false },
          { id: 'les_b1_2', title: '2. Vernacular UX: Beyond Literal Translation', duration: '26m', videoUrl: sampleVideos.v5, completed: false },
        ]
      }
    ],
    reviews: [
      { id: 'rev_b1', author: 'Pranav Joshi', rating: 5, date: '3 weeks ago', comment: 'Transformed how our team approaches user research in Tier-2 UP and Bihar.' },
    ]
  },
  {
    id: 'crs_stock_technical',
    title: 'Stock Market Technical Analysis & Risk Management (NSE/BSE Nifty)',
    slug: 'stock-technical-analysis-nifty-risk',
    subtitle: 'Price action patterns, volume profile, options hedging, and strict drawdown controls tailored for Indian market hours.',
    category: 'Business & Finance',
    isOriginal: false,
    priceTier: 'comprehensive',
    price: 1499,
    originalPrice: 3499,
    discountPercent: 57,
    rating: 4.86,
    ratingCount: 1350,
    enrolledCount: 3620,
    level: 'Intermediate to Advanced',
    language: 'Hindi & English',
    durationMinutes: 460,
    lastUpdated: 'November 2026',
    thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: sampleVideos.v5,
    verifiedOutcomeBadge: 'Trading Risk Certified',
    status: 'published',
    instructor: {
      id: 'usr_manish',
      name: 'Manish Bansal',
      title: 'Chartered Market Technician (CMT) & Quant Trader',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=250&q=80',
      bio: '14 years trading Indian equities and derivatives. Rigorous emphasis on position sizing and behavioral psychology.',
    },
    outcomes: [
      'Read multi-timeframe candlestick patterns, support/resistance, and volume profiling',
      'Execute defined-risk options strategies (Iron Condors, Bull Put Spreads) for expiry day',
      'Calculate position sizing using the 1% maximum capital risk rule on Zerodha / Groww',
      'Maintain an objective trading journal that eliminates revenge trading and emotional tilt',
    ],
    resource: {
      name: 'Trading_Risk_Reward_Calculator.csv',
      content: `Total_Capital,Max_Risk_Percent,Max_Rupee_Risk,Entry_Price,Stop_Loss,Position_Size_Lots
500000,1.0%,5000,24500,24420,62.5 shares
1000000,1.0%,10000,24500,24420,125 shares
2000000,0.75%,15000,24500,24420,187.5 shares`,
    },
    quiz: [
      {
        question: 'Under sound risk management principles, what is the maximum percentage of total trading capital that should be risked on a single trade?',
        options: ['1% to 2%', '20% to 50%', '100% using maximum margin', '5% per minute'],
        correctIndex: 0,
        explanation: 'Capping risk at 1%-2% guarantees survival across long losing streaks without irreparable capital destruction.',
      },
      {
        question: 'Why do seasoned Indian index traders prefer defined-risk option spreads over naked option buying on expiry days?',
        options: ['Option buying loses rapid extrinsic value due to theta time decay', 'Option buying is banned by SEBI', 'Spreads take longer to type', 'Spreads can never make money'],
        correctIndex: 0,
        explanation: 'Theta decay accelerates into Thursday/expiry closing hours; spreads hedge time decay and limit maximum potential loss.',
      },
      {
        question: 'What is the primary indicator of authentic institutional accumulation versus retail churn on an NSE chart?',
        options: ['Substantial volume expansion accompanying a breakout above multi-week consolidation resistance', 'A tweet by an anonymous influencer', 'The color of the chart background', 'Random numbers on news channels'],
        correctIndex: 0,
        explanation: 'Institutional blocks create clear, undeniable surges in volume profile that confirm genuine breakout momentum.',
      },
    ],
    modules: [
      {
        id: 'mod_tr1',
        title: 'Module 1: Price Action & Market Structure',
        lessons: [
          { id: 'les_tr1_1', title: '1. Higher Highs, Liquidity Sweeps & Supply-Demand Zones', duration: '28m', videoUrl: sampleVideos.v5, completed: false },
          { id: 'les_tr1_2', title: '2. Volume Profile & Point of Control (POC)', duration: '30m', videoUrl: sampleVideos.v6, completed: false },
        ]
      }
    ],
    reviews: [
      { id: 'rev_tr1', author: 'Gaurav Singhal', rating: 5, date: '1 week ago', comment: 'First course that stopped me from gambling on 0DTE options. The position sizing rule changed my portfolio.' },
    ]
  },
  {
    id: 'crs_exec_communication',
    title: 'Corporate Communication & Executive Presence for Introverted Techies',
    slug: 'corporate-communication-executive-presence',
    subtitle: 'Lead sprint retrospectives, communicate technical debt to non-tech CXOs, and pitch architecture proposals.',
    category: 'Professional & Personal Readiness',
    isOriginal: false,
    priceTier: 'short_focused',
    price: 499,
    originalPrice: 1299,
    discountPercent: 61,
    rating: 4.94,
    ratingCount: 1140,
    enrolledCount: 3120,
    level: 'All Levels',
    language: 'English',
    durationMinutes: 200,
    lastUpdated: 'October 2026',
    thumbnail: 'https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: sampleVideos.v6,
    verifiedOutcomeBadge: 'Leadership Certified',
    status: 'published',
    instructor: {
      id: 'usr_meera',
      name: 'Meera Iyer',
      title: 'Executive Coach & Former VP of Engineering',
      avatar: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=250&q=80',
      bio: 'Coached over 2,000 introverted software engineers into Directors and VPs across top global tech firms.',
    },
    outcomes: [
      'Translate low-level code refactoring and technical debt into business revenue and risk metrics',
      'Master the Pyramid Principle: deliver recommendations first, followed by supporting logic',
      'Command calm authority in high-stakes meetings with senior stakeholders and overseas clients',
      'Overcome stutter, hesitation, and over-explaining when questioned by executives',
    ],
    resource: {
      name: 'Executive_Communication_Templates.txt',
      content: `SKILLORA EXECUTIVE TOOLKIT: Speaking Up & Influencing Non-Tech CXOs
========================================================================
1. The 3-Sentence Status Update for Leaders:
   - What we accomplished: "We deployed the vector search pipeline, reducing checkout search latency by 45%."
   - What is the business impact: "This translates to an estimated ₹12 Lakh monthly reduction in abandoned cart drops."
   - Where we need help/decisions: "We need sign-off on the AWS reserved instance budget to lock in a 38% compute discount."
2. The Pyramid Principle Rule:
   State the verdict in the first 10 seconds. Never build up a dramatic chronological story.`,
    },
    quiz: [
      {
        question: 'What is the core principle of Barbara Minto’s Pyramid Principle for executive communication?',
        options: ['Present the final conclusion and recommendation upfront, then provide structured supporting arguments', 'Talk for 60 minutes before showing data', 'Use complex technical jargon to sound smart', 'Only use PowerPoint slides with 50 bullets'],
        correctIndex: 0,
        explanation: 'Executives have limited attention; starting with the clear conclusion and recommendation maximizes impact and alignment.',
      },
      {
        question: 'When explaining technical debt to a CFO or Product Head, which framing is most persuasive?',
        options: ['Explaining that the code is messy and ugly', 'Framing it in terms of feature release velocity slowdown and customer outage financial risks', 'Complaining about past developers', 'Threatening to resign if not rewritten'],
        correctIndex: 1,
        explanation: 'Business stakeholders make resource decisions based on revenue delivery velocity, customer churn, and security risk.',
      },
      {
        question: 'If an executive interrupts your presentation with a tough, unexpected question, what is the best immediate response?',
        options: ['Argue immediately and raise your voice', 'Pause for 2 seconds, acknowledge the core point, answer concisely, or state clearly that you will confirm the exact metric by EOD', 'Close the laptop and walk out', 'Pretend you did not hear'],
        correctIndex: 1,
        explanation: 'A calm, thoughtful pause reflects composure, while honesty regarding data builds deep credibility.',
      },
    ],
    modules: [
      {
        id: 'mod_e1',
        title: 'Module 1: Framing Technical Ideas for Business Leaders',
        lessons: [
          { id: 'les_e1_1', title: '1. The Pyramid Principle & Answer-First Method', duration: '18m', videoUrl: sampleVideos.v6, completed: false },
          { id: 'les_e1_2', title: '2. Pitching Tech Debt as Business Insurance', duration: '22m', videoUrl: sampleVideos.v1, completed: false },
        ]
      }
    ],
    reviews: [
      { id: 'rev_e1', author: 'Sumeet Varma', rating: 5, date: '4 days ago', comment: 'I got promoted to Tech Lead following the exact 3-sentence update framework in this course!' },
    ]
  }
];

const initialPathways = [
  {
    id: 'path_ai_engineer',
    title: 'Full-Stack AI Product Engineer in India',
    slug: 'full-stack-ai-product-engineer',
    description: 'A comprehensive structured roadmap designed to transition software developers into top-tier AI product engineers in Bengaluru, Hyderabad, or high-paying remote roles.',
    badge: 'Flagship Career Track',
    targetOutcome: 'Land high-growth AI Engineer roles with ₹25L–₹50L compensation benchmarks',
    courseIds: ['crs_nextjs_ai', 'crs_react19_microfrontends', 'crs_sql_analytics'],
    regularPrice: 4397,
    bundlePrice: 2999,
    savingsPercent: 32,
    totalDuration: '23 Hours • 3 Capstones',
    studentCount: 1840,
    rating: 4.92,
    milestones: [
      { step: 1, title: 'Master Next.js 15 & Vector RAG Architectures', duration: 'Weeks 1-4' },
      { step: 2, title: 'Deep dive into React 19 Performance & Micro-Frontends', duration: 'Weeks 5-7' },
      { step: 3, title: 'Scale Relational Data, CTEs & Analytics with Production SQL', duration: 'Weeks 8-10' },
      { step: 4, title: 'Capstone Verification: Deploy Live Multi-Tenant AI App to AWS', duration: 'Weeks 11-12' },
    ]
  },
  {
    id: 'path_first_job_independence',
    title: 'First-Job & Independent Living: 360° Readiness',
    slug: 'first-job-independent-living-360',
    description: 'The definitive adulting blueprint for college graduates and early-career earners relocating to Indian metros. Covers offer letters, tax optimization, and tenant lease safety.',
    badge: 'Essential Life Readiness',
    targetOutcome: 'Navigate your first year of metro living with zero financial or legal stress',
    courseIds: ['crs_workplace_etiquette', 'crs_tax_wealth', 'crs_tenant_rights'],
    regularPrice: 698,
    bundlePrice: 499,
    savingsPercent: 28,
    totalDuration: '10 Hours • 3 Guides',
    studentCount: 4210,
    rating: 4.96,
    milestones: [
      { step: 1, title: 'First-Job Navigator: CTC breakdowns & Workplace Etiquette', duration: 'Phase 1' },
      { step: 2, title: 'Personal Finance, Tax Basics (ITR-1) & ₹1 Cr SIP Roadmap', duration: 'Phase 2' },
      { step: 3, title: 'Metro Housing Safety: 11-Month Leases & Deposit Protection', duration: 'Phase 3' },
    ]
  },
  {
    id: 'path_fintech_wealth',
    title: 'FinTech & Modern Wealth Mastery for Indians',
    slug: 'fintech-wealth-mastery-india',
    description: 'From personal tax filing and SIP index investing to startup cap tables and risk-managed market trading.',
    badge: 'Wealth & Business Track',
    targetOutcome: 'Complete financial fluency: Personal Wealth, Startup Modeling & Market Risk',
    courseIds: ['crs_tax_wealth', 'crs_startup_valuation', 'crs_stock_technical'],
    regularPrice: 3597,
    bundlePrice: 2499,
    savingsPercent: 31,
    totalDuration: '19 Hours • Financial Tools',
    studentCount: 1290,
    rating: 4.91,
    milestones: [
      { step: 1, title: 'Tax & Index SIP Foundations', duration: 'Month 1' },
      { step: 2, title: '3-Statement Financial Modeling & Cap Tables', duration: 'Month 2' },
      { step: 3, title: 'Risk-Managed Technical Analysis on NSE/BSE', duration: 'Month 3' },
    ]
  }
];

const initialTransactions = [
  {
    id: 'tx_10928',
    userId: 'usr_learner',
    userName: 'Aditya Sen',
    userEmail: 'aditya@example.com',
    courseId: 'crs_nextjs_ai',
    courseTitle: 'Full-Stack Next.js 15 & AI Engineering Masterclass',
    itemType: 'course',
    grossAmount: 1499,
    discountAmount: 299.8,
    netPaid: 1199.2,
    couponCode: 'SKILLORA20',
    paymentMethod: 'UPI (QR Code)',
    isCreatorPromoted: true,
    creatorSharePercent: 97,
    creatorEarnings: 1163.22,
    platformMarginPercent: 3,
    platformEarnings: 35.98,
    status: 'completed', // 'completed' | 'refund_requested' | 'refunded'
    refundReason: null,
    createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
  },
  {
    id: 'tx_10929',
    userId: 'usr_learner',
    userName: 'Aditya Sen',
    userEmail: 'aditya@example.com',
    courseId: 'crs_tax_wealth',
    courseTitle: 'Personal Finance, Indian Tax Basics & Early Wealth (ITR-1/2, ELSS & SIPs)',
    itemType: 'course',
    grossAmount: 399,
    discountAmount: 0,
    netPaid: 399,
    couponCode: null,
    paymentMethod: 'Credit Card',
    isCreatorPromoted: false,
    creatorSharePercent: 37,
    creatorEarnings: 147.63,
    platformMarginPercent: 63,
    platformEarnings: 251.37,
    status: 'completed',
    refundReason: null,
    createdAt: new Date(Date.now() - 3600000 * 24 * 5).toISOString(),
  },
  {
    id: 'tx_10930',
    userId: 'usr_mock_1',
    userName: 'Priya Sharma',
    userEmail: 'priya@gmail.com',
    courseId: 'crs_figma_design',
    courseTitle: 'Modern UI/UX & Design Systems with Figma: From Wireframe to Code',
    itemType: 'course',
    grossAmount: 799,
    discountAmount: 0,
    netPaid: 799,
    couponCode: null,
    paymentMethod: 'Netbanking (HDFC)',
    isCreatorPromoted: false,
    creatorSharePercent: 37,
    creatorEarnings: 295.63,
    platformMarginPercent: 63,
    platformEarnings: 503.37,
    status: 'completed',
    refundReason: null,
    createdAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString(),
  },
  {
    id: 'tx_10931',
    userId: 'usr_mock_2',
    userName: 'Rahul Nair',
    userEmail: 'rahul@yahoo.com',
    courseId: 'crs_sql_analytics',
    courseTitle: 'Data Analytics & SQL Mastery with Indian E-Commerce Datasets',
    itemType: 'course',
    grossAmount: 999,
    discountAmount: 0,
    netPaid: 999,
    couponCode: null,
    paymentMethod: 'UPI (PhonePe)',
    isCreatorPromoted: false,
    creatorSharePercent: 37,
    creatorEarnings: 369.63,
    platformMarginPercent: 63,
    platformEarnings: 629.37,
    status: 'refund_requested',
    refundReason: 'Accidentally bought wrong course tier. Less than 10% watched.',
    createdAt: new Date(Date.now() - 3600000 * 24 * 1).toISOString(),
  }
];

const initialProgress = {
  'usr_learner_crs_nextjs_ai': {
    userId: 'usr_learner',
    courseId: 'crs_nextjs_ai',
    completedLessonIds: ['les_1_1', 'les_1_2'],
    progressPercent: 22,
    quizPassed: false,
    quizScore: null,
    certificateIssued: false,
    certificateId: null,
    updatedAt: new Date().toISOString(),
  },
  'usr_learner_crs_tax_wealth': {
    userId: 'usr_learner',
    courseId: 'crs_tax_wealth',
    completedLessonIds: ['les_t1_1', 'les_t1_2', 'les_t2_1', 'les_t2_2', 'les_t3_1', 'les_t3_2'],
    progressPercent: 100,
    quizPassed: true,
    quizScore: 100,
    certificateIssued: true,
    certificateId: 'SKL-TAX-2026-98124',
    issuedDate: '12 November 2026',
    updatedAt: new Date().toISOString(),
  }
};

module.exports = {
  initialUsers,
  initialCourses,
  initialPathways,
  initialTransactions,
  initialProgress,
  sampleVideos,
};
