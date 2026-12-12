/**
 * Mission Domain Contracts (Task A1).
 *
 * Separates:
 * 1. MissionDefinition (authoring content per CaseVersion)
 * 2. OwnerMissionAnswerKey (OWNER_ONLY validation truth; never sent to Player)
 * 3. PlayerMissionDTO (discriminated union; locked chapters carry zero spoiler fields)
 */

export interface MissionChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export type MissionSubmissionMode = 'structured_choice' | 'evidence_selection' | 'final_accusation';

/**
 * OWNER_ONLY (Draft/Review) / MISSION_GATED (Published, server-gated):
 * CaseVersion mission definition without answer keys or player progress.
 */
export interface MissionDefinition {
  id: string;
  caseVersionId: string;
  stageNumber: number;
  stageLabel: string;
  title: string;
  objective: string;
  checklistTemplates: Array<{ id: string; label: string }>;
  submissionMode: MissionSubmissionMode;
  unlockRuleId: string | null;
}

/**
 * OWNER_ONLY: Server-side answer key for evaluating a player's mission submission.
 * Must NEVER be included in frontend bundles or Player API responses.
 *
 * TODO(B): Refine exact scoring / partial-match fields once CASE_001 validation spec is formalized.
 */
export interface OwnerMissionAnswerKey {
  missionId: string;
  caseVersionId: string;
  expectedSuspectIds: string[];
  expectedEvidenceCodes: string[];
  expectedConclusionId: string | null;
  ownerSolutionNotes: string;
}

/**
 * USER_PRIVATE: Player-safe discriminated union mirroring server-authorized mission payloads.
 * Locked chapters intentionally omit title, objective, checklist, and puzzle details.
 */
export type PlayerMissionDTO =
  | {
      id: string;
      stageNumber: number;
      stageLabel: string;
      status: 'completed';
      title: string;
      objective: string;
      completedNote: string;
      checklist: MissionChecklistItem[];
    }
  | {
      id: string;
      stageNumber: number;
      stageLabel: string;
      status: 'current';
      title: string;
      objective: string;
      checklist: MissionChecklistItem[];
    }
  | {
      id: string;
      stageNumber: number;
      status: 'locked';
      genericNotice: string;
    };
