"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Copy } from "@/lib/copy";
import { PERSON, type Locale, localePath } from "@/lib/site";

// Three-column header: logo, pill navigation, call to action. On phones the
// navigation becomes a full-screen menu behind a burger; Escape, a link or a
// resize back to desktop closes it. Anchors are absolute (/en/#section) so they
// work from the case and demo pages, not only from the home page.
export function SiteHeader({ lang, copy }: { lang: Locale; copy: Copy }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    // The page behind the full-screen menu is inert while it is open, so Tab
    // cannot land on content hidden under the blurred backdrop (WCAG 2.4.11).
    const behind = Array.from(document.body.children).filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement && el !== headerRef.current && !el.classList.contains("menu-backdrop"),
    );
    behind.forEach((el) => {
      el.inert = true;
    });
    navRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      burgerRef.current?.focus();
    };
    const mq = window.matchMedia("(min-width: 901px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) close();
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      behind.forEach((el) => {
        el.inert = false;
      });
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open, close]);

  const delays = ["0.16s", "0.28s", "0.40s", "0.52s"];

  return (
    <>
      <div className="menu-backdrop" aria-hidden onClick={close} />
      <header ref={headerRef} className="relative z-50 grid grid-cols-[1fr_auto_auto] items-center gap-2 px-4 pt-4 pb-2.5 sm:px-10 sm:pt-[22px] md:grid-cols-[1fr_auto_1fr]">
        <Link
          href={localePath(lang)}
          onClick={close}
          aria-label={PERSON.name}
          className="appear appear--scale relative z-[80] inline-flex items-center gap-2.5 justify-self-start text-[15.5px] font-semibold tracking-[-0.03em]"
          style={{ "--d": "0.08s" } as React.CSSProperties}
        >
          <LogoMark />
          <span>
            Gerzain<span className="font-normal">.ca</span>
          </span>
        </Link>

        <nav ref={navRef} id="site-nav" aria-label="Primary" className="site-nav flex items-center gap-2 justify-self-center">
          {copy.nav.map((item, i) => (
            <a
              key={item.href}
              href={`${localePath(lang)}${item.href}`}
              onClick={close}
              className={`pill appear ${i % 2 === 0 ? "appear--scale" : "appear--soft"}`}
              style={{ "--d": delays[i] ?? "0.6s" } as React.CSSProperties}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {PERSON.booking ? (
          <a
            href={PERSON.booking}
            rel="noopener"
            className="btn btn--solid btn--sm header-cta appear appear--scale relative z-[80] justify-self-end"
            style={{ "--d": "0.34s" } as React.CSSProperties}
          >
            {copy.headerCta}
          </a>
        ) : (
          <span className="header-cta" />
        )}

        <button
          ref={burgerRef}
          type="button"
          className="burger appear appear--scale relative z-[80] justify-self-end"
          style={{ "--d": "0.34s" } as React.CSSProperties}
          aria-controls="site-nav"
          aria-expanded={open}
          aria-label={open ? copy.menuClose : copy.menuOpen}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>
    </>
  );
}

function LogoMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 12h6" strokeLinecap="round" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
