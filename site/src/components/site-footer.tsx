import type { Copy } from "@/lib/copy";
import { REPO_LABEL, REPO_URL } from "@/lib/site";

export function SiteFooter({ copy }: { copy: Copy }) {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-5xl px-6 py-12 text-[13px] leading-relaxed text-muted sm:px-10">
      <p className="max-w-2xl">{copy.footerPrivacy}</p>
      {copy.footerCaseStudy ? (
        <p className="mt-3 max-w-2xl">
          {copy.footerCaseStudy}{" "}
          <a href={REPO_URL} rel="noopener" className="link">
            {REPO_LABEL}
          </a>
        </p>
      ) : null}
    </footer>
  );
}
