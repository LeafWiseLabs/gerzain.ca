// Inline line marks for the credentials without an issuer-sanctioned badge.
// Same stroke language as the hero stats; no third-party logos (site rule).
export type CredentialIconKind = "cloud" | "chart" | "diploma" | "code" | "degree";

const common = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function CredentialIcon({ kind }: { kind: CredentialIconKind }) {
  if (kind === "cloud")
    return (
      <svg {...common}>
        <path d="M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 6.9 9.3 4.6 4.6 0 0 0 7 18.5Z" />
      </svg>
    );
  if (kind === "chart")
    return (
      <svg {...common}>
        <path d="M4 20h16" />
        <path d="M7 16v-5M12 16V7M17 16v-8" />
      </svg>
    );
  if (kind === "diploma")
    return (
      <svg {...common}>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="M7.5 10h9M7.5 13.5h5" />
        <circle cx="16" cy="15" r="2" />
      </svg>
    );
  if (kind === "code")
    return (
      <svg {...common}>
        <path d="M8.5 8 4.5 12l4 4M15.5 8l4 4-4 4M13.5 5.5l-3 13" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Z" />
      <path d="M6.5 11.5v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-4" />
      <path d="M21.5 9.5v4.5" />
    </svg>
  );
}
