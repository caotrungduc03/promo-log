# Promo Log

Daily Pomodoro study tracker (Morning / Afternoon / Evening) with 7/30-day analytics, offline PWA support, and two-way **Google Sheets** sync via **Cloudflare Workers**.

## Architecture

Everything runs on a **single Cloudflare Worker** (`promo-log`, configured in [`wrangler.jsonc`](wrangler.jsonc)):
- **Frontend (`src/` → `dist/`)**: React + Vite + Tailwind CSS + PWA, served via Workers Static Assets.
- **Backend API (`worker/src/index.ts`)**: Handles `/sync` (`GET`/`POST`) and `/health` via `run_worker_first`, authenticating with the Google Sheets API using a Service Account.

## Local Development

```bash
pnpm install
pnpm dev
```

Run checks:

```bash
pnpm test
pnpm typecheck
pnpm build
```

## Google Sheets Sync & Deployment

1. **Google Cloud & Sheet**:
   - Enable the **Google Sheets API** in Google Cloud and create a Service Account key.
   - Share your Google Sheet with the Service Account email (`GOOGLE_CLIENT_EMAIL`) as **Editor**.
   - In [`wrangler.jsonc`](wrangler.jsonc), set `SHEET_NAME` to match your tab name (default: `Test`).
2. **Cloudflare Runtime Secrets** (required for `/sync`):
   - Open **Cloudflare Dashboard → Workers & Pages → `promo-log` → Settings → Variables and Secrets → Runtime variables and secrets**.
   - Add these as **Secret** (not in Build settings, since Workers only read Runtime secrets):
     - `GOOGLE_CLIENT_EMAIL`
     - `GOOGLE_PRIVATE_KEY` (keep `-----BEGIN PRIVATE KEY-----...-----END PRIVATE KEY-----`)
     - `GOOGLE_SHEET_ID`
     - `SYNC_SECRET` *(optional, recommended to protect `/sync`)*
3. **Cloudflare Build Settings** (if using Git integration):
   - Set `PNPM_VERSION` (if needed by Cloudflare Builds, e.g. `12.16.1`).
   - Leave `VITE_SYNC_WORKER_URL` unset so the frontend defaults to `window.location.origin` (avoid leaving an empty string `""` or an old worker URL).
4. **Deploy**:
   - Push to GitHub for Cloudflare Git auto-deploy, or run `pnpm build` + `pnpm dlx wrangler deploy` (you can use [`.env.example`](.env.example) as a reference for secret names).

In the app (**Stats → Backup → Sync settings**), **Worker URL** defaults to the current site origin, so enter **Sync Secret** if `SYNC_SECRET` is configured.
