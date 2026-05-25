import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "MCP Server initialisatie",
    content:
      "Een MCP server vereist een Server-instantie, tool-definities en transport. Gebruik STDIO transport voor Claude Code integratie. Zorg dat je tools correct worden geregistreerd in de tools/list response.",
  },
  {
    id: 2,
    title: "Externe API-calls met error handling",
    content:
      "Wrap alle fetch-calls in try-catch. Check response.ok en houd rekening met JSON-parsing die kan falen. Retourneer isError: true in je MCP-response als iets misgaat, zodat Claude weet dat het een fout is.",
  },
  {
    id: 3,
    title: "Tool input validatie",
    content:
      "Je inputSchema in de tool-definitie moet exact matchen met hoe je parameters verwerkt in de tools/call handler. Test met geldige én ongeldige inputs om te verifiëren dat validatie werkt.",
  },
];
