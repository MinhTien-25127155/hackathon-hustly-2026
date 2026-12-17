// src/app/api/teams/route.ts -- TypeScript / GET & POST teams backed by Supabase (or local fallback)
import { NextResponse } from 'next/server';
import { buildNewTeam } from '@/lib/pool-logic';
import {
  fetchAllPoolData,
  getSupabaseServerClient,
  teamToInsertRow,
} from '@/lib/supabase';
import type { CreateTeamInput } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  const client = getSupabaseServerClient();
  if (!client) {
    return NextResponse.json({
      mode: 'local',
      teams: null,
      registrationOpen: true,
    });
  }

  try {
    const data = await fetchAllPoolData(client);
    return NextResponse.json({
      mode: 'supabase',
      teams: data.teams,
      registrationOpen: data.registrationOpen,
    });
  } catch (err) {
    return NextResponse.json(
      {
        mode: 'local',
        error: err instanceof Error ? err.message : 'Supabase read failed',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const client = getSupabaseServerClient();
  if (!client) {
    return NextResponse.json({ mode: 'local' }, { status: 501 });
  }

  let input: CreateTeamInput;
  try {
    input = (await request.json()) as CreateTeamInput;
  } catch {
    return NextResponse.json({ error: 'Payload không hợp lệ.' }, { status: 400 });
  }

  if (!input.name?.trim() || !input.currentTeamSummary?.trim()) {
    return NextResponse.json(
      { error: 'Thiếu tên đội hoặc mô tả team hiện có.' },
      { status: 400 }
    );
  }

  try {
    const { teams } = await fetchAllPoolData(client);
    const created = buildNewTeam(input, teams);

    const { error } = await client
      .from('teams')
      .insert(teamToInsertRow(created));

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ mode: 'supabase', team: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Không thể tạo đội trên Supabase.' },
      { status: 500 }
    );
  }
}
