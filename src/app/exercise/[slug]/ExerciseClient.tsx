"use client";

import { useEffect } from "react";
import { markExerciseStarted } from "@/lib/progress";
import { HintSystem } from "@/components/exercise/HintSystem";
import { SuccessChecklist } from "@/components/exercise/SuccessChecklist";
import { EvaluationRubric } from "@/components/exercise/EvaluationRubric";
import { ToolTips } from "@/components/exercise/ToolTips";
import type { Hint, RubricLevel, ToolTip } from "@/types/exercise";

interface ExerciseClientProps {
  slug: string;
  hints: Hint[];
  rubric: RubricLevel[];
  tooltips: ToolTip[];
  successCriteria: string[];
}

export function ExerciseClient({
  slug,
  hints,
  rubric,
  tooltips,
  successCriteria,
}: ExerciseClientProps) {
  useEffect(() => {
    markExerciseStarted(slug);
  }, [slug]);

  return (
    <div className="mt-8 space-y-6">
      {tooltips.length > 0 && <ToolTips tooltips={tooltips} />}
      {hints.length > 0 && <HintSystem slug={slug} hints={hints} />}
      {successCriteria.length > 0 && (
        <SuccessChecklist slug={slug} criteria={successCriteria} />
      )}
      {rubric.length > 0 && <EvaluationRubric slug={slug} levels={rubric} />}
    </div>
  );
}
