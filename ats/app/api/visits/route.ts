import { NextResponse } from 'next/server';
import fs from 'fs';
import os from 'os';
import path from 'path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const BASE_COUNT = 500;
const FILE_PATH = path.join(os.tmpdir(), 'ats-lab-visits.json');

declare global {
  // eslint-disable-next-line no-var
  var __atsVisits: number | undefined;
}

function readCount(): number {
  if (typeof globalThis.__atsVisits === 'number') {
    return globalThis.__atsVisits;
  }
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

function writeCount(count: number) {
  globalThis.__atsVisits = count;
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify({ count }), 'utf8');
  } catch {}
}

export async function GET() {
  return NextResponse.json({ count: readCount() });
}

export async function POST() {
  const next = readCount() + 1;
  writeCount(next);
  return NextResponse.json({ count: next });
}
