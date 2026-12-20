import { NextResponse } from "next/server";
import { validateEnquiry } from "@/lib/enquiry";

/**
 * Enquiry submission handler.
 *
 * Supports two real delivery backends via environment variables (see .env.example):
 *   1. Resend HTTPS API   : RESEND_API_KEY + ENQUIRY_FROM_EMAIL + ENQUIRY_TO_EMAIL
 *   2. Generic JSON Webhook: ENQUIRY_WEBHOOK_URL (+ optional ENQUIRY_WEBHOOK_SECRET)
 *
 * Never fabricates a successful submission: if neither backend is configured,
 * responds with HTTP 503 (`NOT_CONFIGURED`) so the UI instructs the visitor to
 * use email or phone directly.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot check: silently reject obvious bot submissions without calling providers
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: false, message: "Unable to process submission." }, { status: 400 });
  }

  const result = validateEnquiry(body);
  if (!result.ok || !result.value) {
    return NextResponse.json(
      { ok: false, message: "Please correct the highlighted fields.", errors: result.errors },
      { status: 422 },
    );
  }

  const enquiry = result.value;
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim();
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim();
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();

  if (!((resendKey && fromEmail && toEmail) || webhookUrl)) {
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        message:
          "The website enquiry backend is not yet connected on this environment. Please reach THANOS directly via email or phone below.",
      },
      { status: 503 },
    );
  }

  const submittedAt = new Date().toISOString();

  // Option A: Resend HTTPS API
  if (resendKey && fromEmail && toEmail) {
    const cc = process.env.ENQUIRY_CC_EMAIL?.split(",").map((s) => s.trim()).filter(Boolean);
    const text = [
      `New THANOS Website Enquiry`,
      `--------------------------`,
      `Name:         ${enquiry.name}`,
      `Email:        ${enquiry.email}`,
      `Phone:        ${enquiry.phone || "Not provided"}`,
      `Enquiry Type: ${enquiry.enquiryType}`,
      `Submitted:    ${submittedAt}`,
      ``,
      `Message:`,
      enquiry.message,
    ].join("\n");

    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          ...(cc?.length ? { cc } : {}),
          reply_to: enquiry.email,
          subject: `[THANOS Enquiry] ${enquiry.enquiryType} — ${enquiry.name}`,
          text,
        }),
      });
      if (!r.ok) {
        return NextResponse.json(
          { ok: false, message: "Email delivery service returned an error. Please email sales@thanos.in directly." },
          { status: 502 },
        );
      }
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your enquiry has been sent to the THANOS team.",
      });
    } catch {
      return NextResponse.json(
        { ok: false, message: "Could not reach the email delivery service. Please contact us via email or phone." },
        { status: 502 },
      );
    }
  }

  // Option B: Webhook delivery
  if (webhookUrl) {
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (process.env.ENQUIRY_WEBHOOK_SECRET) {
        headers["X-Webhook-Secret"] = process.env.ENQUIRY_WEBHOOK_SECRET;
      }
      const r = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({ ...enquiry, submittedAt, source: "thanos-website" }),
      });
      if (!r.ok) {
        return NextResponse.json(
          { ok: false, message: "Enquiry webhook rejected the request. Please contact us directly." },
          { status: 502 },
        );
      }
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your enquiry has been received by the THANOS team.",
      });
    } catch {
      return NextResponse.json(
        { ok: false, message: "Could not reach the enquiry endpoint. Please contact us via email or phone." },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({ ok: false, message: "No delivery backend available." }, { status: 503 });
}