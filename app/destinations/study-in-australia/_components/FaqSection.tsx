import { faqs } from "@/lib/content/faqs";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FaqAccordion } from "./FaqAccordion";

export function FaqSection() {
  return (
    <section data-nav="faqs" className="bg-cloud py-24 lg:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-44 lg:self-start">
          <SectionHeader id="faqs" eyebrow="FAQs" title={faqs.title} intro={<p>{faqs.intro}</p>} className="[&_h2]:lg:text-[2.3rem]" />
        </div>
        <Reveal>
          <FaqAccordion items={faqs.items} />
        </Reveal>
      </div>
    </section>
  );
}
