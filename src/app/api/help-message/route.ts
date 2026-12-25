import { NextResponse } from "next/server";
import { z } from "zod";
import { SUPPORT_EMAIL } from "@/content/agency";
import { isSupportEmailReady } from "@/lib/config/runtime";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(1).max(4000),
  website: z.string().max(200).optional().default("")
});

// Best-effort per-instance throttle; the provider also filters abuse.
const hits = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = 5;

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) return true;
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  const { name, email, message, website } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // honeypot: drop silently

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: "limited" }, { status: 429 });
  }

  const subject = "Mesaj depi sit Vwayaj Ayisyen";
  const text = `Non: ${name}\nImèl mwen: ${email}\n\n${message}`;

  try {
    if (isSupportEmailReady()) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.EMAIL_PROVIDER_API_KEY?.trim()}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM?.trim(),
          to: [SUPPORT_EMAIL],
          reply_to: email,
          subject,
          text
        }),
        cache: "no-store"
      });
      if (response.ok) return NextResponse.json({ ok: true, via: "resend" });
    }

    // No Resend key configured: FormSubmit AJAX relays to support@, which
    // Cloudflare Email Routing forwards to the owner's inbox. First use
    // sends an activation email to support@ that the owner must confirm.
    const response = await fetch(`https://formsubmit.co/ajax/${SUPPORT_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://vwayajayisyen.com",
        Referer: "https://vwayajayisyen.com/ht/contact",
        "User-Agent":
          "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: subject,
        _replyto: email,
        _template: "table",
        _captcha: "false"
      }),
      cache: "no-store"
    });
    const data = (await response.json().catch(() => null)) as {
      success?: string | boolean;
      message?: string;
    } | null;
    const success = data?.success === true || data?.success === "true";
    if (response.ok && success) return NextResponse.json({ ok: true, via: "formsubmit" });
    const needsActivation = /activat/i.test(data?.message ?? "");
    return NextResponse.json(
      { ok: false, error: needsActivation ? "activation" : "unavailable" },
      { status: 502 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 502 });
  }
}
