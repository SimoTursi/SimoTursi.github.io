/** Numbered steps joined by thin lines: vertical on small screens, horizontal when there is room. */
export function Pipeline({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-col sm:flex-row" aria-label="Pipeline">
      {steps.map((step, i) => (
        <li
          key={step}
          style={{ "--i": i } as React.CSSProperties}
          data-reveal
          className="relative flex items-center gap-3 pb-5 last:pb-0 sm:flex-1 sm:flex-col sm:items-start sm:pb-0 sm:pr-3"
        >
          {i < steps.length - 1 && (
            <span
              aria-hidden
              className="absolute bottom-0 left-4 top-8 w-px bg-accent-soft sm:bottom-auto sm:left-8 sm:right-0 sm:top-4 sm:h-px sm:w-auto"
            />
          )}
          <span className="relative grid size-8 shrink-0 place-items-center rounded-sm border border-accent-soft bg-surface font-mono text-xs text-accent">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-[13px] font-medium leading-snug">{step}</span>
        </li>
      ))}
    </ol>
  );
}
