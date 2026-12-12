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
  EvidenceConnection,
  PreviewConclusionOption,
  PreviewEvidenceItem,
  PreviewMission,
  PreviewSuspectOption,
} from '@/types/roomPreview';

export interface PreviewCaseHeader {
  readonly caseCode: string;
  readonly caseTitle: string;
  readonly badge: string;
  readonly currentStageLabel: string;
  readonly currentMissionTitle: string;
}

export interface RoomPreviewData {
  readonly caseHeader: PreviewCaseHeader;
  readonly initialEvidence: PreviewEvidenceItem[];
  readonly initialConnections: EvidenceConnection[];
  readonly missions: PreviewMission[];
  readonly connectionLabelPresets: string[];
  readonly suspectOptions: PreviewSuspectOption[];
  readonly conclusionOptions: PreviewConclusionOption[];
}

export interface PreviewSubmissionPayload {
  /** Client-generated idempotency key so future real APIs can safely deduplicate retries. */
  readonly clientRequestId: string;
  readonly suspectId: string;
  readonly conclusionId: string;
  readonly evidenceIds: string[];
  readonly optionalNote: string;
}

export interface PreviewSubmissionResult {
  readonly submissionId: string;
  readonly recordedAt: string;
  readonly mode: 'preview_only';
  readonly message: string;
}

/**
 * Room Preview Repository boundary (Task A3).
 * Decouples RoomPreviewPage and its child panels/modals from direct mock imports.
 */
export interface RoomPreviewRepository {
  loadPreviewRoom(options?: RequestOptions): Promise<RoomPreviewData>;
  submitPreviewInvestigation(
    payload: PreviewSubmissionPayload,
    options?: RequestOptions,
  ): Promise<PreviewSubmissionResult>;
}

export const mockRoomPreviewRepository: RoomPreviewRepository = {
  async loadPreviewRoom(options) {
    assertNotAborted(options?.signal);
    return {
      caseHeader: { ...PREVIEW_CASE_HEADER },
      initialEvidence: INITIAL_PREVIEW_EVIDENCE.map((item) => ({
        ...item,
        previewContent: [...item.previewContent],
        boardPosition: { ...item.boardPosition },
      })),
      initialConnections: INITIAL_PREVIEW_CONNECTIONS.map((conn) => ({
        ...conn,
      })),
      missions: INITIAL_PREVIEW_MISSIONS.map((mission) =>
        mission.status === 'locked'
          ? { ...mission }
          : {
              ...mission,
              checklist: mission.checklist.map((item) => ({ ...item })),
            },
      ),
      connectionLabelPresets: [...CONNECTION_LABEL_PRESETS],
      suspectOptions: PREVIEW_SUSPECT_OPTIONS.map((opt) => ({ ...opt })),
      conclusionOptions: PREVIEW_CONCLUSION_OPTIONS.map((opt) => ({ ...opt })),
    };
  },

  async submitPreviewInvestigation(payload, options) {
    assertNotAborted(options?.signal);

    if (
      !payload.suspectId.trim() ||
      !payload.conclusionId.trim() ||
      payload.evidenceIds.length === 0
    ) {
      throw new RepositoryError(
        'business',
        'INCOMPLETE_SUBMISSION',
        'Vui lòng chọn đối tượng nghi vấn, kết luận và ít nhất một chứng cứ hỗ trợ.',
      );
    }

    return {
      submissionId: `preview-sub-${Date.now()}`,
      recordedAt: new Date().toISOString(),
      mode: 'preview_only',
      message:
        'Bản xem trước — Không chấm đúng/sai & chưa gửi dữ liệu lên hệ thống thật.',
    };
  },
};

export const roomPreviewRepository: RoomPreviewRepository =
  mockRoomPreviewRepository;
