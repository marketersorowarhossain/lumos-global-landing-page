import { AlertTriangle, ExternalLink, FileCheck2, HandHeart, HeartPulse, Languages, MessageSquareText, ShieldCheck, Wallet } from "lucide-react";
import { visa } from "@/lib/content/visa";
import { RichText } from "@/components/ui/RichText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const ICONS = { file: FileCheck2, message: MessageSquareText, wallet: Wallet, languages: Languages, heart: HeartPulse, shield: ShieldCheck, hand: HandHeart };

export function VisaSection() {
  const { core, gs, evidence, changes, who } = visa;
  return (
    <section data-nav="student-visa" className="bg-mist py-24 lg:py-32">
      <div className="container-page">
        <SectionHeader id="student-visa" eyebrow="Subclass 500" title={visa.title} />

        <Reveal className="mt-8 flex gap-4 rounded-2xl border-l-4 border-amber bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)] sm:p-7" >
          <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-ink" aria-hidden />
          <p className="text-[1rem] leading-relaxed text-heading">
            <strong className="font-display font-semibold">Important:</strong> {visa.important}
          </p>
        </Reveal>
        <Reveal className="mt-8 max-w-3xl">
          <p className="lead">{visa.intro}</p>
        </Reveal>

        {/* Core requirements grid */}
        <div className="mt-16">
          <Reveal><h3 className="h3">{core.title}</h3></Reveal>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {core.items.map((c, i) => {
              const Icon = ICONS[c.icon as keyof typeof ICONS];
              return (
                <Reveal as="li" key={c.label} delay={(i % 4) * 70} className="card group p-6 transition duration-500 hover:-translate-y-1">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-amber transition-colors duration-300 group-hover:bg-amber group-hover:text-ink">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h4 className="mt-5 font-display text-[1rem] font-semibold text-heading">{c.label}</h4>
                  <p className="mt-1.5 text-[0.93rem] leading-relaxed">{c.text.charAt(0).toUpperCase() + c.text.slice(1)}</p>
                </Reveal>
              );
            })}
            <Reveal as="li" delay={210} className="flex items-center rounded-3xl bg-amber p-6 text-ink">
              <p className="font-display text-[0.98rem] font-semibold leading-snug">{core.outro}</p>
            </Reveal>
          </ul>
        </div>

        {/* Genuine Student requirement */}
        <div className="mt-20 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="card p-8 sm:p-10">
            <h3 className="h3">{gs.title}</h3>
            <p className="mt-4">{gs.intro}</p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2">
              {gs.items.map((g, i) => (
                <li key={g} className="flex gap-3 rounded-2xl bg-cloud p-4 text-[0.95rem] leading-snug">
                  <span className="font-display text-[0.8rem] font-bold text-ink/45">{String(i + 1).padStart(2, "0")}</span>
                  <span>{g}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="grid gap-6">
            <Reveal delay={80} className="rounded-3xl bg-ink p-8 text-white">
              <p className="eyebrow text-amber">Your answers</p>
              <p className="mt-4 text-[0.98rem] leading-[1.75] text-white/80">{gs.outro}</p>
            </Reveal>
            <Reveal delay={140} className="card p-8">
              <h3 className="font-display text-[1.1rem] font-semibold text-heading">{evidence.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed">{evidence.text}</p>
            </Reveal>
          </div>
        </div>

        {/* Rule changes timeline */}
        <div className="mt-20">
          <Reveal><h3 className="h3">{changes.title}</h3></Reveal>
          <ol className="relative mt-8 border-l-2 border-ink/10 pl-8 sm:pl-10">
            {changes.items.map((c, i) => (
              <Reveal as="li" key={`${c.date}-${i}`} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[2.55rem] top-1.5 h-4 w-4 rounded-full border-[3px] border-mist bg-amber sm:-left-[3.05rem]" aria-hidden />
                <div className="grid gap-2 sm:grid-cols-[180px_1fr] sm:gap-6">
                  <p className="font-display text-[0.95rem] font-bold text-ink">
                    {c.date}
                    {c.tag && <span className="mt-1 block text-[0.78rem] font-semibold uppercase tracking-wider text-ink/50">{c.tag}</span>}
                  </p>
                  <div className="prose-links rounded-2xl bg-white p-5 text-[0.97rem] leading-relaxed shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                    <p><RichText text={c.text.charAt(0).toUpperCase() + c.text.slice(1)} /></p>
                    {c.sub && (
                      <ul className="mt-3 space-y-2 border-t border-ink/[0.07] pt-3">
                        {c.sub.map((s) => (
                          <li key={s} className="flex gap-2.5 text-[0.93rem]">
                            <span className="mt-2.5 h-1 w-2.5 shrink-0 -skew-x-[20deg] bg-amber" aria-hidden />
                            {s}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Official sources */}
        <Reveal className="mt-20 grid gap-8 rounded-[2rem] bg-white p-8 shadow-[0_1px_2px_rgba(15,23,42,0.05)] sm:p-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h3 className="h3">{who.title}</h3>
            <p className="mt-4">{who.intro}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {who.sources.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between gap-4 rounded-2xl border border-ink/10 p-5 transition hover:border-ink hover:bg-ink hover:text-white"
                >
                  <span className="text-[0.78rem] font-semibold uppercase tracking-wider text-ink/50 group-hover:text-amber">{s.org}</span>
                  <span className="flex items-center justify-between gap-3 font-display font-semibold">
                    {s.label}
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
