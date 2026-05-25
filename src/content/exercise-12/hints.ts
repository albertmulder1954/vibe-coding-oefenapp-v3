import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "Scope drastisch beperken",
    content:
      "60 minuten gaat snel. Bouw de core MVP: 1 chat-bericht voor RAG, 1 agent-actie of 1 MCP-tool. Extra features kun je later toevoegen. Beter een werkende minimale app dan een incomplete luxe-versie.",
  },
  {
    id: 2,
    title: "Database vroeg opzetten",
    content:
      "Zet de database op in de eerste 10 minuten (zelfs SQLite is prima voor een MVP). Alles draait om persistentie. Zonder database hoort je build niet in de full-stack categorie.",
  },
  {
    id: 3,
    title: "AI-integratie voorbereiden",
    content:
      "Zorg dat je API-key (OpenAI, Anthropic) vooraf klaar hebt. Verspil geen sprint-tijd aan auth-problemen. Test je LLM API-call in isolatie voordat je het in je app integreert.",
  },
];
