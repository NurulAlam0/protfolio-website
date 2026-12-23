export interface Capability {
  index: string;
  title: string;
  description: string;
  chips: string[];
}

export interface Skill {
  name: string;
  level: number;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export const skillGroupsData: SkillGroup[] = [
  {
    title: "Frontend Development",
    skills: [{ name: "HTML5", level: 90 }, { name: "CSS3", level: 90 }, { name: "Tailwind CSS", level: 90 }, { name: "JavaScript", level: 90 }, { name: "React", level: 90 }, { name: "Next.js", level: 90 }, { name: "TypeScript", level: 85 }, { name: "Responsive Design", level: 90 }]
  },
  {
    title: "Backend Development",
    skills: [{ name: "Node.js", level: 85 }, { name: "Express", level: 85 }, { name: "REST API Development", level: 85 }, { name: "Authentication", level: 85 }, { name: "JWT", level: 85 }]
  },
  {
    title: "Database",
    skills: [{ name: "MongoDB", level: 85 }, { name: "Mongoose", level: 85 }]
  },
  {
    title: "Version Control & Tools",
    skills: [{ name: "Git", level: 85 }, { name: "GitHub", level: 85 }, { name: "VS Code", level: 90 }, { name: "Postman", level: 80 }]
  },
  {
    title: "Other Skills",
    skills: [{ name: "API Integration", level: 85 }, { name: "Debugging", level: 85 }, { name: "Problem Solving", level: 85 }, { name: "Framer Motion", level: 80 }]
  },
  {
    title: "AI Tools & Prompt Engineering",
    skills: [{ name: "Cursor", level: 90 }, { name: "Antigravity", level: 85 }, { name: "ChatGPT", level: 90 }, { name: "Prompt Engineering", level: 90 }]
  }
];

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
