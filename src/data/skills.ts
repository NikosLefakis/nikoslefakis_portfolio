import {
  siNextdotjs, siTypescript, siPostgresql, siStripe, siDocker, siReact,
  siNodedotjs, siLangchain, siPrisma, siSupabase, siTailwindcss, siVercel,
} from "simple-icons";

export const skillGroups: string[][] = [
  ["TypeScript", "JavaScript", "Python", "Java", "PHP", "C/C++"],
  ["React", "Next.js (App Router)", "NestJS", "Node.js", "Express", "REST APIs", "Prisma", "Tailwind CSS", "Figma"],
  ["PostgreSQL", "Supabase", "MySQL", "Docker", "Git", "GitHub Actions", "Vercel"],
  ["RAG", "LangChain", "LlamaIndex", "OpenAI / Gemini / Groq APIs", "pgvector", "AI agents", "Prompt engineering"],
  ["Vitest", "Playwright"],
];

/** Brand marks shown in the scrolling band under the hero (single-colour paths, 24x24). */
export const tickerTech: { name: string; path: string }[] = [
  siNextdotjs, siTypescript, siPostgresql, siStripe, siDocker, siReact,
  siNodedotjs, siLangchain, siPrisma, siSupabase, siTailwindcss, siVercel,
].map(({ title, path }) => ({ name: title, path }));
