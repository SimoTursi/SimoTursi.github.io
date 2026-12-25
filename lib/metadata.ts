import type { Metadata } from "next";
import { getContent } from "@/content";
import { type Locale, localePath } from "./i18n";

const ogLocale = { en: "en_GB", it: "it_IT" };

/** The same page in every language, for search engines. */
export const languages = (path: string, origin = "") => ({
  en: origin + localePath("en", path),
  it: origin + localePath("it", path),
  "x-default": origin + localePath("en", path),
});

type Page = { path: string; type: "website" | "article"; title: string; description: string };

/** Title, address and preview of a page. `path` is the English address. */
export function pageMetadata(locale: Locale, { path, type, title, description }: Page): Metadata {
  const { name, seo } = getContent(locale).profile;
  const url = localePath(locale, path);
  const images = [{ url: seo.image, width: 1200, height: 630, alt: seo.title }];
  return {
    title,
    description,
    alternates: { canonical: url, languages: languages(path) },
    openGraph: { type, url, siteName: name, locale: ogLocale[locale], title, description, images },
    twitter: { card: "summary_large_image", title, description, images: [seo.image] },
  };
}

/** Defaults shared by every page of a language. */
export function siteMetadata(locale: Locale): Metadata {
  const { name, seo } = getContent(locale).profile;
  return {
    ...pageMetadata(locale, { path: "/", type: "website", title: seo.title, description: seo.description }),
    metadataBase: new URL(seo.url),
    title: { default: seo.title, template: `%s | ${name}` },
    authors: [{ name, url: seo.url }],
  };
}
