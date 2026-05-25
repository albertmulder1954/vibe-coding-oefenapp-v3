import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "Tools definiëren in JSON Schema",
    content:
      "Elk tool moet een duidelijke beschrijving en input-schema hebben. Zorg dat je input_schema het JSON Schema-formaat volgt met type, properties en required velden. Dit helpt de agent de juiste parameters mee te geven.",
  },
  {
    id: 2,
    title: "Stop-reden controleren",
    content:
      "Controleer altijd response.stop_reason. Bij 'tool_use' voer je de tools uit en ga je door in de loop. Bij 'end_turn' is de agent klaar met antwoorden. Dit bepaalt de flow van je agentenloop.",
  },
  {
    id: 3,
    title: "Tool-resultaten correct formatteren",
    content:
      "Tool-resultaten moeten als user-bericht teruggaan met de tool_use_id die overeenkomt met het tool-aanroep ID. Alleen dan kan de agent de resultaten koppelen aan zijn eerdere aanroepen.",
  },
];
