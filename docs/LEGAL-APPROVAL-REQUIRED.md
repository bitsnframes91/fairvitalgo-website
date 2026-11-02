# Production approval blockers

**Do not publish this site yet.** All three central approval flags are false. `npm run release:check` must fail until the items below are reviewed and recorded. A successful development build does not constitute approval.

## Business/legal review

- Confirm Fairvital B.V. is the operator/controller of `fairvitalgo.de`, the contractual provider and the exact registered address/name (existing app uses B.V./BV and address variations).
- Confirm current registry name/number 14087142, Manju B.V.'s representative role and required representative disclosures, applicable VAT ID and other mandatory German-market disclosures. Absence of a value is not proof an obligation does not apply.
- Confirm `info@fairvital.com` for legal contact and `service@fairvital.com` for support/privacy. Both are source-verified but have not been mailbox-tested.
- Approve website privacy separately from the app: actual VPS provider/location, access logs, security logs, retention, legal basis, email provider/retention and recipients.
- Reconcile existing app privacy promises with Lovable Cloud/Supabase and Lovable AI Gateway. Confirm hosting regions, processors/subprocessors, model providers, camera/voice/lab processing, retention, AI training terms, DPA/SCC and transfer safeguards. Do not assert German-only hosting without evidence.
- Map actual purposes to GDPR legal bases, including sensitive-health explicit consent; confirm withdrawal and deletion behavior and retention of backups, logs, feedback and legally retained data.
- Confirm applicable supervisory authority and any DPO requirement/contact. No authority is invented from the Netherlands address or German audience.
- Approve final terms: adult eligibility, provider, permitted use, liability, intellectual property, availability, changes, applicable consumer rules, any real pricing/termination provisions. Existing app terms explicitly remain incomplete.
- Review DE source and EN/ES translations together. Current legal pages are informational drafts and carry noindex; replace them with approved final wording before launch. Verify account-deletion wording separately.
- Review applicable German digital-service disclosures with counsel. Existing app's former EU ODR link is not copied.

## External deletion — required before public launch

The page links the source-verified support mailbox via `mailto:` with a deletion subject and is usable without the app. This is a contact mechanism, not a tested ticketing/deletion service. The operator must confirm that this mailbox accepts/handles external deletion requests, who is responsible, identity-verification steps, response expectations, scope and retention exceptions. Confirm deliverability through an owner-authorized test. No email was sent by this implementation task. Do not set `externalDeletion: true` based solely on the existence of the mailto link.

## Release and infrastructure

- Confirm actual public App Store / Play listing URLs and per-platform feature availability before setting those config fields. TestFlight tags and build code do not establish public release.
- Confirm VPS hostname/IP, existing non-root deployment user, narrowly scoped filesystem access, deployment path and independently verified SSH host key. No server credentials were requested or used here.
- Configure GitHub `production` environment with required reviewer(s), prevent self-review where available, and branch restriction to main. Environment YAML alone does not create reviewer protection. Check GitHub plan/repository visibility supports enforcement.
- Review headers and TLS, verify certificate renewal, choose log retention, run post-deployment checks and approve launch explicitly. No DNS, firewall, server or virtual-host changes are authorized by this implementation.

## Approval record

Record reviewer, date, approved text/config commit and evidence here before changing `approvals.legal`, `approvals.externalDeletion`, or `approvals.production` in `src/config/site.ts`. Remove draft notices/noindex only when replacing documents with approved text. The workflow must retain manual dispatch and protected-environment review.
