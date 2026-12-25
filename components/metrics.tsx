import type { Project } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { CountUp } from "./count-up";

export function Metrics({ locale, items }: { locale: Locale; items: NonNullable<Project["metrics"]> }) {
  return (
    <dl data-reveal className={`grid border-l border-t border-border ${items.length === 3 ? "sm:grid-cols-3" : "grid-cols-2 lg:grid-cols-4"}`}>
      {items.map(({ value, label }) => (
        <div key={label} className="flex flex-col-reverse justify-end gap-2 border-b border-r border-border p-4 sm:p-6">
          <dt className="text-sm leading-snug text-muted">{label}</dt>
          <dd className="whitespace-nowrap font-mono text-lg font-medium tracking-tight sm:text-2xl">
            <CountUp locale={locale} value={value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
