import type { AssetVisibility } from '@/types/domain/classification';

/**
 * Evidence Domain Contracts (Task A1).
 *
 * Separates:
 * 1. EvidenceDefinition (case content definition, authored per CaseVersion)
 * 2. SessionEvidenceState (USER_PRIVATE per-player / per-session runtime state)
 * 3. PlayerEvidenceDTO (discriminated union returned by Player API; locked items carry no payload)
 */

export type EvidenceCategory =
  | 'character'
  | 'documents_records'
  | 'forensic_exam'
  | 'logs_timeline'
  | 'scene_photos'
  | 'technical_docs'
  | 'other';

/** Per-session player interaction state for an evidence item. */
export type PlayerEvidenceProgressStatus = 'LOCKED' | 'NEW' | 'VIEWED' | 'PINNED';

export interface BoardPosition {
  x: number;
  y: number;
  rotation: number;
}

/**
 * OWNER_ONLY (during Draft/Review) / MISSION_GATED (after Publish, server-controlled):
 * Static definition of an evidence item inside a CaseVersion (e.g., EV001–EV013 for CASE_001).
 * Contains NO per-player status (NEW/VIEWED/PINNED).
 */
export interface EvidenceDefinition {
  id: string;
  caseVersionId: string;
  /** Canonical evidence code such as EV001–EV013. */
  code: string;
  title: string;
  category: EvidenceCategory;
  visibility: AssetVisibility;
  summary: string;
  documentTypeLabel: string;
  timestampLabel: string;
  contentMarkdown: string;
  assetIds: string[];
  unlockRuleId: string | null;
  defaultBoardPosition: BoardPosition;
}

/**
 * USER_PRIVATE: Per-session player state for an evidence item.
 * Stored separately from EvidenceDefinition so one CaseVersion serves many play sessions.
 */
export interface SessionEvidenceState {
  sessionId: string;
  evidenceId: string;
  status: PlayerEvidenceProgressStatus;
  boardPosition: BoardPosition;
  unlockedAt: string | null;
  viewedAt: string | null;
  pinnedAt: string | null;
}

/**
 * USER_PRIVATE: Player API delivery DTO.
 * Locked evidence MUST NOT include summary, contentMarkdown, or asset URLs.
 */
export type PlayerEvidenceDTO =
  | {
      id: string;
      code: string;
      category: EvidenceCategory;
      status: 'LOCKED';
      genericNotice: string;
    }
  | {
      id: string;
      code: string;
      title: string;
      category: EvidenceCategory;
      status: 'NEW' | 'VIEWED' | 'PINNED';
      summary: string;
      documentTypeLabel: string;
      timestampLabel: string;
      contentMarkdown: string;
      /** Short-lived signed URLs issued after server authorization (DEC-003). */
      assetSignedUrls: string[];
      boardPosition: BoardPosition;
    };
