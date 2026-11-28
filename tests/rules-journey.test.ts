import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ACME_TERMS_TEXT } from '../src/core/fixtures';
import { rulesJourney } from '../src/core/rulesJourney';

const html = readFileSync(path.join(process.cwd(), 'public', 'fixtures', 'acme-terms.html'), 'utf8');
const anchor = 'Your plan automatically renews each month until you cancel it in your account settings.';

describe('rules journey on the committed ACME fixture', () => {
  it('emits findings whose quotes are slices of that source text', () => {
    expect(html.includes(anchor)).toBe(true);
    expect(ACME_TERMS_TEXT.includes(anchor)).toBe(true);
    const report = rulesJourney(ACME_TERMS_TEXT, 'public/fixtures/acme-terms.html');
    expect(report.findings.length).toBeGreaterThan(0);
    for (const finding of report.findings) {
      expect(finding.quote.length).toBeGreaterThan(0);
      expect(ACME_TERMS_TEXT.includes(finding.quote)).toBe(true);
      expect(ACME_TERMS_TEXT.slice(finding.start, finding.end)).toBe(finding.quote);
    }
  });
});
