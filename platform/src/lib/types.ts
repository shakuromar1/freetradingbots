export type SignalType = 'BUY' | 'SELL';
export type SignalStatus = 'ACTIVE' | 'CLOSED' | 'PENDING';
export type SignalResult = 'WIN' | 'LOSS' | 'BREAKEVEN' | null;
export type Timeframe = 'M5' | 'M15' | 'M30' | 'H1' | 'H4' | 'D1';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface ForexSignal {
  id: string;
  pair: string;
  type: SignalType;
  entryPrice: number;
  takeProfit: number;
  stopLoss: number;
  currentPrice: number;
  status: SignalStatus;
  result: SignalResult;
  timeframe: Timeframe;
  riskLevel: RiskLevel;
  confidence: number;
  pips: number;
  createdAt: string;
  closedAt: string | null;
  analysis: string;
}

export interface CurrencyPair {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  changePercent: number;
  high24h: number;
  low24h: number;
  volume: string;
  trend: 'bullish' | 'bearish' | 'neutral';
}

export interface PerformanceStats {
  totalSignals: number;
  winRate: number;
  totalPips: number;
  avgPips: number;
  profitFactor: number;
  wins: number;
  losses: number;
  breakeven: number;
  activeSignals: number;
  bestPair: string;
  streak: number;
}
