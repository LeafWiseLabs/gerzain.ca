import type { NextConfig } from "next";

// Static export: the page is served by Cloudflare Pages (ADR-001).
// Trailing slashes give one directory per route (/en/, /en/cases/<slug>/),
// which is what Pages and the hreflang links expect.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
