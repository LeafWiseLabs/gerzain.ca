// Single source of truth for site-wide constants.
// No dates, no years of experience, no employers (ADR-001, decisions D4 and D17).

export const SITE_URL = "https://gerzain.ca";

export const PERSON = {
  name: "Gerzain Oledo Nakamura",
  jobTitle: "AI Solutions Architect for Health & Learning",
  city: "Toronto",
  region: "Ontario",
  country: "CA",
  linkedin: "https://www.linkedin.com/in/gerzain",
  // GitHub profile; it enters the JSON-LD sameAs list.
  github: "https://github.com/LeafWiseLabs" as string | null,
  // Neither the booking link nor the email appears in the JSON-LD.
  // Google Calendar appointment page (20 minutes, Google Meet).
  booking: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1aekJKtT99nxQfE4blwy7ZoRdt87WIPHxtjc6lsbviUnBrfqI69coNzT_L3_wJ1TCXA15iBUwG" as string | null,
  // Alias on the site's own domain, forwarded through Cloudflare Email Routing.
  email: "hello@gerzain.ca" as string | null,
} as const;

// Public repository of this site, linked from the footer and the quick answers.
export const REPO_URL = "https://github.com/LeafWiseLabs/gerzain.ca";
export const REPO_LABEL = "github.com/LeafWiseLabs/gerzain.ca";

export const LOCALES = ["en", "es", "fr"] as const;
export type Locale = (typeof LOCALES)[number];

// Languages are built one at a time, English first (D15). A locale is listed
// here only when all of its content has been approved; nothing is translated.
export const ENABLED_LOCALES: readonly Locale[] = ["en"];
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function localePath(locale: Locale, path = ""): string {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${locale}/${trimmed}/` : `/${locale}/`;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

// hreflang map for a given path, only for enabled locales, plus x-default → English.
export function languageAlternates(path = ""): Record<string, string> {
  const entries = ENABLED_LOCALES.map((locale) => [
    locale,
    absoluteUrl(localePath(locale, path)),
  ]);
  entries.push(["x-default", absoluteUrl(localePath(DEFAULT_LOCALE, path))]);
  return Object.fromEntries(entries);
}
