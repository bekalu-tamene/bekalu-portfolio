/**
 * ============================================================================
 *  ABOUT (long form) + PRINCIPLES — edit this file to change them.
 *  Plain text between the quotes. Keep claims true and specific.
 *
 *  The résumé itself lives in content/resume.mdx (beginner-editable).
 *  Identity / links / headline numbers → lib/site.ts
 *  Capabilities page → lib/capabilities.ts
 * ============================================================================
 */

export const about = {
  /** Page headline of the About page. */
  title: "I build AI that has to work beyond a demo.",
  /** The two paragraphs under the headline. */
  lede: [
    "I'm Bekalu Tamene, an AI Engineer based in Addis Ababa, Ethiopia. I design and build intelligent applications that connect language models with data, software, and real-world workflows.",
    "I'm interested in the engineering behind useful AI: how systems retrieve information, make decisions, interact with tools, handle unexpected situations, and deliver results people can actually use.",
  ],
  focus: "Applied AI · Agentic Systems · Intelligent Automation",
  education: "Mechanical Engineering at Addis Ababa University",

  /** 01 — My background */
  background: [
    "I'm studying Mechanical Engineering at Addis Ababa University. Although my current professional focus is artificial intelligence, my engineering education has shaped the way I approach software.",
    "Mechanical engineering teaches you to understand how things work as a whole: the components, the processes connecting them, the constraints they operate under, and what happens when something fails. I bring that same way of thinking into AI engineering.",
    "My interest lies in building software that goes beyond a model responding to a prompt. I want to understand the complete system: the information it uses, the decisions it makes, the tools it interacts with, and the experience it delivers to its users.",
    "Most of my practical engineering experience has come through building independent projects, studying technical foundations, testing ideas, and improving working implementations.",
  ],

  /** 02 — What I've been building */
  builds: [
    {
      title: "ATLAS",
      subtitle: "Industrial Knowledge Intelligence",
      body: "An agentic research assistant that helps users explore industrial maintenance knowledge through document retrieval, source-grounded answers, and multi-stage reasoning.",
      href: "/work/atlas",
    },
    {
      title: "OpsMesh",
      subtitle: "Intelligent Workflow Automation",
      body: "A human-supervised agentic platform for researching and qualifying business leads, preparing personalized outreach, and managing approval-controlled workflows.",
      href: "/work/opsmesh",
    },
    {
      title: "MarketPulse AI",
      subtitle: "Market Intelligence",
      body: "A full-stack platform that brings together product, competitor, pricing, and customer intelligence, with an AI analyst grounded in collected business evidence.",
      href: "/work/marketpulse-ai",
    },
    {
      title: "UAT Prep Pro",
      subtitle: "AI-Assisted Learning",
      body: "An examination preparation platform combining structured question banks, adaptive study features, progress analytics, and AI-powered learning support.",
      href: "/work/uat-prep-pro",
    },
  ],
  buildsOutro: "Each project has taught me something different about designing, implementing, testing, and deploying intelligent applications.",

  /** 03 — How I approach engineering */
  approach: [
    {
      title: "Understand before building.",
      body: "I start by understanding the problem, the people using the system, and the constraints that shape the solution. Technology should serve the problem, not the other way around.",
    },
    {
      title: "Treat AI as part of a larger system.",
      body: "A model alone is rarely a complete solution. Good applications need the right data, architecture, interfaces, integrations, and engineering decisions around it.",
    },
    {
      title: "Make important decisions inspectable.",
      body: "I value systems where information can be traced, generated answers can be checked, and consequential actions have appropriate human oversight.",
    },
    {
      title: "Take responsibility for the complete result.",
      body: "I care about what happens beyond implementation: testing, deployment, reliability, documentation, and the experience of the person using the product.",
    },
  ],

  /** 04 — What I'm working toward */
  toward: [
    "I'm continuing to develop as an AI Engineer, with a particular interest in agentic systems, applied LLM engineering, intelligent automation, and knowledge-intensive applications.",
    "I also want to explore how these technologies can address practical challenges in Ethiopia, particularly in industry and operations, where better access to information and more useful software could make a meaningful difference.",
    "I'm always interested in challenging engineering problems, learning from experienced teams, and collaborating with people who care about building useful technology.",
  ],

  /** Closing block. */
  closing: {
    heading: "Let's build something useful.",
    body: "Whether it's an AI engineering opportunity, a technical collaboration, or an interesting problem worth solving, I'd be glad to connect.",
  },
  signoff: {
    role: "AI Engineer · Intelligent Systems & Automation",
    location: "Addis Ababa, Ethiopia",
  },

  /** Short version for the homepage teaser. */
  teaser: {
    heading: "An AI engineer with a mechanical engineering foundation.",
    body: "I'm studying Mechanical Engineering at Addis Ababa University. That background shapes how I approach software: understand the process, identify constraints, and design around how people work. I bring that systems perspective to AI engineering, documenting the architecture, trade-offs, and lessons behind the products I build.",
  },
} as const;

/** Engineering decisions behind the work — used on the homepage and the résumé page. */
export const principles = [
  {
    title: "Ground outputs in evidence",
    body: "Use retrieval, deterministic computation, and validation when an answer depends on facts.",
  },
  {
    title: "Control what agents can do",
    body: "Bound tool access and execution. Require explicit human approval at consequential boundaries.",
  },
  {
    title: "Measure system behavior",
    body: "Use automated tests, scenario-based evaluation, and regression checks to identify failures before they become user problems.",
  },
  {
    title: "Make operations visible",
    body: "Record workflow state, tool activity, errors, and recovery paths so systems remain understandable after deployment.",
  },
] as const;

/** Practical problems visitors can bring — shown before the contact section on the homepage. */
export const contribute = [
  {
    title: "AI-powered applications",
    body: "LLM features, assistants, and knowledge-based applications.",
  },
  {
    title: "Workflow automation",
    body: "Agentic workflows, API integrations, and human approval systems.",
  },
  {
    title: "Knowledge systems",
    body: "Document intelligence, retrieval, and evidence-grounded answers.",
  },
  {
    title: "AI product engineering",
    body: "Backend, frontend, data, and deployment for AI applications.",
  },
] as const;
