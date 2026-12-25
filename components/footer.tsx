import { ArrowUp } from "lucide-react";
import { profile } from "@/content";

export function Footer() {
  return (
    <footer className="on-dark border-t border-dark-border bg-dark py-8 text-dark-muted">
      <div className="container-page flex items-center justify-between font-mono text-xs">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#main" className="inline-flex items-center gap-2 py-2 hover:text-dark-foreground">
          <ArrowUp aria-hidden size={13} />
          Back to top
        </a>
      </div>
    </footer>
  );
}
