import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Upload een screenshot en vraag: 'Genereer React-componenten met Tailwind CSS voor dit ontwerp'",
      "Itereer met Claude: 'Maak de spacing groter' of 'Voeg een loading-state toe'",
      "Vraag Claude om TypeScript interfaces te genereren voor je component props",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor's Cmd+K om inline Tailwind classes aan te passen",
      "Laat Cursor componenten genereren vanuit een beschrijving van het ontwerp",
      "Gebruik multi-file editing om design tokens consistent door te voeren",
    ],
  },
];
