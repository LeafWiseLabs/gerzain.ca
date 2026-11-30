import { PERSON, SITE_URL } from "@/lib/site";

// JSON-LD Person on every page: name, the same jobTitle as LinkedIn, city only,
// sameAs to public profiles. No email, no phone (ADR-001).
export function PersonJsonLd() {
  const sameAs = [PERSON.linkedin, PERSON.github].filter(
    (url): url is string => Boolean(url),
  );
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSON.name,
    jobTitle: PERSON.jobTitle,
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      addressLocality: PERSON.city,
      addressRegion: PERSON.region,
      addressCountry: PERSON.country,
    },
    sameAs,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
