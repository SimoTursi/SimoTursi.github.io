import type { MetadataRoute } from "next";
import { getContent } from "@/content";
import { locales } from "@/lib/i18n";
import { languages } from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const { profile, projects } = getContent("en");
  const paths = ["/", ...projects.map(({ slug }) => `/projects/${slug}/`)];
  return paths.flatMap((path) => {
    const alternates = { languages: languages(path, profile.seo.url) };
    return locales.map((locale) => ({ url: alternates.languages[locale], alternates }));
  });
}
