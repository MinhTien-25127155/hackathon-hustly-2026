// src/lib/pool-logic.ts -- TypeScript / pure pool & application rules / shared / HACK@HUSTLY

import type {
  ApplicationAiFit,
  CreateTeamInput,
  PoolFilter,
  PoolStats,
  Team,
  TeamApplication,
} from './types';

export function isTeamFull(team: Pick<Team, 'currentMembers' | 'maxMembers'>): boolean {
  return team.currentMembers >= team.maxMembers;
}

export function getOpenSlots(
  team: Pick<Team, 'currentMembers' | 'maxMembers'>,
  registrationOpen: boolean
): number {
  if (!registrationOpen) return 0;
  return Math.max(0, team.maxMembers - team.currentMembers);
}

export function canAcceptApplications(
  team: Pick<Team, 'currentMembers' | 'maxMembers'>,
  registrationOpen: boolean
): boolean {
  return getOpenSlots(team, registrationOpen) > 0;
}

export function computePoolStats(teams: Team[], registrationOpen: boolean): PoolStats {
  let recruitingTeams = 0;
  let fullTeams = 0;
  let openSlots = 0;
  let size2Count = 0;
  let size3Count = 0;

  for (const team of teams) {
    if (team.maxMembers === 2) size2Count += 1;
    if (team.maxMembers === 3) size3Count += 1;

    if (isTeamFull(team)) {
      fullTeams += 1;
    } else if (registrationOpen) {
      recruitingTeams += 1;
      openSlots += team.maxMembers - team.currentMembers;
    }
  }

  return {
    totalTeams: teams.length,
    recruitingTeams,
    fullTeams,
    openSlots,
    size2Count,
    size3Count,
  };
}

export function filterAndSortTeams(
  teams: Team[],
  filter: PoolFilter,
  registrationOpen: boolean
): Team[] {
  const normalizedQuery = filter.query.trim().toLowerCase();

  const filtered = teams.filter((team) => {
    if (filter.teamSize !== 'all' && team.maxMembers !== filter.teamSize) {
      return false;
    }
    if (filter.commitment !== 'all' && team.commitment !== filter.commitment) {
      return false;
    }
    if (filter.status === 'recruiting' && !canAcceptApplications(team, registrationOpen)) {
      return false;
    }
    if (filter.status === 'full' && !isTeamFull(team)) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = [
        team.name,
        team.competition,
        team.currentTeamSummary,
        team.missingRoles.join(' '),
        team.requiredSkills.join(' '),
        team.note ?? '',
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    const rank = (t: Team): number => {
      if (isTeamFull(t)) return 2;
      if (!registrationOpen) return 1;
      return 0;
    };

    const rankDiff = rank(a) - rank(b);
    if (rankDiff !== 0) return rankDiff;

    return Date.parse(b.createdAt) - Date.parse(a.createdAt);
  });
}

export function slugifyTeamName(raw: string, existingSlugs: string[] = []): string {
  const base = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'team-hustly';

  const used = new Set(existingSlugs);
  if (!used.has(base)) return base;

  let suffix = 2;
  while (used.has(`${base}-${suffix}`)) {
    suffix += 1;
  }
  return `${base}-${suffix}`;
}

export function buildNewTeam(input: CreateTeamInput, existingTeams: Team[]): Team {
  const safeMax = input.maxMembers === 2 ? 2 : 3;
  const safeCurrent = Math.max(1, Math.min(input.currentMembers, safeMax - 1));
  const slug = slugifyTeamName(
    input.name,
    existingTeams.map((t) => t.slug)
  );

  return {
    id: `team-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slug,
    name: input.name.trim(),
    competition: input.competition.trim() || 'HACK@HUSTLY 2026',
    currentTeamSummary: input.currentTeamSummary.trim(),
    currentMembers: safeCurrent,
    maxMembers: safeMax,
    missingRoles: input.missingRoles.map((r) => r.trim()).filter(Boolean),
    requiredSkills: input.requiredSkills.map((s) => s.trim()).filter(Boolean),
    commitment: input.commitment,
    screeningQuestions: [
      input.screeningQuestions[0].trim(),
      input.screeningQuestions[1].trim(),
    ],
    note: input.note?.trim() || undefined,
    socialCaption: input.socialCaption?.trim() || undefined,
    createdAt: new Date().toISOString(),
    applications: [],
  };
}

export function submitTeamApplication(
  teams: Team[],
  slug: string,
  payload: Omit<TeamApplication, 'id' | 'status' | 'submittedAt'>,
  registrationOpen: boolean
): { teams: Team[]; created?: TeamApplication; error?: string } {
  const target = teams.find((t) => t.slug === slug);
  if (!target) {
    return { teams, error: 'Không tìm thấy đội này.' };
  }
  if (!canAcceptApplications(target, registrationOpen)) {
    return { teams, error: 'Đội đã đủ người hoặc giải đã đóng đăng ký.' };
  }

  const created: TeamApplication = {
    ...payload,
    id: `app-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    status: 'pending',
    submittedAt: new Date().toISOString(),
  };

  return {
    created,
    teams: teams.map((t) =>
      t.slug === slug
        ? { ...t, applications: [created, ...t.applications] }
        : t
    ),
  };
}

export function decideApplication(
  teams: Team[],
  slug: string,
  applicationId: string,
  decision: 'accepted' | 'rejected'
): Team[] {
  return teams.map((team) => {
    if (team.slug !== slug) return team;

    const app = team.applications.find((a) => a.id === applicationId);
    if (!app || app.status !== 'pending') return team;

    if (decision === 'rejected') {
      return {
        ...team,
        applications: team.applications.map((a) =>
          a.id === applicationId ? { ...a, status: 'rejected' } : a
        ),
      };
    }

    if (isTeamFull(team)) return team;

    const nextMembers = Math.min(team.maxMembers, team.currentMembers + 1);
    const becomesFull = nextMembers >= team.maxMembers;

    const updatedSummary = team.currentTeamSummary
      ? `${team.currentTeamSummary} + ${app.applicantName} (${app.applicantRole})`
      : `${app.applicantName} (${app.applicantRole})`;

    return {
      ...team,
      currentMembers: nextMembers,
      currentTeamSummary: updatedSummary,
      applications: team.applications.map((a) => {
        if (a.id === applicationId) return { ...a, status: 'accepted' };
        if (becomesFull && a.status === 'pending') return { ...a, status: 'closed' };
        return a;
      }),
    };
  });
}

export function attachApplicationAiFit(
  teams: Team[],
  slug: string,
  applicationId: string,
  aiFit: ApplicationAiFit
): Team[] {
  return teams.map((team) => {
    if (team.slug !== slug) return team;
    return {
      ...team,
      applications: team.applications.map((a) =>
        a.id === applicationId ? { ...a, aiFit } : a
      ),
    };
  });
}
