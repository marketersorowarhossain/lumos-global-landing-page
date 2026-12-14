"use client";

import { useRef, useState, type KeyboardEvent } from "react";

type Tab = { id: string; label: string; text: string };

/** Accessible tabs (arrow keys, Home/End) for the academic entry routes. All panels stay in the page for search engines. */
export function AcademicTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = active;
    if (e.key in keys) next = (active + keys[e.key] + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[300px_1fr] lg:gap-6">
      <div role="tablist" aria-label="Academic entry routes" aria-orientation="vertical" className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible" onKeyDown={onKey}>
        {tabs.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex shrink-0 items-center gap-3 rounded-2xl px-5 py-4 text-left font-display text-[0.95rem] font-semibold transition duration-300 ${
                selected ? "bg-ink text-white shadow-lg" : "bg-cloud text-ink/70 hover:bg-amber-100 hover:text-ink"
              }`}
            >
              <span className={`h-2 w-2 rounded-full transition ${selected ? "bg-amber" : "bg-ink/20"}`} aria-hidden />
              {t.label}
            </button>
          );
        })}
      </div>

      {tabs.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          hidden={i !== active}
          tabIndex={0}
          className="relative overflow-hidden rounded-3xl border border-ink/[0.07] bg-white p-8 sm:p-10"
        >
          <span className="pointer-events-none absolute -bottom-8 right-6 font-display text-[8rem] font-extrabold leading-none text-amber/20" aria-hidden>
            0{i + 1}
          </span>
          <p className="relative max-w-2xl text-[1.08rem] leading-[1.8]">
            <strong className="font-display font-semibold text-heading">{t.label}:</strong> {t.text}
          </p>
        </div>
      ))}
    </div>
  );
}
