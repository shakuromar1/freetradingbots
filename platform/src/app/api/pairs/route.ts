import { NextResponse } from 'next/server';
import { generateCurrencyPairs } from '@/data/mockSignals';

export async function GET() {
  const pairs = generateCurrencyPairs();
  return NextResponse.json({ pairs });
}
