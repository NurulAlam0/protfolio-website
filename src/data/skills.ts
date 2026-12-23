export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export const skillGroupsData: SkillGroup[] = [
  {
    title: "Languages",
    skills: [{ name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript" }, { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript" }, { name: "HTML5", icon: "https://cdn.simpleicons.org/html5" }, { name: "CSS3", icon: "https://cdn.simpleicons.org/css3" }, { name: "Python", icon: "https://cdn.simpleicons.org/python" }]
  },
  {
    title: "Frontend",
    skills: [{ name: "React", icon: "https://cdn.simpleicons.org/react" }, { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs" }, { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss" }, { name: "DaisyUI", icon: "https://cdn.simpleicons.org/daisyui" }, { name: "HeroUI" }, { name: "Shadcn UI", icon: "https://cdn.simpleicons.org/shadcnui" }, { name: "Framer Motion", icon: "https://cdn.simpleicons.org/framer" }]
  },
  {
    title: "Backend & Database",
    skills: [{ name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs" }, { name: "Express.js", icon: "https://cdn.simpleicons.org/express" }, { name: "REST APIs" }, { name: "JWT", icon: "https://cdn.simpleicons.org/jsonwebtokens" }, { name: "Better Auth" }, { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb" }, { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql" }, { name: "Redis", icon: "https://cdn.simpleicons.org/redis" }, { name: "Prisma", icon: "https://cdn.simpleicons.org/prisma" }]
  },
  {
    title: "Payments & Integrations",
    skills: [{ name: "Stripe", icon: "https://cdn.simpleicons.org/stripe" }, { name: "SSLCommerz" }, { name: "Postman", icon: "https://cdn.simpleicons.org/postman" }]
  },
  {
    title: "Development & Deployment",
    skills: [{ name: "Git", icon: "https://cdn.simpleicons.org/git" }, { name: "GitHub", icon: "https://cdn.simpleicons.org/github" }, { name: "GitHub Actions", icon: "https://cdn.simpleicons.org/githubactions" }, { name: "Docker", icon: "https://cdn.simpleicons.org/docker" }, { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel" }, { name: "Netlify", icon: "https://cdn.simpleicons.org/netlify" }, { name: "VS Code" }, { name: "Jest", icon: "https://cdn.simpleicons.org/jest" }]
  },
  {
    title: "AI Tools",
    skills: [{ name: "GitHub Copilot", icon: "https://cdn.simpleicons.org/githubcopilot" }, { name: "Cursor", icon: "https://cdn.simpleicons.org/cursor" }, { name: "Claude Code", icon: "https://cdn.simpleicons.org/claude" }, { name: "ChatGPT" }, { name: "Gemini", icon: "https://cdn.simpleicons.org/googlegemini" }, { name: "DeepSeek", icon: "https://cdn.simpleicons.org/deepseek" }, { name: "OpenAI API" }, { name: "Prompt Engineering" }]
  },
  {
    title: "Design",
    skills: [{ name: "Figma", icon: "https://cdn.simpleicons.org/figma" }]
  },
];

export interface Capability {
  index: string;
  title: string;
  description: string;
  chips: string[];
}

export const capabilitiesData: Capability[] = [
  {
    index: "01",
    title: "Product UI",
    description:
      "Sculpting fluid, editorial user interfaces with micro-interactions, responsive grids, and design tokens that feel tactile and intuitive.",
    chips: ["REACT", "TAILWIND CSS", "FRAMER MOTION", "TYPESCRIPT", "ACCESSIBILITY"]
  },
  {
    index: "02",
    title: "Full-Stack Systems",
    description:
      "Engineering resilient backend microservices, RESTful & GraphQL APIs, MongoDB schema modeling, authentication, and high-throughput caching.",
    chips: ["NODE.JS", "EXPRESS", "MONGODB", "REDIS", "REST APIS", "JWT"]
  },
  {
    index: "03",
    title: "AI Workflows",
    description:
      "Orchestrating agentic pipelines, streaming LLM outputs, semantic vector lookups, and embedding automated intelligence into web products.",
    chips: ["LANGCHAIN", "OPENAI APIS", "VECTOR SEARCH", "STREAMING", "DOCKER"]
  }
];
