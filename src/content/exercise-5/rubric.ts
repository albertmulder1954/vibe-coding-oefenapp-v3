import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "Server start zonder fouten",
      "1 tool is gedefinieerd en roept een API aan",
      "Basis error handling is aanwezig",
      "Environment variables voor API keys worden gebruikt",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "Server start en draait stabiel",
      "Minimaal 2 tools zijn volledig geïmplementeerd",
      "Tools retourneren correct geformatteerde responses",
      "Error handling geeft gebruikersvriendelijke berichten",
      "Input validatie in inputSchema is correct",
      "Server is testbaar met MCP Inspector",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "3+ tools met verschillende functionaliteiten",
      "Caching of rate limiting geïmplementeerd",
      "Uitgebreide error handling met logging",
      "Unit tests voor tool-handlers",
      "Documentatie voor elke tool",
    ],
  },
];
