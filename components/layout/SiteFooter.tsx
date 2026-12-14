import Image from "next/image";
import { footerColumns, legalLinks, oshcHref, photoCredits, siteUrl, socials, contact } from "@/lib/site-config";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050505] pb-28 pt-20 text-white/70 lg:pb-10">
      <div className="bg-dots-light pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <a href={siteUrl} className="relative block h-16 w-28" aria-label="Lumos Global home">
              <Image src="/images/brand/lumos-logo-light.png" alt="" fill sizes="112px" className="object-contain object-left" />
            </a>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed">
              Lumos Global is a premier educational consultancy dedicated to helping students achieve their dreams of studying abroad.
            </p>
            <ul className="mt-6 flex gap-2" aria-label="Social media">
              {[...socials, { label: "WhatsApp", href: contact.whatsappHref }].map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-amber hover:text-amber">
                    <SocialIcon name={s.label} />
                    <span className="sr-only">{s.label} (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-white">{col.title}</h2>
                <ul className="mt-4 space-y-2.5 text-[0.95rem]">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="transition hover:text-amber">{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="transition hover:text-amber">{l.label}</a>
              </li>
            ))}
          </ul>
          <a href={oshcHref} target="_blank" rel="noopener noreferrer" className="btn-outline-light !py-2.5 text-sm">
            Buy Your OSHC Here
          </a>
        </div>

        <details className="mt-8 text-xs text-white/50">
          <summary className="cursor-pointer select-none hover:text-white/80">Photo credits</summary>
          <ul className="mt-3 space-y-1">
            {photoCredits.map((c) => (
              <li key={c.subject}>
                {c.subject}: photo by {c.author}, <a className="underline hover:text-white" href={c.source} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, {c.license} (cropped).
              </li>
            ))}
            <li>Other photos: Lumos Global.</li>
          </ul>
        </details>
      </div>
    </footer>
  );
}
