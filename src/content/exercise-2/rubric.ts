import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "Minder dan 3 componenten gebouwd",
      "Componenten hebben hardcoded waarden (geen props)",
      "Styling is inconsistent of ontbreekt",
      "Responsiveness is niet getest",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "Minimaal 3 goed gedefinieerde componenten",
      "Componenten accepteren props en zijn herbruikbaar",
      "Styling is consistent met Tailwind CSS",
      "Componenten werken op mobile en desktop",
      "Code is leesbaar met duidelijke naamgeving",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "5+ componenten met duidelijke verantwoordelijkheid",
      "Props zijn goed gedefinieerd met TypeScript types",
      "Componenten hebben states (hover, active, disabled)",
      "Responsive design getest op 3+ breakpoints",
      "Accessibility: aria-labels, semantic HTML",
      "Design tokens centraal gedefinieerd",
    ],
  },
];
