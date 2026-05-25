import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ExerciseMeta } from "@/types/exercise";

const contentDir = path.join(process.cwd(), "src", "content");

export function getExerciseSlugs(): string[] {
  return fs
    .readdirSync(contentDir)
    .filter((name) => fs.statSync(path.join(contentDir, name)).isDirectory())
    .sort((a, b) => {
      const numA = parseInt(a.replace("exercise-", ""));
      const numB = parseInt(b.replace("exercise-", ""));
      return numA - numB;
    });
}

export function getExerciseMdx(slug: string): {
  content: string;
  meta: ExerciseMeta;
} {
  const filePath = path.join(contentDir, slug, "index.mdx");
  const raw = fs.readFileSync(filePath, "utf-8");
  const { content, data } = matter(raw);
  return {
    content,
    meta: data as ExerciseMeta,
  };
}

export function getAllExercises(): ExerciseMeta[] {
  return getExerciseSlugs().map((slug) => {
    const { meta } = getExerciseMdx(slug);
    return { ...meta, slug };
  });
}
