import type { ToolTip } from "@/types/exercise";

export const tooltips: ToolTip[] = [
  {
    tool: "claude-code",
    label: "Claude Code",
    tips: [
      "Vraag Claude om een service worker te genereren met Cache First en Network First strategieën",
      "Laat Claude een manifest.json genereren met alle PWA-vereisten",
      "Gebruik Claude om offline-sync logica te implementeren",
    ],
  },
  {
    tool: "cursor",
    label: "Cursor",
    tips: [
      "Gebruik Cursor om snel service worker event listeners te schrijven",
      "Laat Cursor Workbox-configuratie genereren voor automatische caching",
      "Gebruik Cursor's preview om je PWA te testen in verschillende viewport-groottes",
    ],
  },
];
