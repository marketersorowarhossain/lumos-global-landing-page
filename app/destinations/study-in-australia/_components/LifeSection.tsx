import { BedDouble, Building, Home, LifeBuoy, Users } from "lucide-react";
import { life } from "@/lib/content/life";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const HOUSING_ICONS = [Building, BedDouble, Home, Users];

export function LifeSection() {
  const { work, housing, rights } = life;
  return (
    <section data-nav="life-in-australia" className="bg-white py-24 lg:py-32">
      <div className="container-page">
        <SectionHeader id="life-in-australia" eyebrow="Before you arrive" title={life.title} intro={<p>{life.intro}</p>} />

        <div className="mt-16">
          <Reveal><h3 className="h3">{work.title}</h3></Reveal>
          <ul className="mt-7 grid gap-px overflow-hidden rounded-[2rem] border border-ink/[0.07] bg-ink/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {work.items.map((w, i) => (
              <Reveal as="li" key={w.label} delay={i * 80} className={`flex flex-col p-7 ${i === 0 ? "bg-ink text-white" : "bg-white"}`}>
                <p className={`font-display text-[2.4rem] font-extrabold leading-none tracking-tight ${i === 0 ? "text-amber" : "text-ink"}`}>{w.figure}</p>
                <p className={`mt-1 font-display text-[0.8rem] font-semibold uppercase tracking-wider ${i === 0 ? "text-white/60" : "text-ink/45"}`}>{w.unit}</p>
                <p className={`mt-6 text-[0.95rem] leading-relaxed ${i === 0 ? "text-white/80" : ""}`}>
                  <strong className={`font-display font-semibold ${i === 0 ? "text-white" : "text-heading"}`}>{w.label}</strong> {w.text}
                </p>
              </Reveal>
            ))}
          </ul>
          <p className="mt-5 text-[0.95rem] font-medium text-heading">{work.outro}</p>
        </div>

        <div className="mt-20 grid gap-6 lg:grid-cols-2">
          <Reveal className="card p-8 sm:p-10">
            <h3 className="h3">{housing.title}</h3>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2" aria-hidden>
              {housing.options.map((o, i) => {
                const Icon = HOUSING_ICONS[i];
                return (
                  <li key={o} className="flex items-center gap-3 rounded-2xl bg-amber-50 p-4 sm:flex-col sm:items-start">
                    <Icon className="h-6 w-6 shrink-0 text-ink" strokeWidth={1.6} />
                    <span className="font-display text-[0.88rem] font-semibold leading-snug text-heading">{o}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6">{housing.text}</p>
          </Reveal>

          <Reveal delay={100} className="card p-8 sm:p-10">
            <LifeBuoy className="h-9 w-9 text-ink" strokeWidth={1.5} aria-hidden />
            <h3 className="h3 mt-6">{rights.title}</h3>
            <p className="mt-3">{rights.intro}</p>
            <ul className="mt-6 divide-y divide-ink/[0.07]">
              {rights.items.map((r) => (
                <li key={r.who} className="py-3.5 text-[0.97rem] leading-relaxed first:pt-0 last:pb-0">
                  <strong className="font-display font-semibold text-heading">{r.who}</strong> {r.text}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
