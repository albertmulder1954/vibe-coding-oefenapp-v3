import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Vraag Claude om een SKILL.md template te genereren voor je use case",
      "Laat Claude je workflow-stappen reviewen op volledigheid en logica",
      "Test je skill door Claude Code te configureren met je SKILL.md bestand",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor om je SKILL.md in Markdown te structureren met headers en lijsten",
      "Laat Cursor voorbeeldcode genereren die bij je skill-workflow past",
      "Gebruik Cursor's preview om je Markdown-opmaak te controleren",
    ],
  },
];
