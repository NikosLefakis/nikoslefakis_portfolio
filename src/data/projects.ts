export type ProjectStatus = "live" | "source" | "prototype";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  /** Screenshot shown for live projects. Archive entries have none. */
  image?: string;
  status: ProjectStatus;
  /** Gets a large card with a screenshot. Everything else goes to the compact list, whatever its status. */
  featured?: boolean;
  links: {
    github?: string;
    figma?: string;
    website?: string;
    report?: string;
  };
}

export const projectsData: Project[] = [
  {
    title: "Docveo",
    description: "Chat with a PDF and get answers backed by the exact page and passage. Every citation is checked against the retrieved text, and it declines when the document does not contain the answer. Ships with an evaluation harness (retrieval recall@3 up to 0.99 on synthetic test sets).",
    tags: ["Next.js 16", "TypeScript", "Supabase", "pgvector", "Groq API", "Gemini Embeddings", "Tailwind CSS v4", "Vitest", "GitHub Actions"],
    image: "/assets/docveo.webp",
    status: "live",
    featured: true,
    links: { website: "https://docveoai.vercel.app" },
  },
  {
    title: "FormaRep",
    description: "Full-stack SaaS fitness platform with AI workout and meal planning (Gemini), Stripe subscriptions, nutrition and macro tracking, and a gym-to-member program assignment system.",
    tags: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Clerk", "Stripe", "Gemini API", "Tailwind CSS v4"],
    image: "/assets/formarep.webp",
    status: "live",
    featured: true,
    links: { website: "https://formarep.site" },
  },
  {
    title: "MasterlyGR",
    description: "Web app for finding free and low-cost master's programmes and scholarships, with a focus on computer science. A crawler collects programmes from official sources. Guests can browse them and their deadlines, and a free account adds favourites, application tracking, calendar reminders and an eligibility check against your profile.",
    tags: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle", "Better Auth", "PWA", "Tailwind CSS v4", "Vitest"],
    status: "live",
    links: { website: "https://masterly-gr.vercel.app" },
  },
  {
    title: "pseudocode.gr",
    description: "Free online IDE and interpreter for GLOSSA, the Greek pseudocode of the Panhellenic exams, with practice exercises. The lexer, parser and interpreter are custom-built in Python.",
    tags: ["React", "TypeScript", "Monaco Editor", "Python", "FastAPI", "Tailwind CSS"],
    status: "live",
    links: {
      github: "https://github.com/NikosLefakis/pseudocode-gr",
      website: "https://pseudocode-gr.vercel.app",
    },
  },
  {
    title: "E-Library Web Platform",
    description: "Digital library with role-based access for students, librarians, administrators and guests. Readers search a shared catalogue, request and review books, and librarians manage loans. Node.js and Express REST API with SQLite, plus a JavaScript frontend in Greek and English with OpenStreetMap links to libraries.",
    tags: ["JavaScript", "HTML", "CSS", "Node.js", "Express", "REST API", "Sequelize", "SQLite", "OpenStreetMap"],
    status: "source",
    links: { github: "https://github.com/NikosLefakis/e-library" },
  },
  {
    title: "LensHub",
    description: "Full-stack marketplace for buying, renting, and trading photography equipment, with features for user interaction and stolen equipment tracking.",
    tags: ["React", "PHP", "MySQL", "REST", "Docker"],
    status: "source",
    links: { github: "https://github.com/NikosLefakis/LensHub" },
  },
  {
    title: "Apodix",
    description: "Open-source Python tool (MIT) that checks whether an AI agent's \"done\" is backed by tests. It deliberately breaks the code the tests run and reports each acceptance criterion as proven, unproven or missing, working on temporary copies so the real code is never changed.",
    tags: ["Python", "AI agents", "Testing", "Open source"],
    status: "source",
    links: { github: "https://github.com/NikosLefakis/apodix" },
  },
  {
    title: "Job Platform UI/UX",
    description: "UI/UX prototype for a job platform, focused on intuitive navigation, accessibility, user flows, and iterative design improvement.",
    tags: ["Figma", "UI/UX", "User Testing"],
    status: "prototype",
    links: { figma: "https://www.figma.com/proto/0KkLq57YfuN39gCovdWo8z/PhaseB?t=1JZvm6nUaZQntiKW-1" },
  },
  {
    title: "iGEM UniCRETE",
    description: "Contributed to the design and development of the official website for an international synthetic biology competition as part of the iGEM UniCRETE team.",
    tags: ["Frontend", "HTML", "CSS"],
    image: "/assets/igem.webp",
    status: "live",
    featured: true,
    links: { website: "https://2023.igem.wiki/unicrete/" },
  },
];
