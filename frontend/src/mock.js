// Real data for Animesh Mohanty's portfolio
// (Resume, email, socials are real. AI assistant responses are mocked per spec.)

export const personalInfo = {
  name: "Animesh Mohanty",
  title: "Frontend Developer | MERN Stack | AI-powered SaaS",
  tagline:
    "I build scalable SaaS applications with AI-powered insights and modern web technologies.",
  email: "animeshmohanty.am@gmail.com",
  phone: "+91 96928 50575",
  github: "https://github.com/Animesh478",
  linkedin: "https://www.linkedin.com/in/animesh-mohanty/",
  resumeUrl:
    "https://customer-assets.emergentagent.com/job_frontend-ai-systems/artifacts/2nj74jmr_Animesh%20Mohanty_Resume.pdf",
  availability: "Open to opportunities",
  location: "Hyderabad, India",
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
      "Integrating Gemini and LLMs into product workflows \u2014 expense categorization, chat assistants and intelligent recommendations.",
  },
  {
    id: 3,
    iconKey: "ShieldCheck",
    title: "Secure Full-stack Apps",
    description:
      "JWT auth, RBAC, webhook-verified payments and AWS-deployed backends \u2014 built for production safety and scale.",
  },
];

export const projects = [
  {
    id: "finora-analytics",
    featured: true,
    title: "Finora Analytics",
    subtitle: "Multi-tenant Expense & Financial Insights SaaS with AI Assistant",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwZGFzaGJvYXJkfGVufDB8fHxibGFja3wxNzc2ODcwODg5fDA&ixlib=rb-4.1.0&q=85",
    problem:
      "Users struggle to interpret financial data and derive actionable insights from dashboards without intelligent assistance \u2014 raw charts don\u2019t explain trends, anomalies, or what to do next.",
    solution:
      "A full-stack SaaS dashboard with multi-tenant architecture, role-based access and a Gemini-powered AI assistant that delivers contextual insights \u2014 trends, anomalies and recommendations \u2014 directly on top of the analytics layer.",
    features: [
      "Multi-tenant architecture with org-level data isolation",
      "AI chat assistant (Gemini) for contextual insights & anomalies",
      "JWT auth with role-based access control (RBAC)",
      "File uploads, AWS EC2 + S3 deployment, responsive UI",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini",
      "AWS EC2",
      "AWS S3",
      "JWT",
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/Animesh478/Full-Stack-SaaS-Application",
  },
  {
    id: "cashvault",
    featured: false,
    title: "CashVault \u2014 Expense Tracker",
    subtitle: "Full-stack MERN expense tracker with AI categorization",
    image:
      "https://images.pexels.com/photos/9169180/pexels-photo-9169180.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description:
      "Full-stack expense tracker with JWT auth, token-based password reset via email, offset-based pagination, Gemini-based expense categorization and Cashfree payments with webhook verification. Deployed on AWS EC2.",
    stack: ["Node.js", "Express", "MySQL", "Gemini", "Cashfree", "AWS EC2", "JWT"],
    liveUrl: "#",
    githubUrl: "https://github.com/Animesh478",
  },
  {
    id: "devcuisine",
    featured: false,
    title: "DevCuisine",
    subtitle: "Food delivery frontend application",
    image:
      "https://images.unsplash.com/photo-1654764449734-bc2d2a2cece2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwzfHxmb29kJTIwZGVsaXZlcnklMjBhcHB8ZW58MHx8fGJsYWNrfDE3NzY4NzA4OTd8MA&ixlib=rb-4.1.0&q=85",
    description:
      "Responsive food delivery UI with complex cart & order flows managed via Redux Toolkit, React Router navigation, and unit-tested components using Jest and React Testing Library.",
    stack: ["React", "Redux Toolkit", "Tailwind CSS", "React Router", "Jest", "RTL"],
    liveUrl: "#",
    githubUrl: "https://github.com/Animesh478",
  },
  {
    id: "wodc",
    featured: false,
    title: "WODC \u2014 Project Management System",
    subtitle: "Multi-district government projects dashboard",
    image:
      "https://images.unsplash.com/photo-1607705703571-c5a8695f18f6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBkYXNoYm9hcmR8ZW58MHx8fGJsYWNrfDE3NzY4NzA5MDF8MA&ixlib=rb-4.1.0&q=85",
    description:
      "Frontend application for tracking multi-district government projects \u2014 milestone monitoring, fund allocation, dynamic validated forms, and frontend RBAC across user roles.",
    stack: ["React", "REST APIs", "RBAC", "Dynamic Forms"],
    liveUrl: "#",
    githubUrl: "https://github.com/Animesh478",
  },
];

export const skills = [
  {
    category: "Frontend",
    iconKey: "Monitor",
    items: [
      "React.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "Redux Toolkit",
      "React Router",
      "Tailwind CSS",
    ],
  },
  {
    category: "Backend",
    iconKey: "Server",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Auth",
      "RBAC",
      "MongoDB / MySQL",
    ],
  },
  {
    category: "Cloud & Integrations",
    iconKey: "Cloud",
    items: [
      "AWS EC2",
      "AWS S3",
      "Cashfree Payments",
      "Gemini AI API",
      "Webhook handling",
    ],
  },
  {
    category: "Tools & Testing",
    iconKey: "Wrench",
    items: ["Git & GitHub", "Jest", "React Testing Library", "Postman", "Vite", "VS Code"],
  },
];

export const experience = [
  {
    id: 1,
    role: "Frontend + Backend-capable (MERN) Developer",
    company: "Exner Technologies Pvt Ltd",
    location: "Hyderabad",
    period: "Jun 2024 \u2014 Present",
    bullets: [
      "Developed responsive, scalable React.js interfaces and reusable component libraries that improved development efficiency across product teams.",
      "Integrated REST APIs with Axios/Fetch and managed complex workflows using Redux Toolkit for predictable state.",
      "Optimized component design to cut unnecessary re-renders by ~20%, improving runtime performance.",
      "Collaborated in Agile sprints with backend teams to deliver end-to-end features and ensure cross-browser stability.",
    ],
  },
  {
    id: 2,
    role: "Assistant Manager",
    company: "Indian Bank",
    location: "Odisha",
    period: "Oct 2020 \u2014 Dec 2023",
    bullets: [
      "Conducted financial analysis and risk assessment on loan applications, handling complex data-driven workflows.",
      "Worked with enterprise-grade banking systems and regulatory processes \u2014 strengthening analytical and problem-solving skills that now shape how I approach product edge-cases.",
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
    "Based on the sample dataset, ~38% of spend is on SaaS subscriptions, 24% on infrastructure (AWS), and 18% on payroll-adjacent tools. Two subscriptions overlap in functionality \u2014 consolidating them could save ~$220/mo.",
  "Suggest optimizations":
    "Three quick wins: (1) move cold storage to S3 IA to reduce AWS spend ~15%, (2) cancel the duplicate CRM seat, (3) negotiate annual billing on your top 2 tools for ~10% off.",
  "Summarize last month":
    "Last month: total spend was slightly below budget (-4.2%). Infra costs spiked mid-month due to a traffic event. All recurring payments cleared successfully.",
  "Forecast next quarter":
    "Projected Q-over-Q growth in spend is ~7% driven by hiring and infra scaling. If current usage patterns hold, expect a breach of the infra sub-budget by week 9 \u2014 recommend pre-emptive review.",
};

export const defaultAIResponse =
  "This is a demo assistant showcasing the AI integration pattern Animesh built into CashVault using the Gemini API. Try one of the sample prompts above.";
