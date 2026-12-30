/**
 * ============================================================================
 *  CAPABILITIES — the content of the Capabilities page.
 *  Plain text between the quotes. Each capability names the projects where
 *  it was applied; those names become links to the case studies.
 * ============================================================================
 */

export type Capability = {
  index: string;
  title: string;
  /** One line under the title. */
  lede: string;
  items: string[];
  /** Project titles as they appear in content/projects (linked automatically). */
  appliedIn: string[];
};

export const capabilitiesIntro = {
  title: "Engineering AI systems from model to product.",
  paragraphs: [
    "I design and build intelligent applications that combine language models, data, software infrastructure, and automation to solve practical problems.",
    "My work spans the complete AI engineering lifecycle: understanding a problem, selecting the right approach, designing system architecture, integrating models and external tools, building APIs and interfaces, implementing safeguards, evaluating results, and deploying usable applications.",
    "I focus on building AI systems that are useful, reliable, maintainable, and understandable — not simply applications that generate text.",
  ],
};

export const CAPABILITIES: Capability[] = [
  {
    index: "01",
    title: "Applied AI & LLM Product Engineering",
    lede: "Turning foundation models into useful software products.",
    items: [
      "LLM API integration and provider-independent architecture.",
      "Prompt engineering, context management, and conversation design.",
      "Function calling, tool use, and structured JSON outputs.",
      "Streaming AI responses and interactive assistant experiences.",
      "Model selection, fallback strategies, and graceful degradation.",
      "Managing response quality, latency, token consumption, and inference costs.",
      "Integrating AI capabilities into existing applications and business workflows.",
    ],
    appliedIn: ["MarketPulse AI", "OpsMesh", "UAT Prep Pro"],
  },
  {
    index: "02",
    title: "Agentic AI & Workflow Orchestration",
    lede: "Building agents that do more than respond: they plan, execute, use tools, and coordinate tasks.",
    items: [
      "Single-agent and multi-stage agent architectures.",
      "Planning, retrieval, reasoning, execution, and critic workflows.",
      "Tool calling, external API integrations, and Model Context Protocol (MCP).",
      "State machines and controlled workflow transitions.",
      "Human-in-the-loop approvals and permission-aware execution.",
      "Checkpointing, retries, idempotency, and workflow recovery.",
      "Agent traces, execution budgets, and policy-enforced tool access.",
    ],
    appliedIn: ["OpsMesh", "ATLAS"],
  },
  {
    index: "03",
    title: "RAG & Enterprise Knowledge Engineering",
    lede: "Making AI applications useful with information they can retrieve and reference.",
    items: [
      "Document processing, ingestion, and knowledge-base construction.",
      "Structure-aware chunking and metadata management.",
      "Embedding generation and vector retrieval.",
      "Retrieval-augmented generation (RAG) architecture.",
      "Context construction and source-linked responses.",
      "Citation validation and evidence-grounded generation.",
      "Knowledge retrieval for technical documentation and business information.",
    ],
    appliedIn: ["ATLAS", "MarketPulse AI"],
  },
  {
    index: "04",
    title: "AI Evaluation & Quality Engineering",
    lede: "Measuring whether an AI system actually works instead of trusting its responses.",
    items: [
      "Designing evaluation datasets and representative test scenarios.",
      "Testing factual accuracy, retrieval quality, and response grounding.",
      "Structured-output validation and schema enforcement.",
      "Citation verification and unsupported-claim detection.",
      "Deterministic evaluation fixtures and regression testing.",
      "Testing agent workflows, tool execution, and failure scenarios.",
      "Human review and controlled fallbacks when model output is unreliable.",
    ],
    appliedIn: ["ATLAS", "MarketPulse AI", "OpsMesh", "UAT Prep Pro"],
  },
  {
    index: "05",
    title: "Backend Engineering, APIs & Data Systems",
    lede: "Building the infrastructure that makes intelligent applications work.",
    items: [
      "Python backend development and asynchronous application architecture.",
      "REST API design, integration, and request validation.",
      "Relational database design and data persistence.",
      "PostgreSQL, multi-tenant architecture, and row-level security.",
      "Background processing, queues, and long-running workflows.",
      "Authentication, authorization, and session management.",
      "Database migrations and structured data management.",
    ],
    appliedIn: ["MarketPulse AI", "OpsMesh", "UAT Prep Pro"],
  },
  {
    index: "06",
    title: "AI Security, Reliability & Governance",
    lede: "Keeping intelligent systems controlled, secure, and resilient.",
    items: [
      "Prompt-injection detection and input validation.",
      "Personally identifiable information (PII) protection.",
      "Tool permission enforcement and restricted execution.",
      "Human approval and auditable action workflows.",
      "Authentication, tenant isolation, and access control.",
      "Rate limiting, secure webhook handling, and request validation.",
      "Failure recovery, health checks, and graceful degradation.",
      "Logging, execution traces, and system observability.",
    ],
    appliedIn: ["OpsMesh", "MarketPulse AI", "UAT Prep Pro"],
  },
  {
    index: "07",
    title: "Full-Stack AI Application Development",
    lede: "Delivering complete applications, not just isolated backend services.",
    items: [
      "Building responsive web applications and dashboards.",
      "React and Next.js application architecture.",
      "Connecting frontend interfaces to AI-powered backend services.",
      "Interactive chat interfaces and streamed responses.",
      "State management, data fetching, and API integration.",
      "User authentication and application access control.",
      "Building product interfaces around complex AI workflows.",
    ],
    appliedIn: ["MarketPulse AI", "UAT Prep Pro", "OpsMesh", "ATLAS"],
  },
  {
    index: "08",
    title: "Deployment, DevOps & Production Engineering",
    lede: "Taking applications from a development environment to accessible, maintainable deployments.",
    items: [
      "Containerizing applications with Docker.",
      "Configuring application environments and secrets.",
      "Automated testing and CI/CD workflows.",
      "Deploying web applications and backend services.",
      "Database configuration and deployment management.",
      "Health checks, logs, tracing, and operational diagnostics.",
      "Managing resource constraints, external provider failures, and deployment limitations.",
    ],
    appliedIn: ["OpsMesh", "ATLAS", "MarketPulse AI", "UAT Prep Pro"],
  },
];

