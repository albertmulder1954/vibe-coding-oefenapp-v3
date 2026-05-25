import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Gebruik Claude om de boilerplate voor een MCP server te genereren met STDIO transport",
      "Vraag Claude om tool-definities te schrijven inclusief JSON Schema voor inputvalidatie",
      "Test je MCP server door Claude Code te configureren met je server in settings",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor om snel externe API-integraties te schrijven met fetch en error handling",
      "Laat Cursor TypeScript types genereren voor API-responses",
      "Gebruik Cursor's terminal om je MCP server lokaal te testen",
    ],
  },
];
