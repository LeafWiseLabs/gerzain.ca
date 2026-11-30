import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { SiteFooter } from "@/components/site-footer";
import { CASES, findCase, readCaseMarkdown } from "@/lib/content";
import { COPY } from "@/lib/copy";
import {
  ENABLED_LOCALES,
  absoluteUrl,
  isLocale,
  languageAlternates,
  localePath,
} from "@/lib/site";

export function generateStaticParams() {
  return ENABLED_LOCALES.flatMap((lang) =>
    CASES[lang].map((c) => ({ lang, slug: c.slug })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/cases/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const c = findCase(lang, slug);
  if (!c) notFound();
  const path = `cases/${slug}`;
  return {
    title: c.title,
    description: c.line,
    alternates: {
      canonical: absoluteUrl(localePath(lang, path)),
      languages: languageAlternates(path),
    },
  };
}

export default async function CasePage({
  params,
}: PageProps<"/[lang]/cases/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const c = findCase(lang, slug);
  if (!c) notFound();
  const copy = COPY[lang];
  const markdown = await readCaseMarkdown(lang, slug);
  // The other published cases, so a reader never dead-ends on a case page.
  const others = CASES[lang].filter((o) => o.slug !== slug);

  return (
    <>
      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-6 pt-8 pb-16 sm:px-10">
        <p>
          <Link href={localePath(lang)} className="link text-[13.5px]">
            {copy.backHome}
          </Link>
        </p>
        <article className="prose prose-invert mt-8 max-w-none prose-headings:font-medium prose-headings:tracking-[-0.03em] prose-h1:text-[36px] prose-h1:leading-[1.12] sm:prose-h1:text-[44px] prose-a:text-accent prose-table:text-sm prose-th:text-muted prose-hr:border-line-soft">
          <Markdown remarkPlugins={[remarkGfm]}>{markdown}</Markdown>
        </article>
        {others.length > 0 ? (
          <nav aria-labelledby="other-cases-h" className="mt-14 border-t border-line-soft pt-8">
            <h2 id="other-cases-h" className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">
              {copy.otherCases}
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug} className="card p-5">
                  <p className="text-[12px] text-muted">{o.tag}</p>
                  <p className="mt-1 text-[15px] font-medium leading-snug text-foreground">
                    <Link href={localePath(lang, `cases/${o.slug}`)} className="link">
                      {o.title}
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </main>
      <SiteFooter copy={copy} />
    </>
  );
}
