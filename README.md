# FairVital Go official website

Independent static marketing and support site for **https://fairvitalgo.de**, built with Astro, strict TypeScript, Tailwind CSS, Lucide and locally served Plus Jakarta Sans. DE is unprefixed; EN/ES use `/en/` and `/es/`.

## Local development

Use Node from `.nvmrc` and npm. Run `npm ci` then `npm run dev`. Production: `npm run check`, `npm test`, `npm run build`, `npm run verify`. Browser tests: `npx playwright install chromium` then `npm run test:browser`. The build workflow installs Linux browser dependencies. Set `ASTRO_TELEMETRY_DISABLED=1` to disable build-tool telemetry (also set in CI).

`dist/` contains 18 localized required routes plus `404.html`, sitemap, robots and local optimized assets. `npm run preview` serves the build locally. Browser screenshots are generated into ignored `test-results/` and uploaded by build CI. No analytics, advertising scripts, forms, cookies, local-storage tracking, database or persistent production Node process.

## Content and configuration

- `src/config/site.ts`: verified contacts/operator source facts, null public store URLs, release state and **false production approval flags**.
- `src/i18n/index.ts`: typed DE/EN/ES UI and marketing copy; locale-preserving links.
- `src/content/support.ts`: translated support answers with local browser search.
- `src/content/legal.ts`: clearly marked legal review structures, not approved policies.
- `src/components/`: reusable accessible site components; only navigation/search uses client JS.
- `scripts/prepare-assets.mjs`: reproducible optimized variants/social card from original public brand art; no fabricated app screenshots.

## Important production gate

**Implementation builds locally, but public launch is blocked.** Store availability is unverified. Existing app legal text contains incomplete and technically unverified assertions; do not treat it as approval. The external account-deletion mailbox is source-verified but owner confirmation of request handling is still required. Legal pages are marked drafts/noindex. `npm run release:check` fails until approvals are recorded and source flags reviewed. Do not remove the gate merely to make deployment green.

Read [product audit](docs/PRODUCT-SOURCE-AUDIT.md), [approval blockers](docs/LEGAL-APPROVAL-REQUIRED.md), [deployment](docs/DEPLOYMENT.md), and [rollback](docs/ROLLBACK.md). Deployment is manual-only, requires a protected production environment and confirmed VPS details. No production deployment is authorized as part of this implementation. No original mobile repository files were changed.
