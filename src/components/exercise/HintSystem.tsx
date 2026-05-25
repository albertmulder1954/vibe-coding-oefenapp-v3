"use client";

import { useState, useEffect } from "react";
import { Lightbulb, ChevronDown, ChevronUp } from "lucide-react";
import type { Hint } from "@/types/exercise";
import { getExerciseProgress, revealHint } from "@/lib/progress";

interface HintSystemProps {
  slug: string;
  hints: Hint[];
}

export function HintSystem({ slug, hints }: HintSystemProps) {
  const [revealed, setRevealed] = useState(0);
  const [expandedHint, setExpandedHint] = useState<number | null>(null);

  useEffect(() => {
    const progress = getExerciseProgress(slug);
    setRevealed(progress.hintsRevealed);
  }, [slug]);

  const handleReveal = () => {
    const next = revealed + 1;
    setRevealed(next);
    setExpandedHint(next);
    revealHint(slug, next);
  };

  const toggleHint = (id: number) => {
    setExpandedHint(expandedHint === id ? null : id);
  };

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="mb-4 flex items-center gap-2">
        <Lightbulb size={20} className="text-accent" />
        <h3 className="text-lg font-semibold text-foreground">Hints</h3>
        <span className="ml-auto text-sm text-muted-foreground">
          {revealed}/{hints.length} onthuld
        </span>
      </div>

      <div className="space-y-2">
        {hints.map((hint) => {
          const isRevealed = hint.id <= revealed;
          const isExpanded = expandedHint === hint.id;

          if (!isRevealed) return null;

          return (
            <div key={hint.id} className="rounded-lg border border-accent/30 bg-violet-50">
              <button
                onClick={() => toggleHint(hint.id)}
                className="flex w-full items-center justify-between px-4 py-3 text-left"
              >
                <span className="text-sm font-medium text-violet-800">
                  Hint {hint.id}: {hint.title}
                </span>
                {isExpanded ? (
                  <ChevronUp size={16} className="text-violet-600" />
                ) : (
                  <ChevronDown size={16} className="text-violet-600" />
                )}
              </button>
              {isExpanded && (
                <div className="border-t border-accent/20 px-4 py-3">
                  <p className="text-sm leading-relaxed text-violet-900">
                    {hint.content}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {revealed < hints.length && (
        <button
          onClick={handleReveal}
          className="mt-4 w-full rounded-lg border border-accent/30 bg-violet-50 px-4 py-2.5 text-sm font-medium text-violet-800 transition-colors hover:bg-violet-100"
        >
          Onthul Hint {revealed + 1}
        </button>
      )}

      {revealed >= hints.length && (
        <p className="mt-3 text-center text-sm text-muted-foreground">
          Alle hints zijn onthuld
        </p>
      )}
    </div>
  );
}
