import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "Start klein: definieer één kernprobleem",
    content:
      "Begin met één specifiek probleem dat je app oplost. In plaats van 'een beter planningssysteem' schrijf je: 'developers kunnen hun wekelijkse taken prioriteren zonder e-mailoverload'. Dit ene probleem helpt je scherp te blijven bij het schrijven van user stories.",
  },
  {
    id: 2,
    title: "Gebruik AI voor volume, jij bepaalt de richting",
    content:
      "Schrijf eerst zelf 2-3 user stories die het kernprobleem raken. Vraag daarna aan AI: 'Wat zijn 10 aanvullende user stories voor deze app?' Selecteer de 3-4 beste. AI is sterk in brainstormen, maar jij bepaalt wat waardevol is.",
  },
  {
    id: 3,
    title: "Acceptatiecriteria moeten testbaar zijn",
    content:
      "Vermijd vage criteria als 'de app moet intuïtief zijn'. Vraag AI om dit te vertalen naar meetbare eisen: 'Gebruiker kan een taak aanmaken in minder dan 5 klikken', 'Error-meldingen verschijnen binnen 1 seconde'. Getallen en observeerbare acties zijn essentieel.",
  },
];
