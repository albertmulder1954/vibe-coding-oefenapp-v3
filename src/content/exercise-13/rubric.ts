import type { RubricLevel } from "@/types/exercise";

export const rubric: RubricLevel[] = [
  {
    level: "beginner",
    label: "Basis",
    criteria: [
      "Manifest.json ontbreekt of is ongeldig",
      "Service worker is niet geregistreerd of niet actief",
      "App werkt niet offline",
      "App is niet installeerbaar op mobiel",
    ],
  },
  {
    level: "gevorderd",
    label: "Gevorderd",
    criteria: [
      "Geldig manifest.json met alle vereiste velden",
      "Service worker is actief en geconfigureerd",
      "Cache-strategie is geïmplementeerd",
      "App is installeerbaar en werkt offline",
      "Offline fallback page is aanwezig",
    ],
  },
  {
    level: "expert",
    label: "Expert",
    criteria: [
      "Manifest.json is uitgebreid (kleuren, iconen, screenshots)",
      "Meerdere caching-strategieën (Cache First + Network First)",
      "Lighthouse PWA-score >= 90",
      "Service worker update-detectie geïmplementeerd",
      "App werkt volledig offline met sync",
      "Getest op desktop en mobiel",
    ],
  },
];
