"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { bookingHref, mainNav, siteUrl } from "@/lib/site-config";

/** Sticky header: transparent over the dark hero, solid white once you scroll. */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        solid ? "bg-white/95 shadow-[0_1px_0_rgba(15,23,42,0.08)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="container-page flex h-[72px] items-center justify-between gap-6 lg:h-20">
        <a href={siteUrl} className="relative block h-12 w-20 shrink-0" aria-label="Lumos Global home">
          <Image src="/images/brand/lumos-logo-light.png" alt="" fill sizes="80px" priority className={`object-contain transition-opacity duration-300 ${solid ? "opacity-0" : "opacity-100"}`} />
          <Image src="/images/brand/lumos-logo-dark.png" alt="" fill sizes="80px" priority className={`object-contain transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`} />
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 font-display text-[0.9rem] font-medium transition ${
                    solid ? "text-ink/80 hover:bg-ink/5 hover:text-ink" : "text-white/85 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={bookingHref} className={`hidden sm:inline-flex ${solid ? "btn-ink" : "btn-amber"} !py-2.5 !px-5 whitespace-nowrap text-[0.88rem]`}>
            Book a Consultation <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full xl:hidden ${solid ? "text-ink hover:bg-ink/5" : "text-white hover:bg-white/10"}`}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-ink/5 bg-white lg:h-[calc(100dvh-80px)] xl:hidden"
      >
        <nav aria-label="Mobile" className="container-page py-6">
          <ul className="divide-y divide-ink/5">
            {mainNav.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="flex items-center justify-between py-4 font-display text-lg font-medium text-ink">
                  {item.label}
                  <ArrowRight className="h-4 w-4 text-ink/40" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <a href={bookingHref} onClick={() => setOpen(false)} className="btn-amber mt-8 w-full">
            Book a Consultation <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </nav>
      </div>
    </header>
  );
}
