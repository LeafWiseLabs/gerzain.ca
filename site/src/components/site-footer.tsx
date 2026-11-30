import type { Copy } from "@/lib/copy";

export function SiteFooter({ copy }: { copy: Copy }) {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-5xl px-6 py-12 text-[13px] leading-relaxed text-muted sm:px-10">
      <p className="max-w-2xl">{copy.footerPrivacy}</p>
      <p className="mt-3 max-w-2xl">{copy.footerCaseStudy}</p>
    </footer>
  );
}
