import Image from "next/image";
import { ArrowRight, Award, Ban, Compass, ListChecks, MapPin, Plane, Scale, Send } from "lucide-react";
import { lumos } from "@/lib/content/lumos";
import { bookingHref, contact, partnerInstitutions } from "@/lib/site-config";
import { RichText } from "@/components/ui/RichText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ValueOrPlaceholder } from "@/components/ui/PlaceholderTag";

const HELP_ICONS = { compass: Compass, list: ListChecks, send: Send, award: Award, plane: Plane };
const DONT_ICONS = [Ban, Scale];

export function LumosSection() {
  const { help, dont, visit, institutions, cta } = lumos;
  return (
    <section data-nav="how-lumos-helps" className="relative overflow-hidden bg-amber-50 py-24 lg:py-32">
      <div className="bg-dots absolute inset-0 opacity-50" aria-hidden />
      <div className="container-page relative">
        <SectionHeader id="how-lumos-helps" eyebrow="Lumos Global in Dhaka" title={lumos.title} intro={<p>{lumos.intro}</p>} />

        {/* Where counsellors help */}
        <div className="mt-16">
          <Reveal><h3 className="h3">{help.title}</h3></Reveal>
          <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {help.items.map((h, i) => {
              const Icon = HELP_ICONS[h.icon as keyof typeof HELP_ICONS];
              return (
                <Reveal as="li" key={h.label} delay={i * 70} className="card group relative flex flex-col p-6 transition duration-500 hover:-translate-y-1">
                  <span className="absolute right-5 top-5 font-display text-[0.75rem] font-bold text-ink/30">0{i + 1}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber text-ink transition duration-500 group-hover:bg-ink group-hover:text-amber">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h4 className="mt-5 font-display text-[1rem] font-semibold text-heading">{h.label}</h4>
                  <p className="mt-2 text-[0.92rem] leading-relaxed">{h.text.charAt(0).toUpperCase() + h.text.slice(1)}</p>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          {/* What we do not do */}
          <Reveal className="rounded-[2rem] bg-ink p-8 text-white sm:p-10">
            <h3 className="h3 text-white">{dont.title}</h3>
            <ul className="mt-7 space-y-6">
              {dont.items.map((d, i) => {
                const Icon = DONT_ICONS[i];
                return (
                  <li key={d.label} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 text-amber"><Icon className="h-5 w-5" aria-hidden /></span>
                    <p className="text-[0.97rem] leading-relaxed text-white/75">
                      <strong className="block font-display font-semibold text-white">{d.label}</strong> {d.text}
                    </p>
                  </li>
                );
              })}
            </ul>
            <p className="prose-links mt-8 border-t border-white/10 pt-6 text-[0.95rem] text-white/70 [&_a]:text-amber">
              <RichText text={dont.outro} />
            </p>
          </Reveal>

          {/* Visit us */}
          <Reveal delay={100} className="card overflow-hidden">
            <div className="relative h-48 sm:h-56">
              <Image src="/images/photos/campus-student.jpg" alt="A smiling student holding books and a coffee on a university campus" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[30%_30%]" />
            </div>
            <div className="p-8">
              <h3 className="h3">{visit.title}</h3>
              <p className="mt-3 text-[0.97rem]">{visit.text}</p>
              <ul className="mt-5 space-y-3">
                {contact.offices.map((o) => (
                  <li key={o.name} className="flex gap-3 text-[0.93rem]">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden />
                    <span>
                      <strong className="font-display font-semibold text-heading">{o.name}</strong>
                      <span className="block"><ValueOrPlaceholder value={o.address} /></span>
                    </span>
                  </li>
                ))}
              </ul>
              <a href={contact.globalOfficesHref} className="text-link mt-6">
                Global Offices <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Institutions + CTA */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.25fr]">
          <Reveal className="card p-8">
            <h3 className="h3">{institutions.title}</h3>
            {partnerInstitutions.length > 0 && (
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {partnerInstitutions.map((p) => (
                  <li key={p.cricosCode} className="rounded-xl bg-cloud px-4 py-3 text-[0.92rem]">
                    <strong className="font-display font-semibold text-heading">{p.name}</strong>
                    <span className="block text-[0.8rem] text-body/70">CRICOS provider code {p.cricosCode}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="prose-links mt-4 text-[0.97rem]"><RichText text={institutions.text} /></p>
          </Reveal>
          <Reveal delay={100} className="relative flex flex-col justify-center overflow-hidden rounded-[2rem] bg-amber p-8 sm:p-10">
            <span className="pointer-events-none absolute -right-6 bottom-0 top-0 hidden w-40 -skew-x-[20deg] bg-ink/[0.07] sm:block" aria-hidden />
            <p className="relative max-w-md font-display text-[1.15rem] font-semibold leading-snug text-ink">{cta.note}</p>
            <a href={bookingHref} className="btn-ink relative mt-6 self-start">
              {cta.label} <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
