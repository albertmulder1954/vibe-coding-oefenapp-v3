import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "TDD mindset aannemen",
    content:
      "Het voelt raar om tests eerst te schrijven zonder bestaande code. Maar dat is het punt: je tests definiëren je requirements. Schrijf wat je wilt dat de functie doet, implementeer dan totdat de test slaagt.",
  },
  {
    id: 2,
    title: "Vitest setup",
    content:
      "Installeer Vitest: npm install --save-dev vitest. Configureer vitest.config.ts. Voeg coverage toe met @vitest/coverage-v8. Run tests met vitest (watch mode) of vitest run.",
  },
  {
    id: 3,
    title: "AI-prompts specificeren",
    content:
      "Geef AI context: welk framework (Vitest), welke code, welke edge cases. Slecht: 'Schrijf tests'. Goed: 'Schrijf Vitest unit tests voor deze functie. Test alle inputs, edge cases en error scenarios.'",
  },
];
