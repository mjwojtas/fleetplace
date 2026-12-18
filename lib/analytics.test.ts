import { describe, expect, it } from "vitest";
import { EVENT_NAMES, parseEvent } from "./analytics";

describe("parseEvent (anonymous funnel events)", () => {
  const visitId = "3f2c1a9e-1111-4222-8333-944455556666";

  it("accepts every known event with a valid visit id", () => {
    for (const name of EVENT_NAMES) expect(parseEvent({ name, visitId })).toEqual({ name, visitId });
  });

  it("keeps only whitelisted fields and drops anything else", () => {
    const e = parseEvent({ name: "partner_click", visitId, offerId: "nova-own", city: "warszawa", email: "a@b.pl", ip: "1.2.3.4" });
    expect(e).toEqual({ name: "partner_click", visitId, offerId: "nova-own", city: "warszawa" });
  });

  it("rejects unknown events, bad ids and out-of-range steps", () => {
    expect(parseEvent({ name: "signup", visitId })).toBeNull();
    expect(parseEvent({ name: "intro_view", visitId: "Jan Kowalski" })).toBeNull();
    expect(parseEvent({ name: "question_answered", visitId, step: 9 })).toBeNull();
    expect(parseEvent({ name: "intro_view", visitId, city: "poznan" })).toBeNull();
    expect(parseEvent(null)).toBeNull();
  });
});
