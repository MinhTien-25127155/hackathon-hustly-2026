// src/lib/supabase.ts -- TypeScript / server-side Supabase helper & row mappers
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { INITIAL_MOCK_TEAMS } from './mock-teams';
import type { ApplicationAiFit, CommitmentLevel, Team, TeamApplication, TeamSizeLimit } from './types';

interface TeamRow {
  id: string;
  slug: string;
  name: string;
  competition: string;
  current_team_summary: string;
  current_members: number;
  max_members: number;
  missing_roles: string[] | null;
  required_skills: string[] | null;
  commitment: string;
  screening_questions: string[] | null;
  note: string | null;
  social_caption: string | null;
  created_at: string;
}

interface ApplicationRow {
  id: string;
  team_slug: string;
  applicant_name: string;
  applicant_contact: string;
  applicant_role: string;
  answers: string[] | null;
  status: TeamApplication['status'];
  ai_fit: ApplicationAiFit | null;
  submitted_at: string;
}

export function isSupabaseConfigured(): boolean {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '').trim();
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ''
  ).trim();
  return Boolean(url && key);
}

export function getSupabaseServerClient(): SupabaseClient | null {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '').trim();
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ''
  ).trim();
  if (!url || !key) return null;

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function mapApplicationRow(row: ApplicationRow): TeamApplication {
  const answers = Array.isArray(row.answers) ? row.answers : [];
  return {
    id: row.id,
    applicantName: row.applicant_name,
    applicantContact: row.applicant_contact,
    applicantRole: row.applicant_role,
    answers: [answers[0] ?? '', answers[1] ?? ''],
    status: row.status,
    submittedAt: row.submitted_at,
    aiFit: row.ai_fit ?? undefined,
  };
}

export function mapTeamRow(row: TeamRow, apps: TeamApplication[]): Team {
  const qs = Array.isArray(row.screening_questions) ? row.screening_questions : [];
  const commitment: CommitmentLevel =
    row.commitment === 'Trải nghiệm' ? 'Trải nghiệm' : 'Tryhard';
  const maxMembers: TeamSizeLimit = row.max_members === 2 ? 2 : 3;

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    competition: row.competition,
    currentTeamSummary: row.current_team_summary,
    currentMembers: row.current_members,
    maxMembers,
    missingRoles: Array.isArray(row.missing_roles) ? row.missing_roles : [],
    requiredSkills: Array.isArray(row.required_skills) ? row.required_skills : [],
    commitment,
    screeningQuestions: [qs[0] ?? '', qs[1] ?? ''],
    note: row.note ?? undefined,
    socialCaption: row.social_caption ?? undefined,
    createdAt: row.created_at,
    applications: apps,
  };
}

export function teamToInsertRow(team: Team): TeamRow {
  return {
    id: team.id,
    slug: team.slug,
    name: team.name,
    competition: team.competition,
    current_team_summary: team.currentTeamSummary,
    current_members: team.currentMembers,
    max_members: team.maxMembers,
    missing_roles: team.missingRoles,
    required_skills: team.requiredSkills,
    commitment: team.commitment,
    screening_questions: team.screeningQuestions,
    note: team.note ?? null,
    social_caption: team.socialCaption ?? null,
    created_at: team.createdAt,
  };
}

export function applicationToInsertRow(
  teamSlug: string,
  app: TeamApplication
): ApplicationRow {
  return {
    id: app.id,
    team_slug: teamSlug,
    applicant_name: app.applicantName,
    applicant_contact: app.applicantContact,
    applicant_role: app.applicantRole,
    answers: app.answers,
    status: app.status,
    ai_fit: app.aiFit ?? null,
    submitted_at: app.submittedAt,
  };
}

export async function seedInitialTeamsIfEmpty(client: SupabaseClient): Promise<void> {
  const { count, error } = await client
    .from('teams')
    .select('id', { count: 'exact', head: true });
  if (error || (count ?? 0) > 0) return;

  const teamRows = INITIAL_MOCK_TEAMS.map(teamToInsertRow);
  const { error: insertTeamsErr } = await client.from('teams').upsert(teamRows, {
    onConflict: 'slug',
  });
  if (insertTeamsErr) return;

  const appRows: ApplicationRow[] = [];
  for (const team of INITIAL_MOCK_TEAMS) {
    for (const app of team.applications) {
      appRows.push(applicationToInsertRow(team.slug, app));
    }
  }
  if (appRows.length > 0) {
    await client.from('applications').upsert(appRows, { onConflict: 'id' });
  }

  await client
    .from('pool_settings')
    .upsert({ key: 'default', registration_open: true }, { onConflict: 'key' });
}

export async function fetchAllPoolData(client: SupabaseClient): Promise<{
  teams: Team[];
  registrationOpen: boolean;
}> {
  await seedInitialTeamsIfEmpty(client);

  const [teamsRes, appsRes, settingsRes] = await Promise.all([
    client.from('teams').select('*').order('created_at', { ascending: false }),
    client.from('applications').select('*').order('submitted_at', { ascending: false }),
    client
      .from('pool_settings')
      .select('registration_open')
      .eq('key', 'default')
      .maybeSingle(),
  ]);

  if (teamsRes.error) {
    throw new Error(teamsRes.error.message);
  }

  const appsBySlug = new Map<string, TeamApplication[]>();
  for (const row of (appsRes.data ?? []) as ApplicationRow[]) {
    const list = appsBySlug.get(row.team_slug) ?? [];
    list.push(mapApplicationRow(row));
    appsBySlug.set(row.team_slug, list);
  }

  const teams = ((teamsRes.data ?? []) as TeamRow[]).map((row) =>
    mapTeamRow(row, appsBySlug.get(row.slug) ?? [])
  );

  const registrationOpen =
    typeof settingsRes.data?.registration_open === 'boolean'
      ? settingsRes.data.registration_open
      : true;

  return { teams, registrationOpen };
}
