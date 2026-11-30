"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/site";

// Sends one `pageview` per page load to the beacon service, and nothing else.
// - Nothing is sent when NEXT_PUBLIC_BEACON_URL is unset (no service yet).
// - Nothing is sent when the browser signals Do Not Track or Global Privacy Control;
//   the service checks the same signals again server-side.
// - The body is exactly the three fields the service accepts. No identifiers exist
//   on either side, so there is nothing to consent to and no banner.
// Dot access on purpose: Next.js inlines NEXT_PUBLIC_* only in this form.
const BEACON_URL = process.env.NEXT_PUBLIC_BEACON_URL;

type NavigatorWithGpc = Navigator & { globalPrivacyControl?: boolean };

export function Beacon({ lang }: { lang: Locale }) {
  useEffect(() => {
    if (!BEACON_URL) return;
    const nav = navigator as NavigatorWithGpc;
    if (nav.doNotTrack === "1" || nav.globalPrivacyControl === true) return;
    const body = JSON.stringify({ event: "pageview", lang, path: location.pathname });
    const blob = new Blob([body], { type: "application/json" });
    if (typeof nav.sendBeacon === "function") {
      nav.sendBeacon(BEACON_URL, blob);
    } else {
      void fetch(BEACON_URL, { method: "POST", body: blob, keepalive: true }).catch(() => {});
    }
  }, [lang]);
  return null;
}
