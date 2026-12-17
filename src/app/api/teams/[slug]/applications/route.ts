// src/app/api/teams/[slug]/applications/route.ts -- TypeScript / POST application to a team
import { NextResponse } from 'next/server';
import { canAcceptApplications } from '@/lib/pool-logic';
import {
  applicationToInsertRow,
  fetchAllPoolData,
  getSupabaseServerClient,
} from '@/lib/supabase';
import type { ApplicationAiFit, TeamApplication } from '@/lib/types';

export const dynamic = 'force-dynamic';

interface ApplyPayload {
  applicantName?: string;
  applicantContact?: string;
  applicantRole?: string;
  answers?: [string, string];
  aiFit?: ApplicationAiFit;
}

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const client = getSupabaseServerClient();
  if (!client) {
    return NextResponse.json({ mode: 'local' }, { status: 501 });
  }

  const { slug } = await context.params;

  let payload: ApplyPayload;
  try {
    payload = (await request.json()) as ApplyPayload;
  } catch {
    return NextResponse.json({ error: 'Payload không hợp lệ.' }, { status: 400 });
  }

  if (
    !payload.applicantName?.trim() ||
    !payload.applicantContact?.trim() ||
    !Array.isArray(payload.answers) ||
    !payload.answers[0]?.trim() ||
    !payload.answers[1]?.trim()
  ) {
    return NextResponse.json(
      { error: 'Vui lòng điền đủ thông tin tài khoản và 2 câu trả lời lọc.' },
      { status: 400 }
    );
  }

  try {
    const { teams, registrationOpen } = await fetchAllPoolData(client);
    const target = teams.find((t) => t.slug === slug);
    if (!target) {
      return NextResponse.json({ error: 'Không tìm thấy đội này.' }, { status: 404 });
    }
    if (!canAcceptApplications(target, registrationOpen)) {
      return NextResponse.json(
        { error: 'Đội đã đủ người hoặc giải đã đóng đăng ký.' },
        { status: 409 }
      );
    }

    const created: TeamApplication = {
      id: `app-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      applicantName: payload.applicantName.trim(),
      applicantContact: payload.applicantContact.trim(),
      applicantRole: payload.applicantRole?.trim() || target.missingRoles[0] || 'Thành viên',
      answers: [payload.answers[0].trim(), payload.answers[1].trim()],
      status: 'pending',
      submittedAt: new Date().toISOString(),
      aiFit: payload.aiFit,
    };

    const { error } = await client
      .from('applications')
      .insert(applicationToInsertRow(slug, created));

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const refreshed = await fetchAllPoolData(client);
    return NextResponse.json(
      {
        mode: 'supabase',
        application: created,
        teams: refreshed.teams,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Lỗi lưu đơn ứng tuyển.' },
      { status: 500 }
    );
  }
}
