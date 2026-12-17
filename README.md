# Kurogan web

Landing page, case studies and blog for Kurogan (a brand of Cerny Systems s.r.o.). EN at `/`, SK at `/sk/`.
Design system and concept: [DESIGN.md](DESIGN.md).

Stack: Astro 7 (static), Tailwind 4, TypeScript, MDX, GSAP + Lenis, Vite+ (`vp`) for tests, lint and format.

## Commands

```sh
pnpm install
pnpm dev                       # dev server
pnpm build                     # production build into dist/ (drafts excluded)
SHOW_DRAFTS=true pnpm build    # preview build: includes draft case studies and posts
pnpm exec vp test run          # unit tests
pnpm exec astro check          # typecheck
node scripts/og.mjs            # re-render og.png, og-en.png (fallback card) and PNG favicons
```

The build renders a 1200×630 social card per page (`/og/...jpg`) with Playwright's Chromium
(`pnpm exec playwright install chromium` once). Title and label come from the page data in `src/lib/og.ts`;
the photo is `src/assets/og/<key>.webp` (service key, `translationKey` or section). A post or case study without
its own photo uses its service's.

`SITE_URL` overrides the production URL (`https://kurogan.com`) for local QA or preview builds.

## Content

| What                              | Where                                                              |
| --------------------------------- | ------------------------------------------------------------------ |
| All page copy (SK / EN)           | `src/i18n/sk.ts`, `src/i18n/en.ts`                                 |
| Company data, links, placeholders | `src/data/site.ts` (every `null` renders as a visible placeholder) |
| Case studies                      | `src/content/studies/<sk                                           | en>/<slug>.md` |
| Blog posts                        | `src/content/blog/<sk                                              | en>/<slug>.md` |

- A new case study or post is a new Markdown/MDX file. The schema is in `src/content.config.ts`.
- The SK and EN versions of one entry share a `translationKey` (hreflang pairs).
- A case study is published only with `consent: true` and `draft: false`.
- The homepage "Referencie" section appears from 2 published case studies in that language.
- Each service lists its case studies once one exists; blog categories are the same 8 services.
- Files starting with `_` are ignored.

## Deploy

One Cloudflare Worker, `kurogan-web` (account "MatCer - personal"), serves `dist/` as static assets from
[`wrangler.jsonc`](wrangler.jsonc). Its code in `src/worker.ts` handles two things:

- `kurogan.sk`, `www.kurogan.sk` and `www.kurogan.com` answer with a 301 to `kurogan.com` (`.sk` hosts land under
  `/sk/`, path and query kept), and so does plain `http://kurogan.com`.
- The contact form posts same-origin to `/api/contact`, which emails each submission from `form@kurogan.com` to
  `info@kurogan.com` through the Email Service `send_email` binding.

- AI agents get markdown from crawlprint, the same setup as opulon.org. `.md` page mirrors, `/llms.txt`,
  `/sitemap-md.xml`, any page asked for with `Accept: text/markdown` and any page fetched by an AI assistant or AI
  search bot are answered by the crawlprint edge (`crawlprint.opulon.org`, account SDG), which converts our own
  HTML. The site is the tenant `kurogan.com` in the platform's `TENANTS` KV (`agentDelivery: assistant, search`).
  If the edge fails or does not know the host, the request is served from the assets as usual.

`kurogan.com` is attached as the route `kurogan.com/*`, which needs the zone's proxied apex record left from Pages
to stay. The other three hosts are Worker custom domains.

Asset routing can't match on host, so the Worker runs before every request except `/_astro/*` and `/fonts/*`
and hands the rest to the assets. `public/_headers`, the 404 page and trailing-slash redirects apply as on Pages.

`.github/workflows/deploy.yml` deploys production on every push to `main` and uploads the preview on every
pull request from this repository. It needs the Actions secret `CLOUDFLARE_API_TOKEN` (a token that can edit
Workers). The commands below do the same by hand.

Production on `kurogan.com`:

```sh
pnpm build
CLOUDFLARE_ACCOUNT_ID=f7ef651ac2c2b622bdd2ad3861e75080 pnpm dlx wrangler deploy
```

Preview (drafts included) on `https://preview-kurogan-web.cernymatej2000-cloudflare.workers.dev`, without touching
production:

```sh
SHOW_DRAFTS=true SITE_URL=https://preview-kurogan-web.cernymatej2000-cloudflare.workers.dev pnpm build
CLOUDFLARE_ACCOUNT_ID=f7ef651ac2c2b622bdd2ad3861e75080 pnpm dlx wrangler versions upload --preview-alias preview
```

Preview URLs have no Workers logs, so check form sends on production.
