"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, ChevronDown, Loader2, PlugZap } from "lucide-react";
import {
  emptyEnquiry,
  englishStatuses,
  intakes,
  offices,
  studyLevels,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryInput,
} from "@/lib/enquiry";
import { consentLabel, contact, privacyNotice } from "@/lib/site-config";
import { enquiry as content } from "@/lib/content/enquiry";
import { ValueOrPlaceholder } from "@/components/ui/PlaceholderTag";

type Status = "idle" | "submitting" | "success" | "not_configured" | "error";

const FIELD_ORDER: (keyof EnquiryInput)[] = ["fullName", "phone", "email", "studyLevel", "intake", "field", "englishStatus", "office", "message", "consent"];

export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryInput>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryInput, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key]) setErrors((e) => ({ ...e, [key]: validateEnquiry(next)[key] }));
  };

  const blur = (key: keyof EnquiryInput) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((e) => ({ ...e, [key]: validateEnquiry(values)[key] }));
  };

  const focusFirstError = (errs: EnquiryErrors) => {
    const first = FIELD_ORDER.find((k) => errs[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validateEnquiry(values);
    setErrors(errs);
    setTouched(Object.fromEntries(FIELD_ORDER.map((k) => [k, true])));
    if (Object.keys(errs).length) {
      focusFirstError(errs);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("success");
        setValues(emptyEnquiry);
        setTouched({});
      } else if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        focusFirstError(data.errors);
      } else if (res.status === 503 && data.error === "not_configured") {
        setStatus("not_configured");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-start rounded-[2rem] bg-white p-8 text-ink sm:p-10" role="status">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber"><CheckCircle2 className="h-7 w-7" aria-hidden /></span>
        <h3 className="h3 mt-6">Thank you, your enquiry has been sent.</h3>
        <p className="mt-3">A Lumos counsellor will contact you to arrange a conversation.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-outline-dark mt-8">Send another enquiry</button>
      </div>
    );
  }

  const describedBy = (key: keyof EnquiryInput) => (errors[key] ? `${key}-error` : undefined);
  const fieldClass = (key: keyof EnquiryInput) =>
    `mt-2 w-full rounded-xl border bg-white px-4 py-3 text-[0.98rem] text-ink placeholder:text-ink/35 transition focus:outline-none focus:ring-4 ${
      errors[key] ? "border-red-600 focus:ring-red-600/15" : "border-ink/15 hover:border-ink/30 focus:border-ink focus:ring-amber/40"
    }`;
  const selectField = (k: "studyLevel" | "intake" | "englishStatus" | "office", label: string, options: string[], optional = false) => (
    <div>
      <FieldLabel htmlFor={k} optional={optional}>{label}</FieldLabel>
      <div className="relative">
      <select
        id={k}
        name={k}
        value={values[k]}
        onChange={(e) => set(k, e.target.value)}
        onBlur={() => blur(k)}
        aria-invalid={Boolean(errors[k])}
        aria-describedby={describedBy(k)}
        required={!optional}
        className={`${fieldClass(k)} appearance-none pr-10 ${values[k] ? "" : "text-ink/45"}`}
      >
        <option value="">Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-ink/60" aria-hidden />
      </div>
      <FieldError id={k} message={errors[k]} />
    </div>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-[2rem] bg-white p-6 text-ink shadow-2xl sm:p-9" aria-labelledby="enquiry-form-title">
      <h3 id="enquiry-form-title" className="font-display text-[1.35rem] font-bold text-heading">Send your enquiry</h3>
      <p className="mt-1 text-[0.9rem] text-body/80">Fields marked <span aria-hidden>*</span><span className="sr-only">with an asterisk</span> are required.</p>

      {Object.values(errors).filter(Boolean).length > 1 && (
        <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[0.9rem] text-red-800">
          Please check the {Object.values(errors).filter(Boolean).length} highlighted fields below.
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <FieldLabel htmlFor="fullName">Full name</FieldLabel>
          <input id="fullName" name="fullName" autoComplete="name" value={values.fullName} onChange={(e) => set("fullName", e.target.value)} onBlur={() => blur("fullName")} aria-invalid={Boolean(errors.fullName)} aria-describedby={describedBy("fullName")} required className={fieldClass("fullName")} />
          <FieldError id="fullName" message={errors.fullName} />
        </div>
        <div>
          <FieldLabel htmlFor="phone">Mobile number</FieldLabel>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="01XXX XXXXXX" value={values.phone} onChange={(e) => set("phone", e.target.value)} onBlur={() => blur("phone")} aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy("phone")} required className={fieldClass("phone")} />
          <FieldError id="phone" message={errors.phone} />
        </div>
        <div>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="name@example.com" value={values.email} onChange={(e) => set("email", e.target.value)} onBlur={() => blur("email")} aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("email")} required className={fieldClass("email")} />
          <FieldError id="email" message={errors.email} />
        </div>
        {selectField("studyLevel", "Study level", studyLevels)}
        {selectField("intake", "Preferred intake", intakes)}
        <div>
          <FieldLabel htmlFor="field" optional>Field of interest</FieldLabel>
          <input id="field" name="field" placeholder="e.g. Business, IT, Nursing" value={values.field} onChange={(e) => set("field", e.target.value)} onBlur={() => blur("field")} aria-invalid={Boolean(errors.field)} aria-describedby={describedBy("field")} className={fieldClass("field")} />
          <FieldError id="field" message={errors.field} />
        </div>
        {selectField("englishStatus", "English test", englishStatuses, true)}
        <div className="sm:col-span-2">
          {selectField("office", "Preferred way to meet", offices, true)}
        </div>
        <div className="sm:col-span-2">
          <FieldLabel htmlFor="message" optional>Anything else we should know?</FieldLabel>
          <textarea id="message" name="message" rows={3} placeholder="Your results, budget or questions" value={values.message} onChange={(e) => set("message", e.target.value)} onBlur={() => blur("message")} aria-invalid={Boolean(errors.message)} aria-describedby={describedBy("message")} className={`${fieldClass("message")} resize-y`} />
          <FieldError id="message" message={errors.message} />
        </div>

        {/* Honeypot: hidden from people, filled by bots */}
        <div className="hidden" aria-hidden>
          <label htmlFor="company">Company</label>
          <input id="company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={(e) => set("company", e.target.value)} />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-[0.9rem] leading-relaxed">
            <input
              type="checkbox"
              name="consent"
              checked={values.consent}
              onChange={(e) => set("consent", e.target.checked)}
              onBlur={() => blur("consent")}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={describedBy("consent")}
              className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-ink/30 accent-ink"
            />
            <span>
              <ValueOrPlaceholder value={consentLabel} /> <span className="text-ink/60" aria-hidden>*</span>
            </span>
          </label>
          <FieldError id="consent" message={errors.consent} />
        </div>
      </div>

      {status === "not_configured" && (
        <div role="alert" className="mt-6 flex gap-3 rounded-2xl border border-amber bg-amber-50 p-4 text-[0.92rem] text-heading">
          <PlugZap className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <p>
            <strong className="font-semibold">Online enquiries aren&apos;t connected yet, so your details were not sent.</strong> Please{" "}
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-amber decoration-2 underline-offset-4">message us on WhatsApp</a> or{" "}
            <a href={contact.globalOfficesHref} className="font-semibold underline decoration-amber decoration-2 underline-offset-4">visit an office</a>.
          </p>
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="mt-6 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-[0.92rem] text-red-800">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <p>Something went wrong and your enquiry was not sent. Please try again, or message us on WhatsApp.</p>
        </div>
      )}

      <button type="submit" disabled={status === "submitting"} className="btn-amber group mt-7 w-full !py-4 text-base disabled:cursor-wait disabled:opacity-70">
        {status === "submitting" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            {content.submitLabel} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
          </>
        )}
      </button>

      <p className="mt-5 text-[0.82rem] leading-relaxed text-body/80">
        How we use your details: <ValueOrPlaceholder value={privacyNotice} />. See our{" "}
        <a href={contact.privacyHref} className="font-semibold text-ink underline decoration-amber decoration-2 underline-offset-4">Privacy Policy</a>.
      </p>
    </form>
  );
}

function FieldLabel({ htmlFor, children, optional = false }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="font-display text-[0.86rem] font-semibold text-heading">
      {children} {optional ? <span className="font-normal text-ink/45">(optional)</span> : <span className="text-ink/60" aria-hidden>*</span>}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-[0.84rem] font-medium text-red-700">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {message}
    </p>
  );
}
