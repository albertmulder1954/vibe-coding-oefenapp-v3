import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "RAGAS Library installeren",
    content:
      "Installeer RAGAS met: pip install ragas. Je hebt ook LangChain en een LLM API-key nodig. Zorg dat je hetzelfde embedding-model gebruikt als in je RAG-pipeline.",
  },
  {
    id: 2,
    title: "Test set kwaliteit",
    content:
      "Een goede test set heeft diverse vragen (breed en specifiek) en accurate ground truth antwoorden. Kies ook edge cases. Minimaal 10-15 vragen geeft statistisch relevante scores.",
  },
  {
    id: 3,
    title: "Score interpretatie",
    content:
      "Scores lopen van 0 tot 1. Een score van 0.7+ geldt als goed. Analyseer ook individuele queries waar je slecht scoort — dat zijn je prioriteiten voor optimalisatie.",
  },
];
