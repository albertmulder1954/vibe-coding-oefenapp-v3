import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Gebruik Claude om user stories te brainstormen: 'Genereer 10 user stories voor een taakbeheer-app'",
      "Laat Claude je acceptatiecriteria reviewen op testbaarheid en volledigheid",
      "Vraag Claude om gaten in je PRD te identificeren: 'Wat ontbreekt er in dit PRD?'",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor Chat om je PRD te structureren in een Markdown-template",
      "Laat Cursor je technische vereisten genereren op basis van je user stories",
      "Gebruik Cmd+K om specifieke secties van je PRD te herschrijven of aan te vullen",
    ],
  },
];
