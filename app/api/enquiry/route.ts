import { NextResponse } from "next/server";
import { normaliseEnquiry, validateEnquiry } from "@/lib/enquiry";
import { sendEnquiry } from "@/lib/send-enquiry";

export async function POST(request: Request) {
  console.log("[api/enquiry] request received");

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    console.log("[api/enquiry] done: invalid JSON");
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const enquiry = normaliseEnquiry(body);

  // Spam bots fill in the hidden field; answer as if accepted, but send nothing.
  if (enquiry.company) {
    console.log("[api/enquiry] done: honeypot triggered, ignored");
    return NextResponse.json({ ok: true });
  }

  const errors = validateEnquiry(enquiry);
  if (Object.keys(errors).length > 0) {
    console.log("[api/enquiry] done: validation failed");
    return NextResponse.json({ error: "validation", errors }, { status: 422 });
  }

  const result = await sendEnquiry(enquiry);
  if (!result.ok) {
    const status = result.reason === "not_configured" ? 503 : 502;
    console.log(`[api/enquiry] done: ${result.reason}`);
    return NextResponse.json({ error: result.reason }, { status });
  }

  console.log("[api/enquiry] done: enquiry delivered");
  return NextResponse.json({ ok: true });
}
