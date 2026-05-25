import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "RAGAS-metrics zijn berekend met een klein test set (<10 vragen)",
      "Slechts 1 optimalisatie is geprobeerd",
      "Verbetering is minder dan 5%",
      "Documentatie is minimaal",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "RAGAS-metrics berekend op solide test set (10-15 vragen)",
      "Minimaal 2 optimalisaties doorgevoerd",
      "Verbetering is meetbaar aangetoond (5-15% winst)",
      "Faithfulness-score is goed geanalyseerd",
      "Resultaten zijn samengevat en gedocumenteerd",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "Test set is divers en robuust (15+ vragen, inclusief edge cases)",
      "3+ optimalisaties met A/B testing",
      "Substantiële verbetering aangetoond (15%+ in meerdere metrics)",
      "Per-query analyse gedaan en patronen geïdentificeerd",
      "Geavanceerde technieken gebruikt (semantic chunking, cross-encoder reranking)",
    ],
  },
];
