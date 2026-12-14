import { TriangleAlert } from "lucide-react";
import { graduation } from "@/lib/content/graduation";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function GraduationSection() {
  const { visa485, expectations } = graduation;
  return (
    <section data-nav="after-graduation" className="relative overflow-hidden bg-ink py-24 text-white lg:py-32">
      <div className="bg-dots-light absolute inset-0" aria-hidden />
      <div className="container-page relative">
        <SectionHeader id="after-graduation" eyebrow="Realistic expectations" title={graduation.title} intro={<p>{graduation.intro}</p>} dark />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-7 py-5 sm:px-9">
              <h3 className="font-display text-[1.15rem] font-semibold text-white sm:text-[1.3rem]">{visa485.title}</h3>
              <span className="hidden shrink-0 rounded-full bg-amber px-3 py-1 font-display text-[0.75rem] font-bold text-ink sm:block">Subclass 485</span>
            </div>
            <dl>
              {visa485.rows.map((r) => (
                <div key={r.label} className="grid gap-1 border-b border-white/[0.07] px-7 py-5 last:border-0 sm:grid-cols-[170px_1fr] sm:gap-6 sm:px-9">
                  <dt className="font-display text-[0.85rem] font-semibold uppercase tracking-wider text-amber">{r.label}</dt>
                  <dd className="text-[0.97rem] leading-relaxed text-white/80">{r.text.charAt(0).toUpperCase() + r.text.slice(1)}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120} className="relative flex flex-col justify-center overflow-hidden rounded-[2rem] bg-amber p-8 text-ink sm:p-10">
            <div>
              <TriangleAlert className="h-9 w-9" strokeWidth={1.6} aria-hidden />
              <h3 className="h3 mt-6 text-ink">{expectations.title}</h3>
              <p className="mt-4 text-[1rem] leading-[1.75] text-ink/85">{expectations.text}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
