import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "Team Lead centraal stellen",
    content:
      "De Team Lead-agent is de orkestrator. Deze agent ontvangt het verzoek, bepaalt welke Teammates nodig zijn, stuurt context en verzamelt bevindingen. De Team Lead bepaalt de stroom van het hele systeem.",
  },
  {
    id: 2,
    title: "Parallelle verzoeken met Promise.all",
    content:
      "Wanneer meerdere Teammate agents onafhankelijk werk kunnen doen, gebruik Promise.all() om ze tegelijk aan te roepen. Dit is veel sneller dan sequentiële aanroepen. Zorg dat hun context duidelijk is gescoped.",
  },
  {
    id: 3,
    title: "Communicatieprotocol definiëren",
    content:
      "Definieer duidelijke structuren voor delegatie (wat stuurt de Lead?) en antwoorden (wat retourneert een Teammate?). Gebruik TypeScript interfaces voor type-safety en duidelijke contracten.",
  },
];
