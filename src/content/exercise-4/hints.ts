import type { Hint } from "@/types/exercise";

export const hints: Hint[] = [
  {
    id: 1,
    title: "SQL Injection voorkomen",
    content:
      "Gebruik prepared statements in plaats van string interpolation. Gebruik ? placeholders zodat data gescheiden blijft van query logic. Dit is de eerste beveiligingsfout die je moet vinden.",
  },
  {
    id: 2,
    title: "Secrets beveiligen",
    content:
      "Nooit hardcoded secrets in code! Verplaats ze naar een .env-bestand en laad ze met dotenv. Gebruik process.env.JWT_SECRET in je code in plaats van een string literal.",
  },
  {
    id: 3,
    title: "Error handling zonder data leak",
    content:
      "Geef nooit de volledige error-message terug aan de client. Retourneer alleen 'Internal server error' en log de echte fout server-side. Stack traces in API-responses zijn een beveiligingsrisico.",
  },
];
