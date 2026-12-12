import type {
  AssetReviewStatus,
  AssetStorageClass,
  AssetVisibility,
} from '@/types/domain/classification';

/**
 * Asset Domain Contracts (Task A1).
 *
 * Aligned with ASSET_MANIFEST.csv, docs/design/ASSET_GUIDELINES.md, and DEC-003:
 * - Approved mission-gated assets remain private and require server-authorized short-lived signed URLs.
 * - AssetRecord (internal manifest/DB record) is NEVER returned directly to Player clients.
 */

export type AssetCategory = 'character' | 'scene' | 'evidence' | 'ui' | 'audio';

/**
 * SYSTEM_PRIVATE / OWNER_ONLY: Internal asset registry record mirroring ASSET_MANIFEST.csv.
 * storageKey must never be exposed to Player APIs.
 */
export interface AssetRecord {
  id: string;
  assetCode: string;
  filename: string;
  category: AssetCategory;
  caseId: string;
  caseVersionId: string;
  visibility: AssetVisibility;
  storageClass: AssetStorageClass;
  storageKey: string | null;
  evidenceId: string | null;
  unlockRuleId: string | null;
  status: AssetReviewStatus;
  dimensions: string | null;
  format: string | null;
  approvedBy: string | null;
  notes: string | null;
}

/**
 * PUBLIC (for visibility='public') or USER_PRIVATE (for visibility='mission_gated'):
 * Player-safe asset delivery reference.
 * Owner-only assets must NEVER be mapped to PlayerAssetRef.
 */
export interface PlayerAssetRef {
  assetId: string;
  category: AssetCategory;
  /** Static public URL for public assets, or short-lived signed URL for mission-gated assets (DEC-003). */
  deliveryUrl: string;
  expiresAt: string | null;
  altText: string;
}
