export type ProjectStatus = "live" | "source" | "prototype";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  /** Screenshot shown for live projects. Archive entries have none. */
  image?: string;
  status: ProjectStatus;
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
    links: { website: "https://docveoai.vercel.app" },
  },
  {
    title: "FormaRep",
    description: "Full-stack SaaS fitness platform with AI workout and meal planning (Gemini), Stripe subscriptions, nutrition and macro tracking, and a gym-to-member program assignment system.",
    tags: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Clerk", "Stripe", "Gemini API", "Tailwind CSS v4"],
    image: "/assets/formarep.webp",
    status: "live",
    links: { website: "https://formarep.site" },
  },
  {
    title: "E-Library Web Platform",
    description: "Full-stack digital library with role-based access control for admins, librarians, students, and visitors. Built with Java Servlets and REST APIs on the backend, AJAX on the frontend, and integrated map visualisation APIs.",
    tags: ["HTML", "JavaScript", "AJAX", "Java Servlets", "REST APIs", "JSP", "Map APIs"],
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
    links: { website: "https://2023.igem.wiki/unicrete/" },
  },
];
