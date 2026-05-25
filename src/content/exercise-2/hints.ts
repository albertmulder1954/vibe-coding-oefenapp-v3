import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "Ontleed je ontwerp in lagen",
    content:
      "Kijk naar je ontwerp als bouwstenen. Groepeer gerelateerde elementen (knop + icoon = 1 component). Vraag jezelf af: 'Wordt dit element ergens anders in de app gebruikt?' Zo ja, maak er een component van. Dit helpt AI relevante code te genereren.",
  },
  {
    id: 2,
    title: "AI genereren, dan zelf verbeteren",
    content:
      "AI genereert vaak werkende maar imperfecte code. Accepteer de eerste versie, en itereer: 'Meer spacing', 'Donkerder kleur', 'Mobile-menu hidden op desktop'. Leer van de aanpassingen — het is iteratie, niet perfectie in één keer.",
  },
  {
    id: 3,
    title: "Props maken componenten herbruikbaar",
    content:
      "Een component zonder props is statisch. Als je 3 keer dezelfde button wilt met andere tekst, moet 'text' een prop zijn. Definieer TypeScript types: { text: string; size: 'sm' | 'md' | 'lg' }. Dit maakt code leesbaar en herbruikbaar.",
  },
];
