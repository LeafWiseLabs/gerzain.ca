# beacon

Daily page-view counter for gerzain.ca. Receives `navigator.sendBeacon` posts from the page and increments counters in one Firestore document per UTC day. It stores nothing that identifies a visitor and it is built so that it cannot.

## Contract

`POST /api/beacon` with a JSON body of exactly three fields:

```json
{ "event": "pageview", "lang": "en", "path": "/en/cases/anonymous-learning-platform/" }
```

- `event` is one of `pageview`, `cta_click`, `demo_open`, `agent_open`.
- `lang` is one of `en`, `es`, `fr`.
- `path` starts with `/`, contains only letters, digits, `/`, `_` and `-`, and is at most 200 characters. Query strings and fragments are rejected.
- Any other field makes the whole request invalid: nothing is written.
- `DNT: 1` or `Sec-GPC: 1` returns 204 and writes nothing.
- The response is always 204 when accepted; the page never learns whether it was counted.

`GET /healthz` returns 200.

## Data written

Collection `counters`, one document per day:

```json
{
  "pageview": { "en|/en/": 12, "en|/en/cases/anonymous-learning-platform/": 4 },
  "total": { "pageview": 16 }
}
```

There is no "unique visitors" number and there cannot be one: no identifier is received or derived.

## Run locally

```bash
pnpm --filter beacon test
BEACON_STORE=memory NODE_ENV=development pnpm --filter beacon build && node services/beacon/dist/server.js
```

## Deploy

From the repository root, with the project, region and label decided in ADR-001:

```bash
gcloud builds submit --config cloudbuild.yaml --project <project> --region us-central1
```

Before the first deploy, once per project:

1. Artifact Registry repository `gerzain-ca` (Docker, `us-central1`, label `app=gerzain-ca`).
2. Service account `gerzain-ca-beacon` with only `roles/datastore.user`.
3. A logging exclusion so Cloud Run's request log, which carries the caller's address, is not kept: filter `resource.type="cloud_run_revision" AND resource.labels.service_name="gerzain-ca-beacon" AND logName:"requests"`.
4. Cloudflare routes `gerzain.ca/api/*` to the service; until then the page sends nothing (`NEXT_PUBLIC_BEACON_URL` unset).
