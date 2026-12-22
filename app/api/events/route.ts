import { parseEvent } from "@/lib/analytics";

/**
 * Receives anonymous funnel events and stores them in Supabase (table `events`, insert-only).
 * Without SUPABASE_URL and SUPABASE_ANON_KEY the event is accepted and dropped, so local
 * development and previews work without a database.
 * Nothing about the request (IP address, user agent, headers) is stored.
 */
export async function POST(request: Request): Promise<Response> {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  const event = parseEvent(input);
  if (!event) return new Response(null, { status: 400 });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return new Response(null, { status: 204 });

  try {
    await fetch(`${url}/rest/v1/events`, {
      method: "POST",
      headers: {
        apikey: key,
        authorization: `Bearer ${key}`,
        "content-type": "application/json",
        prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: event.name,
        visit_id: event.visitId,
        step: event.step ?? null,
        city: event.city ?? null,
        offer_id: event.offerId ?? null,
        lang: event.lang ?? null,
      }),
    });
  } catch {
    // A measurement failure must not affect the driver.
  }
  return new Response(null, { status: 204 });
}
