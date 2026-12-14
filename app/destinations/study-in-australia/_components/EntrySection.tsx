import { AlertCircle, FileText, GraduationCap, Landmark, Layers } from "lucide-react";
import { entry } from "@/lib/content/entry";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AcademicTabs } from "./AcademicTabs";
import { EnglishScores } from "./EnglishScores";

export function EntrySection() {
  const { academic, english, elicos, documents } = entry;
  return (
    <section data-nav="entry-requirements" className="bg-white">
      <div className="container-page py-24 lg:py-32">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
          <SectionHeader id="entry-requirements" eyebrow="Two sets of rules" title={entry.title} intro={<p>{entry.intro}</p>} />
          {/* Visual: provider requirements vs visa requirements */}
          <Reveal delay={120} className="relative grid grid-cols-2 gap-3" aria-hidden>
            <div className="rounded-3xl bg-cloud p-6">
              <GraduationCap className="h-7 w-7 text-ink" strokeWidth={1.6} />
              <p className="mt-4 font-display text-[0.95rem] font-semibold text-heading">Your provider</p>
              <p className="mt-1 text-[0.85rem]">Academic & English requirements</p>
            </div>
            <div className="rounded-3xl bg-ink p-6 text-white">
              <Landmark className="h-7 w-7 text-amber" strokeWidth={1.6} />
              <p className="mt-4 font-display text-[0.95rem] font-semibold">Australian Government</p>
              <p className="mt-1 text-[0.85rem] text-white/70">Student visa requirements</p>
            </div>
            <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-amber font-display text-lg font-bold text-ink">≠</span>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal className="max-w-3xl">
            <h3 className="h3">{academic.title}</h3>
            <p className="mt-3">{academic.intro}</p>
          </Reveal>
          <Reveal className="mt-8">
            <AcademicTabs tabs={academic.tabs} />
          </Reveal>
          <p className="mt-6 flex items-start gap-2 text-[0.95rem] text-body/90">
            <AlertCircle className="mt-1 h-4 w-4 shrink-0" aria-hidden /> {academic.outro}
          </p>
        </div>
      </div>

      {/* English scores on a dark panel */}
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[2.25rem] bg-ink px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
          <div className="bg-dots-light absolute inset-0" aria-hidden />
          <div className="relative">
            <h3 id="english-scores" className="h3 max-w-2xl text-white sm:text-[1.6rem]">{english.title}</h3>
            <p className="mt-3 max-w-3xl text-white/70">{english.intro}</p>
            <EnglishScores />
            <p className="mt-6 text-[0.95rem] text-white/70">{english.footnote}</p>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {english.points.map((p) => (
                <li key={p.label} className="rounded-2xl border border-white/10 p-5 text-[0.95rem] leading-relaxed text-white/70">
                  <strong className="block font-display font-semibold text-white">{p.label}</strong>
                  <span className="mt-1 block">{p.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="container-page grid gap-6 py-24 lg:grid-cols-2 lg:py-28">
        <Reveal className="relative overflow-hidden rounded-3xl bg-amber p-8 text-ink sm:p-10">
          <Layers className="h-9 w-9" strokeWidth={1.5} aria-hidden />
          <h3 className="h3 mt-6 text-ink">{elicos.title}</h3>
          <p className="mt-4 text-[1rem] leading-[1.75] text-ink/85">{elicos.text}</p>
          <span className="pointer-events-none absolute -bottom-10 -right-6 h-40 w-24 -skew-x-[22deg] bg-ink/10" aria-hidden />
        </Reveal>
        <Reveal delay={100} className="card p-8 sm:p-10">
          <FileText className="h-9 w-9 text-ink" strokeWidth={1.5} aria-hidden />
          <h3 className="h3 mt-6">{documents.title}</h3>
          <p className="mt-3">{documents.intro}</p>
          <ul className="mt-5 space-y-2.5">
            {documents.items.map((d) => (
              <li key={d} className="flex items-start gap-3 text-[0.98rem]">
                <span className="mt-2.5 h-1.5 w-3 shrink-0 -skew-x-[20deg] rounded-sm bg-amber" aria-hidden />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.95rem]">{documents.outro}</p>
        </Reveal>
      </div>
    </section>
  );
}
