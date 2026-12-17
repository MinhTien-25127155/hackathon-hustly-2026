// src/app/api/pool/settings/route.ts -- TypeScript / PATCH global registrationOpen toggle
import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function PATCH(request: Request) {
  const client = getSupabaseServerClient();
  if (!client) {
    return NextResponse.json({ mode: 'local' }, { status: 501 });
  }

  let body: { registrationOpen?: boolean };
  try {
    body = (await request.json()) as { registrationOpen?: boolean };
  } catch {
    return NextResponse.json({ error: 'Payload không hợp lệ.' }, { status: 400 });
  }

  if (typeof body.registrationOpen !== 'boolean') {
    return NextResponse.json({ error: 'Thiếu cờ registrationOpen.' }, { status: 400 });
  }

  const { error } = await client.from('pool_settings').upsert(
    {
      key: 'default',
      registration_open: body.registrationOpen,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'key' }
  );

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    mode: 'supabase',
    registrationOpen: body.registrationOpen,
  });
}
