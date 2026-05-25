import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Gebruik Claude om de agentic RAG-architectuur te ontwerpen met retrieval als tool",
      "Laat Claude multi-hop reasoning logica implementeren met iteratieve queries",
      "Vraag Claude om citatie-extractie en bronverwijzingen te genereren",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor om snel vector store-integratie te schrijven met hybrid search",
      "Laat Cursor TypeScript types genereren voor document metadata en citaties",
      "Gebruik Cursor om test cases te schrijven voor multi-hop reasoning scenarios",
    ],
  },
];
