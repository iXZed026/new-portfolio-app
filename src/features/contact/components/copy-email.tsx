"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailProps {
  email: string;
  label: string;
  doneLabel: string;
}

export function CopyEmail({ email, label, doneLabel }: CopyEmailProps) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setDone(false), 2200);
    } catch {
      /* Clipboard blocked: the mailto link above remains the primary action. */
    }
  }

  return (
    <button type="button" onClick={copy} className="btn btn-contrast">
      {done ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span>{done ? doneLabel : label}</span>
      <span role="status" aria-live="polite" className="sr-only-text">
        {done ? doneLabel : ""}
      </span>
    </button>
  );
}
