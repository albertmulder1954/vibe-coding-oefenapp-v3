import type { ProgressState, ExerciseProgress, ExerciseStatus } from "@/types/progress";

const STORAGE_KEY = "oefenapp-v3-progress";

const EXERCISE_SLUGS = [
  "exercise-1", "exercise-2", "exercise-3", "exercise-4", "exercise-5",
  "exercise-6", "exercise-7", "exercise-8", "exercise-9", "exercise-10",
  "exercise-11", "exercise-12", "exercise-13", "exercise-14", "exercise-15",
];

const defaultProgress: ExerciseProgress = {
  status: "not-started",
  hintsRevealed: 0,
  criteriaChecked: {},
  rubricLevel: null,
  lastVisited: null,
};

export function getProgress(): ProgressState {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getExerciseProgress(slug: string): ExerciseProgress {
  const state = getProgress();
  return state[slug] ?? { ...defaultProgress };
}

export function updateExerciseProgress(
  slug: string,
  update: Partial<ExerciseProgress>
): void {
  const state = getProgress();
  state[slug] = {
    ...defaultProgress,
    ...state[slug],
    ...update,
    lastVisited: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function markExerciseStarted(slug: string): void {
  const current = getExerciseProgress(slug);
  if (current.status === "not-started") {
    updateExerciseProgress(slug, { status: "in-progress" });
  }
}

export function markExerciseCompleted(slug: string): void {
  updateExerciseProgress(slug, { status: "completed" });
}

export function revealHint(slug: string, hintNumber: number): void {
  updateExerciseProgress(slug, { hintsRevealed: hintNumber });
}

export function toggleCriterion(slug: string, criterionId: string): void {
  const current = getExerciseProgress(slug);
  const checked = { ...current.criteriaChecked };
  checked[criterionId] = !checked[criterionId];
  updateExerciseProgress(slug, { criteriaChecked: checked });
}

export function setRubricLevel(
  slug: string,
  level: "beginner" | "gevorderd" | "expert"
): void {
  updateExerciseProgress(slug, { rubricLevel: level });
}

export function getOverallProgress(): {
  completed: number;
  inProgress: number;
  total: number;
  percentage: number;
} {
  const state = getProgress();
  const completed = EXERCISE_SLUGS.filter(
    (k) => state[k]?.status === "completed"
  ).length;
  const inProgress = EXERCISE_SLUGS.filter(
    (k) => state[k]?.status === "in-progress"
  ).length;
  return {
    completed,
    inProgress,
    total: EXERCISE_SLUGS.length,
    percentage: Math.round((completed / EXERCISE_SLUGS.length) * 100),
  };
}

export function getStatusForExercise(slug: string): ExerciseStatus {
  return getExerciseProgress(slug).status;
}
