import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "Yo generator is je beste vriend",
    content:
      "Probeer niet from scratch te starten. 'yo code' maakt alle boilerplate: project structuur, webpack config, launch config. Dit bespaart frustratie met TypeScript setup.",
  },
  {
    id: 2,
    title: "Test lokaal met F5 debug mode",
    content:
      "F5 opent een debug VS Code window met je extensie geladen. Gebruik Cmd+Shift+P om je command te testen. Build-errors zie je in de debug window. Dit is veel sneller dan publiceren.",
  },
  {
    id: 3,
    title: "API key veilig opslaan via configuratie",
    content:
      "Vraag niet telkens om een API key in input boxes. Voeg configuratie toe in package.json onder contributes.configuration. Users kunnen de key instellen in Settings.",
  },
];
