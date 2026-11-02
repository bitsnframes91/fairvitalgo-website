import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { siteConfig } from '../src/config/site.ts';
test('unverified native store destinations remain unset and production stays blocked', async () => {
  assert.equal(siteConfig.appStoreUrl, null);
  assert.equal(siteConfig.googlePlayUrl, null);
  assert.deepEqual(siteConfig.approvals, {
    legal: false,
    externalDeletion: false,
    production: false,
  });
  assert.equal(siteConfig.supportEmail, 'service@fairvital.com');
});
test('deployment remains manual and requires protected environment', async () => {
  const workflow = await readFile('.github/workflows/website-deploy.yml', 'utf8');
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /environment: production/);
  assert.doesNotMatch(workflow, /\b(push|pull_request):/);
  assert.match(workflow, /release:check/);
});
