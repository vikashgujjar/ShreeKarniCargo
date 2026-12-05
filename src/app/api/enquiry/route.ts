import { NextResponse } from "next/server";
import { contactRules, quickQuoteRules, quoteRules, validateAll, type FieldRule } from "@/lib/validation";

/**
 * Receives quote + contact enquiries.
 *
 * TODO (before launch): deliver enquiries somewhere real — e.g. send an email
 * with Resend / SMTP, post to a CRM, or store in a database. Until then the
 * enquiry is validated and logged on the server only.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without processing them.
  if (typeof body.company_website === "string" && body.company_website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const kind = body.kind === "contact" ? "contact" : body.kind === "quick" ? "quick" : "quote";
  const rules: Record<string, FieldRule> =
    kind === "contact" ? contactRules : kind === "quick" ? quickQuoteRules : quoteRules;

  const data: Record<string, string> = {};
  for (const key of Object.keys(rules)) {
    const v = body[key];
    data[key] = typeof v === "string" ? v.slice(0, 4000) : "";
  }

  const errors = validateAll(data, rules);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, message: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  console.info(`[enquiry:${kind}]`, { ...data, receivedAt: new Date().toISOString() });

  return NextResponse.json({ ok: true });
}
