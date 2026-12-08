import { NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase-server';

// Supabase pauses a free project after a week without activity, and the site
// only reaches the database when someone checks out. A scheduled GitHub
// workflow calls this address so that one small read happens every few days.
// The answer says only whether the read worked.
export const dynamic = 'force-dynamic';

export async function GET() {
  let ok = false;
  try {
    const { error } = await getSupabase().from('orders').select('id').limit(1);
    ok = !error;
  } catch {
    // The database settings are missing: answered as not ok below.
  }
  return NextResponse.json(
    { ok },
    { status: ok ? 200 : 503, headers: { 'Cache-Control': 'no-store' } },
  );
}
