import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { notFound } from "next/navigation";
import { Beacon } from "@/components/beacon";
import { Entrance } from "@/components/entrance";
import { PersonJsonLd } from "@/components/person-json-ld";
import { SiteHeader } from "@/components/site-header";
import { COPY } from "@/lib/copy";
import {
  ENABLED_LOCALES,
  absoluteUrl,
  isLocale,
  languageAlternates,
  localePath,
} from "@/lib/site";
import "../globals.css";

// next/font downloads both faces at build time and serves them from this
// origin: no request to a third party at runtime.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export function generateStaticParams() {
  return ENABLED_LOCALES.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = COPY[lang];
  return {
    metadataBase: new URL(absoluteUrl("/")),
    title: { default: copy.htmlTitle, template: `%s · Gerzain Oledo Nakamura` },
    description: copy.description,
    alternates: {
      canonical: absoluteUrl(localePath(lang)),
      languages: languageAlternates(),
    },
    robots: { index: true, follow: true },
  };
}

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang) || !ENABLED_LOCALES.includes(lang)) notFound();
  const copy = COPY[lang];
  return (
    <html lang={lang} className={`${inter.variable} ${instrument.variable} h-full`}>
      <head>
        <PersonJsonLd />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <div className="grain" aria-hidden />
        <div className="backdrop" aria-hidden>
          <span className="orb orb--1" />
          <span className="orb orb--2" />
          <span className="orb orb--3" />
        </div>
        <SiteHeader lang={lang} copy={copy} />
        {children}
        <Entrance />
        <Beacon lang={lang} />
      </body>
    </html>
  );
}
