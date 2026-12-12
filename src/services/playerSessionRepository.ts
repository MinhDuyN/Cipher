import {
  CONNECTION_LABEL_PRESETS,
  INITIAL_PREVIEW_CONNECTIONS,
  INITIAL_PREVIEW_EVIDENCE,
  INITIAL_PREVIEW_MISSIONS,
  PREVIEW_CASE_HEADER,
  PREVIEW_CONCLUSION_OPTIONS,
  PREVIEW_SUSPECT_OPTIONS,
} from '@/data/roomPreviewMock';
import {
  RepositoryError,
  assertNotAborted,
  type RequestOptions,
} from '@/services/asyncTypes';
import type {
  MissionSubmissionRequest,
  MissionSubmissionResponse,
  PlaySession,
  PlayerEvidenceDTO,
  PlayerMissionDTO,
  SessionBoardConnection,
  SessionBoardState,
  SessionEvidenceState,
} from '@/types/domain';
import type {
  PreviewConclusionOption,
  PreviewSuspectOption,
} from '@/types/roomPreview';

export interface PlayerRoomCaseHeader {
  readonly caseCode: string;
  readonly caseTitle: string;
  readonly badge: string;
  readonly currentStageLabel: string;
  readonly currentMissionTitle: string;
}

/**
 * Player-safe bundle returned when starting or loading an investigation room session.
 * Separates Case content (evidenceItems, missions) from per-session state (boardState).
 */
export interface PlayerSessionBundle {
  readonly session: PlaySession;
  readonly caseHeader: PlayerRoomCaseHeader;
  readonly missions: readonly PlayerMissionDTO[];
  readonly evidenceItems: readonly PlayerEvidenceDTO[];
  readonly boardState: SessionBoardState;
  readonly connectionLabelPresets: readonly string[];
  readonly suspectOptions: readonly PreviewSuspectOption[];
  readonly conclusionOptions: readonly PreviewConclusionOption[];
}

/**
 * Player Session Repository boundary (Task A4).
 *
 * Security & architecture rules:
 * - Async, provider-independent boundary; Phase B can swap mockPlayerSessionRepository
 *   with a Supabase / Edge Functions adapter without rewriting Evidence Board UI.
 * - LOCKED evidence items are mapped strictly to the LOCKED branch of PlayerEvidenceDTO
 *   (zero contentMarkdown, zero summary, zero asset URLs).
 * - Does NOT generate fake signed URLs (assetSignedUrls stays empty until Phase B DEC-003).
 * - Does NOT evaluate real canon answers on the client.
 * - Preview session state is kept strictly in memory (no localStorage persistence).
 */
export interface PlayerSessionRepository {
  startOrLoadPreviewSession(
    caseSlug: string,
    options?: RequestOptions,
  ): Promise<PlayerSessionBundle>;
  updateSessionBoardState(
    sessionId: string,
    nextState: SessionBoardState,
    options?: RequestOptions,
  ): Promise<SessionBoardState>;
  resetPreviewSessionBoard(
    sessionId: string,
    options?: RequestOptions,
  ): Promise<SessionBoardState>;
  submitMissionAttempt(
    request: MissionSubmissionRequest,
    options?: RequestOptions,
  ): Promise<MissionSubmissionResponse>;
}

const PREVIEW_SESSION_ID = 'preview-session-case-001';
const PREVIEW_CASE_ID = 'case-001';
const PREVIEW_CASE_VERSION_ID = 'case-001-preview-v2-2';

function buildInitialBoardState(sessionId: string): SessionBoardState {
  const now = new Date().toISOString();
  const evidenceStates: Record<string, SessionEvidenceState> = {};

  for (const item of INITIAL_PREVIEW_EVIDENCE) {
    evidenceStates[item.id] = {
      sessionId,
      evidenceId: item.id,
      status: item.status,
      boardPosition: { ...item.boardPosition },
      unlockedAt: item.status === 'LOCKED' ? null : now,
      viewedAt:
        item.status === 'VIEWED' || item.status === 'PINNED' ? now : null,
      pinnedAt: item.status === 'PINNED' ? now : null,
    };
  }

  const connections: SessionBoardConnection[] = INITIAL_PREVIEW_CONNECTIONS.map(
    (conn) => ({
      id: conn.id,
      fromEvidenceId: conn.fromId,
      toEvidenceId: conn.toId,
      label: conn.label,
    }),
  );

  return {
    sessionId,
    evidenceStates,
    connections,
    updatedAt: now,
  };
}

function cloneBoardState(state: SessionBoardState): SessionBoardState {
  const clonedStates: Record<string, SessionEvidenceState> = {};
  for (const [id, entry] of Object.entries(state.evidenceStates)) {
    clonedStates[id] = {
      ...entry,
      boardPosition: { ...entry.boardPosition },
    };
  }
  return {
    sessionId: state.sessionId,
    evidenceStates: clonedStates,
    connections: state.connections.map((c) => ({ ...c })),
    updatedAt: state.updatedAt,
  };
}

