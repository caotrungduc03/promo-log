# Promo Log — Sync Worker API

Handles `/sync` (`GET`/`POST`) and `/health` (`GET`) in [`src/index.ts`](src/index.ts), authenticating with the Google Sheets API via Service Account.

Bundled directly into the root `promo-log` Worker via [`../wrangler.jsonc`](../wrangler.jsonc) (`main: "worker/src/index.ts"`, `run_worker_first: ["/sync", "/health"]`).

- **Required runtime secrets:** `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEET_ID`
- **Optional runtime config:** `SYNC_SECRET` (secret), `SHEET_NAME` (set in `wrangler.jsonc`, fallback `Sheet1`), `ALLOWED_ORIGIN` (set in `wrangler.jsonc`, fallback `*`)

See [`../README.md`](../README.md) for setup, Cloudflare Dashboard configuration, and deployment instructions.
