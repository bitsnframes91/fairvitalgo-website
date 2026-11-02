# Static VPS deployment

No deployment has been performed. Website output is ordinary static `dist/`; no Node process, app database or authentication server is needed in production. Mobile release/signing credentials must never be used.

## Before approval

Resolve `LEGAL-APPROVAL-REQUIRED.md`, approve final content and record decisions in Git. `npm run release:check` deliberately fails now. The draft support/deletion/legal pages are review material, not ready-to-publish final policies. Verify store links or keep them unavailable.

Build with Node from `.nvmrc`: `npm ci`, `npm run check`, `npm test`, `npm run build`, `npm run verify`, `npx playwright install --with-deps chromium`, `npm run test:browser`. Publish **only** dist contents, never repository files or `.env` files.

## DNS and existing-server review

Set apex A to the confirmed VPS IPv4; set AAAA only if the IPv6 service is configured and tested. Point www to the apex with CNAME or equivalent verified records. Do not change other records or virtual hosts. Inspect existing Nginx bindings and certificate setup first.

An administrator must provide an existing non-root deploy user, create/authorize `/var/www/fairvitalgo.de` (or approved `/var/www/<single-name>` alternative), and grant that user write access only there. The workflow creates `shared` and `releases` under the approved base; it does not create users or grant sudo. Ensure Nginx can traverse/read release directories. Base/shared/releases must not be symlinks.

## GitHub environment

Create environment `production` in website repo Settings → Environments. Set required human reviewers, disallow self-review where supported, restrict deployment to main and verify that the plan enforces these rules. A repository admin must perform this; declaring the environment in YAML alone provides no reviewer guarantee. The workflow preflight queries the environment through GitHub's API and refuses deployment if no required reviewers are configured (or the check cannot be read).

Environment variables: `SSH_HOST`, `SSH_USER`, `SSH_PORT` (defaults 22), `DEPLOY_PATH` (e.g. `/var/www/fairvitalgo.de`). Secrets: `SSH_PRIVATE_KEY` (dedicated limited deploy key), `SSH_KNOWN_HOSTS` (pinned key independently confirmed by the administrator; do not blindly trust ssh-keyscan). For a nonstandard port use `[host]:port` known_hosts format. Do not share signing credentials from mobile CI.

The workflow only dispatches manually on main, checks all recorded production approvals, rebuilds/tests the selected source, packages its static artifact and transfers it with pinned SSH host verification. A SHA-256 checksum is checked remotely. Each release is stored at `releases/<commit>-<run>-<attempt>`. The `current` symlink is replaced atomically. Previous releases remain intact. No release pruning is automatic. The gate currently prevents SSH steps from running.

## Nginx and TLS — administrator actions after explicit approval

Review `deploy/nginx/fairvitalgo.conf` and copy the security snippet to `/etc/nginx/snippets/fairvitalgo-security.conf`. Adapt the root if using a different approved base. Do not replace the system-wide nginx.conf. Create a dedicated site file and enable only this host.

Bootstrap certificates with a temporary HTTP-only server for both names serving `/.well-known/acme-challenge/` from `/var/www/fairvitalgo.de/shared/acme`. Create that challenge directory. Issue a certificate using your installed Certbot, for example `certbot certonly --webroot -w /var/www/fairvitalgo.de/shared/acme -d fairvitalgo.de -d www.fairvitalgo.de`. Only then enable the complete TLS template: its certificate files must exist before Nginx can validate it. Verify DNS and firewall access with the administrator. Do not automate firewall changes.

Run `sudo nginx -t` before `sudo systemctl reload nginx`. Verify renewal using `sudo certbot renew --dry-run`. HTTP redirects to HTTPS apex; HTTPS www also redirects to apex. Missing static paths return a genuine 404 using the custom error document; no SPA fallback is used. Route directories enforce trailing slashes through Nginx's standard directory redirect.

The CSP allows local CSS, fonts, images and bundled scripts only. No inline scripts, styles or external resources are required. Health/camera/microphone permissions are disabled for this marketing site, not for the separately hosted app. HSTS is commented out until TLS and renewal are verified. When enabling HSTS, add it consistently in the security snippet so asset locations retain it; do not use includeSubDomains without domain-wide review. Every asset location repeats the security include to avoid Nginx add_header inheritance loss.

## First release and updates

After owner approval and protected-environment setup, manually dispatch Website production deployment from main. Approve the specific run in the environment. It creates release directories and activates current without touching other hosts. Nginx must already be configured by the administrator. On later updates repeat the same process.

Check apex/www/HTTP redirects, certificate validity, `/`, `/en/`, `/es/`, all support/legal routes, canonical domain, search/menu and a nonexistent path's 404. Check headers on HTML and assets using `curl -I`. Confirm no CSP violations in the browser, test support/deletion contact handling, and run Lighthouse against the real HTTPS site. Do not report target scores as measured results. Capture the deployed SHA and approval record. If any check fails, use ROLLBACK.md.
