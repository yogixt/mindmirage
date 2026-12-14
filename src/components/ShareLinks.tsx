"use client";

import { useState } from "react";

export default function ShareLinks({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <span className="eyebrow">Share</span>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
        target="_blank"
        rel="noreferrer noopener"
        className="rounded-full border border-ink/15 px-4 py-1.5 font-semibold text-ink-soft hover:border-saffron hover:text-saffron"
      >
        WhatsApp
      </a>
      <button
        type="button"
        onClick={() => navigator.clipboard.writeText(url).then(() => setCopied(true))}
        className="rounded-full border border-ink/15 px-4 py-1.5 font-semibold text-ink-soft hover:border-saffron hover:text-saffron"
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
