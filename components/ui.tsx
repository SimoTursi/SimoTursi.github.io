import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ui } from "@/content/ui";
import { type Locale, localePath } from "@/lib/i18n";

const variants = {
  primary: "border-accent bg-accent text-white hover:border-accent-strong hover:bg-accent-strong",
  outline: "border-border hover:border-accent-soft hover:bg-surface",
  light: "border-dark-foreground bg-dark-foreground text-foreground hover:bg-white",
  dark: "border-dark-border text-dark-foreground hover:border-dark-muted hover:bg-dark-border",
};

type ButtonLinkProps = {
  locale: Locale;
  /** Internal links are written as English addresses, such as /#contact. */
  href: string;
  variant?: keyof typeof variants;
  arrow?: "right" | "out";
  children: React.ReactNode;
};

/** Internal links use the router. Files and other sites open in a new tab. */
export function ButtonLink({ locale, href, variant = "outline", arrow, children }: ButtonLinkProps) {
  const className = `group inline-flex h-11 items-center gap-2 rounded border px-5 text-sm font-medium transition-colors ${variants[variant]}`;
  const icon =
    arrow === "right" ? (
      <ArrowRight aria-hidden size={15} className="transition-transform group-hover:translate-x-0.5" />
    ) : arrow === "out" ? (
      <ArrowUpRight
        aria-hidden
        size={15}
        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    ) : null;

  if (arrow === "out") {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
        {icon}
        <span className="sr-only">{ui[locale].newTab}</span>
      </a>
    );
  }
  return (
    <Link href={localePath(locale, href)} className={className}>
      {children}
      {icon}
    </Link>
  );
}

/** Keeps hyphenated words such as "Cross-Lingual" on one line. */
export function Title({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div data-reveal className="max-w-2xl">
      <p className="eyebrow text-accent">{eyebrow}</p>
      <h2 className="heading-2 mt-4">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-[1.7] text-muted">{intro}</p>}
    </div>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-sm border border-border px-2.5 py-1 font-mono text-[11px] leading-4 text-muted">
      {children}
    </span>
  );
}

export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-block border border-accent-soft/60 bg-accent/5 px-3 py-1.5 font-mono text-[13px] leading-5 text-accent">
      {children}
    </p>
  );
}

export function BulletList({ items, muted = false, columns = false }: { items: string[]; muted?: boolean; columns?: boolean }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 text-[15px] leading-relaxed ${columns ? "sm:grid-cols-2" : ""} ${muted ? "text-muted" : ""}`}>
      {items.map((item) => (
        <li key={item} className="relative pl-4 before:absolute before:left-0 before:top-[0.65em] before:size-1 before:bg-accent">
          {item}
        </li>
      ))}
    </ul>
  );
}
