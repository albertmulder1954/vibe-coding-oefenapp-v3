import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Plak je schema en vraag: 'Review dit op normalisatie, redundantie en performance'",
      "Laat Claude CREATE TABLE statements genereren voor een 3NF-versie",
      "Vraag Claude om seed-data te genereren die je constraints test",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor om SQL-migraties te schrijven vanuit een schema-beschrijving",
      "Laat Cursor Zod-schemas genereren die matchen met je database-tabellen",
      "Gebruik inline editing om snel indexen en constraints toe te voegen",
    ],
  },
];
