"use client";

import { useState } from "react";
import { Terminal, Code2 } from "lucide-react";
import type { ToolTip } from "@/types/exercise";

interface ToolTipsProps {
  tooltips: ToolTip[];
}

const toolIcons: Record<string, typeof Terminal> = {
  "claude-code": Terminal,
  cursor: Code2,
};

const toolLabels: Record<string, string> = {
  "claude-code": "Claude Code",
  cursor: "Cursor",
};

export function ToolTips({ tooltips }: ToolTipsProps) {
  const [activeTab, setActiveTab] = useState(tooltips[0]?.tool ?? "claude-code");

  const activeTip = tooltips.find((t) => t.tool === activeTab);

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <h3 className="mb-4 text-lg font-semibold text-foreground">Tool Tips</h3>

      <div className="mb-4 flex gap-1 rounded-lg bg-surface-hover p-1">
        {tooltips.map((tip) => {
          const Icon = toolIcons[tip.tool] ?? Terminal;
          const isActive = activeTab === tip.tool;
          return (
            <button
              key={tip.tool}
              onClick={() => setActiveTab(tip.tool)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-surface text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={16} />
              {toolLabels[tip.tool]}
            </button>
          );
        })}
      </div>

      {activeTip && (
        <div className="space-y-2">
          {activeTip.tips.map((tip, i) => (
            <div key={i} className="flex items-start gap-2 rounded-lg bg-surface-hover px-3 py-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed text-foreground">{tip}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
