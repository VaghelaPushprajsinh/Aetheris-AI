export const DEFAULT_PROMPTS = [
  {
    id: 'p_code_arch',
    category: 'Coding',
    title: 'Architect Scalable Full-Stack System',
    description: 'Design database schema, API contracts, caching layer, and clean folder structure.',
    prompt: 'Design a production-grade, highly scalable web application architecture for [SYSTEM_TYPE]. Include high-level system diagram in Markdown, PostgreSQL table schemas, REST API specs, caching strategy with Redis, and containerized Docker setup.'
  },
  {
    id: 'p_debug',
    category: 'Coding',
    title: 'Deep Debug & Fix Edge Cases',
    description: 'Pinpoint logic errors, race conditions, memory leaks, and refactor with types.',
    prompt: 'Analyze the following code snippet. Identify all edge cases, potential memory leaks, concurrency issues, or security flaws. Provide an optimized, clean rewrite with thorough comments and unit tests:\n\n```\n// Paste code here\n```'
  },
  {
    id: 'p_research_ai',
    category: 'Research',
    title: 'Deep Research State-of-the-Art in AI',
    description: 'Investigate reasoning models, test-time compute, and multimodal agent frontiers.',
    prompt: 'Research the latest developments in AI reasoning paradigms, test-time compute scaling, and autonomous multi-agent coordination. Provide verified benchmarks, technical comparisons, and implications for real-world software.'
  },
  {
    id: 'p_study_feynman',
    category: 'Study',
    title: 'Explain Quantum Computing Simply',
    description: 'Intuitive breakdown with everyday analogies and conceptual steps.',
    prompt: 'Explain the core principles of Quantum Computing (superposition, entanglement, and quantum gates) using intuitive real-world analogies suitable for someone without a physics degree. Include mathematical foundations ($|\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle$) and finish with 3 check-for-understanding questions.'
  },
  {
    id: 'p_business_strategy',
    category: 'Business',
    title: 'B2B SaaS Go-To-Market Strategy',
    description: 'Formulate pricing models, buyer personas, acquisition loops, and unit economics.',
    prompt: 'Draft a comprehensive 90-day Go-To-Market (GTM) execution plan for an AI developer platform. Break down ICP personas, distribution channels, pricing tier structure, and CAC to LTV payback modeling.'
  },
  {
    id: 'p_writing_essay',
    category: 'Writing',
    title: 'Compelling Tech Essay / Manifesto',
    description: 'Craft an articulate, visionary piece on human-AI collaboration.',
    prompt: 'Write an inspiring, thought-provoking essay titled "The Rise of Autonomous Thought: How Humans and AI Will Co-Create the Next Scientific Renaissance". Use an engaging, vivid prose style with historical parallels.'
  },
  {
    id: 'p_math_opt',
    category: 'Research',
    title: 'Mathematical Proof & Optimization',
    description: 'Formulate mathematical models with LaTeX equations and computational steps.',
    prompt: 'Formulate and solve a constrained optimization problem using Lagrange multipliers. Show step-by-step mathematical derivations with LaTeX ($$ ... $$) and explain the geometric interpretation of the gradient vectors.'
  },
  {
    id: 'p_data_clean',
    category: 'Coding',
    title: 'Data Pipeline & Statistical Analysis',
    description: 'Transform messy data into structured analytics with summary distributions.',
    prompt: 'Provide a Python Pandas pipeline that ingests messy transaction logs, normalizes timestamps, handles missing data imputation, removes outlier anomalies via IQR, and calculates rolling 30-day cohort retention rates.'
  }
];

export const CATEGORIES = [
  'All',
  'Coding',
  'Research',
  'Study',
  'Business',
  'Writing',
  'Productivity',
  'Creative'
];
