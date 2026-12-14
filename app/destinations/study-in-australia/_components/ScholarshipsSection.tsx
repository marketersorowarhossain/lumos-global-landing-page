import { ArrowRight, Check, FlaskConical, Info, School, Trophy } from "lucide-react";
import { scholarships } from "@/lib/content/scholarships";
import { siteLink } from "@/lib/site-config";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const OTHER_ICONS = [FlaskConical, School];

export function ScholarshipsSection() {
  const { featured, others } = scholarships;
  return (
    <section data-nav="scholarships" className="bg-white py-24 lg:py-32">
      <div className="container-page">
        <SectionHeader id="scholarships" eyebrow="Funding your plan" title={scholarships.title} intro={<p>{scholarships.intro}</p>} align="center" className="mx-auto" />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.45fr_1fr]">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:p-12">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber/15 blur-3xl" aria-hidden />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber text-ink"><Trophy className="h-6 w-6" aria-hidden /></span>
                <span className="rounded-full border border-amber/40 px-3 py-1 text-[0.75rem] font-semibold uppercase tracking-wider text-amber">Australian Government</span>
              </div>
              <h3 className="mt-7 font-display text-[1.6rem] font-bold leading-tight text-white sm:text-[2rem]">{featured.name}</h3>
              <p className="mt-4 max-w-xl text-white/75">{featured.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="What Australia Awards covers">
                {featured.covers.map((c) => (
                  <li key={c} className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3 py-1.5 text-[0.82rem] text-white/90">
                    <Check className="h-3.5 w-3.5 text-amber" aria-hidden /> {c}
                  </li>
                ))}
              </ul>
              <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
                {featured.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.98rem] text-white/80">
                    <span className="mt-2.5 h-1.5 w-3 shrink-0 -skew-x-[20deg] rounded-sm bg-amber" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="grid gap-6">
            {others.map((o, i) => {
              const Icon = OTHER_ICONS[i];
              return (
                <Reveal key={o.name} delay={100 + i * 80} className="card flex flex-col p-8">
                  <Icon className="h-8 w-8 text-ink" strokeWidth={1.5} aria-hidden />
                  <h3 className="mt-5 font-display text-[1.15rem] font-semibold text-heading">{o.name}</h3>
                  <p className="mt-2">{o.text.charAt(0).toUpperCase() + o.text.slice(1)}</p>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className="mt-6 flex flex-col gap-5 rounded-3xl border border-amber/50 bg-amber-50 p-6 lg:flex-row lg:items-center lg:justify-between sm:p-8">
          <p className="flex gap-3 text-[0.98rem] text-heading">
            <Info className="mt-1 h-5 w-5 shrink-0" aria-hidden />
            {scholarships.note}
          </p>
          <a href={siteLink(scholarships.link.path)} className="btn-ink shrink-0">
            {scholarships.link.label} <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
