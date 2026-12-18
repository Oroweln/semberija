# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
npm run i18n:compile # Compile Paraglide messages only (check runs it first)
npm run dev          # Start development server
npm run build        # Build for production (outputs to build/; browser sourcemaps moved to build/debug/)
npm run preview      # Preview production build locally
npm run check        # Compile messages, then type-check with svelte-check (the only automated verification available)
npm run check:watch  # Type-check in watch mode
node scripts/optimize-images.js  # Compress/resize images in static/ and its subfolders (uses sharp)
npm run skill:update # Refresh .claude/skills/modern-web-guidance from GitHub (needs internet)
```

No test runner or linter is configured.

This project follows the standard of `/home/milan/Projects/StandardWebTemplateZoe` (migrated on branch `template-standard`). When the template changes, its `CLAUDE.md` and `README.md` are the reference.

## Rules

- **Never copy `guidelines.md` or `KnowledgeBase.txt` from the template** into this repo, and don't paste their contents anywhere. Read them in `/home/milan/Projects/StandardWebTemplateZoe/` and point to them.
- **Use the modern-web-guidance skill** (`.claude/skills/modern-web-guidance/`) for questions about current web platform features and best practices.

- **Before running any command, say what it does and why.** Run check and build yourself to verify your work; don't stop to hand the user test steps. Don't rerun `npm install` unless `package.json` changed.
- **Check npm package names before installing** (`npm view <name> repository.url`). Squatted packages sit on guessed names.
- **Builds must work offline.** No CDN-hosted build plugins.

## Architecture

**SvelteKit 3 + Svelte 5** app with `@sveltejs/adapter-node` 6. It is a multilingual regional business platform for Bijeljina/Semberija (Republika Srpska, BiH): company directory, B2B matchmaking, investments, funding, enquiries, promotion, digital services.

**Config lives in `vite.config.ts`**: Kit 3 does not read `svelte.config.js`, and the build fails if one exists. All Kit options (adapter, `csp`, `version`…) are passed flat to `sveltekit({ ... })`.

**`#lib` instead of `$lib`**: Kit 3 removed `$lib`. `src/lib` is imported through the Node subpath import `#lib` (`"imports"` in `package.json`). Import `.js`/`.ts` modules with the `.js` extension (`#lib/data.js`, `#lib/i18n.svelte.js`); `.svelte` and asset imports keep their own extension. `import.meta.glob` can't use `#lib`, so use `/src/lib/...` there. Hook types (`Handle`, `sequence`) come from `@sveltejs/kit/hooks`; `SubmitFunction` from `$app/forms`; use `$app/state`, not `$app/stores`.

**TypeScript is pinned to 6**: TypeScript 7 lacks the JS compiler API Kit 3 uses to read `tsconfig.json`. Don't upgrade until Kit supports it.

**Production**: `npm run build` outputs `build/index.js`. Plain Node/PM2/Docker run `node --enable-source-maps build/index.js`. `server.cjs` is only for cPanel/Passenger/LiteSpeed hosts (they `require()` the startup file); copy it next to `index.js`. Don't delete it or rename it to `.js`/`.mjs`. Node must be `>=22.17.0`. Set `ORIGIN=https://<domain>` on the server; `www` and extra domains must redirect to it, or every form returns 403.

**Sourcemaps**: `build.sourcemap: true`. `scripts/stash-sourcemaps.js` moves browser `.map` files out of the public `build/client/` during the client build (Vite plugin) and then into `build/debug/client/` (last step of `npm run build`, which fails if a `.map` is left public). Don't switch to `sourcemap: 'hidden'` or a post-build-only move.

**Deploy reload**: `version.pollInterval` in `vite.config.ts` plus `beforeNavigate` in the root `+layout.svelte` turn the next click into a full page load once a new version is deployed, so tabs opened before a deploy don't hit the error page.

**Svelte 5 runes only**: use `$state`, `$derived`, `$effect`, `$props`, and `{@render children()}`. Do not use Svelte 4 syntax.

### i18n (Paraglide JS, 5 languages)

