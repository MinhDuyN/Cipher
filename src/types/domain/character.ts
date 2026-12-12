/**
 * Character Domain Contracts (Task A1).
 *
 * Strictly separates PUBLIC character teasers from OWNER_ONLY character truth.
 * Never merge OwnerCharacterProfile fields into PublicCharacterProfile.
 */

/**
 * PUBLIC: Non-spoiler character profile shown on the public Case Detail page
 * and unlocked player character dossiers.
 */
export interface PublicCharacterProfile {
  id: string;
  caseVersionId?: string;
  code: string;
  displayName: string;
  publicRole: string;
  publicNote: string;
  assetNote: string;
  portraitAssetId?: string | null;
  isCanonPendingSync: boolean;
}

/**
 * OWNER_ONLY: Confidential character truth used for authoring and server-side validation.
 * Must NEVER be bundled into frontend assets or returned by Player APIs.
 */
export interface OwnerCharacterProfile {
  characterId: string;
  caseVersionId: string;
  isCulprit: boolean;
  hiddenMotive: string;
  alibiTruth: string;
  secretRelationships: string;
  ownerNotes: string;
}

/**
 * OWNER_ONLY: Composite authoring record for Admin CMS forms only.
 * Public and Owner sub-objects remain structurally distinct to prevent accidental leakage.
 */
export interface CharacterAuthoringRecord {
  publicProfile: PublicCharacterProfile;
  ownerProfile: OwnerCharacterProfile;
}
