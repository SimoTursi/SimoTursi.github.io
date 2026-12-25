"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function CopyEmail({ locale, email }: { locale: Locale; email: string }) {
  const t = ui[locale];
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="flex max-w-full flex-wrap rounded border border-dark-border sm:inline-flex sm:flex-nowrap">
      <a
        href={`mailto:${email}`}
        className="flex h-11 min-w-0 flex-1 items-center gap-2.5 px-4 font-mono text-[13px] hover:underline sm:text-sm"
      >
        <Mail aria-hidden size={15} className="shrink-0" />
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="flex h-11 w-full items-center justify-center gap-2 border-t border-dark-border px-4 text-sm font-medium transition-colors hover:bg-dark-border sm:w-28 sm:border-l sm:border-t-0"
      >
        {copied ? <Check aria-hidden size={15} /> : <Copy aria-hidden size={15} />}
        <span aria-live="polite">{copied ? t.copied : t.copy}</span>
        <span className="sr-only"> {t.emailAddress}</span>
      </button>
    </div>
  );
}
