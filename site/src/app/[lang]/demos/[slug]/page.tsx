import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConcordanceDemo } from "@/components/demos/concordance-demo";
import { PrivacyThresholdDemo } from "@/components/demos/privacy-threshold-demo";
import { SiteFooter } from "@/components/site-footer";
import { COPY } from "@/lib/copy";
import { DEMOS, findDemo, type DemoSlug } from "@/lib/demos";
import {
  ENABLED_LOCALES,
  absoluteUrl,
  isLocale,
  languageAlternates,
  localePath,
} from "@/lib/site";

export function generateStaticParams() {
  return ENABLED_LOCALES.flatMap((lang) =>
    (DEMOS[lang]?.demos ?? []).map((d) => ({ lang, slug: d.slug })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/demos/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const d = findDemo(lang, slug);
  if (!d) notFound();
  const path = `demos/${slug}`;
  return {
    title: d.title,
    description: d.line,
    alternates: {
      canonical: absoluteUrl(localePath(lang, path)),
      languages: languageAlternates(path),
    },
  };
}

const COMPONENTS: Record<DemoSlug, () => React.JSX.Element> = {
  "privacy-threshold": PrivacyThresholdDemo,
  concordance: ConcordanceDemo,
};

export default async function DemoPage({ params }: PageProps<"/[lang]/demos/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const d = findDemo(lang, slug);
  const demos = DEMOS[lang];
  if (!d || !demos) notFound();
  const copy = COPY[lang];
  const Demo = COMPONENTS[d.slug];

  return (
    <>
      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-6 pt-8 pb-16 sm:px-10">
        <p>
          <Link href={localePath(lang)} className="link text-[13.5px]">
            {copy.backHome}
          </Link>
        </p>
        <h1 className="mt-8 text-[36px] font-medium leading-[1.12] tracking-[-0.04em] sm:text-[44px]">{d.title}</h1>
        <p className="mt-3 max-w-2xl leading-relaxed">{d.line}</p>
        <p className="mt-2 text-sm text-muted">{demos.synthetic}</p>
        <div className="mt-10">
          <Demo />
        </div>
      </main>
      <SiteFooter copy={copy} />
    </>
  );
}
