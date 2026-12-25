/** ST monogram: one line draws the S and the bar of the T, which ends in a node. Same drawing as app/icon.svg. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className={className}>
      <rect width="32" height="32" rx="3" className="fill-accent" />
      <path
        d="M27 8H9.5a4 4 0 0 0 0 8H11a4 4 0 0 1 0 8H5.5M21 8V21"
        fill="none"
        strokeWidth="2.6"
        className="stroke-background"
      />
      <circle cx="21" cy="23" r="2.6" className="fill-dark-accent" />
    </svg>
  );
}
