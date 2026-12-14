"use client";

import { useEffect, useRef, useState } from "react";

type Step = { title: string; text: string };

/** Nine-step vertical timeline; the amber line fills as you scroll through it. */
export function JourneySteps({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const [reached, setReached] = useState(-1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const anchor = window.innerHeight * 0.6;
        const p = Math.min(Math.max((anchor - rect.top) / rect.height, 0), 1);
        setProgress(p);
        const items = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
        setReached(items.filter((i) => i.getBoundingClientRect().top < anchor).length - 1);
      });
    };
    // Only measure while the timeline is on or near the screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.removeEventListener("scroll", onScroll);
        if (!entry.isIntersecting) return;
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={ref} className="relative">
      <span className="absolute bottom-6 left-[1.4rem] top-6 w-[2px] bg-ink/10" aria-hidden />
      <span className="absolute left-[1.4rem] top-6 w-[2px] origin-top bg-amber transition-[height] duration-200" style={{ height: `calc((100% - 3rem) * ${progress})` }} aria-hidden />
      {steps.map((s, i) => {
        const done = i <= reached;
        return (
          <li key={s.title} data-step className="relative flex gap-6 pb-9 last:pb-0">
            <span
              className={`relative z-10 flex h-[2.85rem] w-[2.85rem] shrink-0 items-center justify-center rounded-full border-2 font-display text-[0.95rem] font-bold transition-all duration-500 ${
                done ? "border-amber bg-amber text-ink shadow-[0_0_0_6px_rgba(255,193,7,0.18)]" : "border-ink/15 bg-white text-ink/50"
              }`}
            >
              {i + 1}
            </span>
            <div className={`pt-2 transition-opacity duration-500 ${done ? "opacity-100" : "opacity-70"}`}>
              <p className="text-[1.02rem] leading-[1.7]">
                <strong className="font-display font-semibold text-heading">{s.title}</strong> {s.text}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
