"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import {
  getExerciseProgress,
  toggleCriterion,
  markExerciseCompleted,
  markExerciseStarted,
} from "@/lib/progress";

interface SuccessChecklistProps {
  slug: string;
  criteria: string[];
}

export function SuccessChecklist({ slug, criteria }: SuccessChecklistProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const progress = getExerciseProgress(slug);
    setChecked(progress.criteriaChecked);
  }, [slug]);

  const handleToggle = (id: string) => {
    toggleCriterion(slug, id);
    const newChecked = { ...checked, [id]: !checked[id] };
    setChecked(newChecked);

    markExerciseStarted(slug);

    const allChecked = criteria.every((_, i) => newChecked[`c-${i}`]);
    if (allChecked) {
      markExerciseCompleted(slug);
    }
  };

  const completedCount = criteria.filter((_, i) => checked[`c-${i}`]).length;

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          Succescriteria
        </h3>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            completedCount === criteria.length
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {completedCount}/{criteria.length}
        </span>
      </div>

      <div className="space-y-2">
        {criteria.map((criterion, index) => {
          const id = `c-${index}`;
          const isChecked = !!checked[id];

          return (
            <button
              key={id}
              onClick={() => handleToggle(id)}
              className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                isChecked
                  ? "bg-success-light"
                  : "bg-surface-hover hover:bg-gray-100"
              }`}
            >
              {isChecked ? (
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-success" />
              ) : (
                <Circle size={18} className="mt-0.5 shrink-0 text-muted-foreground" />
              )}
              <span className={`text-sm ${isChecked ? "text-green-800" : "text-foreground"}`}>
                {criterion}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
