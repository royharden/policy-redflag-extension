/**
 * Local rules journey. Loads the committed ACME terms text, checks it against the
 * HTML fixture, and prints findings from the shipped strict-rules path.
 *
 *   npm run journey
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ACME_TERMS_TEXT } from '../src/core/fixtures';
import { rulesJourney } from '../src/core/rulesJourney';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FIXTURE = path.join(ROOT, 'public', 'fixtures', 'acme-terms.html');
const ANCHOR = 'Your plan automatically renews each month until you cancel it in your account settings.';

const html = readFileSync(FIXTURE, 'utf8');
if (!html.includes(ANCHOR) || !ACME_TERMS_TEXT.includes(ANCHOR)) {
  console.error('rules-journey: committed fixture text does not contain the ACME renewal sentence');
  process.exit(1);
}

const report = rulesJourney(ACME_TERMS_TEXT, 'public/fixtures/acme-terms.html');
const located = report.findings.filter((finding) => ACME_TERMS_TEXT.includes(finding.quote));
const body = {
  ...report,
  locatedCount: located.length,
  ok: report.findingCount > 0 && located.length === report.findingCount,
};
process.stdout.write(`${JSON.stringify(body, null, 2)}\n`);
if (!body.ok) process.exit(1);
