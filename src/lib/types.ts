export type SignalDirection = "BUY" | "SELL";

export type SignalStatus = "ACTIVE" | "CLOSED" | "CANCELLED";

export type SignalResult = "WIN" | "LOSS" | "BREAKEVEN" | null;

export type Timeframe = "M1" | "M5" | "M15" | "M30" | "H1" | "H4" | "D1" | "W1";

export interface Signal {
  id: string;
  pair: string;
  direction: SignalDirection;
  status: SignalStatus;
  result: SignalResult;
  entryPrice: number;
  stopLoss: number;
  takeProfit1: number;
  takeProfit2: number | null;
  takeProfit3: number | null;
  currentPrice: number | null;
  timeframe: Timeframe;
  analysis: string;
  createdAt: string;
  closedAt: string | null;
  pipsGain: number | null;
  riskRewardRatio: number;
}

export interface DashboardStats {
  totalSignals: number;
  activeSignals: number;
  winRate: number;
  totalPips: number;
  avgRiskReward: number;
  winsCount: number;
  lossesCount: number;
  streakCurrent: number;
  streakType: "WIN" | "LOSS" | "NONE";
}
