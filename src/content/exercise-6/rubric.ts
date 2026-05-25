import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "SKILL.md volgt het basale format",
      "Trigger en scope zijn aanwezig",
      "2-3 workflow-stappen zijn gedefinieerd",
      "Purpose en constraints zijn geschreven",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "SKILL.md volgt het volledige format",
      "Trigger is specifiek en herkenbaar",
      "Scope beschrijft duidelijk wat wel/niet wordt gedaan",
      "Minimaal 3 duidelijke workflow-stappen",
      "Compositie met een andere skill is beschreven",
      "Constraints en edge cases zijn opgesomd",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "Real-world example walkthrough opgenomen",
      "Error handling per stap gedefinieerd",
      "Testplan en validatiestrategie beschreven",
      "Dependencies op tools/libraries gespecificeerd",
      "Skill is daadwerkelijk bruikbaar in de praktijk",
    ],
  },
];
