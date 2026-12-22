import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CredentialIcon } from "@/components/credential-icon";
import { Hero } from "@/components/hero";
import { SiteFooter } from "@/components/site-footer";
import { CASES, UPCOMING } from "@/lib/content";
import { COPY } from "@/lib/copy";
import { DEMOS } from "@/lib/demos";
import { PROJECTS } from "@/lib/projects";
import { HOME } from "@/lib/home";
import { PERSON, isLocale, localePath } from "@/lib/site";

const section = "scroll-mt-24 py-14 sm:py-20";
const h2 = "section-label";
const h3 = "text-[17px] font-medium tracking-[-0.02em] leading-snug";
const body = "text-[14.5px] leading-[1.6] text-stat";
const tag = "text-[12px] uppercase tracking-[0.08em] text-muted";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = COPY[lang];
  const cases = CASES[lang];
  const upcoming = UPCOMING[lang];
  const home = HOME[lang];
  const demos = DEMOS[lang];
  const projects = PROJECTS[lang];

  return (
    <>
      <main className="relative z-10 flex-1">
        <Hero lang={lang} copy={copy} />

        <div className="mx-auto w-full max-w-5xl px-6 sm:px-10">
          <section id="start-here" aria-labelledby="start-here-h" className={section}>
            <h2 id="start-here-h" className={h2}>
              {copy.casesHeading}
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cases.map((c) => (
                <li key={c.slug} className="card flex flex-col p-6">
                  <p className={tag}>{c.tag}</p>
                  <p className="mt-4 text-[40px] font-medium leading-none tracking-[-0.04em]">
                    <span className="font-serif italic text-accent">{c.figure}</span>
                  </p>
                  <p className="mt-2 text-[13px] text-muted">{c.figureLabel}</p>
                  <h3 className={`mt-5 ${h3}`}>
                    <Link href={localePath(lang, `cases/${c.slug}`)} className="hover:text-accent">
                      {c.title}
                    </Link>
                  </h3>
                  <p className={`mt-2 flex-1 ${body}`}>{c.line}</p>
                  <p className="mt-5">
                    <Link href={localePath(lang, `cases/${c.slug}`)} className="btn btn--ghost btn--sm">
                      {copy.readCase}
                    </Link>
                  </p>
                </li>
              ))}
              {upcoming.map((u) => (
                <li key={u.title} className="card flex flex-col border-dashed p-6">
                  <p className={tag}>{u.tag}</p>
                  <p className="mt-4">
                    <span className="rounded-full border border-line-soft px-2.5 py-1 text-[12px] text-muted">
                      {copy.inPreparation}
                    </span>
                  </p>
                  <h3 className={`mt-5 ${h3}`}>{u.title}</h3>
                  <p className={`mt-2 ${body}`}>{u.line}</p>
                </li>
              ))}
            </ul>
          </section>

          {demos ? (
            <section id="try-it" aria-labelledby="try-it-h" className={section}>
              <h2 id="try-it-h" className={h2}>
                {demos.heading}
              </h2>
              <p className="mt-3 max-w-xl text-[14.5px] text-muted">{demos.lead}</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {demos.demos.map((d) => (
                  <li key={d.slug} className="card p-6">
                    <h3 className={h3}>
                      <Link href={localePath(lang, `demos/${d.slug}`)} className="hover:text-accent">
                        {d.title}
                      </Link>
                    </h3>
                    <p className={`mt-2 ${body}`}>{d.line}</p>
                    <p className="mt-5">
                      <Link href={localePath(lang, `demos/${d.slug}`)} className="btn btn--ghost btn--sm">
                        {demos.open}
                      </Link>
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {home ? (
            <>
              <section id="how-i-work" aria-labelledby="how-i-work-h" className={section}>
                <h2 id="how-i-work-h" className={h2}>
                  {home.principlesHeading}
                </h2>
                <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {home.principles.map((p, i) => (
                    <li key={p.title} className="card flex flex-col p-6">
                      <span className="font-serif text-[28px] italic leading-none text-muted">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className={`mt-4 ${h3}`}>{p.title}</h3>
                      <p className={`mt-2 flex-1 ${body}`}>{p.body}</p>
                      {p.caseSlug ? (
                        <p className="mt-4 text-[13.5px]">
                          <Link href={localePath(lang, `cases/${p.caseSlug}`)} className="link">
                            {copy.readCase}
                          </Link>
                        </p>
                      ) : p.demoSlug && demos ? (
                        <p className="mt-4 text-[13.5px]">
                          <Link href={localePath(lang, `demos/${p.demoSlug}`)} className="link">
                            {demos.open}
                          </Link>
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </section>

              <section id="domains" aria-labelledby="domains-h" className={section}>
                <h2 id="domains-h" className={h2}>
                  {home.domainsHeading}
                </h2>
                <p className="mt-3 max-w-xl text-[14.5px] text-muted">{home.domainsLead}</p>
                <div className="mt-6 grid gap-4 lg:grid-cols-3">
                  {home.domains.map((d) => (
                    <div key={d.title} className="card p-6">
                      <h3 className="font-serif text-[30px] italic leading-none tracking-[-0.02em]">{d.title}</h3>
                      <ul className={`mt-5 space-y-4 ${body}`}>
                        {d.items.map((item) => (
                          <li key={item} className="border-l border-line pl-4">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section id="clients" aria-labelledby="clients-h" className={section}>
                <h2 id="clients-h" className={h2}>
                  {home.clientsHeading}
                </h2>
                <p className="mt-3 max-w-xl text-[14.5px] text-muted">{home.clientsLead}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {home.clients.map((c) => (
                    <li key={c} className="pill pill--chip">
                      {c}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="credentials" aria-labelledby="credentials-h" className={section}>
                <h2 id="credentials-h" className={h2}>
                  {home.credentialsHeading}
                </h2>
                <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {home.credentials.map((cr) => (
                    <li key={cr.title} className="card flex gap-4 p-5">
                      {cr.image ? (
                        <Image src={cr.image} alt="" width={56} height={56} className="h-14 w-14 shrink-0" />
                      ) : (
                        <span
                          aria-hidden
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line-soft bg-white/[0.04] text-muted"
                        >
                          {cr.icon ? <CredentialIcon kind={cr.icon} /> : null}
                        </span>
                      )}
                      <div className="min-w-0 text-[13.5px] leading-relaxed">
                        <p className="font-medium text-foreground">
                          {cr.title}
                          {cr.status ? (
                            <span className="ml-2 whitespace-nowrap rounded-full border border-line-soft px-2 py-0.5 text-[11px] font-normal text-muted">
                              {cr.status}
                            </span>
                          ) : null}
                        </p>
                        <p className="text-muted">{cr.issuer}</p>
                        {cr.verifyUrl ? (
                          <p className="mt-1">
                            <a href={cr.verifyUrl} rel="noopener" className="link">
                              {home.verifyLabel}
                            </a>
                            {cr.certificateId ? (
                              <span className="text-muted">
                                {" "}
                                · {home.certificateIdLabel}{" "}
                                <code className="font-mono text-[11.5px] break-all">{cr.certificateId}</code>
                              </span>
                            ) : null}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="about" aria-labelledby="about-h" className={section}>
                <h2 id="about-h" className={h2}>
                  {home.aboutHeading}
                </h2>
                <p className="mt-6 max-w-2xl text-[19px] leading-[1.5] tracking-[-0.02em] sm:text-[22px]">
                  {home.about}
                </p>
              </section>

              {projects ? (
                <section id="off-the-clock" aria-labelledby="off-the-clock-h" className={section}>
                  <h2 id="off-the-clock-h" className={h2}>
                    {projects.heading}
                  </h2>
                  <p className="mt-3 max-w-xl text-[14.5px] text-muted">{projects.lead}</p>
                  <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                    {projects.projects.map((p) => (
                      <li key={p.slug} className="card flex flex-col p-6">
                        <p className={tag}>{p.tag}</p>
                        <h3 className={`mt-4 ${h3}`}>
                          <Link href={localePath(lang, `projects/${p.slug}`)} className="hover:text-accent">
                            {p.title}
                          </Link>
                        </h3>
                        <p className={`mt-2 flex-1 ${body}`}>{p.line}</p>
                        <p className="mt-5">
                          <Link href={localePath(lang, `projects/${p.slug}`)} className="btn btn--ghost btn--sm">
                            {projects.open}
                          </Link>
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <section id="faq" aria-labelledby="faq-h" className={section}>
                <h2 id="faq-h" className={h2}>
                  {home.faqHeading}
                </h2>
                <dl className="mt-6 max-w-2xl space-y-6">
                  {home.faq.map((f) => (
                    <div key={f.question} className="border-l border-line pl-4">
                      <dt className={h3}>{f.question}</dt>
                      <dd className={`mt-2 ${body}`}>
                        {f.answer}
                        {f.link ? (
                          <>
                            {" "}
                            <a href={f.link.href} rel="noopener" className="link">
                              {f.link.label}
                            </a>
                          </>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section id="contact" aria-labelledby="contact-h" className={`${section} pb-6`}>
                <h2 id="contact-h" className={h2}>
                  {home.contactHeading}
                </h2>
                <p className="mt-3 text-[14.5px] text-muted">{home.contactLead}</p>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {PERSON.booking ? (
                    <li>
                      <a href={PERSON.booking} rel="noopener" className="btn btn--solid">
                        {home.bookingLabel}
                      </a>
                    </li>
                  ) : null}
                  <li>
                    <a href={PERSON.linkedin} rel="me noopener" className="btn btn--ghost">
                      {home.linkedinLabel}
                    </a>
                  </li>
                  {PERSON.email ? (
                    <li>
                      <a href={`mailto:${PERSON.email}`} className="btn btn--ghost">
                        {home.emailLabel}
                      </a>
                    </li>
                  ) : null}
                </ul>
              </section>
            </>
          ) : (
            <section id="contact" aria-labelledby="contact-h" className={section}>
              <h2 id="contact-h" className={h2}>
                {copy.contactHeading}
              </h2>
              <p className="mt-3">
                {copy.contactLine}{" "}
                <a href={PERSON.linkedin} rel="me noopener" className="link">
                  {copy.linkedinCta}
                </a>
                .
              </p>
            </section>
          )}
        </div>
      </main>
      <SiteFooter copy={copy} />
    </>
  );
}
