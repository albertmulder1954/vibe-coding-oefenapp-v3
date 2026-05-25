import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "Agent SDK is geïnstalleerd en initialiseert",
      "1 tool is gedefinieerd en kan worden aangeroepen",
      "Basisloop werkt maar kan crashen op onverwachte input",
      "Geen error handling voor API-fouten",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "Minimaal 2 tools zijn correct gedefinieerd en werkend",
      "Agent voert multi-step taken uit",
      "Basis error handling voor API-fouten en rate limits",
      "Conversatiegeschiedenis wordt bijgehouden",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "3+ gespecialiseerde tools met duidelijke inputs/outputs",
      "Geavanceerde error handling met retry-logica",
      "Logging en debugging-informatie voor tool-aanroepen",
      "Agent kan complexe multi-stap workflows zelf plannen",
    ],
  },
];
