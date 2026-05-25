import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Plak de onveilige code en vraag: 'Welke beveiligingsfouten zie je in deze API?'",
      "Laat Claude Zod-schemas genereren voor je API-endpoints",
      "Vraag Claude om een JWT-middleware te schrijven met refresh token support",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor om snel .env-configuratie en dotenv-setup te genereren",
      "Laat Cursor prepared statements genereren ter vervanging van string interpolation",
      "Gebruik inline edit om error responses te sanitizen",
    ],
  },
];
