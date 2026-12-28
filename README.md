# gerzain.ca

Source of [gerzain.ca](https://gerzain.ca), the personal site of Gerzain Oledo Nakamura, AI Solutions Architect for Health & Learning, Toronto.

The site is its own case study: its architecture decisions, privacy choices and analytics are documented here as they would be for any client project.

## How a page view is counted

```mermaid
flowchart LR
  B[Browser] -->|page, styles, fonts| P[Cloudflare Pages<br/>static export]
  B -->|POST /api/beacon<br/>event, lang, path| F[Pages Function<br/>same origin]
  F -->|content-type, dnt, sec-gpc<br/>and nothing else| R[Cloud Run<br/>beacon]
  R -->|+1| D[(Firestore<br/>one document per UTC day)]
```

The visitor's address and every other request header stop at the Pages Function. The beacon accepts a body of exactly three fields and adds one to a counter; there is nothing to join a visit to a person.

## Layout

- `site/`: the page. Next.js App Router with static export, TypeScript strict, Tailwind. Deployed to Cloudflare Pages. One URL per language (`/en/`, `/es/`, `/fr/`); each language is written from scratch, never translated, and a language is published only when all of its content is ready.
- `services/`: small server-side services deployed to Cloud Run (today, the daily page-view counter).
- `docs/adr/`: architecture decision records.

## Principles that the code enforces

1. No cookies, no third-party requests, fonts served from this origin.
2. Page views are counted per day with no identifiers; there is no "unique visitors" number anywhere. Do Not Track and Global Privacy Control are honoured.
3. Every figure on the site cites how it was obtained inside the case that shows it.
4. No career dates or year counts anywhere on the site; project durations only.

## Where to check it

| Claim | Code | Test that fails if it stops being true |
|---|---|---|
| Nothing is sent when the browser signals Do Not Track or Global Privacy Control | `site/src/components/beacon.tsx`, and again server-side in `optedOut`, `services/beacon/src/beacon.ts` | `honours DNT and GPC` |
| The visitor's address never reaches the counter | `site/src/lib/beacon-proxy.ts` forwards three headers | `forwards only the path and the allowed headers, never the visitor's address` |
| No identifier can be stored | `parseHit`, `services/beacon/src/beacon.ts`: any unexpected field makes the request invalid | `rejects any unexpected field, so identifiers can never be stored` |
| Counters hold a day, an event, a language and a path | `counterKey` and the in-memory store in `services/beacon/src/beacon.ts`; the Firestore writer in `services/beacon/src/store.ts` writes the same shape | `counts per day and per event, language and path, nothing else` (runs against the in-memory store) |
| A count under the privacy threshold never leaves the demo, not even in the CSV | `site/src/lib/privacy-threshold.ts` | `applies the same mask as the display, so a hidden count never reaches the file` |
| A target is met only when the lower bound of the interval clears it | `site/src/lib/concordance.ts` | `clears only when the lower bound clears the target` |

`pnpm test` runs all of them. One control lives outside the code: the logging exclusion that keeps Cloud Run's request log from being stored, described in `services/beacon/README.md`.

The decision record in `docs/adr/` is written in Spanish, the working language of the project; code and comments are in English.

## Develop

```bash
pnpm install
pnpm dev
pnpm build   # writes site/out/
pnpm lint
pnpm test
pnpm quality   # Lighthouse CI, axe (WCAG 2.2 AA) and linkinator against site/out/
```

Requires Node 22.19 or later (`.nvmrc` pins the version used in CI) and pnpm 10.

## Quality gate

Every pull request runs `.github/workflows/quality.yml`: lint, tests, build, then `pnpm quality` against the static export. The gate fails if accessibility, best practices or SEO in Lighthouse (mobile, median of three runs) drop below 90 on any public route, if performance drops below 80 (the GitHub runner scores about ten points under production with simulated throttling; production stays at 90 or more, measured by hand in the exit gate), if axe finds a serious or critical WCAG 2.2 AA violation, or if a link is broken. LinkedIn is skipped because it answers 999 to automated clients. The routes checked are listed in `scripts/routes.json`; add new public pages there.

## License

The code is released under the MIT License (`LICENSE`). The text of the site is not: the cases in `site/src/content/`, the copy in `site/src/lib/copy.ts`, `home.ts` and `content.ts`, and the images in `site/public/` remain all rights reserved, and the credential badge belongs to its issuer.