export const TOOLKIT: { group: string; items: string[] }[] = [
  { group: "Programming Languages & Runtime", items: ["Python", "TypeScript", "JavaScript", "SQL", "Bash", "PowerShell", "Node.js"] },
  { group: "LLMs & Model Integration", items: ["Groq", "OpenAI-compatible APIs", "Jina AI Embeddings", "PydanticAI", "Structured Outputs", "JSON Mode", "Function Calling", "Tool Calling", "Streaming"] },
  { group: "Agentic AI & Knowledge Systems", items: ["Agent Orchestration", "Model Context Protocol (MCP)", "Retrieval-Augmented Generation (RAG)", "Embeddings", "Vector Retrieval", "Citation Grounding", "Context Management", "Human-in-the-Loop Workflows"] },
  { group: "Backend & API Engineering", items: ["FastAPI", "Pydantic v2", "SQLAlchemy (Async)", "Alembic", "REST APIs", "Asynchronous Python", "Background Workers"] },
  { group: "Databases & Data Infrastructure", items: ["PostgreSQL", "PostgreSQL Row-Level Security", "SQLite", "Supabase", "Redis", "Database Migrations", "SQL"] },
  { group: "Frontend & Application Development", items: ["React", "Next.js (App Router)", "Vite", "Tailwind CSS", "TanStack Query", "Server-Sent Events (SSE)", "MDX"] },
  { group: "Testing, Evaluation & Quality", items: ["pytest", "Vitest", "Playwright", "GitHub Actions", "Deterministic Test Fixtures", "Scenario-Based Evaluation", "Regression Testing"] },
  { group: "Deployment & Observability", items: ["Docker", "Render", "Vercel", "Supabase", "OpenTelemetry", "Git", "GitHub Actions"] },
];

export const BEYOND = {
  title: "Engineering Beyond the Model",
  lede: "My approach to AI engineering is based on five principles.",
  items: [
    { title: "Understand the problem before choosing the technology.", body: "I begin with the actual workflow, user requirements, data, and constraints. The model and framework are implementation decisions, not the starting point." },
    { title: "Build the complete system.", body: "A reliable AI application requires more than a model API. It needs appropriate data, APIs, permissions, interfaces, persistence, validation, and recovery mechanisms." },
    { title: "Make AI outputs verifiable.", body: "Generated answers should be grounded in evidence where evidence is available. Decisions and external actions should be inspectable." },
    { title: "Engineer for failure, not just success.", body: "Model errors, provider outages, unexpected inputs, missing information, and interrupted workflows are engineering problems that must be anticipated and handled." },
    { title: "Deliver working software.", body: "Architecture matters, but it must lead to something people can use. I value implementation, testing, deployment, documentation, and continuous improvement." },
  ],
};

export const APPLICATIONS: { title: string; body: string; href: string }[] = [
  { title: "OpsMesh", body: "An agentic business workflow platform with controlled tool execution and human approval.", href: "/work/opsmesh" },
  { title: "ATLAS", body: "An agentic research and knowledge intelligence system for industrial maintenance.", href: "/work/atlas" },
  { title: "MarketPulse AI", body: "An evidence-first retail market intelligence platform with grounded AI analysis.", href: "/work/marketpulse-ai" },
  { title: "UAT Prep Pro", body: "An AI-assisted university entrance examination preparation platform.", href: "/work/uat-prep-pro" },
];
