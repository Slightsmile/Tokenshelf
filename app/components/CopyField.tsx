"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

export default function CopyField({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => { setCopied(false); setMessage(""); }, 2500);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setMessage(`${label} copied.`);
    } catch {
      setMessage("Select the text below to copy it manually.");
    }
  }

  return (
    <div className="min-w-0">
      <span className="mb-1.5 block text-xs text-muted-foreground">{label}</span>
      <div className="flex items-center justify-between gap-2.5 rounded-lg border border-border bg-background px-3 py-2">
        <code className="min-w-0 flex-1 select-all break-all whitespace-pre-wrap font-mono text-[13px] font-medium leading-relaxed">{value}</code>
        <button
          type="button"
          className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-md px-1.5 text-2xs font-semibold text-primary outline-none transition-colors hover:text-primary/80 focus-visible:ring-2 focus-visible:ring-ring"
          onClick={copy}
          aria-label={`Copy ${label.toLowerCase()}`}
        >
          <Icon name={copied ? "check" : "copy"} className="h-3.5 w-3.5" />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <span className={`mt-1.5 block text-2xs text-muted-foreground ${message ? "visible" : "invisible"}`} role="status">{message || " "}</span>
    </div>
  );
}
