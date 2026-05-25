"use client";

import { Star } from "lucide-react";

interface DifficultyStarsProps {
  difficulty: number;
  size?: number;
}

export function DifficultyStars({ difficulty, size = 14 }: DifficultyStarsProps) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Moeilijkheid: ${difficulty} van 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          className={
            i < difficulty
              ? "fill-accent text-accent"
              : "text-gray-300"
          }
        />
      ))}
    </div>
  );
}
