/**
 * Vision Studios tracker.
 *
 * Event names are external contracts (Meta Pixel + CAPI dedup, GA4, Clarity).
 * NEVER rename. Only add new events.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    clarity?: (...args: unknown[]) => void;
  }
}

export const META_STANDARD = new Set([
  "PageView",
  "Lead",
  "ViewContent",
  "CompleteRegistration",
  "SubmitApplication",
  "Schedule",
  "Subscribe",
  "Contact",
]);

export const META_PIXEL_EVENTS = new Set<string>([
  ...META_STANDARD,
  "Modal_Open",
  "Modal_Submit_Attempt",
  "Modal_Submit_Success",
  "Modal_Submit_Error",
  "Modal_Submit_NetworkError",
  "Modal_Submit_ValidationError",
  "ScrollDepth",
  "TimeOnPage",
  "OutboundLink",
  "DeadClick",
  "RageClick",
  "Click",
  "SessionStart",
]);

export const META_CAPI_EVENTS = new Set<string>([
  "PageView",
  "Lead",
  "CompleteRegistration",
  "SubmitApplication",
  "ViewContent",
  "Schedule",
  "Subscribe",
  "Contact",
]);

export type TrackProps = Record<string, unknown>;

let pageStartTime: number | null = null;
let identified: TrackProps = {};
let sessionId: string | null = null;

function getSessionId() {
  if (typeof window === "undefined") return null;
  if (sessionId) return sessionId;
  try {
    const k = "vs_session_id";
    const existing = sessionStorage.getItem(k);
    if (existing) {
      sessionId = existing;
      return sessionId;
    }
    sessionId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(k, sessionId);
    return sessionId;
  } catch {
    return null;
  }
}

function newEventId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function identify(props: TrackProps) {
  identified = { ...identified, ...props };
  try {
    localStorage.setItem("vs_lead", JSON.stringify(identified));
  } catch {
    /* noop */
  }
}

export function getIdentified(): TrackProps {
  if (Object.keys(identified).length) return identified;
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem("vs_lead");
    if (raw) {
      identified = JSON.parse(raw);
    }
  } catch {
    /* noop */
  }
  return identified;
}

export function track(event: string, props: TrackProps = {}) {
  if (typeof window === "undefined") return;

  const event_id = newEventId();
  const payload: TrackProps = {
    ...getIdentified(),
    ...props,
    event_id,
    session_id: getSessionId(),
    page_url: window.location.href,
    referrer: document.referrer || undefined,
    timestamp: Date.now(),
  };

  if (META_PIXEL_EVENTS.has(event) && typeof window.fbq === "function") {
    if (META_STANDARD.has(event)) {
      window.fbq("track", event, payload, { eventID: event_id });
    } else {
      window.fbq("trackCustom", event, payload, { eventID: event_id });
    }
  }

  if (typeof window.clarity === "function") {
    try {
      window.clarity("event", event);
      Object.entries(props).forEach(([k, v]) => {
        if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
          window.clarity?.("set", k, String(v));
        }
      });
    } catch {
      /* noop */
    }
  }

  try {
    const blob = JSON.stringify({ event, props: payload });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(
        "/api/track",
        new Blob([blob], { type: "application/json" })
      );
    } else {
      void fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: blob,
        keepalive: true,
      });
    }
  } catch {
    /* noop */
  }
}

export function initSession() {
  if (typeof window === "undefined") return;
  if (pageStartTime !== null) return;
  pageStartTime = Date.now();

  track("SessionStart", {});
  track("PageView", {});

  let lastDepth = 0;
  const onScroll = () => {
    const h = document.documentElement;
    const depth = Math.round(((h.scrollTop + window.innerHeight) / h.scrollHeight) * 100);
    if (depth >= 25 && lastDepth < 25) { lastDepth = 25; track("ScrollDepth", { depth: 25 }); }
    if (depth >= 50 && lastDepth < 50) { lastDepth = 50; track("ScrollDepth", { depth: 50 }); }
    if (depth >= 75 && lastDepth < 75) { lastDepth = 75; track("ScrollDepth", { depth: 75 }); }
    if (depth >= 95 && lastDepth < 95) { lastDepth = 95; track("ScrollDepth", { depth: 95 }); }
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  const onLeave = () => {
    if (pageStartTime === null) return;
    const seconds = Math.round((Date.now() - pageStartTime) / 1000);
    track("TimeOnPage", { seconds });
    track("PageLeave", {});
  };
  window.addEventListener("pagehide", onLeave);
}
