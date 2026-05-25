import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Gebruik Claude om de boilerplate voor een agent met tool-definities te genereren",
      "Vraag Claude om je agentenloop te reviewen op correcte stop_reason handling",
      "Laat Claude error recovery patterns schrijven voor API-timeouts en rate limits",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor om snel TypeScript types voor tool-inputs en outputs te genereren",
      "Laat Cursor de agentenloop implementeren met streaming support",
      "Gebruik Cursor's terminal om je agent interactief te testen",
    ],
  },
];
