"use client";

import { useEffect, useRef, useState } from "react";
import { onThisPage } from "@/lib/content/hero";

/** Sticky "On this page" bar that highlights the section you're reading. */
export function PageNav() {
  const [active, setActive] = useState<string>("");
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = onThisPage
      .map((s) => ({ id: s.id, el: document.getElementById(s.id)?.closest("section") }))
      .filter((s): s is { id: string; el: HTMLElement } => Boolean(s.el));

    // The active section is the last one whose top has passed 40% of the screen height
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const line = window.innerHeight * 0.4;
        let current = "";
        for (const s of sections) if (s.el.getBoundingClientRect().top <= line) current = s.id;
        const last = sections[sections.length - 1];
        if (last && last.el.getBoundingClientRect().bottom < line) current = "";
        setActive(current);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Keep the active pill visible inside the horizontally scrolling list
  useEffect(() => {
    const list = listRef.current;
    const pill = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!list || !pill) return;
    const left = pill.offsetLeft - list.clientWidth / 2 + pill.clientWidth / 2;
    list.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav aria-label="On this page" className="sticky top-[72px] z-30 border-y border-ink/[0.06] bg-white/90 backdrop-blur-xl lg:top-20">
      <div className="container-page flex items-center gap-4">
        <span className="hidden shrink-0 font-display text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-ink/65 xl:block">On this page</span>
        <ul ref={listRef} className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 py-3 sm:mx-0 sm:px-0">
          {onThisPage.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id} data-id={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`block whitespace-nowrap rounded-full px-3.5 py-1.5 font-display text-[0.82rem] font-medium transition duration-300 ${
                    isActive ? "bg-ink text-white" : "text-ink/65 hover:bg-ink/5 hover:text-ink"
                  }`}
                >
                  {s.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
