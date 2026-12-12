"use client";

import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <button
      onClick={copy}
      aria-label={`Copy ${text}`}
      className="shrink-0 text-[0.875rem] text-link hover:underline"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
