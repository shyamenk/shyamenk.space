import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { ProjectsSection } from "@/components/projects-section";
import { Services } from "@/components/services";
import { Skills } from "@/components/skills";
import { Testimonials } from "@/components/testimonials";
import { Timeline } from "@/components/timeline";
import { WritingSection } from "@/components/writing-section";
import { SITE_URL, jsonLd, person } from "@/lib/seo";

// Reorder sections here. Follows the common portfolio flow: who, what, proof, how, trust, writing, contact.
const sections = [Services, ProjectsSection, Timeline, Skills, Testimonials, WritingSection, Faq];

export default function Home() {
  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({ "@context": "https://schema.org", "@type": "WebSite", name: "Shyam Kumar", url: SITE_URL, author: person }),
        }}
      />
      <Hero />
      {sections.map((Section, i) => (
        <Section key={i} />
      ))}
    </main>
  );
}