function buildPlayerEvidenceDTOs(
  boardState: SessionBoardState,
): PlayerEvidenceDTO[] {
  return INITIAL_PREVIEW_EVIDENCE.map((item) => {
    const stateStatus =
      boardState.evidenceStates[item.id]?.status ?? item.status;

    // Security invariant: LOCKED evidence NEVER exposes title, summary, content, or asset URLs.
    if (stateStatus === 'LOCKED') {
      return {
        id: item.id,
        code: item.code,
        category: item.category,
        status: 'LOCKED',
        genericNotice: 'Chứng cứ chưa được mở khóa ở chặng hiện tại.',
      };
    }

    const pos =
      boardState.evidenceStates[item.id]?.boardPosition ?? item.boardPosition;

    return {
      id: item.id,
      code: item.code,
      title: item.title,
      category: item.category,
      status: stateStatus,
      summary: item.summary,
      documentTypeLabel: item.documentTypeLabel,
      timestampLabel: item.timestampLabel,
      contentMarkdown: item.previewContent.join('\n\n'),
      // Phase B (DEC-003) will populate short-lived server-authorized signed URLs here.
      // Never synthesize fake signed URLs in the preview adapter.
      assetSignedUrls: [],
      boardPosition: { ...pos },
    };
  });
}

// Strictly in-memory store for the active Preview session (no localStorage/sessionStorage).
const inMemoryBoardStates = new Map<string, SessionBoardState>();

export const mockPlayerSessionRepository: PlayerSessionRepository = {
  async startOrLoadPreviewSession(caseSlug, options) {
    assertNotAborted(options?.signal);

    const normalizedSlug = caseSlug.trim().toLowerCase() || 'case-001';
    const sessionId =
      normalizedSlug === 'case-001'
        ? PREVIEW_SESSION_ID
        : `preview-session-${normalizedSlug}`;

    let boardState = inMemoryBoardStates.get(sessionId);
    if (!boardState) {
      boardState = buildInitialBoardState(sessionId);
      inMemoryBoardStates.set(sessionId, boardState);
    }

    const now = new Date().toISOString();
    const currentMission = INITIAL_PREVIEW_MISSIONS.find(
      (m) => m.status === 'current',
    );

    const session: PlaySession = {
      id: sessionId,
      caseId: PREVIEW_CASE_ID,
      caseSlug: normalizedSlug,
      caseVersionId: PREVIEW_CASE_VERSION_ID,
      versionLabel: 'v2.2',
      mode: 'guest_solo',
      guestSessionRef: 'guest-preview-memory',
      status: 'active',
      currentMissionId: currentMission?.id ?? null,
      startedAt: boardState.updatedAt,
      updatedAt: now,
    };

    const missions: PlayerMissionDTO[] = INITIAL_PREVIEW_MISSIONS.map(
      (mission) =>
        mission.status === 'locked'
          ? { ...mission }
          : {
              ...mission,
              checklist: mission.checklist.map((item) => ({ ...item })),
            },
    );

    return {
      session,
      caseHeader: { ...PREVIEW_CASE_HEADER },
      missions,
      evidenceItems: buildPlayerEvidenceDTOs(boardState),
      boardState: cloneBoardState(boardState),
      connectionLabelPresets: [...CONNECTION_LABEL_PRESETS],
      suspectOptions: PREVIEW_SUSPECT_OPTIONS.map((opt) => ({ ...opt })),
      conclusionOptions: PREVIEW_CONCLUSION_OPTIONS.map((opt) => ({ ...opt })),
    };
  },

  async updateSessionBoardState(sessionId, nextState, options) {
    assertNotAborted(options?.signal);
    const saved: SessionBoardState = {
      ...cloneBoardState(nextState),
      sessionId,
      updatedAt: new Date().toISOString(),
    };
    inMemoryBoardStates.set(sessionId, saved);
    return cloneBoardState(saved);
  },

  async resetPreviewSessionBoard(sessionId, options) {
    assertNotAborted(options?.signal);
    const fresh = buildInitialBoardState(sessionId);
    inMemoryBoardStates.set(sessionId, fresh);
    return cloneBoardState(fresh);
  },

  async submitMissionAttempt(request, options) {
    assertNotAborted(options?.signal);

    if (
      !request.suspectId.trim() ||
      !request.conclusionId.trim() ||
      request.evidenceIds.length === 0
    ) {
      throw new RepositoryError(
        'business',
        'INCOMPLETE_SUBMISSION',
        'Vui lòng chọn đối tượng nghi vấn, kết luận và ít nhất một chứng cứ hỗ trợ.',
      );
    }

    return {
      submissionId: `preview-sub-${Date.now()}`,
      sessionId: request.sessionId,
      missionId: request.missionId,
      outcome: 'recorded_preview',
      recordedAt: new Date().toISOString(),
      message:
        'Bản xem trước — Không chấm đúng/sai & chưa gửi dữ liệu lên hệ thống thật.',
    };
  },
};

export const playerSessionRepository: PlayerSessionRepository =
  mockPlayerSessionRepository;
