import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "Agent roept altijd retrieval aan (geen intelligent decision-making)",
      "RAG-pipeline is aanwezig maar retrieval-kwaliteit is laag",
      "Geen multi-hop reasoning",
      "Citaties ontbreken of zijn onnauwkeurig",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "Agent maakt intelligente retrieval-beslissingen",
      "RAG-pipeline gebruikt vector embeddings met goede kwaliteit",
      "Systeem kan 2-stap vragen beantwoorden (basis multi-hop)",
      "Citaties zijn aanwezig en grotendeels accuraat",
      "Retrieval-kwaliteit >= 70% relevante documenten",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "Agent maakt genuanceerde retrieval-beslissingen met transparante reasoning",
      "Hybrid search: vector + keyword/BM25",
      "Multi-hop reasoning werkt voor 3+ stap vragen",
      "Citaties zijn precies met doc_id, sectie en datum",
      "Conflictdetectie tussen bronnen",
      "Performance geoptimaliseerd (caching, batch retrieval)",
    ],
  },
];
