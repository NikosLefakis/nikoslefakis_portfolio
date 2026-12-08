export interface Certification {
  title: string;
  issuer: string;
  date: string;
}

export const certificationsData: Certification[] = [
  { title: "Microsoft Azure Essentials", issuer: "Microsoft Press", date: "2026" },
  { title: "AI Fluency & Claude 101", issuer: "Anthropic", date: "2026" },
  { title: "Google Generative AI Fundamentals", issuer: "Google Cloud", date: "2026" },
  { title: "Prompt Engineering for Developers", issuer: "DeepLearning.AI", date: "2026" },
  { title: "LangChain for LLM Development", issuer: "DeepLearning.AI", date: "2026" },
  { title: "Building Agentic RAG with LlamaIndex", issuer: "DeepLearning.AI", date: "2026" },
];
