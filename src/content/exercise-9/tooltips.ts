import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Laat Claude de volledige RAG-pipeline scaffolden: chunking, embedding, opslag, retrieval",
      "Vraag Claude om je chunking-strategie te optimaliseren voor je documenttype",
      "Gebruik Claude om de prompt-template voor context-injectie te schrijven",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor om snel vector store-integratie te schrijven (pgvector of Pinecone)",
      "Laat Cursor TypeScript types genereren voor je document- en chunk-modellen",
      "Gebruik Cursor's terminal om embedding-generatie en retrieval te testen",
    ],
  },
];
