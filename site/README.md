# site

The page itself: Next.js App Router with static export (`output: "export"`), TypeScript strict, Tailwind. It is built and run from the repository root (`pnpm dev`, `pnpm build`); the root README has the commands and the quality gate.

- `src/content/en/cases/`: the published cases, one Markdown file each.
- `src/lib/`: copy, site constants and the pure logic behind the demos and the beacon proxy, each with its tests.
- `src/components/demos/`: the two demos. They run in the browser on synthetic data.
- `functions/api/[[path]].ts`: the Cloudflare Pages Function that forwards `/api/*` to the beacon service.
- `AGENTS.md`: written and re-added by `next dev`.
