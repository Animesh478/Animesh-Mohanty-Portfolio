// Mock data for the portfolio - to be replaced by backend later

export const personalInfo = {
  name: "Animesh Mohanty",
  title: "Frontend Developer | MERN Stack | AI-powered SaaS",
  tagline:
    "I build scalable SaaS applications with AI-powered insights and modern web technologies.",
  email: "animesh.mohanty@example.com",
  github: "https://github.com/animeshmohanty",
  linkedin: "https://linkedin.com/in/animeshmohanty",
  resumeUrl: "#", // placeholder — user will provide real resume PDF
  availability: "Open to opportunities",
};

export const whatIBuild = [
  {
    id: 1,
    iconKey: "LayoutDashboard",
    title: "SaaS Dashboard Applications",
    description:
      "Multi-tenant dashboards with real-time analytics, role-based views, and modular data visualizations built on React + Node.",
  },
  {
    id: 2,
    iconKey: "Sparkles",
    title: "AI-powered Systems",
    description:
      "Integrating Gemini and LLMs into product workflows — chat assistants, insight generation, smart automation and classification.",
  },
  {
    id: 3,
    iconKey: "ShieldCheck",
    title: "Secure Full-stack Apps",
    description:
      "JWT, RBAC, encrypted storage and AWS-deployed backends. Building systems that are fast, scalable and production-safe.",
  },
];

export const projects = [
  {
    id: "expense-ai",
    featured: true,
    title: "Expense & Financial Insights SaaS",
    subtitle: "AI-powered multi-tenant finance dashboard",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwZGFzaGJvYXJkfGVufDB8fHxibGFja3wxNzc2ODcwODg5fDA&ixlib=rb-4.1.0&q=85",
    problem:
      "Finance teams lacked a unified way to track, analyze and forecast expenses across multiple business units — reports were static and insights were buried in spreadsheets.",
    solution:
      "A multi-tenant SaaS dashboard with per-org data isolation, plugged into a Gemini-powered chat assistant that surfaces spending anomalies, category breakdowns and forecasts on demand.",
    features: [
      "Multi-tenant architecture with org-level isolation",
      "AI chat assistant (Gemini) for natural-language insights",
      "Stripe-based subscription & payment integration",
      "AWS EC2 + S3 deployment with CI/CD",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Gemini", "AWS", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "cashvault",
    featured: false,
    title: "CashVault",
    subtitle: "Full-stack personal expense tracker",
    image:
      "https://images.pexels.com/photos/9169180/pexels-photo-9169180.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description:
      "A clean MERN expense tracker with budgets, category analytics and monthly reports. Focus on minimal UI and speed.",
    stack: ["React", "Express", "MongoDB", "JWT", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "devcuisine",
    featured: false,
    title: "DevCuisine",
    subtitle: "Food delivery platform",
    image:
      "https://images.unsplash.com/photo-1654764449734-bc2d2a2cece2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwzfHxmb29kJTIwZGVsaXZlcnklMjBhcHB8ZW58MHx8fGJsYWNrfDE3NzY4NzA4OTd8MA&ixlib=rb-4.1.0&q=85",
    description:
      "End-to-end food delivery app with restaurant discovery, cart flows, order tracking, and admin panel for vendors.",
    stack: ["React", "Redux", "Node.js", "MongoDB", "Socket.io"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "wodc",
    featured: false,
    title: "WODC Dashboard",
    subtitle: "Developer community dashboard",
    image:
      "https://images.unsplash.com/photo-1607705703571-c5a8695f18f6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBkYXNoYm9hcmR8ZW58MHx8fGJsYWNrfDE3NzY4NzA5MDF8MA&ixlib=rb-4.1.0&q=85",
    description:
      "Community dashboard for events, members and content — with RBAC admin flows, analytics and dark-first UI.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export const skills = [
  {
    category: "Frontend",
    iconKey: "Monitor",
    items: ["React.js", "JavaScript", "TypeScript", "Redux", "Tailwind CSS", "Vite"],
  },
  {
    category: "Backend",
    iconKey: "Server",
    items: ["Node.js", "Express.js", "REST APIs", "JWT", "MongoDB", "RBAC"],
  },
  {
    category: "Cloud & DevOps",
    iconKey: "Cloud",
    items: ["AWS EC2", "AWS S3", "CI/CD", "Docker basics"],
  },
  {
    category: "Tools & Testing",
    iconKey: "Wrench",
    items: ["Git", "GitHub", "Jest", "Vite", "Postman", "Figma"],
  },
];

export const experience = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "Exner Technologies",
    period: "2023 — Present",
    bullets: [
      "Built scalable React applications used by enterprise clients, focused on performance and accessibility.",
      "Integrated REST APIs, handled complex state with Redux, and optimized render cycles to cut load time by ~40%.",
      "Collaborated on design systems and reusable component libraries across multiple product teams.",
    ],
  },
  {
    id: 2,
    role: "Assistant Manager",
    company: "Indian Bank",
    period: "2020 — 2023",
    bullets: [
      "Worked on data analysis workflows and internal tooling for complex banking systems.",
      "Built a strong foundation in process design, risk thinking and stakeholder communication.",
    ],
  },
];

export const samplePrompts = [
  "Analyze my expenses",
  "Suggest optimizations",
  "Summarize last month",
  "Forecast next quarter",
];

export const mockAIResponses = {
  "Analyze my expenses":
    "Based on the sample dataset, ~38% of spend is on SaaS subscriptions, 24% on infrastructure (AWS), and 18% on payroll-adjacent tools. Two subscriptions overlap in functionality — consolidating them could save ~$220/mo.",
  "Suggest optimizations":
    "Three quick wins: (1) move cold storage to S3 IA to reduce AWS spend ~15%, (2) cancel the duplicate CRM seat, (3) negotiate annual billing on your top 2 tools for ~10% off.",
  "Summarize last month":
    "Last month: total spend was slightly below budget (-4.2%). Infra costs spiked mid-month due to a traffic event. All recurring payments cleared successfully.",
  "Forecast next quarter":
    "Projected Q-over-Q growth in spend is ~7% driven by hiring and infra scaling. If current usage patterns hold, expect a breach of the infra sub-budget by week 9 — recommend pre-emptive review.",
};

export const defaultAIResponse =
  "This is a demo assistant. Try one of the sample prompts to see how an AI-powered insights layer could work inside a SaaS product.";
