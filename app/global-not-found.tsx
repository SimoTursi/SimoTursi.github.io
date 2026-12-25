import type { Metadata, Viewport } from "next";
import { Shell } from "@/components/shell";
import { ButtonLink } from "@/components/ui";
import { getContent } from "@/content";
import { ui } from "@/content/ui";
import { locales } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = { title: `404 | ${getContent("en").profile.name}` };
export const viewport: Viewport = { themeColor: "#f6f5f1" };

/** GitHub Pages has a single 404 page for every address, so it speaks both languages. */
export default function NotFound() {
  return (
    <Shell locale="en" languageSwitch={false}>
      <div className="container-page py-32">
        <p className="eyebrow text-accent">404</p>
        <h1 className="heading-2 mt-4">
          {locales.map((locale) => (
            <span key={locale} lang={locale} className="block not-first:mt-3 not-first:text-muted">
              {ui[locale].notFound}
            </span>
          ))}
        </h1>
        <div className="mt-8 flex flex-wrap gap-3">
          {locales.map((locale) => (
            <span key={locale} lang={locale}>
              <ButtonLink locale={locale} href="/" variant={locale === "en" ? "primary" : "outline"} arrow="right">
                {ui[locale].goHome}
              </ButtonLink>
            </span>
          ))}
        </div>
      </div>
    </Shell>
  );
}
