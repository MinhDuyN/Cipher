import { MOCK_CASE_DETAILS, MOCK_CASE_SUMMARIES } from '@/data/mockCases';
import type { CaseDetail, CaseStatus, CaseSummary } from '@/types/case';

/**
 * Data access boundary for case catalogue and case detail.
 *
 * Build 01 uses in-memory mock data.
 * In future builds, this module can be swapped to Supabase queries / Edge Functions
 * without rewriting UI components.
 */
export const caseRepository = {
  listCases(filter?: CaseStatus | 'all'): CaseSummary[] {
    if (!filter || filter === 'all') {
      return MOCK_CASE_SUMMARIES;
    }
    return MOCK_CASE_SUMMARIES.filter((item) => item.status === filter);
  },

  getFeaturedCase(): CaseSummary | undefined {
    return (
      MOCK_CASE_SUMMARIES.find((item) => item.featured) ?? MOCK_CASE_SUMMARIES[0]
    );
  },

  getCaseBySlug(slug: string): CaseDetail | undefined {
    return MOCK_CASE_DETAILS.find(
      (item) => item.slug.toLowerCase() === slug.toLowerCase(),
    );
  },
};
