import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "API start en accepteert requests",
      "JWT tokens worden gegenereerd",
      "Minstens 1 beveiligingsfout is gefixt",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "SQL injection is opgelost met prepared statements",
      "Secrets zijn in .env verplaatst",
      "Error handling geeft geen interne details",
      "Input validatie met Zod is aanwezig",
      "JWT middleware beschermt protected routes",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "Alle beveiligingsfouten uit de startcode zijn opgelost",
      "Rate limiting is geïmplementeerd",
      "CORS is correct geconfigureerd",
      "Password hashing met bcrypt is gebruikt",
      "Audit logging is aanwezig",
    ],
  },
];
