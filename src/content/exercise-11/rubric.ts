import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "Unit tests zijn aanwezig maar dekken weinig functies",
      "Geen integratietests",
      "Geen E2E test aanwezig",
      "Code coverage is minder dan 50%",
      "Tests zijn oppervlakkig (alleen happy path)",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "Unit tests dekken kernfuncties met meerdere cases",
      "Integratietests valideren minimaal 3 API-endpoints",
      "E2E test voert een volledige gebruikersflow uit",
      "Code coverage is minimaal 70%",
      "Edge cases en error scenarios zijn getest",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "Unit tests dekken 15+ functies met diverse edge cases",
      "Integratietests dekken 5+ endpoints inclusief errors",
      "Meerdere E2E tests voor verschillende user journeys",
      "Code coverage is 80%+",
      "Tests volgen TDD-principes",
      "Tests gebruiken fixtures, mocks en factories",
    ],
  },
];
