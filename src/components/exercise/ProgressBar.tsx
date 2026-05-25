"use client";

import { useEffect, useState } from "react";
import { getOverallProgress } from "@/lib/progress";

export function ProgressBar() {
  const [progress, setProgress] = useState({
    completed: 0,
    inProgress: 0,
    total: 15,
    percentage: 0,
  });

  useEffect(() => {
    setProgress(getOverallProgress());
  }, []);

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">Voortgang</span>
        <span className="text-muted-foreground">
          {progress.completed}/{progress.total} oefeningen
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${progress.percentage}%` }}
        />
      </div>
    </div>
  );
}
