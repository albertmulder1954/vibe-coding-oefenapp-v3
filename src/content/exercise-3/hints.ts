import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "Herken repeating groups — teken een ERD",
    content:
      "Veel beginners zetten alles in één tabel, bijvoorbeeld tags als comma-separated string. Dit breekt 1NF. Maak een aparte Tags-tabel en een junction-tabel. Vraag AI: 'Zie je repeating groups in mijn schema?' AI zal het herkennen en suggereren te splitsen.",
  },
  {
    id: 2,
    title: "Foreign keys zijn jouw vrienden",
    content:
      "Een foreign key voorkomt dat je een post kunt maken voor een user die niet bestaat. Gebruik ON DELETE CASCADE als gerelateerde records mee moeten worden verwijderd. Dit voorkomt verweesd data en houdt je database integer.",
  },
  {
    id: 3,
    title: "Indexeer wat je zoekt",
    content:
      "Queries met WHERE user_id = 123 zijn snel met een index op user_id. Vraag AI: 'Welke queries gaat mijn app veel runnen?' en indexeer die kolommen. Tip: created_at is bijna altijd nuttig om te indexeren voor sorting en filtering.",
  },
];
