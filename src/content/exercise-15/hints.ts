import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "Laat de agent beslissen wanneer te retrieven",
    content:
      "Veel RAG-systemen retrieven altijd. Agentic RAG laat de agent beslissen. '2+2?' = geen retrieval nodig. 'Wat is ons retourbeleid?' = retrieval nodig. Leer de agent: als documenten niet antwoorden, opnieuw retrieven met andere query.",
  },
  {
    id: 2,
    title: "Combineer vector en keyword search",
    content:
      "Alleen vector search mist exacte termen (SKU-nummers, datums). Alleen keyword search mist vage concepten. Hybrid: zet zowel vector als BM25-indices op. Laat de agent beide raadplegen en re-rank de resultaten.",
  },
  {
    id: 3,
    title: "Citaties: koppel aan document metadata",
    content:
      "Slecht: 'Het beleid zegt...'. Goed: 'Sectie 3.2 van handbook.pdf (bijgewerkt jan 2024) zegt...'. Zorg dat je retrieval-tool metadata retourneert (doc_id, pagina, update-datum) en dat de agent dit in citaties gebruikt.",
  },
];
