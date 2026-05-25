import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Vraag Claude om Vitest unit tests te genereren voor een specifieke functie",
      "Laat Claude edge cases identificeren die je moet testen",
      "Gebruik Claude om een Playwright E2E test te schrijven voor een gebruikersflow",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor om snel test-boilerplate te genereren met describe/it blokken",
      "Laat Cursor mock-data en test fixtures genereren",
      "Gebruik Cursor's terminal om tests te runnen en coverage te bekijken",
    ],
  },
];
