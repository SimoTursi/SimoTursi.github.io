"use client";

import { FileText, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ui } from "@/content/ui";
import { basePath, type Locale, localePath, locales } from "@/lib/i18n";
import { Logo } from "./logo";

type HeaderProps = {
  locale: Locale;
  name: string;
  cv: string;
  links: { id: string; label: string }[];
  languageSwitch: boolean;
};

const languageNames = { en: "English", it: "Italiano" };

/** Links to this same page in each language. `hash` keeps the reader in the same section. */
function LanguageSwitch({ locale, path, hash }: { locale: Locale; path: string; hash: string }) {
  return (
    <ul aria-label={ui[locale].language} className="flex h-10 overflow-hidden rounded border border-border font-mono text-xs">
      {locales.map((option) => {
        const current = option === locale;
        return (
          <li key={option} className="flex">
            <a
              href={localePath(option, path) + hash}
              lang={option}
              hrefLang={option}
              aria-label={languageNames[option]}
              aria-current={current ? "true" : undefined}
              className={`grid w-9 place-items-center uppercase transition-colors focus-visible:-outline-offset-2 ${
                current ? "bg-accent text-white focus-visible:outline-white" : "text-muted hover:bg-surface hover:text-foreground"
              }`}
            >
              {option}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Header({ locale, name, cv, links, languageSwitch }: HeaderProps) {
  const pathname = usePathname();
  const path = basePath(pathname);
  const isHome = path === "/";
  const t = ui[locale];
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 8);
      const line = window.innerHeight * 0.35;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = links[0].id;
      for (const { id } of links) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) current = id;
      }
      setActive(atBottom ? links[links.length - 1].id : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [links, pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const cvButton = (
    <a
      href={cv}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-10 items-center gap-2 rounded border border-border px-3 text-sm transition-colors hover:border-accent-soft hover:bg-surface"
    >
      <FileText aria-hidden size={14} />
      CV
      <span className="sr-only">{t.pdfNewTab}</span>
    </a>
  );

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled || open ? "border-border bg-background/85 backdrop-blur-md" : "border-transparent bg-background"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Link href={localePath(locale, "/#about")} className="flex items-center gap-2.5 text-sm font-semibold" onClick={() => setOpen(false)}>
          <Logo className="size-10" />
          {name}
        </Link>

        <div className="flex items-center gap-3">
          <nav aria-label={t.mainNav} className="hidden items-center gap-5 md:flex lg:gap-7">
            {links.map(({ id, label }) => {
              const current = isHome && active === id;
              return (
                <Link
                  key={id}
                  href={localePath(locale, `/#${id}`)}
                  aria-current={current ? "location" : undefined}
                  className={`border-b py-2 text-sm transition-colors hover:text-foreground ${
                    current ? "border-accent text-foreground" : "border-transparent text-muted"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            {cvButton}
          </nav>
          {languageSwitch && (
            <LanguageSwitch locale={locale} path={path} hash={isHome && active !== "about" ? `#${active}` : ""} />
          )}

          <button
            type="button"
            className="grid size-10 place-items-center rounded border border-border md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden size={18} /> : <Menu aria-hidden size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={t.mainNav} className="container-page border-t border-border pb-5 pt-2 md:hidden">
          {links.map(({ id, label }) => (
            <Link
              key={id}
              href={localePath(locale, `/#${id}`)}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-3 text-[15px]"
            >
              {label}
            </Link>
          ))}
          <div className="mt-4">{cvButton}</div>
        </nav>
      )}
    </header>
  );
}
