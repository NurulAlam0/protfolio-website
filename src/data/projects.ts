export interface Project {
  id: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl: string;
  serverGithubUrl?: string;
  liveUrl: string;
}

export const projectsData: Project[] = [
  {
    id: "01",
    year: "2026",
    title: "CareFlow – Hospital Appointment Management System",
    description: "A full-stack hospital appointment system for patients, doctors, receptionists and admins with scheduling, SSLCommerz payment, Zoom video consultation, prescriptions, billing and three privacy-safe AI agents.",
    tags: ["NEXT.JS", "TYPESCRIPT", "MONGODB", "TAILWIND CSS", "AI AGENTS"],
    image: "https://care-flow-nu-tawny.vercel.app/images/careflow-home-hero.png",
    githubUrl: "https://github.com/NurulAlam0/CareFlow-",
    liveUrl: "https://care-flow-nu-tawny.vercel.app"
  },
  {
    id: "02",
    year: "2026",
    title: "EquipRent – Full-Stack Equipment Rental Platform",
    description: "A full-stack equipment rental marketplace to browse, book, and manage rental equipment with role-based dashboards and Stripe checkout.",
    tags: ["NEXT.JS", "TYPESCRIPT", "NODE.JS", "MONGODB", "TAILWIND CSS"],
    image: "/projects/equiprent.png",
    githubUrl: "https://github.com/NurulAlam0/EqupRent-Client",
    serverGithubUrl: "https://github.com/NurulAlam0/EquipRent-Server",
    liveUrl: "https://equp-rent-client.vercel.app/"
  },
  {
    id: "03",
    year: "2026",
    title: "KrishiHaat – Farm-to-Home Harvest Pre-Order Platform",
    description: "A full-stack, role-based harvest pre-order platform where verified farmer groups list upcoming harvests and city buyers pre-order in kilograms with online payment, plus a Gemini-powered AI assistant.",
    tags: ["NEXT.JS", "TYPESCRIPT", "NODE.JS", "MONGODB", "TAILWIND CSS"],
    image: "https://krisi-hat-client.vercel.app/images/hero-produce.webp",
    githubUrl: "https://github.com/NurulAlam0/KrisiHat-Client",
    serverGithubUrl: "https://github.com/NurulAlam0/KrisiHat-Server",
    liveUrl: "https://krisi-hat-client.vercel.app"
  },
  {
    id: "04",
    year: "2026",
    title: "UnityCare – Volunteer Platform",
    description: "A full-stack volunteering platform connecting volunteers with local community events and initiatives.",
    tags: ["NEXT.JS", "TYPESCRIPT", "NODE.JS", "MONGODB", "TAILWIND CSS"],
    image: "/projects/unitycare.png",
    githubUrl: "https://github.com/NurulAlam0/UnityCare-Client",
    serverGithubUrl: "https://github.com/NurulAlam0/UnityCare-Server",
    liveUrl: "https://unity-care-client.vercel.app/"
  },
  {
    id: "05",
    year: "2026",
    title: "FitLog – Workout Tracker",
    description: "A modern fitness app to plan workouts, track sets, and monitor progress.",
    tags: ["NEXT.JS", "TYPESCRIPT", "TAILWIND CSS"],
    image: "/projects/fitlog.png",
    githubUrl: "https://github.com/NurulAlam0/fitlog-app",
    liveUrl: "https://fitlog-app-livid.vercel.app/"
  },
  {
    id: "06",
    year: "2026",
    title: "Bazar Dor – Daily Market Price",
    description: "A Bangla marketplace app for checking daily prices of essential products.",
    tags: ["REACT", "NEXT JS","MONGODB", "TAILWIND CSS","TYPESCRIPT"],
    image: "/projects/bazar_dor.png",
    githubUrl: "https://github.com/NurulAlam0/Bazar-dor-website",
    liveUrl: "https://bazar-dor-ruby.vercel.app/"
  },
  {
    id: "07",
    year: "2026",
    title: "Bangla News 24 – News Portal",
    description: "A modern Bangla news portal for browsing trending and latest news.",
    tags: ["REACT", "NEXT JS","MONGODB", "TAILWIND CSS","TYPESCRIPT"],
    image: "/projects/Bangla News.png",
    githubUrl: "https://github.com/NurulAlam0/bangla-news",
    liveUrl: "https://bangla-news-main.vercel.app/"
  },
  {
    id: "08",
    year: "2026",
    title: "DevStack – Technology Stack Builder",
    description: "A web app for exploring, comparing, and building custom technology stacks.",
    tags: ["REACT","TAILWIND CSS" , "TYPESCRIPT"],
    image: "/projects/dev stack.png",
    githubUrl: "https://github.com/NurulAlam0/dev-stack",
    liveUrl: "https://devstack-hub.netlify.app/"
  },
  // {
  //   id: "06",
  //   title: "Cognition Neural Canvas",
  //   year: "2024",
  //   description: "Node-based workflow designer connecting LLM reasoning pipelines with low-latency streaming endpoints.",
  //   tags: ["REACT", "FRAMER MOTION", "TAILWIND CSS", "NODE"],
  //   image: "/projects/project5.jpg"
  // },
  // {
  //   id: "07",
  //   title: "Echo Minimalist Audio",
  //   year: "2023",
  //   description: "Cloud audio studio with Web Audio API synthesis, waveform scrubbing, and lossless multi-track exports.",
  //   tags: ["REACT", "TYPESCRIPT", "WEB AUDIO API", "EXPRESS"],
  //   image: "/projects/project6.jpg"
  // }
];
