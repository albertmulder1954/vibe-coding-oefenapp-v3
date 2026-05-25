import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "Team Lead en 1 Teammate zijn gedefinieerd",
      "Architectuurdiagram is getekend (eenvoudig)",
      "Delegatie gebeurt maar niet altijd succesvol",
      "Geen formeel communicatieprotocol",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "Team Lead delegeert naar 2+ Teammates met verschillende expertise",
      "Architectuurdiagram toont delegatiestromen",
      "Communicatieprotocol is gedefinieerd (request/response structuren)",
      "Team kan een multi-fase taak uitvoeren",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "3+ Teammates met gespecialiseerde rollen",
      "Parallelle taakuitvoering geïmplementeerd",
      "Feedback-lus: agents kunnen elkaars resultaten aanpassen",
      "Robuust protocol met error handling en timeouts",
    ],
  },
];
