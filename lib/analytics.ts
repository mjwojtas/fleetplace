/**
 * Anonymous funnel measurement (SPEC.md, "Metryki").
 *
 * Privacy rules (CLAUDE.md rule 4):
 * - no cookies, no localStorage, no IP address or user agent stored;
 * - a random visit id lives only in memory for one page load, so a funnel can be counted per visit
 *   but a visit can never be linked to a person or to another visit;
 * - only whitelisted event names and properties are accepted.
 */

export const EVENT_NAMES = [
  "intro_view",
  "interview_start",
  "question_answered",
  "summary_view",
  "results_view",
  "partner_click",
  "start_guide_view",
] as const;

export type EventName = (typeof EVENT_NAMES)[number];

export interface AnalyticsEvent {
  name: EventName;
  /** Random id for one page load, never stored on the device. */
  visitId: string;
  /** Question number 1–5 for question_answered. */
  step?: number;
  city?: "warszawa" | "krakow" | "trojmiasto";
  /** Offer id for partner_click. */
  offerId?: string;
  /** Interface language. */
  lang?: "pl" | "uk" | "en";
}

const CITIES = new Set(["warszawa", "krakow", "trojmiasto"]);
const LANGS = new Set(["pl", "uk", "en"]);
const ID_PATTERN = /^[a-z0-9-]{1,80}$/;

/** Validates untrusted input. Returns a clean event with only allowed fields, or null. */
export function parseEvent(input: unknown): AnalyticsEvent | null {
  if (typeof input !== "object" || input === null) return null;
  const o = input as Record<string, unknown>;
  if (typeof o.name !== "string" || !(EVENT_NAMES as readonly string[]).includes(o.name)) return null;
  if (typeof o.visitId !== "string" || !ID_PATTERN.test(o.visitId)) return null;
  const event: AnalyticsEvent = { name: o.name as EventName, visitId: o.visitId };
  if (o.step !== undefined) {
    if (typeof o.step !== "number" || !Number.isInteger(o.step) || o.step < 1 || o.step > 5) return null;
    event.step = o.step;
  }
  if (o.city !== undefined) {
    if (typeof o.city !== "string" || !CITIES.has(o.city)) return null;
    event.city = o.city as AnalyticsEvent["city"];
  }
  if (o.offerId !== undefined) {
    if (typeof o.offerId !== "string" || !ID_PATTERN.test(o.offerId)) return null;
    event.offerId = o.offerId;
  }
  if (o.lang !== undefined) {
    if (typeof o.lang !== "string" || !LANGS.has(o.lang)) return null;
    event.lang = o.lang as AnalyticsEvent["lang"];
  }
  return event;
}

let visitId: string | null = null;

function currentVisitId(): string {
  if (!visitId) {
    visitId =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
  return visitId;
}

/** Sends one anonymous event. Never throws and never blocks the interface. */
export function track(name: EventName, props: Omit<AnalyticsEvent, "name" | "visitId"> = {}): void {
  if (typeof window === "undefined") return;
  try {
    const body = JSON.stringify({ name, visitId: currentVisitId(), ...props });
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/events", new Blob([body], { type: "application/json" }));
    } else {
      void fetch("/api/events", { method: "POST", body, headers: { "content-type": "application/json" }, keepalive: true });
    }
  } catch {
    // Measurement must never break the driver path.
  }
}
