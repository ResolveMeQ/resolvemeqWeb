# Deploying the marketing site on Cloudflare Workers

The site is a static Vite build served by Workers Static Assets. A small Worker
(`cloudflare/worker.js`) runs only for `/sitemap.xml` and `/rss.xml`, serving the live
feeds from `https://api.resolvemeq.net` and falling back to the copies in `build/`.

| File | Replaces (Netlify) |
| --- | --- |
| `wrangler.jsonc` | build/publish settings, SPA `/* → /index.html` |
| `cloudflare/_redirects` | the 301 `[[redirects]]` |
| `cloudflare/_headers` | the `[[headers]]` (security headers and long cache for hashed files) |
| `cloudflare/worker.js` | the `/sitemap.xml` and `/rss.xml` proxy rewrites |

The `cloudflare/` files are copied into `build/` only by `npm run build:cloudflare`, so the
Netlify site is unaffected until cutover.

## 1. Create the Worker (once)

Cloudflare dashboard → **Workers & Pages → Create → Import a repository** → this repo.

- Build command: `npm run build:cloudflare`
- Deploy command: `npx wrangler deploy`
- Production branch: `master`
- Build variables: `NODE_VERSION=22`. Optional: `REACT_APP_GOOGLE_SITE_VERIFICATION`
  (copy from Netlify if set there). `REACT_APP_API_ORIGIN` defaults to the live API.

The first deploy is served at `resolvemeq-web.<account>.workers.dev`. Check it there:
pages, `/features` (301), `/sitemap.xml`, and the response headers.

From the command line instead: `npx wrangler login`, then `npm run deploy:cloudflare`.

## 2. Cutover

1. In **DNS**, note the current `resolvemeq.net` and `www` records (for rollback), then delete them.
2. In the Worker → **Settings → Domains & Routes → Add → Custom domain**, add
   `resolvemeq.net` and `www.resolvemeq.net`. Cloudflare creates the DNS records and certificate.
3. Keep `www` redirecting to the apex as Netlify does today: **Rules → Redirect Rules →
   Create from template "Redirect from WWW to root"** (301, preserve path and query).
4. Check `https://resolvemeq.net`, `https://www.resolvemeq.net` (should 301), `/sitemap.xml` and `/rss.xml`.

Rollback: remove the custom domains and recreate the DNS records noted in step 1.

## 3. After a week on Cloudflare

Remove `netlify.toml` and disconnect the Netlify site.