**All translated text lives in `messages/<locale>.json`** (`sr`, `en`, `it`, `ru`, `de`; one system, no inline translation maps in components). Languages are set in `project.inlang/settings.json`; **Serbian is the base locale**. Messages compile into `src/lib/paraglide/` (generated, gitignored, don't edit) and are used as `import { m } from '#lib/paraglide/messages.js'` → `m.hero_headline()`. Every key must exist in all five files.

- **Language in the URL**: `strategy: ['url', 'cookie', 'preferredLanguage', 'baseLocale']` in `vite.config.ts` (keep the `i18n:compile` script in `package.json` in sync). `/` is Serbian; `/en/…`, `/it/…`, `/ru/…`, `/de/…` the others. `src/hooks.server.ts` runs `paraglideMiddleware` and fills `%paraglide.lang%` in `app.html` (`sr` → `sr-Latn`); `src/hooks.ts` de-localizes URLs in `reroute`.
- **Internal links must use `localizeHref()`** from `#lib/paraglide/runtime.js` (also for `goto`), or visitors drop back to Serbian. `enquiryUrl()` and `searchUrl()` already return localized links. `getLocale()` returns the current language.
- **Switching language** is a full page load: the Nav and Footer switchers are plain `<a>` links with `hreflang` and `data-sveltekit-reload` (already-rendered `m.*()` text doesn't re-render on client navigation). Language names (in their own language) are in `src/lib/languages.ts`.
- **Keys** are flat snake_case: `hero.headline` → `hero_headline`; list items are numbered from 1: `how_it_works_steps_1_title`. Messages are strings only, no arrays.
- **Lists** are reassembled in `src/lib/messageLists.ts` (`import * as lists from '#lib/messageLists.js'` → `lists.investmentsCategories()`). It holds no text, only `m.*()` calls in order. When you add or remove a list item in `messages/*.json`, update its function there too. These are **functions, not constants**: `m.*()` reads the request's language at call time, so module-level constants would freeze the first visitor's language on the server. The same applies anywhere in `src/lib`.
- **Taxonomy labels** (industries, locations) are messages `industry_<id>` / `location_<id>`, read through `industryLabel()` / `locationLabel()` in `taxonomy.ts`.
- **Company data** in `data.ts` is content, not UI text: records only have `_sr`/`_en` fields (`category_sr`, `desc_en`…), picked with `getLocale() === 'sr' ? … : …`. Other languages show English.
- Empty strings in messages are intentional (e.g. `legal_lang_notice` in English) and stay empty, they don't fall back.

### SEO

- **Alternates**: `alternates()` in `src/lib/seo.ts` returns a page's absolute URL in every locale plus `x-default` (Serbian), without the trailing slash Paraglide puts on localized home pages (`/en/` → `/en`, which Kit would redirect). `+layout.svelte` renders them as `<link rel="alternate" hreflang>` on every page except errors.
- **Sitemap**: `src/routes/sitemap.xml/+server.ts` finds every page route without parameters through `import.meta.glob`; the `[slug]` pages come from the slug lists in `data.ts` (`extra`). Each language version gets its own `<url>` with all alternates. A new dynamic route must be added to `extra`.
- **robots.txt**: generated by `src/routes/robots.txt/+server.ts` (absolute `Sitemap:` line). There must be no `static/robots.txt`.
- **Error page**: `src/routes/+error.svelte`, translated (`error_*` messages), `noindex`.
- Absolute URLs come from the request origin, so `ORIGIN` must be set in production.

### Legal pages

`/privacy`, `/cookies`, `/terms` and `/legal` each render `LegalPage.svelte` with a document key. The texts are the one exception to "all text in messages": they live in `src/lib/legal/{sr,en,it,ru,de}.ts` (typed `LegalTexts`, `Record<Locale, …>` so a missing language fails `npm run check`). Company details come only from `src/lib/company.ts`. The language cookie's name and lifetime come from the Paraglide runtime (`legal/shared.ts`). After editing a text, bump `LEGAL_UPDATED` in `legal/shared.ts`. The texts say there is no analytics or tracking and one cookie: if you add either, update all five files first. ru/de are translations that still need a lawyer's check. Old `/legal/*` URLs 301 in `hooks.server.ts` (gdpr → `/privacy`, disclaimer → `/terms`).

### Content and data (no database)

All content is static TypeScript. Where it lives:

- **`src/lib/data.ts`**: companies (`domesticFirms`, `investors`), `categories`, `networkingPosts`, plus visibility flags that control what is actually shown:
  - `visibleFirmSlugs`: the only domestic firms shown or searchable on the site.
  - `verifiedFirmSlugs`: drives the `ListingStatus` badge.
  - `showSampleContent`, `showDirectoryCompanies`: hide placeholder posts and real directory listings.
- **Parallel lists matched by position**: the slug lists in `data.ts` (`investmentCategorySlugs`, `serviceSlugs`, `b2bItemSlugs`) and in `platform.ts` (`platformModules`, `howSteps`) line up with the numbered message lists (`investments_categories_<n>_*`, `platform_modules_<n>_*`, `how_it_works_steps_<n>_*`…, assembled by `lists.*()` in `messageLists.ts`). `[slug]` pages resolve content via `slugs.indexOf(slug)` → `lists.investmentsCategories()[index]`. If you add, remove, or reorder an item, do it in the slug list, in `messages/*.json` (all 5 languages) and in `messageLists.ts`.
- **`src/lib/taxonomy.ts`**: maps the original `category_sr` values to 12 main industries, and `city` values to places and countries for filtering. A new company with a new category or city must be added here, otherwise it won't match filters.
- **`src/lib/search.ts`**: the shared search and filter logic used by the homepage search panel and `/kompanije`. It is URL-driven via `searchUrl()`.

### Enquiry forms (email)

Every form posts to a SvelteKit `default` action, which calls `handleEnquiry(request, subjectPrefix)` in `src/lib/server/enquiry.ts`. Those actions are in `kontakt`, `fondovi`, `investicije/[slug]`, `b2b-povezivanje/[slug]`, and `digitalne-usluge/[slug]`. Pages use `use:enhance` and `FormError.svelte`.

- Only form fields listed in the `LABELS` allowlist are emailed. A new field must be added there or it is silently dropped.
- `website_hp` is a honeypot field.
- `handleEnquiry` returns `{ sent: true }` on success. On failure it returns `fail(400 'invalid' | 503 'not-configured' | 500 'send-failed')`. When SMTP isn't configured it returns 503, and the UI shows an honest "not sent" message with a fallback email address; it never shows a fake success.
- `src/lib/enquiry.ts` defines the enquiry types and which fields each type asks for. The contact form can be preset with `/kontakt?tip=<type>&firma=<company>` (build these links with `enquiryUrl()`).
- SMTP settings live in `src/lib/config.server.ts` (typed `EmailConfig`; blank reference copy: `example.config.server.ts`). It stays tracked in git. **Do not add it to `.gitignore`**, and never commit it with real credentials.
- `src/lib/server/` is server-only (Kit blocks any `/server/` directory and `*.server.*` file from client code).

### Routing and hooks

Routes use Serbian slugs (`/kompanije`, `/djelatnosti`, `/poslovni-direktorijum`, `/b2b-povezivanje`, `/investicije`, `/fondovi`, `/poslovni-upiti`, `/poslovne-prilike`, `/promocija-kompanija`, `/digitalne-usluge`, `/platforma`, `/vijesti`, `/dogadjaji`, `/o-nama`, `/kontakt`; the legal pages use the template's English `/privacy`, `/cookies`, `/terms`, `/legal`). `+layout.svelte` wraps every route with `<Nav>`, `<main>`, and `<Footer>`.

`src/hooks.server.ts` combines two handles with `sequence`:
1. `handleRedirects` **301-redirects old URLs** (`/firme`, `/kategorije`, `/mreza`, `/b2b`, `/umrezavanje`, `/oglasi`, `/usluge`, `/prilike`) to their new routes. When you rename a route, add the old path here.
2. `handleSecurityHeaders` sets HSTS (`includeSubDomains`: every subdomain must serve HTTPS), X-Frame-Options, X-Content-Type-Options, Referrer-Policy and Permissions-Policy.

The **CSP is not in the hook**: SvelteKit generates it from `csp` in `vite.config.ts` (`mode: 'auto'`) with a per-request nonce, so `script-src` has no `'unsafe-inline'` and inline `<script>` tags in components won't run. Everything is `'self'`. Any third-party resource must be added to those directives. Never add a second CSP header in the hook.

### Styling

`src/app.css` (imported once in `+layout.svelte`) holds the `@font-face` rules, reset, design tokens and global base styles. The palette is navy/steel/silver/graphite (`--navy`, `--steel`, `--silver`, `--canvas`, `--dark`), and `--cta: #9B111E` is the red accent. The site is **light-only** (`color-scheme: light` in `app.css` and the `<meta>` in `app.html`).

Fonts are **self-hosted from `static/fonts/`**: Plus Jakarta Sans 400–800 for headings (`--font-heading`) and Inter 400–700 for body text (`--font-sans`), latin + latin-ext, plus Inter's Cyrillic subset 400–800 for Russian (Plus Jakarta Sans has no Cyrillic, so Inter is the heading fallback). `src/app.html` preloads the two most-used files; update those tags when fonts change. Never load fonts from Google Fonts, and never import font files from `src/` or an `@fontsource` package: Vite inlines files under 4 KB as `data:` URLs, which `font-src 'self'` blocks.

`src/lib/actions/reveal.ts` provides the `use:reveal` scroll fade-in used across pages (shown at once with reduced motion).

**CSS follows `/home/milan/Projects/StandardWebTemplateZoe/guidelines.md`** (reduced motion, text size and zoom; read it there, don't copy it here). In short:
- No `font-size` on `html`: 1rem is the visitor's default (16px). `app.html` opts into OS text scaling (`<meta name="text-scale">`), which relies on this.
- Font sizes in rem; fluid sizes mix rem into `clamp()`.
- Media queries in em.
- `min-height`, not `height`, on boxes with text.
- Reduced motion is handled per animation, with no global kill rule.
- Anything that moves on its own for more than 5 s (hero videos, the B2B auto-cycle, the 3D scene) has a visible pause button. Labels: `video_*` / `animation_*` messages.
