import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "Extension laadt niet of crasht",
      "Command niet geregistreerd of niet aanroepbaar",
      "AI-integratie ontbreekt of werkt niet",
      "Geen API key handling",
      "README ontbreekt",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "Extension laadt correct in VS Code",
      "Minimaal 1 command geregistreerd en werkend",
      "AI API-aanroep is werkend",
      "API key kan veilig ingevoerd worden",
      "Output wordt getoond in VS Code",
      "README met installatie-instructies",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "2+ commands geregistreerd met verschillende functies",
      "AI-integratie is robuust (error handling, timeout, retry)",
      "API key configuratie via VS Code Settings",
      "Webview UI met geformateerde output",
      "Package.json correct geconfigureerd (icon, publisher, version)",
      "README met screenshots en troubleshooting",
    ],
  },
];
