// src/app/api/teams/[slug]/applications/[id]/route.ts -- TypeScript / PATCH decision or AI fit
import { NextResponse } from 'next/server';
import { decideApplication } from '@/lib/pool-logic';
import { fetchAllPoolData, getSupabaseServerClient } from '@/lib/supabase';
import type { ApplicationAiFit } from '@/lib/types';

export const dynamic = 'force-dynamic';

interface PatchPayload {
  decision?: 'accepted' | 'rejected';
  aiFit?: ApplicationAiFit;
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ slug: string; id: string }> }
) {
  const client = getSupabaseServerClient();
  if (!client) {
    return NextResponse.json({ mode: 'local' }, { status: 501 });
  }

  const { slug, id } = await context.params;

  let payload: PatchPayload;
  try {
    payload = (await request.json()) as PatchPayload;
  } catch {
    return NextResponse.json({ error: 'Payload không hợp lệ.' }, { status: 400 });
  }

  try {
    // Save AI Fit Brief onto an existing application
    if (payload.aiFit && !payload.decision) {
      const { error } = await client
        .from('applications')
        .update({ ai_fit: payload.aiFit })
        .eq('id', id)
        .eq('team_slug', slug);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      const refreshed = await fetchAllPoolData(client);
      return NextResponse.json({ mode: 'supabase', teams: refreshed.teams });
    }

    if (payload.decision !== 'accepted' && payload.decision !== 'rejected') {
      return NextResponse.json({ error: 'Quyết định không hợp lệ.' }, { status: 400 });
    }

    const { teams } = await fetchAllPoolData(client);
    const nextTeams = decideApplication(teams, slug, id, payload.decision);
    const updatedTeam = nextTeams.find((t) => t.slug === slug);

    if (!updatedTeam) {
      return NextResponse.json({ error: 'Không tìm thấy đội.' }, { status: 404 });
    }

    if (payload.decision === 'rejected') {
      const { error } = await client
        .from('applications')
        .update({ status: 'rejected' })
        .eq('id', id)
        .eq('team_slug', slug);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    } else {
      // Persist accepted member count + summary
      const { error: teamErr } = await client
        .from('teams')
        .update({
          current_members: updatedTeam.currentMembers,
          current_team_summary: updatedTeam.currentTeamSummary,
        })
        .eq('slug', slug);

      if (teamErr) {
        return NextResponse.json({ error: teamErr.message }, { status: 500 });
      }

      const { error: acceptErr } = await client
        .from('applications')
        .update({ status: 'accepted' })
        .eq('id', id)
        .eq('team_slug', slug);

      if (acceptErr) {
        return NextResponse.json({ error: acceptErr.message }, { status: 500 });
      }

      // Close remaining pending applications when team reaches Full
      if (updatedTeam.currentMembers >= updatedTeam.maxMembers) {
        await client
          .from('applications')
          .update({ status: 'closed' })
          .eq('team_slug', slug)
          .eq('status', 'pending')
          .neq('id', id);
      }
    }

    const refreshed = await fetchAllPoolData(client);
    return NextResponse.json({ mode: 'supabase', teams: refreshed.teams });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Lỗi cập nhật đơn.' },
      { status: 500 }
    );
  }
}
