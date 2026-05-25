export type ExerciseStatus = "not-started" | "in-progress" | "completed";

export interface ExerciseProgress {
  status: ExerciseStatus;
  hintsRevealed: number;
  criteriaChecked: Record<string, boolean>;
  rubricLevel: "beginner" | "gevorderd" | "expert" | null;
  lastVisited: string | null;
}

export interface ProgressState {
  [exerciseSlug: string]: ExerciseProgress;
}
