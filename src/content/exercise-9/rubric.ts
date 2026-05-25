import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "Documenten worden geladen en gechunkt",
      "Embeddings worden gegenereerd",
      "Vector store is opgezet (eenvoudig)",
      "Retrieval retourneert resultaten, maar niet altijd relevant",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "Chunking met overlap en metadata-behoud",
      "Embeddings in batches gegenereerd",
      "Vector store met proper indexing",
      "Top-K retrieval werkt met relevante resultaten",
      "Context wordt in prompt ingevoegd",
      "LLM genereert antwoord op basis van opgehaalde context",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "Semantische of overlap-aware chunking",
      "Reranking-stap na initiële retrieval",
      "Hybrid search: BM25 + semantic matching",
      "Source attribution in antwoorden",
      "Error handling en retry-logica",
    ],
  },
];
