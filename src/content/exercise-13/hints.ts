import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "Start met manifest.json",
    content:
      "Manifest.json vertelt de browser wat de app heet, welke icoon gebruikt wordt en hoe het display moet zijn. Begin hiermee want het is low-risk. Vergeet niet: link rel='manifest' in je HTML head.",
  },
  {
    id: 2,
    title: "Service worker stap-voor-stap testen",
    content:
      "Registreer eerst alleen je service worker zonder caching-logica. Ga naar DevTools > Application > Service Workers en controleer of hij actief wordt. Voeg daarna fetch-event listeners toe.",
  },
  {
    id: 3,
    title: "Caching-strategie kiezen",
    content:
      "Cache First: goed voor statische assets (CSS, JS, images). Network First: goed voor API-calls en dynamische content. Maak een offline.html als fallback wanneer alles faalt.",
  },
];
