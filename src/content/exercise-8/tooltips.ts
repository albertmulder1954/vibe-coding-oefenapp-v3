import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Vraag Claude om een multi-agent architectuur te ontwerpen voor je use case",
      "Laat Claude TypeScript interfaces genereren voor het communicatieprotocol",
      "Gebruik Claude om parallelle agent-aanroepen te implementeren met Promise.all",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor om snel agent-klassen te genereren met gedeelde interfaces",
      "Laat Cursor een architectuurdiagram in Mermaid-syntax genereren",
      "Gebruik Cursor's multi-file editing om consistent types door te voeren",
    ],
  },
];
