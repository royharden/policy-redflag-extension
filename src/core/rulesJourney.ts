import { analyze } from './analyze';
import { scanStrict } from './baseline';
import { CATEGORY_IDS, type CategoryId } from './types';

export interface RulesJourneyFinding {
  id: string;
  categoryId: CategoryId;
  quote: string;
  start: number;
  end: number;
}

export interface RulesJourneyReport {
  source: string;
  findingCount: number;
  findings: RulesJourneyFinding[];
}

/** Strict rules plus the shipped analyzer. Quotes are slices of `text`. */
export function rulesJourney(text: string, source: string): RulesJourneyReport {
  const snapshot = { scanId: 'rules-journey', revision: 0, text, sections: [] as const };
  const { result } = analyze({
    snapshot,
    enabledCategoryIds: CATEGORY_IDS,
    candidates: scanStrict(text),
  });
  const findings = result.findings.map((finding) => {
    const span = finding.occurrences[0];
    return {
      id: finding.id,
      categoryId: finding.categoryId,
      quote: finding.quote,
      start: span?.start ?? -1,
      end: span?.end ?? -1,
    };
  });
  return { source, findingCount: findings.length, findings };
}
