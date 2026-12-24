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

From the command line instead: `npx wrangler login`, then `npm run deploy:cloudflare`.

## 2. Domains

`wrangler.jsonc` attaches `resolvemeq.net` to this Worker, and `wrangler.www.jsonc`
deploys `resolvemeq-www-redirect`, which 301s `www.resolvemeq.net` to the apex with path
and query kept. Deploying creates the DNS records and certificates, replacing Netlify's.

- Site: `npm run deploy:cloudflare`
- www redirect (only when it changes): `npx wrangler deploy -c wrangler.www.jsonc`

Rollback to Netlify: in the Workers dashboard remove the custom domains, then in DNS create
`resolvemeq.net` and `www` as CNAME `resolvemeq.netlify.app` (proxied).

## 3. After a week on Cloudflare

Remove `netlify.toml` and disconnect the Netlify site.

