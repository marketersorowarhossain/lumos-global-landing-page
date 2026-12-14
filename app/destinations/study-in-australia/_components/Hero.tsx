import Image from "next/image";
import { ArrowDown, ArrowRight, ChevronRight, Info, MapPin, Users } from "lucide-react";
import { hero } from "@/lib/content/hero";
import { achievements, bookingHref, lastReviewed, siteLink } from "@/lib/site-config";
import { RichText } from "@/components/ui/RichText";
import { ValueOrPlaceholder } from "@/components/ui/PlaceholderTag";

// Same figure as the first Our Achievements card, so the two can never disagree
const studentsGuided = achievements[0];

export function Hero() {
  return (
    <section aria-labelledby="page-title" className="relative isolate z-10 bg-ink pt-[72px] text-white lg:pt-20">
      {/* Decorative background layer */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="bg-dots-light absolute inset-0" />
        <div className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-amber/10 blur-[120px]" />
      </div>

      <div className="container-page grid items-center gap-14 pb-16 pt-10 lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:pb-24 lg:pt-14">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-[0.82rem] text-white/55">
              <li><a href={siteLink("/")} className="hover:text-amber">Home</a></li>
              <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><a href={siteLink("/destinations")} className="hover:text-amber">Destinations</a></li>
              <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="text-white/80">Study in Australia</li>
            </ol>
          </nav>

          <p className="eyebrow mt-8 text-amber">{hero.eyebrow}</p>
          <h1 id="page-title" className="mt-5 text-[2.1rem] font-bold leading-[1.1] text-white sm:text-[2.8rem] lg:text-[3.35rem]">
            {hero.h1Lead} <span className="text-amber">{hero.h1Accent}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[1.02rem] leading-[1.8] text-white/72 sm:text-[1.08rem]">{hero.intro}</p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a href={bookingHref} className="btn-amber group shrink-0 whitespace-nowrap !px-7 !py-4 text-base">
              {hero.primaryCta}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <a href="#application-journey" className="group inline-flex items-center gap-2 font-display text-[0.95rem] font-medium text-white/85 hover:text-amber">
              <span className="underline decoration-white/30 underline-offset-[6px] group-hover:decoration-amber">{hero.secondaryCta}</span>
              <ArrowDown className="h-4 w-4 shrink-0 transition-transform group-hover:translate-y-0.5" aria-hidden />
            </a>
          </div>
          <p className="mt-4 max-w-lg text-[0.9rem] leading-relaxed text-white/55">{hero.primaryCtaNote}</p>
        </div>

        {/* Photo composition: slanted frames echo the brand's angled motif */}
        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <div className="absolute -right-2 top-6 h-[88%] w-[78%] bg-amber [clip-path:polygon(18%_0,100%_0,82%_100%,0_100%)]" aria-hidden />
          <div className="relative aspect-[4/4.4] w-[92%] overflow-hidden [clip-path:polygon(16%_0,100%_0,84%_100%,0_100%)] sm:aspect-[4/4]">
            <Image
              src="/images/photos/hero-sydney-students.jpg"
              alt="Three international students smiling by Sydney Harbour with the Opera House and Harbour Bridge behind them"
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 92vw"
              className="object-cover object-[52%_50%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" aria-hidden />
          </div>

          <div className="animate-float absolute -left-1 bottom-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-2xl sm:left-2 sm:px-5 sm:py-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber"><Users className="h-5 w-5" aria-hidden /></span>
            <span className="leading-tight">
              <span className="block font-display text-xl font-bold">{studentsGuided.value.toLocaleString("en-US")}{studentsGuided.suffix}</span>
              <span className="text-[0.85rem] text-body">Students guided</span>
            </span>
          </div>
          <div className="animate-float absolute right-0 top-0 flex items-center gap-3 rounded-2xl border border-white/15 bg-ink/80 px-4 py-3 shadow-2xl backdrop-blur-md [animation-delay:-3.5s] sm:-right-2 sm:top-2">
            <MapPin className="h-5 w-5 text-amber" aria-hidden />
            <span className="text-[0.85rem] leading-tight text-white/90">
              Offices in <strong className="font-semibold text-white">Banani</strong>
              <br />& <strong className="font-semibold text-white">Dhanmondi</strong>, Dhaka
            </span>
          </div>
        </div>
      </div>

      {/* Review notice */}
      <div className="container-page relative z-20 pb-20">
        <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-[0.9rem] leading-relaxed text-white/70 backdrop-blur-sm sm:flex-row sm:gap-5 sm:p-6">
          <Info className="h-5 w-5 shrink-0 text-amber sm:mt-0.5" aria-hidden />
          <div className="space-y-2 [&_strong]:text-white">
            <p>
              <strong>Last reviewed:</strong> <ValueOrPlaceholder value={lastReviewed} dark />
            </p>
            <p><RichText text={hero.rulesChange} /></p>
          </div>
        </div>
      </div>
    </section>
  );
}
