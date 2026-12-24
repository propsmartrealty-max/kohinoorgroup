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

    // Optional CRM / Email webhook forwarding when ENQUIRY_WEBHOOK_URL is configured
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          name,
          phone,
          email: email || null,
          project,
          visitDate: visitDate || null,
          source: "kohinoor.group",
          receivedAt,
        }),
      }).catch(() => {
        // Non-blocking: still confirm to the visitor if webhook temporarily times out
      });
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
