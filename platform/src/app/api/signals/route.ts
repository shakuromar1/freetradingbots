import { NextResponse } from 'next/server';
import { generateSignals, generatePerformanceStats } from '@/data/mockSignals';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const pair = searchParams.get('pair');
  const limit = parseInt(searchParams.get('limit') || '20');

  let signals = generateSignals(30);

  if (status) {
    signals = signals.filter(s => s.status === status.toUpperCase());
  }

  if (pair) {
    signals = signals.filter(s => s.pair === pair.toUpperCase());
  }

  signals = signals.slice(0, limit);
  const stats = generatePerformanceStats(generateSignals(30));

  return NextResponse.json({ signals, stats });
}
