export type EvidenceStatus = 'LOCKED' | 'NEW' | 'VIEWED' | 'PINNED';

export type EvidenceCategory =
  | 'character'
  | 'documents_records'
  | 'forensic_exam'
  | 'logs_timeline'
  | 'scene_photos'
  | 'technical_docs'
  | 'other';

export interface PreviewEvidenceItem {
  id: string;
  code: string;
  title: string;
  category: EvidenceCategory;
  status: EvidenceStatus;
  summary: string;
  documentTypeLabel: string;
  timestampLabel: string;
  previewContent: string[];
  visualHint: string;
  boardPosition: {
    x: number;
    y: number;
    rotation: number;
  };
}

export interface EvidenceConnection {
  id: string;
  fromId: string;
  toId: string;
  label: string;
}

export interface MissionChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

/**
 * Discriminated mission union mirroring server-authorized payloads:
 * locked future chapters carry NO title, description, objectives, or puzzle details.
 */
export type PreviewMission =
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

export interface PreviewSuspectOption {
  id: string;
  code: string;
  label: string;
  roleNote: string;
}

export interface PreviewConclusionOption {
  id: string;
  code: string;
  label: string;
  description: string;
}

export interface RoomSettings {
  showGrid: boolean;
  showConnections: boolean;
  showPinRotation: boolean;
}

export type ActiveRoomPanel = 'mission' | 'library' | 'operations' | null;
