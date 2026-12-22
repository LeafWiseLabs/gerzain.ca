import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GamePlayer } from "@/components/game-player";
import { SiteFooter } from "@/components/site-footer";
import { COPY } from "@/lib/copy";
import { APK_HREF, GAME_SRC, PROJECTS, findProject } from "@/lib/projects";
import {
  ENABLED_LOCALES,
  absoluteUrl,
  isLocale,
  languageAlternates,
  localePath,
} from "@/lib/site";

export function generateStaticParams() {
  return ENABLED_LOCALES.flatMap((lang) =>
    (PROJECTS[lang]?.projects ?? []).map((p) => ({ lang, slug: p.slug })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const p = findProject(lang, slug);
  if (!p) notFound();
  const path = `projects/${slug}`;
  return {
    title: p.title,
    description: p.line,
    alternates: {
      canonical: absoluteUrl(localePath(lang, path)),
      languages: languageAlternates(path),
    },
  };
}

const h2 = "section-label";
const body = "text-[15px] leading-[1.65] text-stat";

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const p = findProject(lang, slug);
  if (!p) notFound();
  const copy = COPY[lang];
  const [cover, ...shots] = p.shots;

  return (
    <>
      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-6 pt-8 pb-16 sm:px-10">
        <p>
          <Link href={localePath(lang)} className="link text-[13.5px]">
            {copy.backHome}
          </Link>
        </p>
        <p className="mt-8 text-[12px] uppercase tracking-[0.08em] text-muted">{p.tag}</p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.12] tracking-[-0.04em] sm:text-[44px]">{p.title}</h1>
        <p className="mt-3 max-w-2xl leading-relaxed">{p.line}</p>
        <p className="mt-2 text-sm text-muted">{p.language}</p>

        <Image
          src={cover.src}
          alt={cover.alt}
          width={1280}
          height={720}
          priority
          className="mt-8 w-full rounded-[14px] border border-line-soft"
        />

        <section aria-labelledby="play-h" className="mt-12">
          {/* Touch screens and narrow screens get a note instead of the game:
              it is drawn for a 16:9 screen and played with keys or a remote. */}
          <h2 id="play-h" className={h2}>
            {p.play.heading}
          </h2>
          <div className="mt-5 hidden md:block pointer-coarse:hidden">
            <GamePlayer src={GAME_SRC} copy={p.play} />
          </div>
          <p className={`mt-4 md:hidden pointer-coarse:block ${body}`}>{p.play.phone}</p>
        </section>

        {p.blocks.map((b, i) => (
          <section key={b.heading} aria-labelledby={`block-${i}`} className="mt-12">
            <h2 id={`block-${i}`} className={h2}>
              {b.heading}
            </h2>
            <div className="mt-5 space-y-4">
              {b.paragraphs.map((para) => (
                <p key={para} className={body}>
                  {para}
                </p>
              ))}
            </div>
            {i === 0 ? (
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {shots.map((s) => (
                  <li key={s.src}>
                    <Image
                      src={s.src}
                      alt={s.alt}
                      width={1280}
                      height={720}
                      className="w-full rounded-[10px] border border-line-soft"
                    />
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        <section aria-labelledby="install-h" className="mt-12">
          <h2 id="install-h" className={h2}>
            {p.install.heading}
          </h2>
          <p className={`mt-5 ${body}`}>{p.install.body}</p>
          <p className="mt-5">
            <a href={APK_HREF} download className="btn btn--ghost btn--sm">
              {p.install.link}
            </a>
          </p>
          <p className="mt-4 text-[13.5px] leading-relaxed text-muted">{p.install.limits}</p>
        </section>

        <p className="mt-12 border-l border-line pl-4 text-[13px] leading-relaxed text-muted">{p.credits}</p>
      </main>
      <SiteFooter copy={copy} />
    </>
  );
}
