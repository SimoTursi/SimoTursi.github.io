import type { MetadataRoute } from "next";
import { profile, projects } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = profile.seo;
  return [{ url: `${url}/` }, ...projects.map(({ slug }) => ({ url: `${url}/projects/${slug}/` }))];
}
