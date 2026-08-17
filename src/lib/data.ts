export const profile = {
  name: "Vishal Nai",
  firstName: "Vishal",
  avatar: "https://github.com/Vishal-Nai.png",
  roles: [
    "AI Consultant",
    "Cursor Ambassador",
    "Full-Stack Developer",
    "GenAI App Builder",
  ],
  tagline:
    "I help startups and teams ship AI-powered web applications — from idea to production.",
  location: "Ahmedabad, India",
  email: "vishalnai56@gmail.com",
  availability: "Available for AI consulting & freelance projects",
  bio: [
    "I'm a senior full-stack developer with 8+ years of experience building web applications with the MERN stack, TypeScript, and AWS. These days I spend most of my time at the intersection of product engineering and generative AI — designing, building, and shipping AI-powered features that real users rely on.",
    "As a Cursor Ambassador and GDG Ahmedabad volunteer, I love teaching developers how to build faster with AI tooling. I run workshops, judge hackathons, and write about modern web development and AI-assisted engineering.",
  ],
} as const

export const socials = [
  { label: "GitHub", href: "https://github.com/Vishal-Nai", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vishalnai56/",
    icon: "linkedin",
  },
  { label: "X (Twitter)", href: "https://x.com/vishalnai56", icon: "x" },
  { label: "Cursor", href: "https://cursor.com/@vishalnai56", icon: "cursor" },
  { label: "Linktree", href: "https://linktr.ee/vishalnai", icon: "linktree" },
  {
    label: "Stack Overflow",
    href: "https://stackoverflow.com/users/9343061/vishal-nai",
    icon: "stackoverflow",
  },
] as const

export type SocialIconName = (typeof socials)[number]["icon"]

export const stats = [
  { value: 8, suffix: "+", label: "Years of experience" },
  { value: 25, suffix: "+", label: "Projects on GitHub" },
  { value: 2, suffix: "", label: "Tech communities" },
] as const

export const differentiators = [
  {
    title: "Official Cursor Ambassador",
    description:
      "One of Cursor's community ambassadors — I lead Cursor Ahmedabad and organized a hackathon that drew 1100+ registrations and 35 finalist teams building AI solutions.",
  },
  {
    title: "AI-native engineering workflow",
    description:
      "I don't just talk about AI — I build with it daily: 100M+ tokens and dozens of AI agents orchestrated through Cursor to ship faster without cutting corners.",
  },
  {
    title: "True end-to-end ownership",
    description:
      "Frontend, backend, and cloud in one pair of hands — from React interfaces to Node.js APIs to AWS serverless (Lambda, API Gateway, DynamoDB) in production.",
  },
  {
    title: "Community builder & mentor",
    description:
      "GDG Ahmedabad volunteer, hackathon judge, and workshop host — I invest in the developer community and bring that teaching mindset to every team I join.",
  },
] as const

// Fill in exact date ranges as preferred; the UI renders whatever is here.
export const experience = [
  {
    company: "Cox Automotive",
    role: "Senior Software Engineer",
    period: "Present",
    description:
      "Building and scaling web platforms for one of the world's largest automotive services companies — React, Node.js, TypeScript, and AWS at enterprise scale.",
    current: true,
  },
  {
    company: "Cursor",
    role: "Ambassador · Community",
    period: "Present",
    description:
      "Representing Cursor in India: leading the Cursor Ahmedabad community, running workshops and hackathons, and teaching developers AI-assisted engineering.",
    current: true,
  },
  {
    company: "Simform",
    role: "Lead Engineer",
    period: "Earlier",
    description:
      "Promoted from Senior Software Engineer to Lead Engineer. Led feature teams delivering client products across healthcare, eCommerce, and database-monitoring domains.",
    current: false,
  },
  {
    company: "IntelliMedia Networks",
    role: "Full Stack Developer",
    period: "Career start",
    description:
      "Where the journey began — built live-streaming and media web applications end-to-end with the MERN stack and grew into a full product engineer.",
    current: false,
  },
] as const

export const services = [
  {
    icon: "sparkles",
    title: "AI Consulting & GenAI Integration",
    description:
      "Strategy and hands-on engineering to bring LLMs, AI agents, and prompt-driven workflows into your product — practical AI, not hype.",
  },
  {
    icon: "code",
    title: "Full-Stack Web Applications",
    description:
      "End-to-end product development with React, Next.js, Node.js, and TypeScript. Clean architecture, fast delivery, maintainable code.",
  },
  {
    icon: "cloud",
    title: "Cloud & AWS Solutions",
    description:
      "Scalable deployments, serverless backends, and cost-aware infrastructure on AWS, Firebase, and GCP.",
  },
  {
    icon: "users",
    title: "Workshops & Developer Enablement",
    description:
      "As a Cursor Ambassador and GDG volunteer, I train teams to ship faster with AI-assisted development workflows.",
  },
] as const

export type ServiceIconName = (typeof services)[number]["icon"]

export const skillGroups = [
  {
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3", "SQL"],
  },
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "shadcn/ui",
      "React Native",
      "Angular",
    ],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "NestJS", "GraphQL", "REST APIs"],
  },
  {
    title: "AI & GenAI",
    skills: [
      "LLM Integration",
      "AI Agents",
      "Prompt Engineering",
      "Cursor",
      "RAG Pipelines",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Firebase", "GCP", "Docker", "Nginx", "CI/CD"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis"],
  },
] as const

export const marqueeSkills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "GenAI",
  "AWS",
  "MongoDB",
  "Tailwind CSS",
  "AI Agents",
  "GraphQL",
  "Docker",
  "Firebase",
] as const

export const projects = [
  {
    name: "AI Hackathon Judge",
    description:
      "An AI-powered judging platform for hackathons — imports teams from CSV, analyzes repositories in the cloud, and produces scored evaluation reports automatically.",
    href: "https://github.com/Vishal-Nai/ai-hackathon-judge",
    tags: ["TypeScript", "GenAI", "Cursor Cloud"],
  },
  {
    name: "AI Promptly",
    description:
      "A platform to organize, version, and manage AI prompts across projects — a single source of truth for prompt engineering teams.",
    href: "https://github.com/Vishal-Nai/AI-Promptly",
    tags: ["TypeScript", "GenAI", "Prompt Engineering"],
  },
  {
    name: "Cursor Intro",
    description:
      "A beginner-friendly one-page guide to Cursor, the AI-powered code editor. Built with Next.js, TypeScript, shadcn/ui, and Tailwind CSS.",
    href: "https://github.com/Vishal-Nai/cursor-intro",
    tags: ["Next.js", "shadcn/ui", "Tailwind CSS"],
  },
  {
    name: "Hackathon Team Portal",
    description:
      "A public React + Firebase portal for hackathon team idea registration and final project submission, used at community events.",
    href: "https://github.com/Vishal-Nai/hackathon-team-portal",
    tags: ["React", "Firebase", "TypeScript"],
  },
  {
    name: "Event Studio",
    description:
      "An event management studio for planning and running community tech events end-to-end.",
    href: "https://github.com/Vishal-Nai/event-studio",
    tags: ["TypeScript", "React", "Events"],
  },
  {
    name: "ChitChat",
    description:
      "A real-time chat application with live messaging, built with React and Firebase.",
    href: "https://github.com/Vishal-Nai/chitchat",
    tags: ["React", "Firebase", "Realtime"],
  },
] as const

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const
