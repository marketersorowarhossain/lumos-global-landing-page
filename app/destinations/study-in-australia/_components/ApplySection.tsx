import { ArrowRight, CalendarDays } from "lucide-react";
import { apply } from "@/lib/content/apply";
import { bookingHref } from "@/lib/site-config";
import { RichText } from "@/components/ui/RichText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { JourneySteps } from "./JourneySteps";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function ApplySection() {
  const { intakes, journey, cta } = apply;
  return (
    <section data-nav="how-to-apply" className="relative overflow-hidden bg-amber-50 py-24 lg:py-32">
      <div className="bg-dots absolute inset-0 opacity-50" aria-hidden />
      <div className="container-page relative">
        <SectionHeader id="how-to-apply" eyebrow="From shortlist to departure" title={apply.title} intro={<p>{apply.intro}</p>} />

        {/* Intakes with an academic-year bar */}
        <Reveal className="card mt-14 p-8 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
            <div>
              <h3 className="h3">{intakes.title}</h3>
              <div className="mt-4 space-y-4">
                {intakes.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              </div>
            </div>
            <div className="self-center" aria-hidden>
              <div className="flex items-center gap-2 font-display text-[0.8rem] font-semibold text-ink/60">
                <CalendarDays className="h-4 w-4" /> The Australian academic year
              </div>
              <div className="relative mt-3">
                {/* Semester markers: Semester 1 (Feb/Mar), Semester 2 (Jul) */}
                <div className="grid grid-cols-12 gap-1">
                  <div className="col-span-2 col-start-2 -mx-1.5 rounded-md bg-amber px-0.5 sm:mx-0 py-1 text-center font-display text-[0.56rem] leading-tight sm:whitespace-nowrap sm:text-[0.7rem] lg:text-[0.62rem] xl:text-[0.7rem] font-bold text-ink">Semester 1</div>
                  <div className="col-span-2 col-start-7 -mx-1.5 rounded-md bg-ink px-0.5 sm:mx-0 py-1 text-center font-display text-[0.56rem] leading-tight sm:whitespace-nowrap sm:text-[0.7rem] lg:text-[0.62rem] xl:text-[0.7rem] font-bold text-white">Semester 2</div>
                </div>
                <div className="mt-2 grid grid-cols-12 gap-1">
                  {MONTHS.map((m, i) => (
                    <div key={m} className="text-center">
                      <div
                        className={`h-10 rounded-md ${i >= 1 && i <= 10 ? "bg-ink/[0.08]" : "bg-ink/[0.03]"} ${i === 1 || i === 2 ? "ring-2 ring-inset ring-amber" : ""} ${i === 6 ? "ring-2 ring-inset ring-ink" : ""}`}
                      />
                      <span className="mt-2 block text-[0.68rem] font-medium text-ink/55">{m}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-5 text-[0.8rem] text-ink/55">Shaded: the academic year generally runs February/March to November.</p>
            </div>
          </div>
        </Reveal>

        {/* Journey */}
        <div className="mt-20 grid gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-44 lg:self-start">
            <Reveal>
              <h3 id="application-journey" className="h2 !text-[1.8rem] sm:!text-[2.2rem]">{journey.title}</h3>
              <p className="prose-links mt-5"><RichText text={journey.outro} /></p>
            </Reveal>
            <Reveal className="relative mt-10 overflow-hidden rounded-3xl bg-ink p-8 text-white">
              <span className="pointer-events-none absolute -right-8 -top-8 h-32 w-20 -skew-x-[22deg] bg-amber/80" aria-hidden />
              <p className="relative max-w-[85%] text-white/75">{cta.note}</p>
              <a href={bookingHref} className="btn-amber relative mt-6 w-full sm:w-auto">
                {cta.label} <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </Reveal>
          </div>
          <Reveal>
            <JourneySteps steps={journey.steps} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
