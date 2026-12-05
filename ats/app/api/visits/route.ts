import { NextResponse } from 'next/server';
import fs from 'fs';
import os from 'os';
import path from 'path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const BASE_COUNT = 500;
const NS = 'hackerrank-ats-atif';
const KEY = 'visits';
const FILE_PATH = path.join(os.tmpdir(), 'ats-lab-visits.json');

declare global {
  // eslint-disable-next-line no-var
  var __atsVisits: number | undefined;
}

function readLocal(): number {
  if (typeof globalThis.__atsVisits === 'number') return globalThis.__atsVisits;
  try {
    if (fs.existsSync(FILE_PATH)) {
      const data = JSON.parse(fs.readFileSync(FILE_PATH, 'utf8'));
      if (typeof data?.count === 'number' && data.count >= BASE_COUNT) {
        globalThis.__atsVisits = data.count;
        return data.count;
      }
    }
  } catch {}
  globalThis.__atsVisits = BASE_COUNT;
  return BASE_COUNT;
}

function writeLocal(count: number) {
  globalThis.__atsVisits = count;
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify({ count }), 'utf8');
  } catch {}
}

export async function GET() {
  try {
    const r = await fetch(`https://abacus.jasoncameron.dev/get/${NS}/${KEY}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(2500),
    });
    if (r.ok) {
      const j = await r.json();
      if (typeof j?.value === 'number') {
        const count = BASE_COUNT + j.value;
        writeLocal(count);
        return NextResponse.json({ count });
      }
    }
  } catch {}
  return NextResponse.json({ count: readLocal() });
}

export async function POST() {
  try {
    const r = await fetch(`https://abacus.jasoncameron.dev/hit/${NS}/${KEY}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(2500),
    });
    if (r.ok) {
      const j = await r.json();
      if (typeof j?.value === 'number') {
        const count = BASE_COUNT + j.value;
        writeLocal(count);
        return NextResponse.json({ count });
      }
    }
  } catch {}
  const next = readLocal() + 1;
  writeLocal(next);
  return NextResponse.json({ count: next });
}
