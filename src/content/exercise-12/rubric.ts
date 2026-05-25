import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "Frontend laadt maar is minimaal",
      "Backend bestaat maar heeft geen echte database",
      "AI-integratie werkt niet of is hardcoded",
      "Niet gedeployed of deployt met fouten",
      "Code bevat geen tests",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "Frontend werkt: formulieren, state, async calls",
      "Backend API heeft minimaal 3 endpoints",
      "Database is geïmplementeerd met migraties",
      "AI-integratie werkt end-to-end",
      "Applicatie is gedeployed en toegankelijk",
      "Unit tests aanwezig (minimaal 3)",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "Frontend is gebruiksvriendelijk met goede UX",
      "Backend is robuust met error handling en validatie",
      "Database schema is genormaliseerd",
      "AI-integratie is geoptimaliseerd (streaming, rate limits)",
      "Applicatie is productie-klaar en schaalbaar",
      "Integratietests en E2E tests aanwezig",
    ],
  },
];
