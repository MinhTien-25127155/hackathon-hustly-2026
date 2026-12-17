// src/app/api/demo/reset/route.ts -- TypeScript / POST reset demo Supabase tables back to 15 mock teams
import { NextResponse } from 'next/server';
import { INITIAL_MOCK_TEAMS } from '@/lib/mock-teams';
import {
  applicationToInsertRow,
  fetchAllPoolData,
  getSupabaseServerClient,
  teamToInsertRow,
} from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function POST() {
  const client = getSupabaseServerClient();
  if (!client) {
    return NextResponse.json({ mode: 'local' }, { status: 501 });
  }

  try {
    // Clear existing applications & teams cleanly
    await client.from('applications').delete().neq('id', '');
    await client.from('teams').delete().neq('id', '');

    const teamRows = INITIAL_MOCK_TEAMS.map(teamToInsertRow);
    const { error: teamErr } = await client.from('teams').insert(teamRows);
    if (teamErr) {
      return NextResponse.json({ error: teamErr.message }, { status: 500 });
    }

    const appRows = INITIAL_MOCK_TEAMS.flatMap((team) =>
      team.applications.map((app) => applicationToInsertRow(team.slug, app))
    );
    if (appRows.length > 0) {
      await client.from('applications').insert(appRows);
    }

    await client
      .from('pool_settings')
      .upsert(
        { key: 'default', registration_open: true, updated_at: new Date().toISOString() },
        { onConflict: 'key' }
      );

    const refreshed = await fetchAllPoolData(client);
    return NextResponse.json({
      mode: 'supabase',
      teams: refreshed.teams,
      registrationOpen: refreshed.registrationOpen,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể reset Supabase demo.' },
      { status: 500 }
    );
  }
}
