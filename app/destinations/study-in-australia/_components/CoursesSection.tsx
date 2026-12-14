import { ArrowRight, Building, CheckCircle2, Landmark, Wrench } from "lucide-react";
import { courses } from "@/lib/content/courses";
import { siteLink } from "@/lib/site-config";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CitiesCarousel } from "./CitiesCarousel";

const PROVIDER_ICONS = [Landmark, Wrench, Building];

export function CoursesSection() {
  const { levels, providers, questions } = courses;
  return (
    <section data-nav="choosing-a-course" className="relative">
      <div className="relative overflow-hidden bg-amber-50 py-24 lg:py-32">
        <div className="bg-dots absolute inset-0 opacity-60" aria-hidden />
        <div className="container-page relative">
          <SectionHeader id="choosing-a-course" eyebrow="Find your fit" title={courses.title} intro={<p>{courses.intro}</p>} />

          {/* Study levels as a rising staircase */}
          <div className="mt-16">
            <Reveal className="max-w-3xl">
              <h3 className="h3">{levels.title}</h3>
              <p className="mt-3">{levels.intro}</p>
            </Reveal>
            <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:items-end">
              {levels.items.map((l, i) => {
                const last = i === levels.items.length - 1;
                return (
                  <Reveal
                    as="li"
                    key={l.name}
                    delay={i * 80}
                    style={{ ["--h" as string]: `${200 + i * 34}px` }}
                    className={`group relative flex flex-col rounded-3xl p-6 transition duration-500 hover:-translate-y-1 lg:min-h-[var(--h)] ${
                      last ? "bg-ink text-white" : "card"
                    }`}
                  >
                    <span className={`font-display text-[0.8rem] font-bold ${last ? "text-amber" : "text-ink/40"}`}>Level 0{i + 1}</span>
                    <span className={`mt-3 block h-1 rounded-full bg-amber transition-all duration-500 group-hover:w-full`} style={{ width: `${28 + i * 12}%` }} aria-hidden />
                    <h4 className={`mt-5 font-display text-[1.05rem] font-semibold ${last ? "text-white" : "text-heading"}`}>{l.name}</h4>
                    <p className={`mt-2 text-[0.92rem] leading-relaxed ${last ? "text-white/70" : ""}`}>
                      <span className="sr-only">{l.name}: </span>
                      {l.text.charAt(0).toUpperCase() + l.text.slice(1)}
                    </p>
                  </Reveal>
                );
              })}
            </ol>
          </div>

          {/* Provider types */}
          <div className="mt-24 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <Reveal>
              <h3 className="h3">{providers.title}</h3>
              <p className="mt-4">{providers.paragraph}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Regulators">
                <li className="rounded-full bg-ink px-3 py-1 text-[0.8rem] font-semibold text-white">TEQSA · higher education</li>
                <li className="rounded-full bg-ink px-3 py-1 text-[0.8rem] font-semibold text-white">ASQA · vocational</li>
                <li className="rounded-full bg-amber px-3 py-1 text-[0.8rem] font-semibold text-ink">Course must be on CRICOS</li>
              </ul>
            </Reveal>
            <ul className="grid gap-4 sm:grid-cols-3">
              {providers.types.map((p, i) => {
                const Icon = PROVIDER_ICONS[i];
                return (
                  <Reveal as="li" key={p.name} delay={i * 90} className="card flex flex-col p-6">
                    <Icon className="h-8 w-8 text-ink" strokeWidth={1.5} aria-hidden />
                    <h4 className="mt-5 font-display text-[1.05rem] font-semibold text-heading">{p.name}</h4>
                    <p className="mt-2 text-[0.95rem] leading-relaxed">{p.text}</p>
                  </Reveal>
                );
              })}
            </ul>
          </div>

          {/* Shortlist questions */}
          <Reveal className="card mt-20 grid gap-8 p-8 sm:p-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-14">
            <div>
              <h3 className="h3">{questions.title}</h3>
              <a href={siteLink(courses.link.path)} className="text-link mt-6">
                {courses.link.label} <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {questions.items.map((q) => (
                <li key={q} className="flex gap-3 text-[0.98rem] leading-relaxed">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-ink" aria-hidden />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <CitiesCarousel />
    </section>
  );
}
