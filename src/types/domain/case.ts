import type { PublicCharacterProfile } from '@/types/domain/character';

/**
 * Case & CaseVersion Domain Contracts (Task A1).
 *
 * Separation rules:
 * - PublicCaseSummary / PublicCaseDetail: PUBLIC (Player-safe, non-spoiler).
 * - CaseRecord / CaseVersionSummary: OWNER_ONLY / SYSTEM_PRIVATE authoring metadata.
 * - Published CaseVersions are immutable; detailed transition rules belong to Task A2.
 */

/** Public catalogue visibility shown on the Player Website. */
export type CaseCatalogueStatus = 'available' | 'preview' | 'coming_soon';

/** Authoring & release lifecycle of a CaseVersion. */
export type PublicationStatus = 'draft' | 'review' | 'published' | 'archived';

export type CaseDifficulty = 'standard' | 'challenging' | 'advanced';

export interface CaseMetrics {
  characterCount?: number;
  missionCount?: number;
  evidenceCount?: number;
  estimatedDuration: string;
}

/**
 * PUBLIC: Minimal published version reference safe to expose to players.
 */
export interface PublicCaseVersionRef {
  versionId: string;
  versionLabel: string;
  publishedAt: string;
}

/**
 * PUBLIC: Player-safe case summary for Homepage and Catalogue.
 * Must never contain draft content, answer keys, culprit hints, or owner notes.
 */
export interface PublicCaseSummary {
  id: string;
  slug: string;
  code: string;
  title: string;
  subtitle?: string;
  version?: string;
  status: CaseCatalogueStatus;
  difficulty: CaseDifficulty;
  locationLabel: string;
  eraLabel: string;
  teaser: string;
  coverCaption: string;
  coverAssetHint: string;
  coverAssetUrl?: string;
  featured?: boolean;
  tags: string[];
  metrics: CaseMetrics;
}

/**
 * PUBLIC: Player-safe case detail page contract (non-spoiler).
 */
export interface PublicCaseDetail extends PublicCaseSummary {
  publicBriefing: string[];
  investigationScope: string[];
  publicCharacters: PublicCharacterProfile[];
  playModesNotice: {
    supportedNow: string;
    guestNote: string;
    accountNote: string;
  };
  canonNotice?: string;
}

/**
 * OWNER_ONLY / SYSTEM_PRIVATE: Top-level Case container for CMS & persistence.
 * Never returned directly to Player APIs.
 */
export interface CaseRecord {
  id: string;
  slug: string;
  code: string;
  catalogueStatus: CaseCatalogueStatus;
  featured: boolean;
  activePublishedVersionId: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * OWNER_ONLY / SYSTEM_PRIVATE: Versioned snapshot metadata of a Case.
 * Published versions are immutable. Full lifecycle states, Clone-to-Draft,
 * snapshot envelope, and pre-publish validation contracts live in:
 * - '@/types/domain/versioning'
 * - '@/types/domain/snapshot'
 * - '@/types/domain/publicationValidation'
 */
export interface CaseVersionSummary {
  id: string;
  caseId: string;
  versionLabel: string;
  publicationStatus: PublicationStatus;
  isImmutable: boolean;
  sourceVersionId?: string | null;
  snapshotId?: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}
