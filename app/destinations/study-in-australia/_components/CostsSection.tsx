import { GraduationCap, Home, Plane, Plus, Repeat } from "lucide-react";
import { costs } from "@/lib/content/costs";
import { RichText } from "@/components/ui/RichText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ValueOrPlaceholder } from "@/components/ui/PlaceholderTag";
import { BudgetCalculator } from "./BudgetCalculator";

const PART_ICONS = { graduation: GraduationCap, home: Home, plane: Plane, repeat: Repeat };

export function CostsSection() {
  const { tuition, living, oneOff, taka } = costs;
  return (
    <section data-nav="costs" className="relative bg-mist py-24 lg:py-32">
      <div className="container-page">
        <SectionHeader id="costs" eyebrow="Plan the full commitment" title={costs.title} intro={<p>{costs.intro}</p>} />

        {/* The four parts of the cost */}
        <ol className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="The four parts of the cost">
          {costs.parts.map((p, i) => {
            const Icon = PART_ICONS[p.icon as keyof typeof PART_ICONS];
            return (
              <Reveal as="li" key={p.label} delay={i * 80} className="relative flex items-center gap-4 rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-amber">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="font-display text-[0.92rem] font-semibold leading-snug text-heading">{p.label}</span>
                {i < costs.parts.length - 1 && (
                  <span className="absolute -right-[1.05rem] top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-amber lg:flex" aria-hidden>
                    <Plus className="h-4 w-4 text-ink" />
                  </span>
                )}
              </Reveal>
            );
          })}
        </ol>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.25fr]">
          <Reveal className="card p-8 sm:p-10">
            <h3 className="h3">{tuition.title}</h3>
            <p className="mt-4">{tuition.intro}</p>
            <ul className="mt-5 space-y-3">
              {tuition.tips.map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 font-display text-[0.75rem] font-bold text-ink">{i + 1}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-cloud px-5 py-4 font-display text-[0.98rem] font-semibold text-heading">{tuition.outro}</p>
          </Reveal>

          <Reveal delay={100} className="card relative overflow-hidden p-8 sm:p-10">
            <h3 className="h3">{living.title}</h3>
            <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-3 border-b border-ink/[0.07] pb-6">
              <p className="font-display text-[2.6rem] font-extrabold leading-none tracking-tight text-ink sm:text-[3.2rem]">
                <span className="mark">AUD 29,710</span>
              </p>
              <p className="pb-1 text-[0.9rem] leading-snug text-body/80">
                a year, minimum living-cost
                <br /> evidence for the student visa
              </p>
            </div>
            <div className="prose-links mt-6 space-y-4 text-[1rem] leading-[1.75]">
              {living.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}><RichText text={p} /></p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* One-off costs */}
        <Reveal className="mt-20">
          <h3 className="h3 max-w-3xl">{oneOff.title}</h3>
          <div className="card mt-6 hidden overflow-hidden md:block">
            <table className="w-full text-left">
              <caption className="sr-only">One-off costs before you leave</caption>
              <thead className="bg-ink font-display text-[0.85rem] text-white">
                <tr>
                  <th scope="col" className="w-[24%] px-6 py-4 font-semibold">Cost</th>
                  <th scope="col" className="px-6 py-4 font-semibold">What to know</th>
                  <th scope="col" className="w-[22%] px-6 py-4 font-semibold text-amber">Amount</th>
                </tr>
              </thead>
              <tbody>
                {oneOff.rows.map((r) => (
                  <tr key={r.cost} className="border-t border-ink/[0.07] align-top transition-colors hover:bg-amber-50/60">
                    <th scope="row" className="px-6 py-5 font-display text-[0.98rem] font-semibold text-heading">{r.cost}</th>
                    <td className="px-6 py-5 text-[0.95rem] leading-relaxed">{r.what}</td>
                    <td className="px-6 py-5 font-display font-semibold text-ink"><ValueOrPlaceholder value={r.amount} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-6 space-y-3 md:hidden">
            {oneOff.rows.map((r) => (
              <li key={r.cost} className="card p-5">
                <p className="font-display font-semibold text-heading">{r.cost}</p>
                <p className="mt-1 font-display text-[0.95rem] font-semibold text-ink"><ValueOrPlaceholder value={r.amount} /></p>
                <p className="mt-2 text-[0.92rem] leading-relaxed">{r.what}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Taka budget calculator */}
        <Reveal className="relative mt-20 overflow-hidden rounded-[2.25rem] bg-ink p-6 text-white sm:p-10 lg:p-14">
          <div className="bg-dots-light absolute inset-0" aria-hidden />
          <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.5fr] lg:gap-14">
            <div>
              <p className="eyebrow text-amber">Interactive</p>
              <h3 className="h3 mt-4 text-white sm:text-[1.6rem]">{taka.title}</h3>
              <p className="mt-4 text-white/70">{taka.intro}</p>
              <p className="mt-4 text-white/70">{taka.outro}</p>
            </div>
            <BudgetCalculator />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
