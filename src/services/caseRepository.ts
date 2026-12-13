import { HOW_TO_PLAY_STEPS } from '@/data/howToPlay';
import { MOCK_CASE_DETAILS, MOCK_CASE_SUMMARIES } from '@/data/mockCases';
import { assertNotAborted, type RequestOptions } from '@/services/asyncTypes';
import type {
  CaseDetail,
  CaseStatus,
  CaseSummary,
  HowToPlayStep,
} from '@/types/case';

/**
 * Player-facing Public Case Repository boundary (Task A3).
 *
 * Security rule:
 * - Only exposes PUBLIC, non-spoiler catalogue and case introduction DTOs.
 * - Mock implementation conforms to the exact same async contract that a future
 *   Supabase / API adapter will implement, so UI components require no rewrite.
 */
export interface CaseRepository {
  listCases(
    filter?: CaseStatus | 'all',
    options?: RequestOptions,
  ): Promise<CaseSummary[]>;
  getFeaturedCase(options?: RequestOptions): Promise<CaseSummary | null>;
  getCaseBySlug(
    slug: string,
    options?: RequestOptions,
  ): Promise<CaseDetail | null>;
  getHowToPlaySteps(options?: RequestOptions): Promise<HowToPlayStep[]>;
}

const playerApi = '/api';

async function fetchPlayer<T>(path: string, signal?: AbortSignal): Promise<T> {
  assertNotAborted(signal);
  const response = await fetch(`${playerApi}${path}`, { signal });
  const body = (await response.json().catch(() => null)) as { data?: T; error?: { message?: string } } | null;
  if (!response.ok || !body?.data) {
    throw new Error(body?.error?.message ?? 'Không thể tải dữ liệu hồ sơ từ máy chủ.');
  }
  return body.data;
}

function toSummary(value: Record<string, unknown>): CaseSummary {
  return {
    id: String(value.id), slug: String(value.slug), code: String(value.code),
    title: String(value.title ?? value.catalogue_title ?? ''),
    subtitle: typeof (value.subtitle ?? value.catalogue_subtitle) === 'string' ? String(value.subtitle ?? value.catalogue_subtitle) : undefined,
    version: typeof value.version === 'string' ? value.version : undefined,
    status: value.status === 'available' || value.catalogue_status === 'available' ? 'available' : value.status === 'preview' || value.catalogue_status === 'preview' ? 'preview' : 'coming_soon',
    difficulty: value.difficulty === 'challenging' || value.difficulty === 'advanced' ? value.difficulty : 'standard',
    locationLabel: String(value.locationLabel ?? value.location_label ?? ''), eraLabel: String(value.eraLabel ?? value.era_label ?? ''),
    teaser: String(value.teaser ?? ''), coverCaption: String(value.coverCaption ?? value.cover_caption ?? ''), coverAssetHint: String(value.coverAssetHint ?? value.cover_asset_hint ?? ''),
    featured: Boolean(value.featured), tags: Array.isArray(value.tags) ? value.tags.map(String) : [],
    metrics: typeof value.metrics === 'object' && value.metrics !== null ? value.metrics as CaseSummary['metrics'] : { estimatedDuration: String(value.estimated_duration ?? '') },
  };
}

const cloudCaseRepository: CaseRepository = {
  async listCases(filter = 'all', options) {
    const rows = await fetchPlayer<unknown[]>('/player/catalogue', options?.signal);
    return rows.filter((row): row is Record<string, unknown> => Boolean(row && typeof row === 'object')).map(toSummary).filter((item) => filter === 'all' || item.status === filter);
  },
  async getFeaturedCase(options) {
    const rows = await cloudCaseRepository.listCases('all', options);
    return rows.find((item) => item.featured) ?? rows[0] ?? null;
  },
  async getCaseBySlug(slug, options) {
    if (typeof slug !== 'string' || !slug.trim()) return null;
    const value = await fetchPlayer<Record<string, unknown>>(`/player/cases/${encodeURIComponent(slug.trim())}`, options?.signal);
    const summary = toSummary(value);
    return {
      ...summary,
      publicBriefing: Array.isArray(value.publicBriefing) ? value.publicBriefing.map(String) : [],
      investigationScope: Array.isArray(value.investigationScope) ? value.investigationScope.map(String) : [],
      publicCharacters: Array.isArray(value.publicCharacters) ? value.publicCharacters as CaseDetail['publicCharacters'] : [],
      playModesNotice: typeof value.playModesNotice === 'object' && value.playModesNotice !== null ? value.playModesNotice as CaseDetail['playModesNotice'] : { supportedNow: '', guestNote: '', accountNote: '' },
      canonNotice: typeof value.canonNotice === 'string' ? value.canonNotice : undefined,
    };
  },
  async getHowToPlaySteps(options) {
    assertNotAborted(options?.signal);
    return HOW_TO_PLAY_STEPS.map((step) => ({ ...step }));
  },
};

export const mockCaseRepository: CaseRepository = {
  async listCases(filter = 'all', options) {
    assertNotAborted(options?.signal);
    const items =
      filter === 'all'
        ? MOCK_CASE_SUMMARIES
        : MOCK_CASE_SUMMARIES.filter((item) => item.status === filter);
    return items.map((item) => ({
      ...item,
      tags: [...item.tags],
      metrics: { ...item.metrics },
    }));
  },

  async getFeaturedCase(options) {
    assertNotAborted(options?.signal);
    const found =
      MOCK_CASE_SUMMARIES.find((item) => item.featured) ??
      MOCK_CASE_SUMMARIES[0] ??
      null;
    if (!found) return null;
    return {
      ...found,
      tags: [...found.tags],
      metrics: { ...found.metrics },
    };
  },

  async getCaseBySlug(slug, options) {
    assertNotAborted(options?.signal);
    if (typeof slug !== 'string' || slug.trim().length === 0) {
      return null;
    }
    const normalizedSlug = slug.trim().toLowerCase();
    const found =
      MOCK_CASE_DETAILS.find(
        (item) => item.slug.toLowerCase() === normalizedSlug,
      ) ?? null;
    if (!found) return null;
    return {
      ...found,
      tags: [...found.tags],
      metrics: { ...found.metrics },
      publicBriefing: [...found.publicBriefing],
      investigationScope: [...found.investigationScope],
      publicCharacters: found.publicCharacters.map((c) => ({ ...c })),
      playModesNotice: { ...found.playModesNotice },
    };
  },

  async getHowToPlaySteps(options) {
    assertNotAborted(options?.signal);
    return HOW_TO_PLAY_STEPS.map((step) => ({ ...step }));
  },
};

export const caseRepository: CaseRepository = mockCaseRepository;
