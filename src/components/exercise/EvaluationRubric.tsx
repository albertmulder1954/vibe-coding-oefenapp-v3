"use client";

import { useState, useEffect } from "react";
import { Award, ChevronDown, ChevronUp } from "lucide-react";
import type { RubricLevel } from "@/types/exercise";
import { getExerciseProgress, setRubricLevel } from "@/lib/progress";

interface EvaluationRubricProps {
  slug: string;
  levels: RubricLevel[];
}

const levelColors: Record<string, { bg: string; border: string; text: string; badge: string }> = {
  beginner: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-800",
    badge: "bg-blue-100 text-blue-700",
  },
  gevorderd: {
    bg: "bg-purple-50",
    border: "border-purple-200",
    text: "text-purple-800",
    badge: "bg-purple-100 text-purple-700",
  },
  expert: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-800",
    badge: "bg-amber-100 text-amber-700",
  },
};

export function EvaluationRubric({ slug, levels }: EvaluationRubricProps) {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [expandedLevel, setExpandedLevel] = useState<string | null>(null);

  useEffect(() => {
    const progress = getExerciseProgress(slug);
    setSelectedLevel(progress.rubricLevel);
  }, [slug]);

  const handleSelect = (level: "beginner" | "gevorderd" | "expert") => {
    setSelectedLevel(level);
    setRubricLevel(slug, level);
  };

  const toggleExpand = (level: string) => {
    setExpandedLevel(expandedLevel === level ? null : level);
  };

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="mb-4 flex items-center gap-2">
        <Award size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Zelfbeoordeling</h3>
      </div>

      <p className="mb-4 text-sm text-muted-foreground">
        Hoe goed heb je de oefening uitgevoerd? Kies het niveau dat het beste bij jou past.
      </p>

      <div className="space-y-2">
        {levels.map((rubric) => {
          const colors = levelColors[rubric.level];
          const isSelected = selectedLevel === rubric.level;
          const isExpanded = expandedLevel === rubric.level;

          return (
            <div
              key={rubric.level}
              className={`rounded-lg border ${
                isSelected ? colors.border + " " + colors.bg : "border-border"
              }`}
            >
              <button
                onClick={() => toggleExpand(rubric.level)}
                className="flex w-full items-center justify-between px-4 py-3 text-left"
              >
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${colors.badge}`}>
                    {rubric.label}
                  </span>
                  {isSelected && (
                    <span className="text-xs font-medium text-success">Geselecteerd</span>
                  )}
                </div>
                {isExpanded ? (
                  <ChevronUp size={16} className="text-muted-foreground" />
                ) : (
                  <ChevronDown size={16} className="text-muted-foreground" />
                )}
              </button>

              {isExpanded && (
                <div className="border-t border-border/50 px-4 py-3">
                  <ul className="mb-3 space-y-1.5">
                    {rubric.criteria.map((criterion, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                        {criterion}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelect(rubric.level);
                    }}
                    className={`w-full rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isSelected
                        ? "bg-success text-white"
                        : "bg-primary text-white hover:bg-primary-dark"
                    }`}
                  >
                    {isSelected ? "Geselecteerd" : "Dit is mijn niveau"}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
