import type { MetadataRoute } from "next";
import { CASES } from "@/lib/content";
import { DEMOS } from "@/lib/demos";
import { ENABLED_LOCALES, absoluteUrl, languageAlternates, localePath } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = ENABLED_LOCALES.map((lang) => ({
    url: absoluteUrl(localePath(lang)),
    alternates: { languages: languageAlternates() },
  }));
  const cases = ENABLED_LOCALES.flatMap((lang) =>
    CASES[lang].map((c) => ({
      url: absoluteUrl(localePath(lang, `cases/${c.slug}`)),
      alternates: { languages: languageAlternates(`cases/${c.slug}`) },
    })),
  );
  const demos = ENABLED_LOCALES.flatMap((lang) =>
    (DEMOS[lang]?.demos ?? []).map((d) => ({
      url: absoluteUrl(localePath(lang, `demos/${d.slug}`)),
      alternates: { languages: languageAlternates(`demos/${d.slug}`) },
    })),
  );
  return [...home, ...cases, ...demos];
}
