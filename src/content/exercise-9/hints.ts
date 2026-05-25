import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "Documentchunking optimaliseren",
    content:
      "Splits documenten in chunks van circa 300 tokens. Dit is groot genoeg voor context maar klein genoeg voor relevantie. Let op: splits op woordgrenzen, niet willekeurig. Bewaar metadata (bron, pagina, chunk-index).",
  },
  {
    id: 2,
    title: "Embeddings batchen",
    content:
      "Genereer embeddings in batches van 20 in plaats van één voor één. Dit is sneller en voorkomt rate limiting. Controleer altijd de grootte van de response array.",
  },
  {
    id: 3,
    title: "Vector search debuggen",
    content:
      "Test je queries met bekende trefwoorden. Als de top-5 resultaten niet relevant zijn, controleer je chunking-strategie, embedding-model of vector-index. Overweeg reranking of hybrid search (BM25 + semantic).",
  },
];
