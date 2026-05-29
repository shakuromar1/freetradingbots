import { Signal, DashboardStats } from "./types";

export const signals: Signal[] = [
  {
    id: "1",
    pair: "EUR/USD",
    direction: "BUY",
    status: "ACTIVE",
    result: null,
    entryPrice: 1.0865,
    stopLoss: 1.0820,
    takeProfit1: 1.0920,
    takeProfit2: 1.0960,
    takeProfit3: 1.1000,
    currentPrice: 1.0892,
    timeframe: "H4",
    analysis:
      "Bullish engulfing pattern on H4 chart with strong support at 1.0820. RSI showing oversold conditions with bullish divergence. Price breaking above 20 EMA with increasing volume.",
    createdAt: "2026-05-29T08:30:00Z",
    closedAt: null,
    pipsGain: 27,
    riskRewardRatio: 2.2,
  },
  {
    id: "2",
    pair: "GBP/JPY",
    direction: "SELL",
    status: "ACTIVE",
    result: null,
    entryPrice: 193.45,
    stopLoss: 194.1,
    takeProfit1: 192.5,
    takeProfit2: 191.8,
    takeProfit3: null,
    currentPrice: 193.12,
    timeframe: "H1",
    analysis:
      "Bearish rejection at key resistance zone 193.50-194.00. Double top formation confirmed with MACD crossing below signal line. Momentum favors downside continuation.",
    createdAt: "2026-05-29T06:15:00Z",
    closedAt: null,
    pipsGain: 33,
    riskRewardRatio: 1.8,
  },
  {
    id: "3",
    pair: "USD/JPY",
    direction: "BUY",
    status: "CLOSED",
    result: "WIN",
    entryPrice: 156.2,
    stopLoss: 155.5,
    takeProfit1: 157.0,
    takeProfit2: 157.5,
    takeProfit3: null,
    currentPrice: null,
    timeframe: "H4",
    analysis:
      "Strong bullish trend continuation after pullback to 50% Fibonacci retracement. Hammer candle formed at support with volume confirmation.",
    createdAt: "2026-05-28T10:00:00Z",
    closedAt: "2026-05-28T22:30:00Z",
    pipsGain: 80,
    riskRewardRatio: 1.9,
  },
  {
    id: "4",
    pair: "AUD/USD",
    direction: "SELL",
    status: "CLOSED",
    result: "WIN",
    entryPrice: 0.6545,
    stopLoss: 0.659,
    takeProfit1: 0.649,
    takeProfit2: 0.645,
    takeProfit3: null,
    currentPrice: null,
    timeframe: "D1",
    analysis:
      "Bearish flag pattern breakdown on daily chart. Price below 200 SMA with declining momentum. Fundamental weakness due to commodity price decline.",
    createdAt: "2026-05-27T02:00:00Z",
    closedAt: "2026-05-28T14:00:00Z",
    pipsGain: 55,
    riskRewardRatio: 2.1,
  },
  {
    id: "5",
    pair: "EUR/GBP",
    direction: "BUY",
    status: "CLOSED",
    result: "LOSS",
    entryPrice: 0.8425,
    stopLoss: 0.839,
    takeProfit1: 0.847,
    takeProfit2: null,
    takeProfit3: null,
    currentPrice: null,
    timeframe: "H1",
    analysis:
      "Attempted long at rising trendline support. However, unexpected GBP strength from positive economic data caused breakdown below support.",
    createdAt: "2026-05-27T14:30:00Z",
    closedAt: "2026-05-27T18:00:00Z",
    pipsGain: -35,
    riskRewardRatio: 1.3,
  },
  {
    id: "6",
    pair: "USD/CAD",
    direction: "BUY",
    status: "CLOSED",
    result: "WIN",
    entryPrice: 1.372,
    stopLoss: 1.367,
    takeProfit1: 1.378,
    takeProfit2: 1.383,
    takeProfit3: null,
    currentPrice: null,
    timeframe: "H4",
    analysis:
      "Bullish reversal at demand zone with morning star pattern. Oil prices declining supporting USD/CAD upside. RSI bouncing from 30 level.",
    createdAt: "2026-05-26T08:00:00Z",
    closedAt: "2026-05-27T04:00:00Z",
    pipsGain: 60,
    riskRewardRatio: 2.2,
  },
  {
    id: "7",
    pair: "NZD/USD",
    direction: "SELL",
    status: "CLOSED",
    result: "WIN",
    entryPrice: 0.5945,
    stopLoss: 0.5985,
    takeProfit1: 0.5895,
    takeProfit2: 0.586,
    takeProfit3: null,
    currentPrice: null,
    timeframe: "H4",
    analysis:
      "Head and shoulders pattern completion on H4. Neckline break with volume surge. Risk-off sentiment supporting USD strength across board.",
    createdAt: "2026-05-25T12:00:00Z",
    closedAt: "2026-05-26T18:00:00Z",
    pipsGain: 50,
    riskRewardRatio: 2.1,
  },
  {
    id: "8",
    pair: "GBP/USD",
    direction: "BUY",
    status: "CLOSED",
    result: "WIN",
    entryPrice: 1.2715,
    stopLoss: 1.267,
    takeProfit1: 1.277,
    takeProfit2: 1.282,
    takeProfit3: null,
    currentPrice: null,
    timeframe: "D1",
    analysis:
      "Bullish engulfing on daily chart at key psychological support 1.2700. Positive UK employment data supporting GBP. 50 EMA acting as dynamic support.",
    createdAt: "2026-05-24T06:00:00Z",
    closedAt: "2026-05-25T20:00:00Z",
    pipsGain: 105,
    riskRewardRatio: 2.3,
  },
  {
    id: "9",
    pair: "EUR/JPY",
    direction: "SELL",
    status: "CLOSED",
    result: "LOSS",
    entryPrice: 168.5,
    stopLoss: 169.2,
    takeProfit1: 167.5,
    takeProfit2: 166.8,
    takeProfit3: null,
    currentPrice: null,
    timeframe: "H1",
    analysis:
      "Short entry at resistance but BOJ policy statement was more dovish than expected, causing JPY weakness and EUR/JPY surge above resistance.",
    createdAt: "2026-05-24T10:00:00Z",
    closedAt: "2026-05-24T15:00:00Z",
    pipsGain: -70,
    riskRewardRatio: 1.4,
  },
  {
    id: "10",
    pair: "USD/CHF",
    direction: "BUY",
    status: "ACTIVE",
    result: null,
    entryPrice: 0.8275,
    stopLoss: 0.824,
    takeProfit1: 0.832,
    takeProfit2: 0.836,
    takeProfit3: null,
    currentPrice: 0.8298,
    timeframe: "H4",
    analysis:
      "Bullish channel continuation. Price bouncing from lower channel boundary with hammer formation. SNB policy remains accommodative supporting USD/CHF upside.",
    createdAt: "2026-05-29T04:00:00Z",
    closedAt: null,
    pipsGain: 23,
    riskRewardRatio: 1.9,
  },
];

