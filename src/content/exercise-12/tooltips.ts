import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Gebruik Claude om de volledige app te scaffolden: frontend, backend, database in één sessie",
      "Laat Claude je sprint-plan reviewen op haalbaarheid binnen 60 minuten",
      "Vraag Claude om deployment-configuratie te genereren voor Vercel",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor voor snelle iteraties op je UI-componenten",
      "Laat Cursor API-routes genereren met Zod-validatie",
      "Gebruik Cursor's terminal om snel te deployen met vercel CLI",
    ],
  },
];
