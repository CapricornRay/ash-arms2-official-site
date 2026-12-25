"use client";

import { useEffect, useState } from "react";
import type { Locale } from "../content";
import { newsLabels } from "./catalog";

export function Share({ locale }: { locale: Locale }) {
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState("");
  const labels = newsLabels[locale];
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2400);
    return () => clearTimeout(timer);
  }, [copied]);
  async function copy() {
    const url = location.origin + location.pathname;
    try {
      await navigator.clipboard.writeText(url);
      setFallback("");
      setCopied(true);
    } catch {
      setFallback(url);
    }
  }
  return <div className="news-share">
    <button type="button" onClick={copy}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M10 13.5a4.5 4.5 0 0 0 6.5 0l4-4a4.6 4.6 0 0 0-6.5-6.5l-2 2M14 10.5a4.5 4.5 0 0 0-6.5 0l-4 4A4.6 4.6 0 0 0 10 21l2-2" />
      </svg>
      <span aria-live="polite">{copied ? labels.copied : labels.copy}</span>
    </button>
    {fallback && <input readOnly aria-label={labels.copy} value={fallback} ref={input => { input?.select(); }} onFocus={e => e.target.select()} />}
  </div>;
}
