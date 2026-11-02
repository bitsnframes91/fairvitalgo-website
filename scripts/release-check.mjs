import { readFile } from 'node:fs/promises';
// Deliberately fail closed. Changes require reviewed source, not a dispatch override.
const config = await readFile('src/config/site.ts', 'utf8');
const approvals = ['legal', 'externalDeletion', 'production'];
const pending = approvals.filter((key) => !new RegExp(`${key}: true`).test(config));
if (pending.length) {
  console.error(
    `Production BLOCKED: approvals missing: ${pending.join(', ')}. See docs/LEGAL-APPROVAL-REQUIRED.md.`,
  );
  process.exit(1);
}
console.log('Recorded production approvals present. GitHub environment approval still required.');
