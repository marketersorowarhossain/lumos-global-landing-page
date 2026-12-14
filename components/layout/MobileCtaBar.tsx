"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { bookingHref, contact } from "@/lib/site-config";
import { SocialIcon } from "@/components/ui/SocialIcon";

/** Mobile-only bar that keeps "Book a Consultation" one tap away; hides over the hero and the form itself. */
export function MobileCtaBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const form = document.getElementById("enquiry");
    let pastHero = false;
    let formVisible = false;
    const update = () => setShow(pastHero && !formVisible);

    const onScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 0.8;
      update();
    };
    const observer = new IntersectionObserver(([e]) => {
      formVisible = e.isIntersecting;
      update();
    });
    if (form) observer.observe(form);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-lg transition-transform duration-500 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-3">
        <a href={bookingHref} tabIndex={show ? 0 : -1} className="btn-amber flex-1 !py-3">
          Book a Consultation <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
        <a
          href={contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white"
        >
          <SocialIcon name="WhatsApp" className="h-5 w-5" />
          <span className="sr-only">Message us on WhatsApp (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
