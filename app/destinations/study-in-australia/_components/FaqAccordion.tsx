"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Plus } from "lucide-react";
import { RichText } from "@/components/ui/RichText";

type Item = { id: string; q: string; a: string };

/**
 * Accordion with smooth open/close. Answers stay in the page (for search engines) and open automatically
 * when someone follows a link such as #faq-agent-legitimate. Up/Down/Home/End move between questions.
 */
export function FaqAccordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set([items[0]?.id]));
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1);
      if (items.some((i) => i.id === id)) setOpen((prev) => new Set(prev).add(id));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [items]);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const onKey = (e: KeyboardEvent, i: number) => {
    const map: Record<string, number> = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    buttons.current[(map[e.key] + items.length) % items.length]?.focus();
  };

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open.has(item.id);
        return (
          <div
            key={item.id}
            id={item.id}
            className={`rounded-3xl border transition-colors duration-300 ${isOpen ? "border-ink/10 bg-white shadow-[0_16px_50px_-28px_rgba(15,23,42,0.35)]" : "border-ink/[0.07] bg-white/60 hover:bg-white"}`}
          >
            <h3 className="font-display text-[1.02rem] font-semibold sm:text-[1.1rem]">
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                type="button"
                id={`${item.id}-q`}
                aria-expanded={isOpen}
                aria-controls={`${item.id}-a`}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => onKey(e, i)}
                className="flex w-full items-center justify-between gap-6 rounded-3xl px-6 py-5 text-left text-heading sm:px-7 sm:py-6"
              >
                {item.q}
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition duration-300 ${isOpen ? "rotate-45 bg-amber text-ink" : "bg-cloud text-ink"}`} aria-hidden>
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={`${item.id}-a`}
              role="region"
              aria-labelledby={`${item.id}-q`}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="prose-links px-6 pb-6 text-[1rem] leading-[1.75] sm:px-7 sm:pb-7">
                  <RichText text={item.a} />
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
