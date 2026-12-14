import { ArrowRight, Check, MapPin } from "lucide-react";
import { enquiry } from "@/lib/content/enquiry";
import { contact } from "@/lib/site-config";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { EnquiryForm } from "./EnquiryForm";

export function EnquirySection() {
  return (
    <section id="enquiry" aria-labelledby="enquiry-title" className="relative overflow-hidden bg-ink py-24 text-white lg:py-32">
      <div className="bg-dots-light absolute inset-0" aria-hidden />
      <div className="absolute -right-40 top-20 h-[480px] w-[480px] rounded-full bg-amber/10 blur-[120px]" aria-hidden />

      <div className="container-page relative grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="eyebrow text-amber">Your next step</p>
            <h2 id="enquiry-title" className="h2 mt-4 text-white">{enquiry.title}</h2>
            <p className="lead mt-5 text-white/72">{enquiry.intro}</p>
          </Reveal>

          <Reveal className="mt-12">
            <h3 className="font-display text-[1.1rem] font-semibold text-white">{enquiry.stepsTitle}</h3>
            <ol className="mt-5 space-y-4">
              {enquiry.steps.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber font-display text-[0.9rem] font-bold text-ink">{i + 1}</span>
                  <p className="pt-1.5 text-[0.98rem] leading-relaxed text-white/80">{s}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
            <h3 className="font-display text-[1.1rem] font-semibold text-white">{enquiry.readyTitle}</h3>
            <ul className="mt-4 space-y-3">
              {enquiry.ready.map((r) => (
                <li key={r} className="flex gap-3 text-[0.95rem] leading-relaxed text-white/75">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-amber" aria-hidden />
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-10">
            <p className="text-white/75">{enquiry.inPerson}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline-light !py-3">
                <SocialIcon name="WhatsApp" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={contact.globalOfficesHref} className="btn-outline-light !py-3">
                <MapPin className="h-5 w-5" aria-hidden /> Banani & Dhanmondi offices <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:pt-4">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
