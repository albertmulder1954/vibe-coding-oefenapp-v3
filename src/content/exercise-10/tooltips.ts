import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Vraag Claude om een RAGAS-evaluatiescript te genereren voor je RAG-pipeline",
      "Laat Claude test sets genereren met diverse vragen en ground truth antwoorden",
      "Gebruik Claude om optimalisatiestrategieën te vergelijken op basis van je scores",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor om snel evaluatiescripts te schrijven met RAGAS-integratie",
      "Laat Cursor visualisaties genereren voor je metric-scores",
      "Gebruik Cursor om chunking-parameters te experimenteren en resultaten te loggen",
    ],
  },
];
