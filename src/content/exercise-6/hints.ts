import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "Trigger moet specifiek zijn",
    content:
      "Je trigger beschrijft exact wat de gebruiker zegt om de skill te activeren. Goed: 'generate unit tests for this function'. Slecht: 'help with tests'. Hoe specifieker, hoe beter Claude het herkent.",
  },
  {
    id: 2,
    title: "Workflow-stappen moeten sequentieel zijn",
    content:
      "Elke stap bouwt voort op de vorige. Stap 1: Read input, Stap 2: Validate, Stap 3: Process, Stap 4: Output. Zorg dat de output van stap X de input is voor stap Y.",
  },
  {
    id: 3,
    title: "Compositie = samenwerken met andere skills",
    content:
      "Beschrijf welke bestaande skills je skill aanroept en wanneer. Bijvoorbeeld: 'roept /code-review skill aan om gegenereerde code te valideren'. Dit maakt skills modulair en herbruikbaar.",
  },
];
