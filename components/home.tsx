import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { getVisible } from "@/lib/nav";
import { JourneySection } from "./journey";
import { RevealObserver } from "./reveal";
import { Background, Contact, Featured, Focus, Hero, Projects, Skills, Status } from "./sections";

export function Home({ locale }: { locale: Locale }) {
  const { featuredProject, profile } = getContent(locale);
  const visible = getVisible(locale);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.seo.url,
    image: new URL(profile.photo.src, profile.seo.url).href,
    sameAs: Object.values(profile.links),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Hero locale={locale} showProjects={visible.projects} showContact={visible.contact} />
      {visible.focus && <Focus locale={locale} />}
      {visible.featured && featuredProject && <Featured locale={locale} project={featuredProject} />}
      {visible.projects && <Projects locale={locale} />}
      {visible.journey && <JourneySection locale={locale} />}
      {visible.background && <Background locale={locale} />}
      {visible.skills && <Skills locale={locale} />}
      {visible.status && <Status locale={locale} showContact={visible.contact} />}
      {visible.contact && <Contact locale={locale} />}
      <RevealObserver />
    </>
  );
}
