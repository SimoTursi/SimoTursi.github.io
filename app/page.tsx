import { JourneySection } from "@/components/journey";
import { RevealObserver } from "@/components/reveal";
import { Background, Contact, Featured, Focus, Hero, Projects, Skills, Status } from "@/components/sections";
import { featuredProject, profile } from "@/content";
import { visible } from "@/lib/nav";

export default function Home() {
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
      <Hero showProjects={visible.projects} showContact={visible.contact} />
      {visible.focus && <Focus />}
      {visible.featured && featuredProject && <Featured project={featuredProject} />}
      {visible.projects && <Projects />}
      {visible.journey && <JourneySection />}
      {visible.background && <Background />}
      {visible.skills && <Skills />}
      {visible.status && <Status showContact={visible.contact} />}
      {visible.contact && <Contact />}
      <RevealObserver />
    </>
  );
}
