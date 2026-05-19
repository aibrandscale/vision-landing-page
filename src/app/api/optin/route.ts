import { NextRequest, NextResponse } from "next/server";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const RESEND_FROM = process.env.RESEND_FROM || "Vision Studios <noreply@visionstudios.services>";
const NOTIFY_TO = process.env.LEAD_NOTIFY_TO || "agency@visionstudios.services";
const SHEETS_WEBHOOK = process.env.GOOGLE_SHEETS_WEBHOOK;

const ipHits = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const WINDOW_MS = 60_000;

function rateLimit(ip: string) {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || entry.resetAt < now) {
    ipHits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  entry.count += 1;
  return entry.count <= RATE_LIMIT;
}

type Body = {
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
  source?: string;
};

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (!rateLimit(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim().toLowerCase();
  const phone = (body.phone || "").trim();
  const website = (body.website || "").trim();
  const source = (body.source || "unknown").trim();

  if (!name || !email) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  const country = req.headers.get("x-vercel-ip-country") || "";
  const ua = req.headers.get("user-agent") || "";

  const lead = {
    name,
    email,
    phone,
    website,
    source,
    country,
    ip,
    user_agent: ua,
    received_at: new Date().toISOString(),
  };

  const tasks: Promise<unknown>[] = [];

  if (RESEND_API_KEY) {
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: RESEND_FROM,
          to: NOTIFY_TO,
          subject: `Нова кандидатура: ${name}`,
          html: `
            <div style="font-family:Inter,system-ui,sans-serif;background:#0a0518;color:#fff;padding:32px;">
              <h1 style="margin:0 0 16px;font-size:20px;">Нова кандидатура за партньорство</h1>
              <table style="border-collapse:collapse;font-size:14px;">
                <tr><td style="padding:6px 12px 6px 0;color:#adb0b7;">Име</td><td>${escapeHtml(name)}</td></tr>
                <tr><td style="padding:6px 12px 6px 0;color:#adb0b7;">Имейл</td><td>${escapeHtml(email)}</td></tr>
                <tr><td style="padding:6px 12px 6px 0;color:#adb0b7;">Телефон</td><td>${escapeHtml(phone) || "—"}</td></tr>
                <tr><td style="padding:6px 12px 6px 0;color:#adb0b7;">Бранд</td><td>${escapeHtml(website) || "—"}</td></tr>
                <tr><td style="padding:6px 12px 6px 0;color:#adb0b7;">Източник</td><td>${escapeHtml(source)}</td></tr>
                <tr><td style="padding:6px 12px 6px 0;color:#adb0b7;">Държава</td><td>${escapeHtml(country) || "—"}</td></tr>
                <tr><td style="padding:6px 12px 6px 0;color:#adb0b7;">Получено</td><td>${lead.received_at}</td></tr>
              </table>
            </div>
          `,
        }),
      }).catch((e) => console.warn("[resend] error", e))
    );
  }

  if (SHEETS_WEBHOOK) {
    tasks.push(
      fetch(SHEETS_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      }).catch((e) => console.warn("[sheets] error", e))
    );
  }

  await Promise.allSettled(tasks);

  return NextResponse.json({ ok: true });
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
