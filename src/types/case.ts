export type CaseStatus = 'available' | 'preview' | 'coming_soon';

export type CaseDifficulty = 'standard' | 'challenging' | 'advanced';

export interface PublicCharacterProfile {
  id: string;
  code: string;
  displayName: string;
  publicRole: string;
  publicNote: string;
  assetNote: string;
  isCanonPendingSync: boolean;
}

export interface CaseMetrics {
  characterCount?: number;
  missionCount?: number;
  evidenceCount?: number;
  estimatedDuration: string;
}

export interface CaseSummary {
  id: string;
  slug: string;
  code: string;
  title: string;
  subtitle?: string;
  version?: string;
  status: CaseStatus;
  difficulty: CaseDifficulty;
  locationLabel: string;
  eraLabel: string;
  teaser: string;
  coverCaption: string;
  coverAssetHint: string;
  featured?: boolean;
  tags: string[];
  metrics: CaseMetrics;
}

export interface CaseDetail extends CaseSummary {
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

export interface HowToPlayStep {
  stepNumber: string;
  title: string;
  description: string;
  detail: string;
}
