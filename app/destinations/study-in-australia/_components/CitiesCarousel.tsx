"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { cities } from "@/lib/content/cities";
import { RichText } from "@/components/ui/RichText";
import { Reveal } from "@/components/ui/Reveal";

/** "Top Cities" discovery strip: tall photo cards in a swipeable, snap-scrolling row with arrow controls. */
export function CitiesCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [current, setCurrent] = useState(0);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    // Share of the row already scrolled, so the last marker lights up at the end on any screen width
    const max = el.scrollWidth - el.clientWidth;
    setCurrent(max > 0 ? Math.round((el.scrollLeft / max) * (cities.items.length - 1)) : 0);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.clientWidth + 20), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="relative overflow-hidden bg-ink py-24 text-white lg:py-28" aria-labelledby="top-cities">
      <div className="bg-dots-light absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -right-24 top-0 hidden h-full w-[38%] -skew-x-[18deg] bg-white/[0.03] lg:block" aria-hidden />

      <div className="container-page relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-amber">{cities.eyebrow}</p>
            <h3 id="top-cities" className="h2 mt-4 text-white">{cities.title}</h3>
            <p className="lead prose-links mt-5 text-white/70 [&_a]:text-amber">
              <RichText text={cities.intro} />
            </p>
          </Reveal>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition hover:border-amber hover:bg-amber hover:text-ink disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
              <span className="sr-only">Previous cities</span>
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber text-ink transition hover:bg-amber-hover disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
              <span className="sr-only">Next cities</span>
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={track}
        className="no-scrollbar relative mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [--pad:1.25rem] sm:[--pad:2rem]"
        style={{ paddingInline: "max(var(--pad), calc((100% - 1240px) / 2 + var(--pad)))", scrollPaddingInline: "max(var(--pad), calc((100% - 1240px) / 2 + var(--pad)))" }}
        aria-label="Australian student cities"
      >
        {cities.items.map((c, i) => (
          <li
            key={c.slug}
            className="group relative aspect-[3/4.2] w-[78vw] max-w-[330px] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-ink-700 sm:w-[300px]"
          >
            <Image
              src={c.image}
              alt={c.alt}
              fill
              quality={90}
              sizes="(min-width: 640px) 400px, 90vw"
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/0" aria-hidden />
            <span className="absolute left-5 top-5 rounded-full bg-ink/55 px-3 py-1 font-display text-[0.72rem] font-semibold tracking-wide text-white/90 backdrop-blur-md">
              {String(i + 1).padStart(2, "0")} / {String(cities.items.length).padStart(2, "0")}
            </span>

            <div className="absolute inset-x-0 bottom-0 p-6 [text-shadow:0_1px_10px_rgb(10_10_10/0.85),0_0_3px_rgb(10_10_10/0.6)]">
              <p className="flex items-center gap-1.5 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-amber">
                <MapPin className="h-3.5 w-3.5" aria-hidden /> {c.state}
              </p>
              <h4 className="mt-2 font-display text-[1.6rem] font-bold leading-tight text-white">{c.name}</h4>
              <span className="mt-3 block h-[3px] w-10 rounded-full bg-amber transition-all duration-500 group-hover:w-20" aria-hidden />
              <p className="mt-3 text-[0.92rem] leading-relaxed text-white/80">{c.text}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${c.name} highlights`}>
                {c.tags.map((t) => (
                  <li key={t} className="rounded-full border border-white/20 px-2.5 py-0.5 text-[0.72rem] text-white/85">{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>

      <div className="container-page relative mt-6 flex items-center gap-2" aria-hidden>
        {cities.items.map((c, i) => (
          <span key={c.slug} className={`h-1 rounded-full transition-all duration-500 ${i === current ? "w-8 bg-amber" : "w-3 bg-white/25"}`} />
        ))}
      </div>
    </div>
  );
}
