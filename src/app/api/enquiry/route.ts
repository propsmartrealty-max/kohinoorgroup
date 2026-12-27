import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getCloudflareContext } from "@opennextjs/cloudflare";

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 8;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function sanitize(value: unknown, maxLen = 160): string {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim().slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local";

    const now = Date.now();
    const record = ipHits.get(ip);
    if (record && now < record.resetAt) {
      if (record.count >= MAX_REQUESTS_PER_WINDOW) {
        return NextResponse.json(
          { error: "Too many requests. Please try again in a minute." },
          { status: 429 }
        );
      }
      record.count += 1;
    } else {
      ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Honeypot anti-bot trap: if filled by a spam bot, silently succeed without processing
    if (typeof body.companyWebsite === "string" && body.companyWebsite.trim() !== "") {
      return NextResponse.json({ ok: true, referenceId: "KGP-VERIFIED" });
    }

    // Canonical Cloudflare Turnstile server-side verification (fail-closed when configured)
    const turnstileSecret = process.env.TURNSTILE_SECRET;
    if (turnstileSecret) {
      const token = body.turnstileToken ?? body["cf-turnstile-response"];
      const expectedAction = "enquiry";
      const expectedHostnames = new Set(
        (process.env.TURNSTILE_HOSTNAMES ?? "kohinoor.group,www.kohinoor.group")
          .split(",")
          .map((h) => h.trim())
          .filter(Boolean)
      );

      if (typeof token !== "string" || token.length === 0 || token.length > 2048 || expectedHostnames.size === 0) {
        return NextResponse.json(
          { error: "Please complete the human verification check." },
          { status: 403 }
        );
      }

      let verifyResult: { success?: boolean; action?: string; hostname?: string };
      try {
        const svRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          signal: AbortSignal.timeout(10_000),
          body: new URLSearchParams({
            secret: turnstileSecret,
            response: token,
            remoteip: ip,
          }),
        });
        if (!svRes.ok) throw new Error(`siteverify ${svRes.status}`);
        verifyResult = await svRes.json();
      } catch {
        return NextResponse.json(
          { error: "Security verification failed. Please retry." },
          { status: 403 }
        );
      }

      if (
        !verifyResult.success ||
        verifyResult.action !== expectedAction ||
        !verifyResult.hostname ||
        !expectedHostnames.has(verifyResult.hostname)
      ) {
        return NextResponse.json(
          { error: "Verification check expired or invalid. Please retry." },
          { status: 403 }
        );
      }
    }

    const name = sanitize(body.name, 100);
    const phone = sanitize(body.phone, 24);
    const email = sanitize(body.email, 120);
    const project = sanitize(body.project, 120);
    const visitDate = sanitize(body.visitDate, 32);

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid full name." },
        { status: 400 }
      );
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      return NextResponse.json(
        { error: "Please provide a valid mobile number (including country code for NRIs)." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const referenceId = `KGP-${randomUUID().slice(0, 6).toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    // Structured log captured by Cloudflare Workers Logs (observability.enabled = true)
    console.log(
      JSON.stringify({
        event: "kohinoor_enquiry_received",
        referenceId,
        project,
        visitDate: visitDate || null,
        receivedAt,
      })
    );

    const subject = `New Kohinoor Lead [${referenceId}]: ${project} — ${name}`;
    const textBody = [
      "New Enquiry from https://kohinoor.group",
      `Reference ID: ${referenceId}`,
      `Project: ${project}`,
      `Full Name: ${name}`,
      `Mobile: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Preferred Visit Date: ${visitDate || "Flexible"}`,
      `Received At (UTC): ${receivedAt}`,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #18181B; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
        <div style="background: #18181B; color: #F4F1EA; padding: 18px 24px;">
          <div style="font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #E03E46; font-weight: bold;">Kohinoor Group Pune — Direct Lead</div>
          <h2 style="margin: 6px 0 0; font-size: 20px;">${escapeHtml(project)}</h2>
        </div>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 10px 24px; border-bottom: 1px solid #f1f5f9; color: #64748b; width: 170px;">Reference ID</td><td style="padding: 10px 24px; border-bottom: 1px solid #f1f5f9; font-family: monospace; font-weight: bold;">${escapeHtml(referenceId)}</td></tr>
          <tr><td style="padding: 10px 24px; border-bottom: 1px solid #f1f5f9; color: #64748b;">Full Name</td><td style="padding: 10px 24px; border-bottom: 1px solid #f1f5f9; font-weight: 600;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 10px 24px; border-bottom: 1px solid #f1f5f9; color: #64748b;">Mobile</td><td style="padding: 10px 24px; border-bottom: 1px solid #f1f5f9; font-weight: 600;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 10px 24px; border-bottom: 1px solid #f1f5f9; color: #64748b;">Email</td><td style="padding: 10px 24px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(email || "Not provided")}</td></tr>
          <tr><td style="padding: 10px 24px; border-bottom: 1px solid #f1f5f9; color: #64748b;">Preferred Visit</td><td style="padding: 10px 24px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(visitDate || "Flexible")}</td></tr>
          <tr><td style="padding: 10px 24px; color: #64748b;">Received (UTC)</td><td style="padding: 10px 24px;">${escapeHtml(receivedAt)}</td></tr>
        </table>
      </div>
    `;

    let deliveredViaCloudflareEmail = false;
    let deliveredViaFallback = false;

    // 1. Primary: Native Cloudflare Email Sending binding (SPF + DKIM + DMARC signed on kohinoor.group)
    try {
      const cf = await getCloudflareContext({ async: true });
      const emailBinding = (cf?.env as unknown as { EMAIL?: SendEmail } | undefined)?.EMAIL;
      if (emailBinding) {
        const sendResult = await emailBinding.send({
          from: { email: "concierge@kohinoor.group", name: "Kohinoor Group Pune Concierge" },
          to: "propsmartrealty@gmail.com",
          ...(email ? { replyTo: { email, name } } : {}),
          subject,
          text: textBody,
          html: htmlBody,
          headers: {
            "X-Kohinoor-Reference": referenceId,
          },
        });
        deliveredViaCloudflareEmail = true;
        console.log(
          JSON.stringify({
            event: "kohinoor_enquiry_cf_email_ok",
            referenceId,
            messageId: sendResult?.messageId ?? null,
          })
        );
      }
    } catch (err) {
      console.error(
        JSON.stringify({
          event: "kohinoor_enquiry_cf_email_error",
          referenceId,
          error: err instanceof Error ? err.message : String(err),
        })
      );
    }

    // 2. Secondary fallback / optional webhook: only invoke FormSubmit if Cloudflare Email Sending did not succeed
    const secondaryDeliveries: Promise<boolean>[] = [];

    if (!deliveredViaCloudflareEmail) {
      secondaryDeliveries.push(
        fetch("https://formsubmit.co/ajax/propsmartrealty@gmail.com", {
          method: "POST",
          signal: AbortSignal.timeout(10_000),
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Origin: "https://kohinoor.group",
            Referer: "https://kohinoor.group/",
          },
          body: JSON.stringify({
            _subject: subject,
            _template: "table",
            _captcha: "false",
            ...(email ? { _replyto: email } : {}),
            referenceId,
            name,
            phone,
            email: email || "Not provided",
            project,
            visitDate: visitDate || "Flexible",
            source: "https://kohinoor.group",
            receivedAt,
          }),
        })
          .then(async (res) => {
            const text = await res.text().catch(() => "");
            if (!res.ok) {
              console.error(
                JSON.stringify({
                  event: "kohinoor_enquiry_formsubmit_error",
                  referenceId,
                  status: res.status,
                  body: text.slice(0, 300),
                })
              );
              return false;
            }
            console.log(
              JSON.stringify({
                event: "kohinoor_enquiry_formsubmit_ok",
                referenceId,
                status: res.status,
                body: text.slice(0, 300),
              })
            );
            return true;
          })
          .catch((err) => {
            console.error(
              JSON.stringify({
                event: "kohinoor_enquiry_formsubmit_exception",
                referenceId,
                error: err instanceof Error ? err.message : String(err),
              })
            );
            return false;
          })
      );
    }

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      secondaryDeliveries.push(
        fetch(webhookUrl, {
          method: "POST",
          signal: AbortSignal.timeout(10_000),
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            referenceId,
            name,
            phone,
            email: email || null,
            project,
            visitDate: visitDate || null,
            forwardTo: "propsmartrealty@gmail.com",
            source: "kohinoor.group",
            receivedAt,
          }),
        })
          .then((r) => r.ok)
          .catch(() => false)
      );
    }

    if (secondaryDeliveries.length > 0) {
      const results = await Promise.all(secondaryDeliveries);
      deliveredViaFallback = results.some(Boolean);
    }

    if (!deliveredViaCloudflareEmail && !deliveredViaFallback) {
      console.error(
        JSON.stringify({
          event: "kohinoor_enquiry_all_channels_failed",
          referenceId,
        })
      );
      return NextResponse.json(
        {
          error:
            "Unable to dispatch your enquiry right now. Please call or WhatsApp +91 77440 09295 directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt,
        project,
        visitDate: visitDate || null,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
