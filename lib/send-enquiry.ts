import type { EnquiryInput } from "./enquiry";
import { pagePath } from "./site-config";

export type SendResult = { ok: true } | { ok: false; reason: "not_configured" | "delivery_failed" };

/**
 * Forwards a validated enquiry to the CRM/webhook set in ENQUIRY_WEBHOOK_URL.
 * If no webhook is set, it reports "not_configured" instead of pretending the enquiry was sent.
 */
export async function sendEnquiry(enquiry: EnquiryInput): Promise<SendResult> {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return { ok: false, reason: "not_configured" };

  const { company: _honeypot, ...fields } = enquiry;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...fields,
        source: "Study in Australia landing page",
        page: pagePath,
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[enquiry] webhook responded with status ${res.status}`);
      return { ok: false, reason: "delivery_failed" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[enquiry] webhook request failed:", err);
    return { ok: false, reason: "delivery_failed" };
  }
}
