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
node scripts/og.mjs            # re-render og.png, og-en.png and PNG favicons
```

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

Cloudflare Pages project `kurogan-web` (account "MatCer - personal"), preview deployments only until the
domains are bought:

```sh
SHOW_DRAFTS=true SITE_URL=https://preview.kurogan-web.pages.dev pnpm build
pnpm dlx wrangler pages deploy dist --project-name kurogan-web --branch preview
```

The contact form posts to the `kurogan-contact` Worker in `worker/` (`contact.kurogan.com`). It emails each
submission from `form@kurogan.com` to `info@kurogan.com` through the Email Service `send_email` binding:

```sh
cd worker && CLOUDFLARE_ACCOUNT_ID=f7ef651ac2c2b622bdd2ad3861e75080 pnpm dlx wrangler deploy
```

Production is the `main` branch of the Pages project on `kurogan.com`:

```sh
pnpm build
pnpm dlx wrangler pages deploy dist --project-name kurogan-web --branch main
```

The `kurogan-redirect` Worker in `redirect/` answers `kurogan.sk`, `www.kurogan.sk` and `www.kurogan.com` with a 301
to `kurogan.com` (`.sk` hosts land under `/sk/`, path and query kept):

```sh
cd redirect && CLOUDFLARE_ACCOUNT_ID=f7ef651ac2c2b622bdd2ad3861e75080 pnpm dlx wrangler deploy
```
