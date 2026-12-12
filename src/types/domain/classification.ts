/**
 * Cipher Data Classification & Access Policy Contracts (Task A1).
 *
 * Security principle:
 * - Hiding UI elements or frontend routes is NOT access control.
 * - Classification boundaries must be enforced at server/database policy level.
 * - OWNER_ONLY data must never enter frontend bundles or Player API responses.
 */

export type DataClassification =
  | 'PUBLIC'
  | 'USER_PRIVATE'
  | 'SYSTEM_PRIVATE'
  | 'OWNER_ONLY';

export type DataAccessActor =
  | 'anonymous'
  | 'guest_player'
  | 'authenticated_player'
  | 'system'
  | 'owner';

export interface DataClassificationPolicy {
  readonly classification: DataClassification;
  readonly purpose: string;
  readonly readableBy: readonly DataAccessActor[];
  readonly writableBy: readonly DataAccessActor[];
  readonly allowedInFrontendBundle: boolean;
  readonly allowedInPlayerApi: boolean;
  readonly examples: readonly string[];
}

export const DATA_CLASSIFICATION_MATRIX: Readonly<
  Record<DataClassification, DataClassificationPolicy>
> = {
  PUBLIC: {
    classification: 'PUBLIC',
    purpose:
      'Approved non-spoiler catalogue metadata and public case introductions for discovery.',
    readableBy: ['anonymous', 'guest_player', 'authenticated_player', 'system', 'owner'],
    writableBy: ['owner', 'system'],
    allowedInFrontendBundle: true,
    allowedInPlayerApi: true,
    examples: [
      'Published case summary & catalogue metadata',
      'Approved public case briefing (non-spoiler)',
      'Public character teaser profiles',
      'Public UI / cover assets',
    ],
  },
  USER_PRIVATE: {
    classification: 'USER_PRIVATE',
    purpose:
      'Per-player identity, session state, investigation progress, notes, and unlocked session deliveries.',
    readableBy: ['guest_player', 'authenticated_player', 'system', 'owner'],
    writableBy: ['guest_player', 'authenticated_player', 'system'],
    allowedInFrontendBundle: false,
    allowedInPlayerApi: true,
    examples: [
      'Player profile & play history',
      'Play session & investigation progress',
      'Player board positions, pins, connections & notes',
      'Short-lived signed URLs for session-unlocked evidence (DEC-003)',
    ],
  },
  SYSTEM_PRIVATE: {
    classification: 'SYSTEM_PRIVATE',
    purpose:
      'Internal operational, security, storage, and audit metadata required by backend services only.',
    readableBy: ['system', 'owner'],
    writableBy: ['system'],
    allowedInFrontendBundle: false,
    allowedInPlayerApi: false,
    examples: [
      'Internal storage object keys & private bucket paths',
      'Security / rate-limit / processing status metadata',
      'Admin audit logs & internal identifiers not needed by players',
    ],
  },
  OWNER_ONLY: {
    classification: 'OWNER_ONLY',
    purpose:
      'Confidential authoring content, case truth, validation answers, and unpublished drafts.',
    readableBy: ['owner', 'system'],
    writableBy: ['owner'],
    allowedInFrontendBundle: false,
    allowedInPlayerApi: false,
    examples: [
      'Owner Master Script',
      'Culprit identity & hidden motives prior to official case ending',
      'Mission answer keys & internal unlock rules',
      'Private character profiles & solution logic',
      'Draft / Review unpublished CaseVersions & owner-only notes',
    ],
  },
} as const;

/**
 * Asset visibility and storage classes aligned with ASSET_MANIFEST.csv
 * and DEC-003 (private object storage + server-authorized signed URLs).
 */
export type AssetVisibility = 'public' | 'mission_gated' | 'owner_only';

export type AssetStorageClass =
  | 'public_static'
  | 'private_object'
  | 'local_source_only';

export type AssetReviewStatus =
  | 'TODO'
  | 'GENERATED'
  | 'REVISION'
  | 'APPROVED'
  | 'EXPORTED';
