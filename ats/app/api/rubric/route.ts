import { NextRequest, NextResponse } from 'next/server';
import { runAiRubric } from '@/lib/rubric';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if (typeof text !== 'string' || text.trim().length < 80) {
      return NextResponse.json({ error: 'Resume text required' }, { status: 400 });
    }
    const ai = await runAiRubric(text);
    return NextResponse.json({ ai, aiError: '' });
  } catch (e: any) {
    return NextResponse.json({ ai: null, aiError: e.message || 'AI rubric failed' });
  }
}
