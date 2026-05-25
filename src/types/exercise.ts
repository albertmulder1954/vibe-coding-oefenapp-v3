export interface ExerciseMeta {
  slug: string;
  title: string;
  description: string;
  difficulty: number; // 1-5
  estimatedTime: number; // minuten
  learningObjective: string;
  moduleLinks: string[]; // e.g. ["module-3"]
  icon: string; // lucide icon name
  order: number;
}

export interface Hint {
  id: number;
  title: string;
  content: string;
}

export interface RubricLevel {
  level: "beginner" | "gevorderd" | "expert";
  label: string;
  criteria: string[];
}

export interface ToolTip {
  tool: "claude-code" | "cursor";
  label: string;
  tips: string[];
}
