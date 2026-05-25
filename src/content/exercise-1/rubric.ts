import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "PRD bevat een probleemstelling maar is vaag",
      "Minder dan 5 user stories aanwezig",
      "Acceptatiecriteria ontbreken of zijn niet testbaar",
      "Technische vereisten zijn niet gespecificeerd",
      "AI-bijdrage is niet gedocumenteerd",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "Duidelijke en concise probleemstelling",
      "Minimaal 5 user stories met toegevoegde waarde",
      "Acceptatiecriteria zijn testbaar en meetbaar",
      "Technische vereisten zijn gespecificeerd (stack, integraties)",
      "AI-bijdrage is duidelijk gedocumenteerd",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "Sterke probleemstelling met context en marktanalyse",
      "7+ user stories met prioritering (MoSCoW)",
      "Acceptatiecriteria zijn specifiek, meetbaar en gevalideerd",
      "Technische vereisten inclusief performance en security targets",
      "AI is strategisch ingezet voor brainstorm, review en refinement",
      "Edge cases en risicoanalyse zijn opgenomen",
    ],
  },
];
