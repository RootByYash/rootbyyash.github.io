"use client";

import { useState } from "react";

export default function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [feedback, setFeedback] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setFeedback("Code copied.");
    } catch {
      setFeedback("Could not copy. Select the code to copy it manually.");
    }
  }

  return (
    <div className="min-w-0 rounded-panel border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-1">
        <span className="font-mono text-xs text-muted">{language || "Plain text"}</span>
        <button type="button" onClick={copy} className="min-h-11 rounded-md px-2 text-sm text-accent hover:underline">
          Copy code
        </button>
      </div>
      <pre tabIndex={0} aria-label="Code block" className="overflow-x-auto p-4 font-mono text-sm">
        <code>{code}</code>
      </pre>
      <p role="status" className={feedback ? "px-4 pb-3 text-sm text-muted" : "sr-only"}>{feedback}</p>
    </div>
  );
}
