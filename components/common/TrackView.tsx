"use client";

import { useEffect } from "react";
import { track, type EventName } from "@/lib/analytics";

/** Sends one anonymous view event when a server-rendered page is shown. */
export function TrackView({ name }: { name: EventName }) {
  useEffect(() => {
    track(name);
  }, [name]);
  return null;
}
