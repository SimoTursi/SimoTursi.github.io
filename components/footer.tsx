import { ArrowUp } from "lucide-react";
import { getContent } from "@/content";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="on-dark border-t border-dark-border bg-dark py-8 text-dark-muted">
      <div className="container-page flex items-center justify-between font-mono text-xs">
        <p>
          © {new Date().getFullYear()} {getContent(locale).profile.name}
        </p>
        <a href="#main" className="inline-flex items-center gap-2 py-2 hover:text-dark-foreground">
          <ArrowUp aria-hidden size={13} />
          {ui[locale].backToTop}
        </a>
      </div>
    </footer>
  );
}
