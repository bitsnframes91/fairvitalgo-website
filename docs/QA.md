# Verification record

Local verification on Windows, Node 24.19.0, 2 November 2026. The initial website repository was empty, with an unborn main branch and only untracked `.idea/` settings. Those settings were preserved and ignored. Origin is `https://github.com/bitsnframes91/fairvitalgo-website.git`. GitHub reported WRITE/push access for the connected identity `hforouzi`, but no admin permission. No production environment was configured at inspection. An administrator must configure reviewers; the deploy workflow preflight fails if they are absent.

## Automated checks

- Astro strict check: zero diagnostics.
- Unit checks: unknown store URLs remain null, production approvals remain false, deployment remains manual and requires production environment.
- Static verification: all 18 required DE/EN/ES routes plus 404; unique titles, localized descriptions/lang, canonical URLs, hreflang, language selectors, footer legal links, store-disabled states, deletion mailto channel, sitemap/robots, all local resources and cross-page fragments; no inline scripts or text-encoding corruption.
- Playwright Chromium: homepage navigation/menu/Escape/focus, FAQ accordion, unavailable stores and overflow at 375, 430, 768, 1024 and 1440px; support search/empty/reset in DE/EN/ES; locale-preserving switch; WCAG A/AA checks using axe, account-deletion/legal draft notices and no failed resources. Secondary pages checked at all five widths, keyboard accordion and actual 404 response.
- Browser navigation requests receive the proposed production CSP through test interception (upgrade-insecure-requests omitted for local HTTP only). Tests verify the navigation and search scripts work under the policy. Nginx/TLS themselves need Linux VPS validation after approval.
- No existing app working tree or production service was changed. App functionality was source-audited, not tested using a real health account.

## Measured Lighthouse

Lighthouse 13.5.0 with Playwright Chromium 156, local Astro production preview, default mobile simulated throttling. Desktop uses 1440×900, 1× CPU, 40 ms RTT / 10 Mbps. One final measured run per mode after font preloading; these are local lab results, not guarantees for deployed hosting.

| Mode    | Performance | Accessibility | Best practices | SEO |
| ------- | ----------: | ------------: | -------------: | --: |
| Mobile  |          97 |           100 |            100 | 100 |
| Desktop |         100 |           100 |            100 | 100 |

Mobile FCP approximately 1.2 s, LCP 2.6 s, no measured layout shift after font preload. No Lighthouse scores are claimed for draft noindexed legal pages or the production domain. Re-run against real HTTPS after deployment, including cache/security headers and TLS checks.

Run `npm run lighthouse` while `npm run preview -- --port 4321` is serving to reproduce. Reports are in ignored `test-results/lighthouse-{mobile,desktop}.{html,json}`. Browser screenshots are `test-results/home-{375,430,768,1024,1440}.png` and `support-375.png`; build CI uploads browser reports/screenshots. Screenshots were visually inspected locally for mobile and desktop.

## Deliberate limits

`npm run release:check` must exit 1 while approvals are false. This is expected deployment protection, not a failing build check. Store links remain disabled because public listings were not verified. No support email, deletion request or other message was sent, so mailbox handling remains an operator verification requirement. Legal text is explicitly unapproved. No Linux Nginx syntax check or VPS deployment was performed in this Windows environment. A protected environment and approved server details remain prerequisites, not inferred configuration.
