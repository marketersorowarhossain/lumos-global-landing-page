import { Clock, SearchCheck, ShieldCheck, Signpost, Users, Wallet } from "lucide-react";
import { decide } from "@/lib/content/decide";
import { RichText } from "@/components/ui/RichText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const ICONS = { wallet: Wallet, search: SearchCheck, users: Users, signpost: Signpost, clock: Clock };

export function DecideSection() {
  return (
    <section data-nav="is-australia-right" className="relative bg-white py-24 lg:py-32">
      <div className="container-page">
        <SectionHeader id="is-australia-right" eyebrow="Weigh both sides" title={decide.title} intro={<p>{decide.intro}</p>} />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.25fr] lg:gap-8">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:p-10">
            <div className="bg-dots-light absolute inset-0" aria-hidden />
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-amber/15" aria-hidden />
            <div className="relative">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber text-ink">
                <ShieldCheck className="h-7 w-7" aria-hidden />
              </span>
              <h3 className="h3 mt-7 text-white">{decide.protections.title}</h3>
              <div className="prose-links mt-5 space-y-4 text-[1rem] leading-[1.75] text-white/75 [&_a]:text-amber">
                {decide.protections.paragraphs.map((p) => (
                  <p key={p.slice(0, 20)}><RichText text={p} /></p>
                ))}
              </div>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Key protections">
                {["CRICOS", "ESOS Act 2000", "National Code 2018", "Tuition Protection Service"].map((t) => (
                  <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-[0.8rem] font-medium text-white/85">{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120} className="card p-8 sm:p-10">
            <h3 className="h3">{decide.tradeOffs.title}</h3>
            <ul className="mt-6 divide-y divide-ink/[0.07]">
              {decide.tradeOffs.items.map((t, i) => {
                const Icon = ICONS[t.icon as keyof typeof ICONS];
                return (
                  <li key={t.label} className="group flex gap-5 py-5 first:pt-2 last:pb-0">
                    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cloud text-ink transition-colors duration-300 group-hover:bg-amber">
                      <Icon className="h-5 w-5" aria-hidden />
                      <span className="absolute -right-1.5 -top-1.5 font-display text-[0.65rem] font-bold text-ink/40">0{i + 1}</span>
                    </span>
                    <p className="prose-links text-[1rem] leading-[1.7]">
                      <strong className="font-display font-semibold text-heading">{t.label}</strong> <RichText text={t.text} />
                    </p>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