export function getSignals(): Signal[] {
  return signals;
}

export function getSignalById(id: string): Signal | undefined {
  return signals.find((s) => s.id === id);
}

export function getActiveSignals(): Signal[] {
  return signals.filter((s) => s.status === "ACTIVE");
}

export function getClosedSignals(): Signal[] {
  return signals.filter((s) => s.status === "CLOSED");
}

export function getDashboardStats(): DashboardStats {
  const closed = getClosedSignals();
  const active = getActiveSignals();
  const wins = closed.filter((s) => s.result === "WIN");
  const losses = closed.filter((s) => s.result === "LOSS");

  const winRate = closed.length > 0 ? (wins.length / closed.length) * 100 : 0;

  const totalPips = signals.reduce((sum, s) => sum + (s.pipsGain ?? 0), 0);

  const avgRiskReward =
    signals.length > 0
      ? signals.reduce((sum, s) => sum + s.riskRewardRatio, 0) / signals.length
      : 0;

  let streakCurrent = 0;
  let streakType: "WIN" | "LOSS" | "NONE" = "NONE";
  const sortedClosed = [...closed].sort(
    (a, b) => new Date(b.closedAt!).getTime() - new Date(a.closedAt!).getTime()
  );
  if (sortedClosed.length > 0) {
    streakType = sortedClosed[0].result === "WIN" ? "WIN" : "LOSS";
    for (const s of sortedClosed) {
      if (s.result === streakType) {
        streakCurrent++;
      } else {
        break;
      }
    }
  }

  return {
    totalSignals: signals.length,
    activeSignals: active.length,
    winRate: Math.round(winRate * 10) / 10,
    totalPips,
    avgRiskReward: Math.round(avgRiskReward * 100) / 100,
    winsCount: wins.length,
    lossesCount: losses.length,
    streakCurrent,
    streakType,
  };
}
