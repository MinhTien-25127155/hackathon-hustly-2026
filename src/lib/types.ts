// src/lib/types.ts -- TypeScript / domain types / Next.js / Team-Up Card & Pool 2.0

export type CommitmentLevel = 'Tryhard' | 'Trải nghiệm';

export type TeamSizeLimit = 2 | 3;

export type ApplicationStatus = 'pending' | 'accepted' | 'rejected' | 'closed';

export type StorageMode = 'supabase' | 'local';

export type AntiGhostRisk = 'low' | 'medium' | 'high';

export interface ApplicationAiFit {
  fitScore: number;
  strength: string;
  riskOrFollowUp: string;
  antiGhostFlag: AntiGhostRisk;
  mode: 'gemini' | 'fallback';
}

export interface SoloMatchRecommendation {
  slug: string;
  teamName: string;
  matchScore: number;
  reason: string;
}

export interface QuickAccount {
  name: string;
  contact: string;
  role: string;
}

export interface TeamApplication {
  id: string;
  applicantName: string;
  applicantContact: string;
  applicantRole: string;
  answers: [string, string];
  status: ApplicationStatus;
  submittedAt: string;
  aiFit?: ApplicationAiFit;
}

export interface Team {
  id: string;
  slug: string;
  name: string;
  competition: string;
  currentTeamSummary: string;
  currentMembers: number;
  maxMembers: TeamSizeLimit;
  missingRoles: string[];
  requiredSkills: string[];
  commitment: CommitmentLevel;
  screeningQuestions: [string, string];
  note?: string;
  socialCaption?: string;
  createdAt: string;
  applications: TeamApplication[];
}

export interface PoolFilter {
  teamSize: 'all' | TeamSizeLimit;
  commitment: 'all' | CommitmentLevel;
  status: 'all' | 'recruiting' | 'full';
  query: string;
}

export interface PoolStats {
  totalTeams: number;
  recruitingTeams: number;
  fullTeams: number;
  openSlots: number;
  size2Count: number;
  size3Count: number;
}

export interface CreateTeamInput {
  name: string;
  competition: string;
  currentTeamSummary: string;
  currentMembers: number;
  maxMembers: TeamSizeLimit;
  missingRoles: string[];
  requiredSkills: string[];
  commitment: CommitmentLevel;
  screeningQuestions: [string, string];
  note?: string;
  socialCaption?: string;
}
