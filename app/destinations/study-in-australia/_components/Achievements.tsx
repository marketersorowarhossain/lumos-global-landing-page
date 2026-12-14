import { ArrowRight, Award, BadgeCheck, Building2, Users } from "lucide-react";
import { achievements, siteLink } from "@/lib/site-config";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "./CountUp";
import { AustraliaMap } from "./AustraliaMap";

const ICONS = { users: Users, award: Award, building: Building2, badge: BadgeCheck };

export function Achievements() {
  return (
    <section aria-labelledby="achievements" className="relative bg-mist pb-20 pt-24 sm:pt-28 lg:pb-24">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <Reveal>
            <p className="eyebrow text-ink/70">Why families trust Lumos</p>
            <h2 id="achievements" className="h2 mt-4">Our <span className="mark">Achievements</span></h2>
          </Reveal>

          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {achievements.map((a, i) => {
              const Icon = ICONS[a.icon];
              return (
                <Reveal as="li" key={a.label} delay={i * 90} className="card group p-6 transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-ink transition-colors duration-500 group-hover:bg-amber">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <p className="mt-5 font-display text-[2.4rem] font-extrabold leading-none tracking-tight text-ink">
                    <CountUp value={a.value} suffix={a.suffix} />
                  </p>
                  <p className="mt-2 font-display text-[1rem] font-semibold text-heading">{a.label}</p>
                  <p className="mt-1 text-[0.88rem] leading-snug text-body/80">{a.note}</p>
                </Reveal>
              );
            })}
          </ul>

          <Reveal className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.82rem] text-body/70">Figures supplied by Lumos Global.</p>
            <a href={siteLink("/about-us")} className="text-link">
              Learn more about us <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </Reveal>
        </div>

        <Reveal delay={150} className="relative">
          <div className="absolute inset-6 rounded-full bg-amber/15 blur-3xl" aria-hidden />
          <div className="relative">
            <AustraliaMap />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
