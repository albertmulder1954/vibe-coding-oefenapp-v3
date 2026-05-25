import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Vraag Claude om een VS Code extension te scaffolden met yo generator configuratie",
      "Laat Claude de extension.ts met command-registratie en AI API-call genereren",
      "Gebruik Claude om een Webview panel te bouwen voor geformateerde AI-output",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor om snel package.json contributes-secties te genereren",
      "Laat Cursor TypeScript types voor je extension-configuratie schrijven",
      "Gebruik Cursor's terminal om je extension te testen met F5 debug mode",
    ],
  },
];
