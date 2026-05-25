import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "Schema breekt 1NF: repeating groups of arrays in kolommen",
      "Geen foreign keys of incomplete relaties",
      "Indexen ontbreken",
      "SQL-statements werken niet of zijn syntactisch fout",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "Schema bereikt minimaal 3NF",
      "Foreign keys zijn correct gedefinieerd",
      "Indexen op logische kolommen (user_id, created_at)",
      "SQL-statements zijn syntactisch correct en uitvoerbaar",
      "Timestamps (created_at, updated_at) zijn aanwezig",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "Schema is volledig 3NF of hoger",
      "Foreign keys met CASCADE/RESTRICT policies",
      "Composite indexes voor veelgebruikte queries",
      "Constraints (NOT NULL, UNIQUE, CHECK) goed ingezet",
      "Junction-tables correct voor many-to-many relaties",
      "Migratie-script is idempotent",
    ],
  },
];
