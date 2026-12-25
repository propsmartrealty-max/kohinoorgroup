import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 8;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function sanitize(value: unknown, maxLen = 160): string {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim().slice(0, maxLen);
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

    const body = await request.json();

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

    // Forward every enquiry submission to propsmartrealty@gmail.com via FormSubmit
    const deliveries: Promise<unknown>[] = [
      fetch("https://formsubmit.co/ajax/propsmartrealty@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: "https://kohinoor.group",
          Referer: "https://kohinoor.group/",
        },
        body: JSON.stringify({
          _subject: `New Kohinoor Lead [${referenceId}]: ${project} — ${name}`,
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
          } else {
            console.log(
              JSON.stringify({
                event: "kohinoor_enquiry_formsubmit_ok",
                referenceId,
                status: res.status,
                body: text.slice(0, 300),
              })
            );
          }
        })
        .catch((err) => {
          console.error(
            JSON.stringify({
              event: "kohinoor_enquiry_formsubmit_exception",
              referenceId,
              error: err instanceof Error ? err.message : String(err),
            })
          );
        }),
    ];

    // Optional additional CRM webhook forwarding when ENQUIRY_WEBHOOK_URL is configured
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      deliveries.push(
        fetch(webhookUrl, {
          method: "POST",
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
        }).catch(() => null)
      );
    }

    await Promise.allSettled(deliveries);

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
