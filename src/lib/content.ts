import type { Hint, RubricLevel, ToolTip } from "@/types/exercise";

// Exercise 1
import { hints as hints1 } from "@/content/exercise-1/hints";
import { rubric as rubric1 } from "@/content/exercise-1/rubric";
import { tooltips as tooltips1 } from "@/content/exercise-1/tooltips";

// Exercise 2
import { hints as hints2 } from "@/content/exercise-2/hints";
import { rubric as rubric2 } from "@/content/exercise-2/rubric";
import { tooltips as tooltips2 } from "@/content/exercise-2/tooltips";

// Exercise 3
import { hints as hints3 } from "@/content/exercise-3/hints";
import { rubric as rubric3 } from "@/content/exercise-3/rubric";
import { tooltips as tooltips3 } from "@/content/exercise-3/tooltips";

// Exercise 4
import { hints as hints4 } from "@/content/exercise-4/hints";
import { rubric as rubric4 } from "@/content/exercise-4/rubric";
import { tooltips as tooltips4 } from "@/content/exercise-4/tooltips";

// Exercise 5
import { hints as hints5 } from "@/content/exercise-5/hints";
import { rubric as rubric5 } from "@/content/exercise-5/rubric";
import { tooltips as tooltips5 } from "@/content/exercise-5/tooltips";

// Exercise 6
import { hints as hints6 } from "@/content/exercise-6/hints";
import { rubric as rubric6 } from "@/content/exercise-6/rubric";
import { tooltips as tooltips6 } from "@/content/exercise-6/tooltips";

// Exercise 7
import { hints as hints7 } from "@/content/exercise-7/hints";
import { rubric as rubric7 } from "@/content/exercise-7/rubric";
import { tooltips as tooltips7 } from "@/content/exercise-7/tooltips";

// Exercise 8
import { hints as hints8 } from "@/content/exercise-8/hints";
import { rubric as rubric8 } from "@/content/exercise-8/rubric";
import { tooltips as tooltips8 } from "@/content/exercise-8/tooltips";

// Exercise 9
import { hints as hints9 } from "@/content/exercise-9/hints";
import { rubric as rubric9 } from "@/content/exercise-9/rubric";
import { tooltips as tooltips9 } from "@/content/exercise-9/tooltips";

// Exercise 10
import { hints as hints10 } from "@/content/exercise-10/hints";
import { rubric as rubric10 } from "@/content/exercise-10/rubric";
import { tooltips as tooltips10 } from "@/content/exercise-10/tooltips";

// Exercise 11
import { hints as hints11 } from "@/content/exercise-11/hints";
import { rubric as rubric11 } from "@/content/exercise-11/rubric";
import { tooltips as tooltips11 } from "@/content/exercise-11/tooltips";

// Exercise 12
import { hints as hints12 } from "@/content/exercise-12/hints";
import { rubric as rubric12 } from "@/content/exercise-12/rubric";
import { tooltips as tooltips12 } from "@/content/exercise-12/tooltips";

// Exercise 13
import { hints as hints13 } from "@/content/exercise-13/hints";
import { rubric as rubric13 } from "@/content/exercise-13/rubric";
import { tooltips as tooltips13 } from "@/content/exercise-13/tooltips";

// Exercise 14
import { hints as hints14 } from "@/content/exercise-14/hints";
import { rubric as rubric14 } from "@/content/exercise-14/rubric";
import { tooltips as tooltips14 } from "@/content/exercise-14/tooltips";

// Exercise 15
import { hints as hints15 } from "@/content/exercise-15/hints";
import { rubric as rubric15 } from "@/content/exercise-15/rubric";
import { tooltips as tooltips15 } from "@/content/exercise-15/tooltips";

const hintsMap: Record<string, Hint[]> = {
  "exercise-1": hints1,
  "exercise-2": hints2,
  "exercise-3": hints3,
  "exercise-4": hints4,
  "exercise-5": hints5,
  "exercise-6": hints6,
  "exercise-7": hints7,
  "exercise-8": hints8,
  "exercise-9": hints9,
  "exercise-10": hints10,
  "exercise-11": hints11,
  "exercise-12": hints12,
  "exercise-13": hints13,
  "exercise-14": hints14,
  "exercise-15": hints15,
};

const rubricMap: Record<string, RubricLevel[]> = {
  "exercise-1": rubric1,
  "exercise-2": rubric2,
  "exercise-3": rubric3,
  "exercise-4": rubric4,
  "exercise-5": rubric5,
  "exercise-6": rubric6,
  "exercise-7": rubric7,
  "exercise-8": rubric8,
  "exercise-9": rubric9,
  "exercise-10": rubric10,
  "exercise-11": rubric11,
  "exercise-12": rubric12,
  "exercise-13": rubric13,
  "exercise-14": rubric14,
  "exercise-15": rubric15,
};

const tooltipsMap: Record<string, ToolTip[]> = {
  "exercise-1": tooltips1,
  "exercise-2": tooltips2,
  "exercise-3": tooltips3,
  "exercise-4": tooltips4,
  "exercise-5": tooltips5,
  "exercise-6": tooltips6,
  "exercise-7": tooltips7,
  "exercise-8": tooltips8,
  "exercise-9": tooltips9,
  "exercise-10": tooltips10,
  "exercise-11": tooltips11,
  "exercise-12": tooltips12,
  "exercise-13": tooltips13,
  "exercise-14": tooltips14,
  "exercise-15": tooltips15,
};

export function getExerciseHints(slug: string): Hint[] {
  return hintsMap[slug] ?? [];
}

export function getExerciseRubric(slug: string): RubricLevel[] {
  return rubricMap[slug] ?? [];
}

export function getExerciseTooltips(slug: string): ToolTip[] {
  return tooltipsMap[slug] ?? [];
}
