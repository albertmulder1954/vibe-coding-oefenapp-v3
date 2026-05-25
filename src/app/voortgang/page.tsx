"use client";

import { useEffect, useState } from "react";
import { Trophy, CheckCircle2, Clock, Circle } from "lucide-react";
import Link from "next/link";
import { getProgress } from "@/lib/progress";
import type { ExerciseProgress } from "@/types/progress";

const exercises = [
  { slug: "exercise-1", title: "PRD Schrijven met AI", dagdeel: "D1" },
  { slug: "exercise-2", title: "Figma-to-Code Sprint", dagdeel: "D1" },
  { slug: "exercise-3", title: "Database Schema Bouwen", dagdeel: "D2" },
  { slug: "exercise-4", title: "Beveiligde API Bouwen", dagdeel: "D2" },
  { slug: "exercise-5", title: "Eigen MCP Server Bouwen", dagdeel: "D3" },
  { slug: "exercise-6", title: "Custom Skill Ontwerpen", dagdeel: "D3" },
  { slug: "exercise-7", title: "Eerste Agent Bouwen", dagdeel: "D4" },
  { slug: "exercise-8", title: "Multi-Agent Team Ontwerpen", dagdeel: "D4" },
  { slug: "exercise-9", title: "RAG Pipeline Bouwen", dagdeel: "D5" },
  { slug: "exercise-10", title: "RAG Evaluatie & Optimalisatie", dagdeel: "D5" },
  { slug: "exercise-11", title: "Test Suite Genereren", dagdeel: "D6" },
  { slug: "exercise-12", title: "Capstone: Full-Stack AI Product", dagdeel: "D6" },
  { slug: "exercise-13", title: "Cross-Platform: PWA Bouwen", dagdeel: "Bonus" },
  { slug: "exercise-14", title: "VS Code Extension Maken", dagdeel: "Bonus" },
  { slug: "exercise-15", title: "Agentic RAG Systeem", dagdeel: "Bonus" },
];

const statusIcon = {
  "not-started": <Circle size={18} className="text-gray-400" />,
  "in-progress": <Clock size={18} className="text-violet-500" />,
  completed: <CheckCircle2 size={18} className="text-success" />,
};

const statusLabel = {
  "not-started": "Nog niet begonnen",
  "in-progress": "Bezig",
  completed: "Afgerond",
};

export default function VoortgangPage() {
  const [progress, setProgress] = useState<Record<string, ExerciseProgress>>({});

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const completed = exercises.filter(
    (ex) => progress[ex.slug]?.status === "completed"
  ).length;
  const percentage = Math.round((completed / exercises.length) * 100);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent-dark">
          <Trophy size={28} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Voortgang</h1>
          <p className="text-sm text-muted-foreground">
            {completed}/{exercises.length} oefeningen afgerond ({percentage}%)
          </p>
        </div>
      </div>

      <div className="mb-8 h-3 w-full overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="space-y-2">
        {exercises.map((ex) => {
          const p = progress[ex.slug];
          const status = p?.status ?? "not-started";

          return (
            <Link
              key={ex.slug}
              href={`/exercise/${ex.slug}`}
              className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-primary-light"
            >
              {statusIcon[status]}
              <div className="flex-1">
                <h3 className="text-sm font-medium text-foreground">{ex.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {ex.dagdeel} — {statusLabel[status]}
                  {p?.rubricLevel && ` — ${p.rubricLevel}`}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
