"use client";

import Link from "next/link";
import {
  FileText, PenTool, Database, ShieldCheck, Plug, Wrench,
  Bot, Users, Brain, BarChart3, TestTube, Rocket,
  Smartphone, Code2, Zap, BookOpen,
  ArrowRight, Clock,
} from "lucide-react";
import { getExerciseProgress } from "@/lib/progress";
import { useEffect, useState } from "react";
import type { ExerciseStatus } from "@/types/progress";
import { DifficultyStars } from "./DifficultyStars";

const iconMap: Record<string, typeof BookOpen> = {
  "file-text": FileText,
  figma: PenTool,
  database: Database,
  "shield-check": ShieldCheck,
  plug: Plug,
  wrench: Wrench,
  bot: Bot,
  users: Users,
  brain: Brain,
  "bar-chart-3": BarChart3,
  "test-tube": TestTube,
  rocket: Rocket,
  smartphone: Smartphone,
  "code-2": Code2,
  zap: Zap,
};

const statusLabel: Record<ExerciseStatus, string> = {
  "not-started": "Nog niet begonnen",
  "in-progress": "Bezig",
  completed: "Afgerond",
};

const statusColor: Record<ExerciseStatus, string> = {
  "not-started": "bg-gray-100 text-gray-600",
  "in-progress": "bg-violet-100 text-violet-700",
  completed: "bg-green-100 text-green-700",
};

interface ExerciseCardProps {
  slug: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  difficulty: number;
  estimatedTime: number;
}

export function ExerciseCard({
  slug, title, description, icon, order, difficulty, estimatedTime,
}: ExerciseCardProps) {
  const [status, setStatus] = useState<ExerciseStatus>("not-started");
  const Icon = iconMap[icon] ?? BookOpen;

  useEffect(() => {
    const progress = getExerciseProgress(slug);
    setStatus(progress.status);
  }, [slug]);

  return (
    <Link
      href={`/exercise/${slug}`}
      className="group flex flex-col rounded-xl border border-border bg-surface p-5 shadow-sm transition-all hover:border-primary-light hover:shadow-md"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light-bg text-primary">
          <Icon size={20} />
        </div>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColor[status]}`}>
          {statusLabel[status]}
        </span>
      </div>

      <h3 className="mb-0.5 text-xs font-medium text-muted-foreground">
        Oefening {order}
      </h3>
      <h2 className="mb-1.5 text-base font-semibold text-foreground">{title}</h2>

      <div className="mb-3 flex items-center gap-3">
        <DifficultyStars difficulty={difficulty} size={12} />
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock size={12} />
          {estimatedTime} min
        </span>
      </div>

      <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>

      <div className="flex items-center gap-1 text-sm font-medium text-primary group-hover:text-primary-dark">
        Start oefening
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
