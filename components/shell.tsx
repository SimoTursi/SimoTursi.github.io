import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { getContent } from "@/content";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { getNavLinks } from "@/lib/nav";
import { Footer } from "./footer";
import { Header } from "./header";

type ShellProps = {
  locale: Locale;
  /** Set to false on a page that exists in one version only, such as the 404. */
  languageSwitch?: boolean;
  children: React.ReactNode;
};

/** The whole document around a page: header, content, footer. */
export function Shell({ locale, languageSwitch = true, children }: ShellProps) {
  const { name, cv } = getContent(locale).profile;
  return (
    <html lang={locale} data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded bg-accent px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
        >
          {ui[locale].skipToContent}
        </a>
        <Header locale={locale} name={name} cv={cv} links={getNavLinks(locale)} languageSwitch={languageSwitch} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
