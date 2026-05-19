import { NextRequest, NextResponse } from "next/server";

const META_CAPI_EVENTS = new Set([
  "PageView",
  "Lead",
  "CompleteRegistration",
  "SubmitApplication",
  "ViewContent",
  "Schedule",
  "Subscribe",
  "Contact",
]);

const PIXEL_ID = process.env.META_PIXEL_ID;
const CAPI_TOKEN = process.env.META_CAPI_TOKEN;
const CAPI_TEST_CODE = process.env.META_CAPI_TEST_CODE;

async function sha256Hex(input: string) {
  const buf = new TextEncoder().encode(input.trim().toLowerCase());
  const hash = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

type TrackBody = {
  event: string;
  props?: Record<string, unknown>;
};

export async function POST(req: NextRequest) {
  let body: TrackBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const { event, props = {} } = body;
  if (!event || typeof event !== "string") {
    return NextResponse.json({ ok: false, error: "missing_event" }, { status: 400 });
  }

  if (!META_CAPI_EVENTS.has(event) || !PIXEL_ID || !CAPI_TOKEN) {
    return NextResponse.json({ ok: true, skipped: true });
  }

  try {
    const url = new URL(req.url);
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "";
    const ua = req.headers.get("user-agent") || "";
    const country = req.headers.get("x-vercel-ip-country") || undefined;
    const region = req.headers.get("x-vercel-ip-country-region") || undefined;
    const city = req.headers.get("x-vercel-ip-city") || undefined;
    const zip = req.headers.get("x-vercel-ip-postal-code") || undefined;

    const email = typeof props.email === "string" ? props.email : undefined;
    const phone = typeof props.phone === "string" ? props.phone.replace(/[^\d+]/g, "") : undefined;
    const name = typeof props.name === "string" ? props.name : undefined;
    const [first, ...rest] = (name || "").split(" ");
    const last = rest.join(" ");

    const user_data: Record<string, string | string[]> = {
      client_ip_address: ip,
      client_user_agent: ua,
    };
    if (email) user_data.em = await sha256Hex(email);
    if (phone) user_data.ph = await sha256Hex(phone);
    if (first) user_data.fn = await sha256Hex(first);
    if (last) user_data.ln = await sha256Hex(last);
    if (country) user_data.country = await sha256Hex(country);
    if (region) user_data.st = await sha256Hex(region);
    if (city) user_data.ct = await sha256Hex(city);
    if (zip) user_data.zp = await sha256Hex(zip);

    const event_id = typeof props.event_id === "string" ? props.event_id : undefined;
    const event_source_url = typeof props.page_url === "string" ? props.page_url : url.origin;

    const payload = {
      data: [
        {
          event_name: event,
          event_time: Math.floor(Date.now() / 1000),
          event_id,
          event_source_url,
          action_source: "website",
          user_data,
          custom_data: {
            currency: typeof props.currency === "string" ? props.currency : "EUR",
            ...(typeof props.value === "number" ? { value: props.value } : {}),
            ...(typeof props.source === "string" ? { source: props.source } : {}),
          },
        },
      ],
      ...(CAPI_TEST_CODE ? { test_event_code: CAPI_TEST_CODE } : {}),
    };

    const res = await fetch(
      `https://graph.facebook.com/v19.0/${PIXEL_ID}/events?access_token=${CAPI_TOKEN}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    if (!res.ok) {
      const err = await res.text();
      console.warn("[capi] non-ok", res.status, err);
    }
  } catch (e) {
    console.warn("[capi] error", e);
  }

  return NextResponse.json({ ok: true });
}
