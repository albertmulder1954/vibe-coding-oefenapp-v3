"use client";

interface CodeBlockProps {
  children: string;
  language?: string;
}

export function CodeBlock({ children, language }: CodeBlockProps) {
  return (
    <div className="my-4 overflow-hidden rounded-lg border border-border">
      {language && (
        <div className="border-b border-border bg-surface-hover px-3 py-1.5">
          <span className="text-xs font-medium text-muted-foreground">{language}</span>
        </div>
      )}
      <pre className="overflow-x-auto bg-[#1e1b4b] p-4 text-sm text-[#e0e7ff]">
        <code>{children}</code>
      </pre>
    </div>
  );
}
